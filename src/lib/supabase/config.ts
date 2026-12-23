export interface PublicSupabaseConfig {
  supabaseUrl: string;
  publishableKey: string;
  isConfigured: boolean;
}

function deriveSupabaseUrlFromDatabaseUrl(): string {
  const dbUrl =
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.DB_URL?.trim() ||
    '';
  if (!dbUrl) return '';
  const match = dbUrl.match(/db\.([a-z0-9-]+)\.supabase\.co/i);
  if (!match?.[1]) return '';
  return `https://${match[1]}.supabase.co`;
}

export function getSupabaseUrl(): string {
  const explicit =
    process.env.SUPABASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    '';
  const raw = explicit || deriveSupabaseUrlFromDatabaseUrl();
  return raw.replace(/\/+$/, '');
}

export function getSupabasePublishableKey(): string {
  return (
    process.env.SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.SUPABASE_ANON_KEY?.trim() ||
    ''
  );
}

export function getPublicSupabaseConfig(): PublicSupabaseConfig {
  const supabaseUrl = getSupabaseUrl();
  const publishableKey = getSupabasePublishableKey();
  return {
    supabaseUrl,
    publishableKey,
    isConfigured: Boolean(supabaseUrl && publishableKey),
  };
}
