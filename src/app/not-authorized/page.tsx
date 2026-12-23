import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, LogIn, ShieldAlert } from 'lucide-react';
import { BRAND_ASSETS, COMPANY_FACTS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Access Not Authorized | Shams Al Diyar Contracting',
  description: 'This Google account is not authorized to access the Shams Al Diyar admin portal.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function NotAuthorizedPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const params = await searchParams;
  const reason = params?.reason?.trim();

  return (
    <div
      dir="ltr"
      className="flex min-h-screen flex-col justify-between bg-[#061B2C] px-4 py-8 text-white sm:px-6"
    >
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <Link
          href="/en"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 transition-colors hover:text-[#C49A35]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Website</span>
        </Link>
        <span className="rounded-sm border border-[#C49A35]/40 bg-[#082840] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C49A35]">
          Access Restricted
        </span>
      </div>

      <main className="mx-auto my-8 w-full max-w-md">
        <div className="overflow-hidden rounded-sm border border-[#C49A35]/40 bg-white text-[#485563] shadow-2xl">
          <div className="border-b-2 border-[#C49A35] bg-[#082840] px-6 py-7 text-center text-white">
            <div className="mx-auto mb-4 h-16 w-16 overflow-hidden rounded-sm border-2 border-[#C49A35]/60 bg-white p-1 shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={BRAND_ASSETS.logo}
                alt={COMPANY_FACTS.nameEn}
                className="h-full w-full object-contain"
              />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              {COMPANY_FACTS.nameEn}
            </h1>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-[#C49A35]">
              Staff Authorization Required
            </p>
          </div>

          <div className="space-y-5 p-6 sm:p-7">
            <div
              role="alert"
              className="flex items-start gap-3 rounded-sm border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950"
            >
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#C49A35]" />
              <div className="space-y-1.5">
                <p className="font-bold text-[#082840]">Google Account Not Authorized</p>
                <p className="leading-relaxed text-[#485563]">
                  {reason ||
                    'Your Google account is not on the authorized Shams Al Diyar staff list. Please sign in with an approved company account or contact an administrator.'}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                href="/admin-preview/login"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#082840] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#061B2C]"
              >
                <LogIn className="h-4 w-4 text-[#C49A35]" />
                <span>Try Another Google Account</span>
              </Link>
              <Link
                href="/en"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#082840] transition-colors hover:border-[#082840]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Return to Public Website</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-md text-center text-xs text-white/60">
        <p>
          {COMPANY_FACTS.nameEn} • {COMPANY_FACTS.cityCountryEn}
        </p>
      </footer>
    </div>
  );
}
