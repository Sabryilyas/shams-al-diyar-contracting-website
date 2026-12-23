import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { getSupabasePublishableKey, getSupabaseUrl } from '@/lib/supabase/config';

export async function proxy(request: NextRequest) {
  // The OAuth start/callback routes manage the PKCE code-verifier cookie themselves.
  // Never touch the request/response here, so the verifier cookie is never altered mid-flow.
  const { pathname } = request.nextUrl;
  if (
    pathname === '/auth/callback' ||
    pathname.startsWith('/auth/callback/') ||
    pathname === '/api/auth/google' ||
    pathname.startsWith('/api/auth/google/')
  ) {
    return NextResponse.next();
  }

  let response = NextResponse.next({
    request,
  });

  const supabaseUrl = getSupabaseUrl();
  const publishableKey = getSupabasePublishableKey();

  if (!supabaseUrl || !publishableKey) {
    return response;
  }

  const supabase = createServerClient(supabaseUrl, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });

        response = NextResponse.next({
          request,
        });

        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });

        if (headers) {
          Object.entries(headers).forEach(([key, value]) => {
            response.headers.set(key, value);
          });
        }
      },
    },
  });

  // Refresh the Supabase SSR session cookies when needed.
  await supabase.auth.getUser();

  return response;
}

export const config = {
  matcher: [
    '/admin-preview/:path*',
    '/auth/:path*',
    '/api/auth/:path*',
    '/api/admin/:path*',
    '/not-authorized',
  ],
};
