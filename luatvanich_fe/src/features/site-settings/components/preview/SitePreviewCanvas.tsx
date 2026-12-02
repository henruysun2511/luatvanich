"use client";

import React, { useState } from "react";
import { Monitor, Tablet, Smartphone, Globe, ExternalLink, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  HeroSection,
  HomeStatsSection,
  CatalogueIntroSection,
  CatalogueHonorsSection,
  CatalogueLicensesSection,
  CatalogueTeamSection,
  CatalogueAdvantagesSection,
  CatalogueServicesSection,
  CatalogueNetworkSection,
  CatalogueWhyChooseSection,
  CatalogueContactSection,
} from "@/features/home";
import { MarqueeTicker } from "@/components/ui/marquee-ticker";
import {
  AboutHeroSection,
  AboutNameMeaningSection,
  AboutLowerSections,
} from "@/features/about";

export type PreviewDevice = "desktop" | "tablet" | "mobile";
export type PreviewPage = "home" | "about";

interface SitePreviewCanvasProps {
  previewPage: PreviewPage;
  onPageChange: (page: PreviewPage) => void;
  previewLang: "vi" | "zh-CN";
  onLangChange: (lang: "vi" | "zh-CN") => void;
}

export function SitePreviewCanvas({
  previewPage,
  onPageChange,
  previewLang,
  onLangChange,
}: SitePreviewCanvasProps) {
  const [device, setDevice] = useState<PreviewDevice>("desktop");
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="flex flex-col h-full bg-slate-100 border border-slate-200 rounded-xl overflow-hidden shadow-xs">
      {/* 1. Preview Top Control Bar */}
      <div className="px-4 py-2.5 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
        {/* Page Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => onPageChange("home")}
            className={cn(
              "px-3 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer",
              previewPage === "home"
                ? "bg-white text-vanich-navy-deep shadow-2xs font-bold"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            Trang chủ (Home)
          </button>
          <button
            type="button"
            onClick={() => onPageChange("about")}
            className={cn(
              "px-3 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer",
              previewPage === "about"
                ? "bg-white text-vanich-navy-deep shadow-2xs font-bold"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            Trang giới thiệu (About)
          </button>
        </div>

        {/* Device Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
          <button
            type="button"
            title="Desktop (100%)"
            onClick={() => setDevice("desktop")}
            className={cn(
              "p-1.5 rounded-md transition-all cursor-pointer",
              device === "desktop"
                ? "bg-white text-vanich-red-deep shadow-2xs"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            <Monitor className="size-4" />
          </button>
          <button
            type="button"
            title="Tablet (768px)"
            onClick={() => setDevice("tablet")}
            className={cn(
              "p-1.5 rounded-md transition-all cursor-pointer",
              device === "tablet"
                ? "bg-white text-vanich-red-deep shadow-2xs"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            <Tablet className="size-4" />
          </button>
          <button
            type="button"
            title="Mobile (375px)"
            onClick={() => setDevice("mobile")}
            className={cn(
              "p-1.5 rounded-md transition-all cursor-pointer",
              device === "mobile"
                ? "bg-white text-vanich-red-deep shadow-2xs"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            <Smartphone className="size-4" />
          </button>
        </div>

        {/* Language Switcher & Refresh */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => onLangChange("vi")}
              className={cn(
                "px-2 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer",
                previewLang === "vi"
                  ? "bg-white text-vanich-red-deep shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              🇻🇳 VI
            </button>
            <button
              type="button"
              onClick={() => onLangChange("zh-CN")}
              className={cn(
                "px-2 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer",
                previewLang === "zh-CN"
                  ? "bg-white text-vanich-red-deep shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              🇨🇳 ZH
            </button>
          </div>

          <button
            type="button"
            title="Tải lại bản xem trước"
            onClick={() => setRefreshKey((k) => k + 1)}
            className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
          >
            <RefreshCw className="size-4" />
          </button>

          <a
            href={previewPage === "about" ? `/${previewLang}/about` : `/${previewLang}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Mở trang thật ở tab mới"
            className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
          >
            <ExternalLink className="size-4" />
          </a>
        </div>
      </div>

      {/* 2. Interactive Scrollable Canvas */}
      <div
        id="preview-scroll-container"
        className="flex-1 overflow-y-auto p-4 flex justify-center bg-slate-200/60 scrollbar-thin"
      >
        <div
          key={refreshKey}
          className={cn(
            "bg-white shadow-xl transition-all duration-300 min-h-full flex flex-col pointer-events-auto",
            device === "desktop" && "w-full rounded-md",
            device === "tablet" && "w-[768px] rounded-xl border-4 border-slate-700",
            device === "mobile" && "w-[390px] rounded-2xl border-6 border-slate-800"
          )}
        >
          {/* Header */}
          <Header />

          {/* Body Content */}
          <main className="flex-1">
            {previewPage === "home" ? (
              <div className="relative font-sans text-slate-900 bg-white">
                <HeroSection />
                <MarqueeTicker />
                <HomeStatsSection />
                <CatalogueIntroSection />
                <CatalogueHonorsSection />
                <CatalogueLicensesSection />
                <CatalogueTeamSection />
                <CatalogueAdvantagesSection />
                <CatalogueServicesSection />
                <CatalogueNetworkSection />
                <CatalogueWhyChooseSection />
                <CatalogueContactSection />
              </div>
            ) : (
              <div className="relative font-sans text-slate-900 bg-white">
                <AboutHeroSection lang={previewLang} />
                <AboutNameMeaningSection lang={previewLang} />
                <AboutLowerSections lang={previewLang} />
              </div>
            )}
          </main>

          {/* Footer */}
          <Footer />
        </div>
      </div>
    </div>
  );
}
