import { NextResponse, type NextRequest } from 'next/server';
import {
  authorizeAdminUser,
  clearAdminSessionCookie,
  mapSupabaseUserToVerified,
  setAdminSessionCookie,
} from '@/lib/server/supabase-auth';
import { createResponseSupabaseClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

const DEFAULT_NEXT_PATH = '/admin-preview';

function sanitizeNextPath(rawNext: string | null): string {
  if (!rawNext) return DEFAULT_NEXT_PATH;
  const trimmed = rawNext.trim();
  if (
    !trimmed.startsWith('/') ||
    trimmed.startsWith('//') ||
    trimmed.startsWith('/\\') ||
    /[\r\n\0\\]/.test(trimmed)
  ) {
    return DEFAULT_NEXT_PATH;
  }
  try {
    const parsed = new URL(trimmed, 'http://localhost');
    if (parsed.origin !== 'http://localhost') {
      return DEFAULT_NEXT_PATH;
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return DEFAULT_NEXT_PATH;
  }
}

function resolveRequestOrigin(request: NextRequest): string {
  const forwardedHostRaw = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() ?? '';
  const forwardedProtoRaw = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() ?? '';

  if (forwardedHostRaw && /^[a-zA-Z0-9.-]+(:\d+)?$/.test(forwardedHostRaw)) {
    const proto =
      forwardedProtoRaw === 'http' || forwardedProtoRaw === 'https'
        ? forwardedProtoRaw
        : request.nextUrl.protocol.replace(/:$/, '') || 'https';
    return `${proto}://${forwardedHostRaw}`;
  }

  return request.nextUrl.origin;
}

function redirectToLoginWithError(origin: string, message: string): NextResponse {
  const loginUrl = new URL('/admin-preview/login', origin);
  loginUrl.searchParams.set('error', message);
  return NextResponse.redirect(loginUrl);
}

export async function GET(request: NextRequest) {
  const origin = resolveRequestOrigin(request);
  const { searchParams } = request.nextUrl;

  const oauthError =
    searchParams.get('error_description')?.trim() || searchParams.get('error')?.trim();
  if (oauthError) {
    return redirectToLoginWithError(origin, oauthError);
  }

  const code = searchParams.get('code')?.trim();
  if (!code) {
    return redirectToLoginWithError(
      origin,
      'No authorization code was returned from Google. Please try signing in again.'
    );
  }

  const safeNext = sanitizeNextPath(searchParams.get('next'));
  const { supabase, applyCookies } = createResponseSupabaseClient(request);

  if (!supabase) {
    return redirectToLoginWithError(
      origin,
      'Supabase Google OAuth is not configured on the server.'
    );
  }

  try {
    const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
    if (exchangeError) {
      return applyCookies(
        redirectToLoginWithError(
          origin,
          exchangeError.message || 'Failed to exchange Google OAuth authorization code.'
        )
      );
    }

    const { data: userData, error: userError } = await supabase.auth.getUser();
    const verifiedUser = mapSupabaseUserToVerified(userData?.user);

    if (userError || !verifiedUser) {
      return applyCookies(
        redirectToLoginWithError(
          origin,
          userError?.message || 'Unable to verify your Google account with Supabase.'
        )
      );
    }

    const authResult = await authorizeAdminUser(verifiedUser);
    if (!authResult.authorized) {
      await supabase.auth.signOut();
      const notAuthorizedUrl = new URL('/not-authorized', origin);
      notAuthorizedUrl.searchParams.set('reason', authResult.reason);
      const res = NextResponse.redirect(notAuthorizedUrl);
      applyCookies(res);
      return clearAdminSessionCookie(res);
    }

    const res = NextResponse.redirect(`${origin}${safeNext}`);
    applyCookies(res);
    return setAdminSessionCookie(res, authResult.session);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to complete Google authentication.';
    return applyCookies(redirectToLoginWithError(origin, message));
  }
}
