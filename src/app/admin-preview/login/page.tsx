'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  KeyRound,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import { BRAND_ASSETS, COMPANY_FACTS } from '@/lib/constants';
import {
  fetchPublicSupabaseConfig,
  signInWithGoogleOAuth,
  type PublicSupabaseConfig,
} from '@/lib/supabase-browser';

function GoogleColorIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function AdminLoginPage() {
  const [supabaseConfig, setSupabaseConfig] = useState<PublicSupabaseConfig | null>(null);
  const [loadingConfig, setLoadingConfig] = useState(true);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showCredentials, setShowCredentials] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [credLoading, setCredLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const oauthInFlightRef = useRef(false);

  useEffect(() => {
    let mounted = true;
    const params = new URLSearchParams(window.location.search);
    const queryError = params.get('error_description') || params.get('error');

    fetchPublicSupabaseConfig()
      .then((cfg) => {
        if (mounted) {
          if (queryError) {
            setError(queryError);
          }
          setSupabaseConfig(cfg);
          setLoadingConfig(false);
        }
      })
      .catch(() => {
        if (mounted) {
          if (queryError) {
            setError(queryError);
          }
          setSupabaseConfig({ supabaseUrl: '', publishableKey: '', isConfigured: false });
          setLoadingConfig(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const handleGoogleSignIn = async () => {
    if (oauthInFlightRef.current) {
      return;
    }
    oauthInFlightRef.current = true;
    setError(null);
    setGoogleLoading(true);
    try {
      const cfg = supabaseConfig ?? (await fetchPublicSupabaseConfig());
      if (!cfg.isConfigured) {
        setError(
          'Google Sign-In is not configured. Ensure SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY are set in environment variables.'
        );
        setGoogleLoading(false);
        oauthInFlightRef.current = false;
        return;
      }

      const callbackUrl = `${window.location.origin}/auth/callback`;
      const { error: oauthError } = await signInWithGoogleOAuth(cfg, callbackUrl);
      if (oauthError) {
        setError(oauthError.message || 'Unable to start Google authentication.');
        setGoogleLoading(false);
        oauthInFlightRef.current = false;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start Google authentication.');
      setGoogleLoading(false);
      oauthInFlightRef.current = false;
    }
  };

  const handleCredentialsSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setCredLoading(true);
    try {
      const res = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        authenticated?: boolean;
        error?: string;
      };
      if (!res.ok || !json.authenticated) {
        setError(json.error || 'Invalid administrator email or password.');
        setCredLoading(false);
        return;
      }
      window.location.replace('/admin-preview');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication request failed.');
      setCredLoading(false);
    }
  };

  const isGoogleReady = Boolean(supabaseConfig?.isConfigured);

  return (
    <div
      dir="ltr"
      className="flex min-h-screen flex-col justify-between bg-[#061B2C] px-4 py-8 text-white sm:px-6"
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <Link
          href="/en"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 transition-colors hover:text-[#C49A35]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Website</span>
        </Link>
        <span className="rounded-sm border border-[#C49A35]/40 bg-[#082840] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C49A35]">
          Admin Portal
        </span>
      </div>

      {/* Main Card */}
      <main className="mx-auto my-8 w-full max-w-md">
        <div className="overflow-hidden rounded-sm border border-[#C49A35]/35 bg-white text-[#485563] shadow-2xl">
          {/* Navy Header */}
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
              Control Center Sign In
            </p>
          </div>

          {/* Body */}
          <div className="space-y-5 p-6 sm:p-7">
            <div className="flex items-start gap-2.5 rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] p-3 text-xs text-[#082840]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" />
              <p className="leading-relaxed">
                Authorized Shams Al Diyar staff only. Sign in with your approved Google Workspace
                account to manage services, projects, vacancies, and client submissions.
              </p>
            </div>

            {error ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-sm border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
                <div className="space-y-1">
                  <p className="font-bold">Sign-In Error</p>
                  <p className="leading-relaxed">{error}</p>
                </div>
              </div>
            ) : null}

            {!loadingConfig && !isGoogleReady ? (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-sm border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <p className="font-bold">Supabase Google OAuth Not Configured</p>
                  <p className="mt-0.5 leading-relaxed">
                    Set <code className="rounded bg-amber-100 px-1">SUPABASE_URL</code> and{' '}
                    <code className="rounded bg-amber-100 px-1">SUPABASE_PUBLISHABLE_KEY</code> in
                    your environment variables to enable Google Sign-In.
                  </p>
                </div>
              </div>
            ) : null}

            {/* Primary Google OAuth Button */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loadingConfig || googleLoading || credLoading || !isGoogleReady}
              className="flex w-full items-center justify-center gap-3 rounded-sm border border-[#DCE2E8] bg-white px-4 py-3 text-sm font-semibold text-[#082840] shadow-sm transition-all hover:border-[#082840] hover:bg-[#F4F5F6] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {googleLoading ? (
                <Loader2 className="h-5 w-5 animate-spin text-[#082840]" />
              ) : (
                <GoogleColorIcon />
              )}
              <span>
                {loadingConfig
                  ? 'Checking Authentication Config...'
                  : googleLoading
                    ? 'Redirecting to Google...'
                    : 'Continue with Google'}
              </span>
            </button>

            {/* Optional Secondary Credentials Fallback */}
            <div className="border-t border-[#DCE2E8] pt-4">
              <button
                type="button"
                onClick={() => setShowCredentials((prev) => !prev)}
                aria-expanded={showCredentials}
                className="flex w-full items-center justify-between text-xs font-semibold text-[#485563] transition-colors hover:text-[#082840]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <KeyRound className="h-3.5 w-3.5 text-[#C49A35]" />
                  <span>Admin Email &amp; Password Fallback</span>
                </span>
                {showCredentials ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>

              {showCredentials ? (
                <form onSubmit={handleCredentialsSubmit} className="mt-4 space-y-3.5">
                  <div>
                    <label
                      htmlFor="admin-email"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]"
                    >
                      Admin Email
                    </label>
                    <input
                      id="admin-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@shamsaldiyar.qa"
                      className="w-full rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-sm text-[#082840] focus:border-[#082840] focus:outline-none focus:ring-2 focus:ring-[#C49A35]/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-password"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]"
                    >
                      Password
                    </label>
                    <input
                      id="admin-password"
                      type="password"
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter fallback admin password"
                      className="w-full rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-sm text-[#082840] focus:border-[#082840] focus:outline-none focus:ring-2 focus:ring-[#C49A35]/30"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={credLoading || googleLoading}
                    className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#082840] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#061B2C] disabled:opacity-60"
                  >
                    {credLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    <span>{credLoading ? 'Signing In...' : 'Sign In with Credentials'}</span>
                  </button>
                </form>
              ) : null}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mx-auto w-full max-w-md text-center text-xs text-white/60">
        <p>
          {COMPANY_FACTS.nameEn} • {COMPANY_FACTS.cityCountryEn}
        </p>
      </footer>
    </div>
  );
}
