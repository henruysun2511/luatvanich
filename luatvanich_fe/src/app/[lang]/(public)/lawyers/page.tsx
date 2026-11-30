import React from "react";
import {
  LawyersHeroSection,
  LawyersBookSection,
  LawyersFeaturedSection,
  LawyersDirectorySection,
} from "@/features/lawyers";

interface Props {
  params: Promise<{ lang: string }>;
}

export default async function LawyersPage({ params }: Props) {
  const { lang } = await params;
  return (
    <>
      <LawyersHeroSection lang={lang} />
      <LawyersBookSection lang={lang} />
      <LawyersFeaturedSection lang={lang} />
      <LawyersDirectorySection lang={lang} />
    </>
  );
}
