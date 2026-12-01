import React from "react";
import type { Metadata } from "next";
import { HomePageContent } from "@/features/home/components/HomePageContent";
import { buildPageMetadata } from "@/features/seo/utils/metadata.util";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata({ lang, pageKey: "home" });
}

export default function PublicHomePage() {
  return <HomePageContent />;
}
