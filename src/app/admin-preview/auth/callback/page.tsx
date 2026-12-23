'use client';

import React, { useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { BRAND_ASSETS, COMPANY_FACTS } from '@/lib/constants';

export default function LegacyAdminAuthCallbackPage() {
  useEffect(() => {
    const search = window.location.search || '';
    window.location.replace(`/auth/callback${search}`);
  }, []);

  return (
    <div
      dir="ltr"
      className="flex min-h-screen items-center justify-center bg-[#061B2C] px-4 py-10 text-white"
    >
      <div className="w-full max-w-md overflow-hidden rounded-sm border border-[#C49A35]/40 bg-white text-[#485563] shadow-2xl">
        <div className="border-b-2 border-[#C49A35] bg-[#082840] px-6 py-6 text-center text-white">
          <div className="mx-auto mb-3 h-14 w-14 overflow-hidden rounded-sm border border-[#C49A35]/60 bg-white p-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND_ASSETS.logo}
              alt={COMPANY_FACTS.nameEn}
              className="h-full w-full object-contain"
            />
          </div>
          <h1 className="text-lg font-bold text-white">{COMPANY_FACTS.nameEn}</h1>
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#C49A35]">
            Google Authentication Callback
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 p-8 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#082840]" />
          <p className="text-sm font-medium text-[#082840]">
            Forwarding to secure authentication callback...
          </p>
        </div>
      </div>
    </div>
  );
}
