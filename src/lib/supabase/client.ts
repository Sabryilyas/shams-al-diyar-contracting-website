import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';

export interface PublicSupabaseConfig {
  supabaseUrl: string;
  publishableKey: string;
  isConfigured: boolean;
}

let cachedClientKey = '';
let cachedClient: SupabaseClient | null = null;

function readEnvPublicConfig(): PublicSupabaseConfig {
  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').trim().replace(/\/+$/, '');
  const publishableKey = (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    ''
  ).trim();

  return {
    supabaseUrl,
    publishableKey,
    isConfigured: Boolean(supabaseUrl && publishableKey),
  };
}

/**
 * Fetches public Supabase URL and publishable key from `/api/auth/config`
 * (falling back to NEXT_PUBLIC_* env variables if already embedded).
 */
export async function fetchPublicSupabaseConfig(): Promise<PublicSupabaseConfig> {
  const envConfig = readEnvPublicConfig();
  if (envConfig.isConfigured) {
    return envConfig;
  }

  try {
    const res = await fetch('/api/auth/config', { cache: 'no-store' });
    if (!res.ok) {
      return envConfig;
    }
    const json = (await res.json()) as Partial<PublicSupabaseConfig>;
    const supabaseUrl = (json.supabaseUrl ?? '').trim().replace(/\/+$/, '');
    const publishableKey = (json.publishableKey ?? '').trim();
    return {
      supabaseUrl,
      publishableKey,
      isConfigured: Boolean(json.isConfigured && supabaseUrl && publishableKey),
    };
  } catch {
    return envConfig;
  }
}

export function createBrowserSupabaseClient(config: {
  supabaseUrl: string;
  publishableKey: string;
}): SupabaseClient {
  const supabaseUrl = config.supabaseUrl.trim().replace(/\/+$/, '');
  const publishableKey = config.publishableKey.trim();

  if (!supabaseUrl || !publishableKey) {
    throw new Error('Supabase URL and publishable key are required.');
  }

  const key = `${supabaseUrl}::${publishableKey}`;
  if (cachedClient && cachedClientKey === key) {
    return cachedClient;
  }

  cachedClientKey = key;
  cachedClient = createBrowserClient(supabaseUrl, publishableKey);

  return cachedClient;
}

export async function signInWithGoogleOAuth(
  config: { supabaseUrl: string; publishableKey: string },
  redirectTo?: string
) {
  const client = createBrowserSupabaseClient(config);
  const resolvedRedirect =
    redirectTo ??
    (typeof window !== 'undefined' ? `${window.location.origin}/auth/callback` : undefined);

  return client.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: resolvedRedirect,
      queryParams: {
        access_type: 'offline',
        prompt: 'select_account',
      },
    },
  });
}

export async function signOutBrowserSupabaseClient(): Promise<void> {
  try {
    const cfg = await fetchPublicSupabaseConfig();
    if (!cfg.isConfigured) {
      return;
    }
    const client = createBrowserSupabaseClient(cfg);
    await client.auth.signOut();
  } catch {
    // Best-effort browser sign-out; server session cookie is still cleared.
  }
}
