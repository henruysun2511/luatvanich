"use client";

import React from "react";
import {
  HeroSection,
  HomeStatsSection,
  CatalogueIntroSection,
  CatalogueHonorsSection,
  CatalogueLicensesSection,
  CatalogueTeamSection,
  CatalogueAdvantagesSection,
  CatalogueServicesSection,
  CatalogueNetworkSection,
  CatalogueWhyChooseSection,
  CatalogueContactSection,
} from "@/features/home";
import { MarqueeTicker } from "@/components/ui/marquee-ticker";

export function HomePageContent() {
  return (
    <div className="relative font-sans text-slate-900 bg-white selection:bg-[#c29a45]/30">
      <HeroSection />
      <MarqueeTicker />
      <HomeStatsSection />
      <CatalogueIntroSection />
      <CatalogueHonorsSection />
      <CatalogueLicensesSection />
      <CatalogueTeamSection />
      <CatalogueAdvantagesSection />
      <CatalogueServicesSection />
      <CatalogueNetworkSection />
      <CatalogueWhyChooseSection />
      <CatalogueContactSection />
    </div>
  );
}
