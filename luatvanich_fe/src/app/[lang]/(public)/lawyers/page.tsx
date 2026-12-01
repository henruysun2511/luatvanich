import React from "react";
import type { Metadata } from "next";
import {
  LawyersHeroSection,
  LawyersBookSection,
  LawyersFeaturedSection,
  LawyersDirectorySection,
  LawyersCtaSection,
} from "@/features/lawyers";
import { buildPageMetadata } from "@/features/seo/utils/metadata.util";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata({ lang, pageKey: "lawyers" });
}

export default async function LawyersPage({ params }: Props) {
  const { lang } = await params;
  return (
    <>
      <LawyersHeroSection lang={lang} />
      <LawyersBookSection lang={lang} />
      <LawyersFeaturedSection lang={lang} />
      <LawyersDirectorySection lang={lang} />
      <LawyersCtaSection lang={lang} />
    </>
  );
}
