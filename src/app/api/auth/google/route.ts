import { NextResponse, type NextRequest } from 'next/server';
import { createResponseSupabaseClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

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

/**
 * Server-initiated Supabase Google OAuth (PKCE).
 *
 * `@supabase/ssr` generates the PKCE code verifier here and persists it as the
 * `sb-<ref>-auth-token-code-verifier` cookie through an HTTP `Set-Cookie` header on the
 * redirect to Google. The browser therefore always has the verifier before Google sends the
 * user back to `/auth/callback`, which removes every client-side race condition.
 */
export async function GET(request: NextRequest) {
  const origin = resolveRequestOrigin(request);
  const { supabase, applyCookies } = createResponseSupabaseClient(request);

  if (!supabase) {
    return redirectToLoginWithError(
      origin,
      'Supabase Google OAuth is not configured on the server.'
    );
  }

  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${origin}/auth/callback`,
        skipBrowserRedirect: true,
        queryParams: {
          access_type: 'offline',
          prompt: 'select_account',
        },
      },
    });

    if (error || !data?.url) {
      return applyCookies(
        redirectToLoginWithError(
          origin,
          error?.message || 'Unable to start Google authentication.'
        )
      );
    }

    const response = NextResponse.redirect(data.url, 302);
    response.headers.set('Cache-Control', 'no-store');
    return applyCookies(response);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to start Google authentication.';
    return redirectToLoginWithError(origin, message);
  }
}
