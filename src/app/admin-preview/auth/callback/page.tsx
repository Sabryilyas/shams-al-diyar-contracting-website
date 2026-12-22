'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { BRAND_ASSETS, COMPANY_FACTS } from '@/lib/constants';
import {
  createBrowserSupabaseClient,
  exchangeCodeForSession,
  fetchPublicSupabaseConfig,
} from '@/lib/supabase-browser';

export default function AdminAuthCallbackPage() {
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying');
  const [message, setMessage] = useState('Completing Google sign-in and verifying staff access...');

  useEffect(() => {
    let cancelled = false;

    async function completeAuth() {
      try {
        const searchParams = new URLSearchParams(window.location.search);
        const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));

        const oauthError =
          searchParams.get('error_description') ||
          searchParams.get('error') ||
          hashParams.get('error_description') ||
          hashParams.get('error');

        if (oauthError) {
          throw new Error(oauthError);
        }

        const config = await fetchPublicSupabaseConfig();
        if (!config.isConfigured) {
          throw new Error(
            'Supabase client configuration is missing. Check SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.'
          );
        }

        let accessToken = hashParams.get('access_token') || '';
        const code = searchParams.get('code');

        if (!accessToken && code) {
          const { data, error } = await exchangeCodeForSession(config, code);
          if (data?.session?.access_token) {
            accessToken = data.session.access_token;
          } else {
            // Fallback in case detectSessionInUrl already processed the PKCE code
            const client = createBrowserSupabaseClient(config);
            const sessionRes = await client.auth.getSession();
            if (sessionRes.data.session?.access_token) {
              accessToken = sessionRes.data.session.access_token;
            } else if (error) {
              throw new Error(error.message || 'Failed to exchange OAuth authorization code.');
            }
          }
        }

        if (!accessToken) {
          const client = createBrowserSupabaseClient(config);
          const sessionRes = await client.auth.getSession();
          accessToken = sessionRes.data.session?.access_token ?? '';
        }

        if (!accessToken) {
          throw new Error(
            'No authorization code or access token was returned. Please try signing in again.'
          );
        }

        if (!cancelled) {
          setMessage('Establishing secure administrator session...');
        }

        const sessionResponse = await fetch('/api/auth/session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ accessToken }),
        });

        const payload = (await sessionResponse.json().catch(() => ({}))) as {
          authenticated?: boolean;
          error?: string;
        };

        if (!sessionResponse.ok || !payload.authenticated) {
          throw new Error(
            payload.error ||
              'Your Google account is not authorized to access the Shams Al Diyar Admin Console.'
          );
        }

        if (!cancelled) {
          setStatus('success');
          setMessage('Authenticated. Redirecting to Admin Console...');
          window.location.replace('/admin-preview');
        }
      } catch (err) {
        if (!cancelled) {
          setStatus('error');
          setMessage(
            err instanceof Error ? err.message : 'Unable to complete Google sign-in.'
          );
        }
      }
    }

    completeAuth();

    return () => {
      cancelled = true;
    };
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

        <div className="space-y-5 p-6 text-center">
          {status === 'verifying' ? (
            <div className="flex flex-col items-center gap-3 py-4">
              <Loader2 className="h-8 w-8 animate-spin text-[#082840]" />
              <p className="text-sm font-medium text-[#082840]">{message}</p>
            </div>
          ) : null}

          {status === 'success' ? (
            <div className="flex flex-col items-center gap-3 py-4">
              <CheckCircle2 className="h-8 w-8 text-emerald-700" />
              <p className="text-sm font-semibold text-[#082840]">{message}</p>
            </div>
          ) : null}

          {status === 'error' ? (
            <div className="space-y-4">
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-sm border border-rose-200 bg-rose-50 p-4 text-left text-xs text-rose-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
                <div className="space-y-1">
                  <p className="font-bold">Authorization Failed</p>
                  <p className="leading-relaxed">{message}</p>
                </div>
              </div>
              <Link
                href="/admin-preview/login"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#082840] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#061B2C]"
              >
                <ArrowLeft className="h-4 w-4 text-[#C49A35]" />
                <span>Back to Admin Login</span>
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
