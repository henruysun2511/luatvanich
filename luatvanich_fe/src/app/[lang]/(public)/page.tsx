"use client";

import React from "react";
import {
  HeroSection,
  HomeStatsSection,
  CatalogueIntroSection,
  CatalogueHonorsSection,
  CatalogueTeamSection,
  CatalogueAdvantagesSection,
  CatalogueServicesSection,
  CatalogueNetworkSection,
  CatalogueContactSection,
} from "@/features/home";
import { MarqueeTicker } from "@/components/ui/marquee-ticker";

export default function PublicHomePage() {
  return (
    <div className="relative font-sans text-slate-900 bg-white selection:bg-[#c29a45]/30">
      {/* Hero Banner chính Tòa tháp Trụ sở Cửu Châu Quốc Tế */}
      <HeroSection />

      {/* Dải Ticker thuật ngữ vô tận */}
      <MarqueeTicker />

      {/* Dãy con số thống kê Hoàng gia (.nums) */}
      <HomeStatsSection />

      {/* Section 01: Giới thiệu 简介 (#gioithieu) */}
      <CatalogueIntroSection />

      {/* Section 02: Danh hiệu & Chứng chỉ 荣誉资质 (#nentang) */}
      <CatalogueHonorsSection />

      {/* Section 03: Đội ngũ 核心团队 (#doingu) */}
      <CatalogueTeamSection />

      {/* Section 04: Lợi thế 核心优势 (#uuthe) */}
      <CatalogueAdvantagesSection />

      {/* Section 05: Dịch vụ 业务版图 (#dichvu) */}
      <CatalogueServicesSection />

      {/* Section 06: Mạng lưới 跨境服务网络 (#mangluoi) */}
      <CatalogueNetworkSection />

      {/* Section 07: Liên hệ 联系我们 (#lienhe) & Dialog đặt lịch tư vấn */}
      <CatalogueContactSection />
    </div>
  );
}
