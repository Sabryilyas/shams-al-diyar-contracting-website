import type { Metadata } from 'next';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export const metadata: Metadata = {
  title: 'Admin Dashboard Preview (Demo Mode) | Shams Al Diyar Contracting',
  description:
    'Frontend administration demonstration console for Shams Al Diyar Contracting. Data is stored locally in browser DemoStore.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPreviewPage() {
  return <AdminDashboard />;
}
