'use client';

import React, { useState } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import {
  BilingualInputPair,
  ModuleHeader,
  SaveToast,
  StatusBadge,
} from '@/components/admin/AdminFormControls';
import { DEFAULT_SITE_SETTINGS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { SiteSettings } from '@/types';

function ContactForm({
  siteSettings,
  onSave,
}: {
  siteSettings: SiteSettings;
  onSave: (updates: Partial<SiteSettings>) => void;
}) {
  const [phone, setPhone] = useState(siteSettings.phone);
  const [whatsappUrl, setWhatsappUrl] = useState(siteSettings.whatsappUrl);
  const [email, setEmail] = useState(siteSettings.email);
  const [addressEn, setAddressEn] = useState(siteSettings.address.en);
  const [addressAr, setAddressAr] = useState(siteSettings.address.ar);
  const [cityEn, setCityEn] = useState(siteSettings.cityCountry.en);
  const [cityAr, setCityAr] = useState(siteSettings.cityCountry.ar);
  const [hoursEn, setHoursEn] = useState(siteSettings.workingHours?.en ?? '');
  const [hoursAr, setHoursAr] = useState(siteSettings.workingHours?.ar ?? '');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const hasHours = Boolean(hoursEn.trim() || hoursAr.trim());
    onSave({
      phone: phone.trim(),
      whatsappUrl: whatsappUrl.trim(),
      email: email.trim(),
      address: { en: addressEn.trim(), ar: addressAr.trim() },
      cityCountry: { en: cityEn.trim(), ar: cityAr.trim() },
      workingHours: hasHours ? { en: hoursEn.trim(), ar: hoursAr.trim() } : undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="rounded-sm border border-[#DCE2E8] bg-white p-5 sm:p-6">
        <h2 className="mb-4 border-b border-[#F4F5F6] pb-3 text-base font-bold text-[#082840]">
          Direct Communication Channels
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label
              htmlFor="contact-phone"
              className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]"
            >
              Phone Number *
            </label>
            <input
              id="contact-phone"
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 text-sm text-[#082840]"
            />
          </div>
          <div>
            <label
              htmlFor="contact-whatsapp"
              className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]"
            >
              WhatsApp URL *
            </label>
            <input
              id="contact-whatsapp"
              type="url"
              required
              value={whatsappUrl}
              onChange={(e) => setWhatsappUrl(e.target.value)}
              className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 text-sm text-[#082840]"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]"
            >
              Official Email *
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 text-sm text-[#082840]"
            />
          </div>
        </div>
      </section>

      <section className="space-y-5 rounded-sm border border-[#DCE2E8] bg-white p-5 sm:p-6">
        <h2 className="border-b border-[#F4F5F6] pb-3 text-base font-bold text-[#082840]">
          Office Address &amp; Working Hours (EN / AR)
        </h2>

        <BilingualInputPair
          label="Doha Office Address"
          enValue={addressEn}
          arValue={addressAr}
          onEnChange={setAddressEn}
          onArChange={setAddressAr}
          required
        />

        <BilingualInputPair
          label="City / Country"
          enValue={cityEn}
          arValue={cityAr}
          onEnChange={setCityEn}
          onArChange={setCityAr}
          required
        />

        <BilingualInputPair
          label="Working Hours (Optional)"
          helperText="Leave empty until confirmed by management"
          enValue={hoursEn}
          arValue={hoursAr}
          onEnChange={setHoursEn}
          onArChange={setHoursAr}
          enPlaceholder="e.g. Saturday – Thursday: 8:00 AM – 5:30 PM"
          arPlaceholder="مثال: السبت – الخميس: 8:00 صباحاً – 5:30 مساءً"
        />
      </section>

      <div className="flex justify-end">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#061B2C]"
        >
          <Save className="h-4 w-4 text-[#C49A35]" />
          <span>Save Contact Settings</span>
        </button>
      </div>
    </form>
  );
}

export function ContactModule() {
  const { state, isHydrated, updateSiteSettings } = useDemoStore();
  const [toast, setToast] = useState<string | null>(null);

  const formKey = `${isHydrated ? 'hydrated' : 'init'}-${state.lastUpdatedAt}`;

  const handleSave = (updates: Partial<SiteSettings>) => {
    updateSiteSettings(updates);
    setToast('Contact details & working hours saved to DemoStore.');
    setTimeout(() => setToast(null), 4000);
  };

  const handleRestoreOfficial = () => {
    updateSiteSettings({
      phone: DEFAULT_SITE_SETTINGS.phone,
      whatsappUrl: DEFAULT_SITE_SETTINGS.whatsappUrl,
      email: DEFAULT_SITE_SETTINGS.email,
      address: DEFAULT_SITE_SETTINGS.address,
      cityCountry: DEFAULT_SITE_SETTINGS.cityCountry,
      workingHours: undefined,
    });
    setToast('Restored official Doha office contact details.');
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <div>
      <ModuleHeader
        title="Contact Management"
        description="Manage phone, WhatsApp, email, Doha office address, and working hours (leave working hours blank to display 'To be confirmed by management')."
        badge={
          state.siteSettings.workingHours ? (
            <StatusBadge label="Working Hours Configured" tone="green" />
          ) : (
            <StatusBadge label="Working Hours: Pending Confirmation" tone="amber" />
          )
        }
        actions={
          <button
            type="button"
            onClick={handleRestoreOfficial}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-xs font-semibold text-[#082840] hover:border-[#082840]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restore Official Defaults</span>
          </button>
        }
      />

      <SaveToast message={toast} />

      <ContactForm key={formKey} siteSettings={state.siteSettings} onSave={handleSave} />
    </div>
  );
}
