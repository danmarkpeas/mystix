import React from 'react';
import { Hero3DScene } from '../components/hero/Hero3DScene';
import { GuaranteeCard } from '../components/ui/MystixPrimitives';
import {
  HowItWorksTimelineSection,
  FirstDropLimitedSection,
  EligibleCatalogShowcaseSection,
  FAQAccordionSection,
} from '../components/sections/MystixCoreSections';

export const MystixHomePage: React.FC = () => {
  return (
    <div>
      {/* Above-The-Fold Cinematic 3D Hero & Floating Product Showcase */}
      <Hero3DScene />

      {/* Prominent Product Value Guarantee Banner */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GuaranteeCard />
      </section>

      {/* Eligible Product Catalog & Product Honesty Segregation */}
      <EligibleCatalogShowcaseSection />

      {/* 5-Step Animated How It Works Timeline */}
      <HowItWorksTimelineSection />

      {/* Drop 001 — The First 500 Boxes + Waitlist Registration */}
      <FirstDropLimitedSection />

      {/* Top FAQs Preview */}
      <FAQAccordionSection limit={8} />
    </div>
  );
};
