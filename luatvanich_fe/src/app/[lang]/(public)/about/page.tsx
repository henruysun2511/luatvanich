import React from "react";
import type { Metadata } from "next";
import {
  AboutHeroSection,
  AboutNameMeaningSection,
  AboutLowerSections,
} from "@/features/about";
import { buildPageMetadata } from "@/features/seo/utils/metadata.util";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata({ lang, pageKey: "about" });
}

export default async function AboutPage({ params }: Props) {
  const { lang } = await params;
  return (
    <>
      <AboutHeroSection lang={lang} />
      <AboutNameMeaningSection lang={lang} />
      <AboutLowerSections lang={lang} />
    </>
  );
}
