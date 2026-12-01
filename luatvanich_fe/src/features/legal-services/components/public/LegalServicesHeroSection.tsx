"use client";

import React from "react";
import Link from "next/link";
import { SERVICES_PAGE } from "@/constants/services.constants";

interface LegalServicesHeroSectionProps {
  lang: string;
}

export function LegalServicesHeroSection({ lang }: LegalServicesHeroSectionProps) {
  const isZh = lang === "zh-CN";
  const { hero } = SERVICES_PAGE;

  return (
    <section className="relative bg-[radial-gradient(800px_420px_at_85%_10%,rgba(194,154,69,0.2),transparent_60%),radial-gradient(600px_400px_at_0%_100%,rgba(163,23,30,0.3),transparent_60%),linear-gradient(135deg,#071530,#0f2a58_60%,#0b1d3f)] text-white overflow-hidden">
      {/* Chữ Hán rỗng nét watermark khổng lồ 服 */}
      <div
        className="absolute right-[30px] -bottom-[130px] font-chinese font-bold text-[260px] sm:text-[360px] lg:text-[480px] leading-none text-transparent select-none pointer-events-none z-0"
        style={{ WebkitTextStroke: "1px rgba(194,154,69,0.22)" }}
        aria-hidden="true"
      >
        {hero.hanziChar}
      </div>

      <div className="max-w-[1180px] mx-auto px-6 sm:px-10 relative z-10 pt-11 pb-16 lg:pb-[70px]">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2.5 flex-wrap text-[13px] text-vanich-mute-ice-soft mb-[34px] font-sans" aria-label="Breadcrumb">
          <Link href={`/${lang}`} className="hover:text-vanich-gold-light transition-colors">
            {isZh ? hero.breadcrumbHome.zh : hero.breadcrumbHome.vi}
          </Link>
          <span className="opacity-50">/</span>
          <b className="font-normal text-vanich-gold-light">
            {isZh ? hero.breadcrumbCurrent.zh : hero.breadcrumbCurrent.vi}
          </b>
        </nav>

        {/* Nội dung Banner */}
        <div className="max-w-[840px]">
          <div className="text-[12px] font-sans font-medium tracking-[3px] uppercase text-vanich-gold-light flex items-center">
            <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">{hero.eyebrowHanzi}</b>
            {isZh ? hero.breadcrumbCurrent.zh : hero.breadcrumbCurrent.vi}
          </div>

          <h1 className="font-royal font-bold text-[46px] sm:text-[64px] lg:text-[76px] leading-[1.08] text-white my-4 lg:my-5">
            {isZh ? hero.titlePrefix.zh : hero.titlePrefix.vi}
            <span className="text-vanich-gold-light italic font-medium">
              {isZh ? hero.titleHighlight.zh : hero.titleHighlight.vi}
            </span>
          </h1>

          <p className="text-vanich-mute-ice text-base sm:text-[18px] max-w-[640px] m-0 leading-relaxed font-sans">
            {isZh ? hero.description.zh : hero.description.vi}
          </p>
        </div>
      </div>
    </section>
  );
}
