import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

type RootSearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function RootPage({ searchParams }: { searchParams: RootSearchParams }) {
  const params = await searchParams;

  // If Supabase falls back to the Site URL, forward OAuth results to the callback route.
  if (params.code !== undefined || params.error !== undefined || params.error_description !== undefined) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (Array.isArray(value)) {
        value.forEach((item) => query.append(key, item));
      } else if (value !== undefined) {
        query.append(key, value);
      }
    }
    redirect(`/auth/callback?${query.toString()}`);
  }

  redirect('/en');
}
