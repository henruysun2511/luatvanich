import React from "react";
import type { Metadata } from "next";
import {
  LegalServicesHeroSection,
  LegalServicesDirectorySection,
} from "@/features/legal-services";
import { buildPageMetadata } from "@/features/seo/utils/metadata.util";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata({ lang, pageKey: "legal-services" });
}

export default async function LegalServicesPage({ params }: Props) {
  const { lang } = await params;
  return (
    <>
      <LegalServicesHeroSection lang={lang} />
      <LegalServicesDirectorySection lang={lang} />
    </>
  );
}
