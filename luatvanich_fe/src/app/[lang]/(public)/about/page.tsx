import React from "react";
import {
  AboutHeroSection,
  AboutNameMeaningSection,
  AboutLowerSections,
} from "@/features/about";

interface Props {
  params: Promise<{ lang: string }>;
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
