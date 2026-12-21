'use client';

import React, { useState } from 'react';
import { ExternalLink, Save, Share2 } from 'lucide-react';
import { ModuleHeader, SaveToast, StatusBadge } from '@/components/admin/AdminFormControls';
import { useDemoStore } from '@/lib/demo-store';
import type { SiteSettings } from '@/types';

function SocialForm({
  initialLinks,
  onSave,
}: {
  initialLinks: SiteSettings['socialLinks'];
  onSave: (socialLinks: NonNullable<SiteSettings['socialLinks']>) => void;
}) {
  const [linkedin, setLinkedin] = useState(initialLinks?.linkedin ?? '');
  const [instagram, setInstagram] = useState(initialLinks?.instagram ?? '');
  const [facebook, setFacebook] = useState(initialLinks?.facebook ?? '');
  const [xUrl, setXUrl] = useState(initialLinks?.x ?? '');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSave({
      linkedin: linkedin.trim() || undefined,
      instagram: instagram.trim() || undefined,
      facebook: facebook.trim() || undefined,
      x: xUrl.trim() || undefined,
    });
  };

  const fields = [
    {
      id: 'social-linkedin',
      label: 'LinkedIn Company Page URL',
      value: linkedin,
      onChange: setLinkedin,
      placeholder: 'https://www.linkedin.com/company/shams-al-diyar-contracting',
    },
    {
      id: 'social-instagram',
      label: 'Instagram Profile URL',
      value: instagram,
      onChange: setInstagram,
      placeholder: 'https://www.instagram.com/shamsaldiyar.qa',
    },
    {
      id: 'social-facebook',
      label: 'Facebook Page URL',
      value: facebook,
      onChange: setFacebook,
      placeholder: 'https://www.facebook.com/shamsaldiyar.qa',
    },
    {
      id: 'social-x',
      label: 'X (Twitter) Profile URL',
      value: xUrl,
      onChange: setXUrl,
      placeholder: 'https://x.com/shamsaldiyarqa',
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="rounded-sm border border-[#DCE2E8] bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2 border-b border-[#F4F5F6] pb-3">
          <Share2 className="h-4 w-4 text-[#C49A35]" />
          <h2 className="text-base font-bold text-[#082840]">Official Social Profiles</h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {fields.map((field) => (
            <div key={field.id}>
              <label
                htmlFor={field.id}
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]"
              >
                {field.label}
              </label>
              <div className="flex items-center gap-2">
                <input
                  id={field.id}
                  type="url"
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 text-sm text-[#082840] placeholder:text-[#485563]/50 focus:border-[#082840] focus:outline-none"
                />
                {field.value.trim() ? (
                  <a
                    href={field.value.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Test ${field.label}`}
                    className="rounded-sm border border-[#DCE2E8] p-2 text-[#082840] hover:border-[#082840]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#061B2C]"
        >
          <Save className="h-4 w-4 text-[#C49A35]" />
          <span>Save Social Links</span>
        </button>
      </div>
    </form>
  );
}

export function SocialModule() {
  const { state, isHydrated, updateSiteSettings } = useDemoStore();
  const [toast, setToast] = useState<string | null>(null);

  const links = state.siteSettings.socialLinks;
  const configuredCount = [
    links?.linkedin ?? '',
    links?.instagram ?? '',
    links?.facebook ?? '',
    links?.x ?? '',
  ].filter((u) => u.trim()).length;

  const formKey = `${isHydrated ? 'hydrated' : 'init'}-${state.lastUpdatedAt}`;

  const handleSave = (socialLinks: NonNullable<SiteSettings['socialLinks']>) => {
    updateSiteSettings({ socialLinks });
    setToast('Social media profile URLs updated in DemoStore.');
    setTimeout(() => setToast(null), 4000);
  };

  const handleClearAll = () => {
    updateSiteSettings({ socialLinks: {} });
    setToast('Cleared all social media links (public pages show "To be confirmed by management").');
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <div>
      <ModuleHeader
        title="Social Media Settings"
        description="Configure official LinkedIn, Instagram, Facebook, and X URLs. Unset accounts are never fabricated on public pages."
        badge={
          <StatusBadge
            label={`${configuredCount}/4 Channels Configured`}
            tone={configuredCount > 0 ? 'green' : 'amber'}
          />
        }
        actions={
          configuredCount > 0 ? (
            <button
              type="button"
              onClick={handleClearAll}
              className="rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-xs font-semibold text-[#082840] hover:border-[#082840]"
            >
              Clear All Links
            </button>
          ) : undefined
        }
      />

      <SaveToast message={toast} />

      <SocialForm key={formKey} initialLinks={links} onSave={handleSave} />
    </div>
  );
}
