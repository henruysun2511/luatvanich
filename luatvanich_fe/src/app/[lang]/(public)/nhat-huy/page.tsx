import React from "react";
import type { Metadata } from "next";
import { NhatHuyPortfolioView } from "@/features/dev-credit";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isZh = lang === "zh-CN" || lang === "zh";

  return {
    title: isZh
      ? "Nhật Huy (Yichen) – 全栈开发实习生"
      : "Nhật Huy (Yichen) – Fullstack Developer Intern",
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function HiddenDevCreditPage({ params }: Props) {
  const { lang } = await params;
  return <NhatHuyPortfolioView lang={lang} />;
}
