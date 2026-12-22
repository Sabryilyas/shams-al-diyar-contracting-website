import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { getAdminOverviewData } from '@/lib/server/db';
import { getAuthenticatedAdmin } from '@/lib/server/supabase-auth';
import type { AdminOverviewData } from '@/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Control Center | Shams Al Diyar Contracting',
  description:
    'Authenticated production administration console for Shams Al Diyar Contracting.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPreviewPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    redirect('/admin-preview/login');
  }

  let initialData: AdminOverviewData | null = null;
  try {
    initialData = await getAdminOverviewData();
  } catch (err) {
    console.warn(
      '[admin-preview] Failed to preload admin overview on server:',
      err instanceof Error ? err.message : String(err)
    );
  }

  return <AdminDashboard initialAdmin={admin} initialData={initialData} />;
}
