import React from 'react';
import type { Metadata } from 'next';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import { BRAND_ASSETS, DEFAULT_SEO_SETTINGS } from '@/lib/constants';
import { DemoStoreProvider } from '@/lib/demo-store';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(DEFAULT_SEO_SETTINGS.canonicalBaseUrl),
  title: DEFAULT_SEO_SETTINGS.defaultTitle.en,
  description: DEFAULT_SEO_SETTINGS.defaultDescription.en,
  icons: {
    icon: BRAND_ASSETS.logo,
    shortcut: BRAND_ASSETS.logo,
    apple: BRAND_ASSETS.logo,
  },
};

const fontVariablesStyle = {
  '--font-sans': '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif',
  '--font-arabic': '"IBM Plex Sans Arabic", "Noto Sans Arabic", Tahoma, Arial, sans-serif',
} as React.CSSProperties;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" style={fontVariablesStyle}>
      <body className="min-h-screen bg-white text-[#485563] antialiased">
        <DemoStoreProvider>{children}</DemoStoreProvider>
      </body>
    </html>
  );
}
