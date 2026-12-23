import { createServerClient, type CookieOptions } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import type { NextRequest, NextResponse } from 'next/server';
import { getSupabasePublishableKey, getSupabaseUrl } from '@/lib/supabase/config';

export interface ResponseSupabaseClient {
  supabase: SupabaseClient | null;
  isConfigured: boolean;
  applyCookies: (response: NextResponse) => NextResponse;
}

export async function createServerSupabaseClient(): Promise<SupabaseClient | null> {
  const supabaseUrl = getSupabaseUrl();
  const publishableKey = getSupabasePublishableKey();
  if (!supabaseUrl || !publishableKey) {
    return null;
  }

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Called from a Server Component where setting response cookies is disallowed.
        }
      },
    },
  });
}

export function createResponseSupabaseClient(request: NextRequest): ResponseSupabaseClient {
  const supabaseUrl = getSupabaseUrl();
  const publishableKey = getSupabasePublishableKey();

  if (!supabaseUrl || !publishableKey) {
    return {
      supabase: null,
      isConfigured: false,
      applyCookies: (response: NextResponse) => response,
    };
  }

  const cookiesToSet: { name: string; value: string; options: CookieOptions }[] = [];
  const headersToSet: Record<string, string> = {};

  const supabase = createServerClient(supabaseUrl, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(incomingCookies, headers) {
        incomingCookies.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        cookiesToSet.push(...incomingCookies);
        if (headers) {
          Object.assign(headersToSet, headers);
        }
      },
    },
  });

  return {
    supabase,
    isConfigured: true,
    applyCookies(response: NextResponse): NextResponse {
      cookiesToSet.forEach(({ name, value, options }) => {
        response.cookies.set(name, value, options);
      });
      Object.entries(headersToSet).forEach(([key, value]) => {
        response.headers.set(key, value);
      });
      return response;
    },
  };
}
