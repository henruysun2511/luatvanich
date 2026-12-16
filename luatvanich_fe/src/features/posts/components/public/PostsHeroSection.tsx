"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Phone } from "lucide-react";
import { POSTS_PAGE } from "@/constants/posts.constants";
import { useSiteSetting } from "@/features/site-settings/context/SiteSettingsContext";

interface PostsHeroSectionProps {
  lang: string;
}

export function PostsHeroSection({ lang }: PostsHeroSectionProps) {
  const isZh = lang === "zh-CN" || lang === "zh";
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { hero } = POSTS_PAGE;
  const { contact } = useSiteSetting("site_info");
  const hotline = contact.hanoiHotlines[1] ?? contact.hanoiHotlines[0];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    const targetUrl = q ? `/${lang}/posts?q=${encodeURIComponent(q)}` : `/${lang}/posts`;
    router.push(targetUrl);
    const el = document.getElementById("danh-sach-bai-viet");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative bg-[radial-gradient(800px_420px_at_85%_10%,rgba(194,154,69,0.2),transparent_60%),radial-gradient(600px_400px_at_0%_100%,rgba(163,23,30,0.3),transparent_60%),linear-gradient(135deg,#071530,#0f2a58_60%,#0b1d3f)] text-white overflow-hidden">
      {/* Chữ Hán rỗng nét watermark khổng lồ 文 */}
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
          <Link href={`/${lang}/posts`} className="hover:text-vanich-gold-light transition-colors">
            {isZh ? hero.breadcrumbHandbook.zh : hero.breadcrumbHandbook.vi}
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

          <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6 text-sm sm:text-base font-sans text-vanich-gold-light">
            {hotline && (
              <a
                href={hotline.href}
                aria-label={`${isZh ? "致电" : "Gọi"} ${hotline.label}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-sm hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vanich-gold-light"
              >
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <span>{hotline.label}</span>
              </a>
            )}
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                aria-label={`${isZh ? "发送邮件至" : "Gửi email tới"} ${contact.email}`}
                className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vanich-gold-light"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span className="break-all">{contact.email}</span>
              </a>
            )}
          </div>

          {/* Ô tìm kiếm bài viết (.sr) */}
          <form className="flex max-w-[560px] mt-[30px]" role="search" onSubmit={handleSearchSubmit}>
            <input
              id="qi"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isZh ? hero.searchPlaceholder.zh : hero.searchPlaceholder.vi}
              aria-label={isZh ? hero.searchPlaceholder.zh : hero.searchPlaceholder.vi}
              className="min-w-0 flex-1 px-5 py-4 border-0 text-[15px] font-sans bg-white text-vanich-ink placeholder-vanich-mute-ice-dim focus:outline-none"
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
