import React from "react";
import type { Metadata } from "next";
import "@/features/offices/components/public/vanich-offices.css";
import {
  OfficesHeroSection,
  OfficesMetricsSection,
  OfficesMainSection,
  OfficesCtaSection,
} from "@/features/offices";
import { buildPageMetadata } from "@/features/seo/utils/metadata.util";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata({ lang, pageKey: "offices" });
}

export default async function OfficesPage({ params }: Props) {
  const { lang } = await params;

  return (
    <div className="vp-page">
      <OfficesHeroSection lang={lang} />
      <OfficesMetricsSection lang={lang} />
      <OfficesMainSection lang={lang} />
      <OfficesCtaSection lang={lang} />
    </div>
  );
}
