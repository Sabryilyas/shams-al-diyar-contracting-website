import React from 'react';
import { ApproachSection } from '@/components/home/ApproachSection';
import { CareerCtaSection } from '@/components/home/CareerCtaSection';
import { CompanyIntroSection } from '@/components/home/CompanyIntroSection';
import { FeaturedProjectsSection } from '@/components/home/FeaturedProjectsSection';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { HeroSection } from '@/components/home/HeroSection';
import { IndustriesSection } from '@/components/home/IndustriesSection';
import { QualitySafetySection } from '@/components/home/QualitySafetySection';
import { ServicesOverviewSection } from '@/components/home/ServicesOverviewSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { WhyChooseSection } from '@/components/home/WhyChooseSection';
import type { Locale } from '@/types';

export interface HomeViewProps {
  locale: Locale;
}

export function HomeView({ locale }: HomeViewProps) {
  return (
    <>
      <HeroSection locale={locale} />
      <CompanyIntroSection locale={locale} />
      <ServicesOverviewSection locale={locale} />
      <WhyChooseSection locale={locale} />
      <FeaturedProjectsSection locale={locale} />
      <IndustriesSection locale={locale} />
      <QualitySafetySection locale={locale} />
      <ApproachSection locale={locale} />
      <CareerCtaSection locale={locale} />
      <TestimonialsSection locale={locale} />
      <FinalCtaSection locale={locale} />
    </>
  );
}
