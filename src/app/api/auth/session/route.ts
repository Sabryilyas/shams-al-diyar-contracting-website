import { NextRequest, NextResponse } from 'next/server';
import {
  authorizeAdminUser,
  clearAdminSessionCookie,
  getAuthenticatedAdmin,
  setAdminSessionCookie,
  verifyFallbackAdminCredentials,
  verifySupabaseAccessToken,
} from '@/lib/server/supabase-auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = await getAuthenticatedAdmin();
    return NextResponse.json(
      {
        authenticated: Boolean(user),
        user: user ?? null,
      },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to verify session.';
    return NextResponse.json(
      {
        authenticated: false,
        user: null,
        error: message,
      },
      {
        status: 500,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  }
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  try {
    const accessToken =
      typeof body.accessToken === 'string' ? body.accessToken.trim() : '';

    if (accessToken) {
      const verifiedUser = await verifySupabaseAccessToken(accessToken);
      if (!verifiedUser) {
        return NextResponse.json(
          { error: 'Invalid or expired Supabase authentication token.' },
          { status: 401, headers: { 'Cache-Control': 'no-store' } }
        );
      }

      const authResult = await authorizeAdminUser(verifiedUser);
      if (!authResult.authorized) {
        return NextResponse.json(
          { error: authResult.reason },
          { status: 403, headers: { 'Cache-Control': 'no-store' } }
        );
      }

      const res = NextResponse.json(
        { authenticated: true, user: authResult.session },
        { status: 200, headers: { 'Cache-Control': 'no-store' } }
      );
      return setAdminSessionCookie(res, authResult.session);
    }

    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (email && password) {
      const session = await verifyFallbackAdminCredentials(email, password);
      if (!session) {
        return NextResponse.json(
          { error: 'Invalid administrator credentials.' },
          { status: 401, headers: { 'Cache-Control': 'no-store' } }
        );
      }

      const res = NextResponse.json(
        { authenticated: true, user: session },
        { status: 200, headers: { 'Cache-Control': 'no-store' } }
      );
      return setAdminSessionCookie(res, session);
    }

    return NextResponse.json(
      { error: 'Provide either accessToken or email and password.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Authentication failed.';
    return NextResponse.json(
      { error: message },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json(
    { ok: true },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
  return clearAdminSessionCookie(res);
}
