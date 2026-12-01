"use client";

import React from "react";
import Link from "next/link";
import { LAWYERS_PAGE } from "@/constants/lawyers.constants";

interface LawyersHeroSectionProps {
  lang: string;
}

export function LawyersHeroSection({ lang }: LawyersHeroSectionProps) {
  const isZh = lang === "zh-CN";
  const { hero } = LAWYERS_PAGE;

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const keyword = new FormData(e.currentTarget).get("q");
    const query = typeof keyword === "string" ? keyword : "";

    // Đồng bộ từ khóa sang bộ lọc của danh sách luật sư
    window.dispatchEvent(new CustomEvent("lawyer-search", { detail: query }));

    // Cuộn xuống khu vực danh sách luật sư
    const target = document.getElementById("danh-sach-luat-su");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative bg-[radial-gradient(800px_420px_at_85%_10%,rgba(194,154,69,0.2),transparent_60%),radial-gradient(600px_400px_at_0%_100%,rgba(163,23,30,0.3),transparent_60%),linear-gradient(135deg,#071530,#0f2a58_60%,#0b1d3f)] text-white overflow-hidden">
      {/* Chữ Hán rỗng nét watermark khổng lồ 团 */}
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
          <Link href={`/${lang}/about`} className="hover:text-vanich-gold-light transition-colors">
            {isZh ? hero.breadcrumbAbout.zh : hero.breadcrumbAbout.vi}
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
            {isZh ? hero.eyebrowLabel.zh : hero.eyebrowLabel.vi}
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

          {/* Ô tìm kiếm luật sư (.sr) */}
          <form
            action="#danh-sach-luat-su"
            className="flex max-w-[560px] mt-[30px]"
            role="search"
            onSubmit={handleSearchSubmit}
          >
            <input
              id="qi"
              name="q"
              type="text"
              placeholder={isZh ? hero.searchPlaceholder.zh : hero.searchPlaceholder.vi}
              aria-label={isZh ? hero.searchPlaceholder.zh : hero.searchPlaceholder.vi}
              className="flex-1 px-5 py-4 border-0 text-[15px] font-sans bg-white text-vanich-ink placeholder-vanich-mute-ice-dim focus:outline-none"
            />
            <button
              type="submit"
              className="bg-vanich-red hover:bg-vanich-red-bright text-white px-7 font-sans font-semibold text-[13px] tracking-[1.5px] uppercase cursor-pointer transition-colors"
            >
              {isZh ? hero.searchButton.zh : hero.searchButton.vi}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
