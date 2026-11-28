"use client";

import React from "react";
import { useParams } from "next/navigation";
import { HOME_STATS } from "../constants/home.constants";
import type { StatItem } from "../types/home.types";

interface HomeStatsSectionProps {
  stats?: StatItem[];
}

export function HomeStatsSection({ stats = HOME_STATS }: HomeStatsSectionProps) {
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 bg-[#fcfaf6] border-b border-[#e8dfcf]">
      {stats.map((item, idx) => (
        <div
          key={idx}
          className="p-8 sm:p-10 border-r border-b lg:border-b-0 border-[#e8dfcf] [&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:border-r lg:last:border-r-0 relative group transition-colors duration-300 hover:bg-[#f6f2e8]"
        >
          {/* Chữ Hán chìm mờ góc trên bên phải */}
          <span className="absolute right-6 top-6 font-hanzi font-normal text-4xl sm:text-5xl text-[#c9b186] select-none pointer-events-none transition-transform duration-300 group-hover:scale-105">
            {item.hz}
          </span>

          {/* Con số Hoàng Gia phong cách Cormorant Garamond */}
          <b className="block font-royal font-normal text-5xl sm:text-6xl text-[#0b1d3f] leading-none tracking-tight">
            {item.num}
          </b>

          {/* Nhãn mô tả số liệu */}
          <span className="block mt-3 text-[#5b6174] text-xs sm:text-sm font-medium tracking-wide">
            {isZh && item.labelZh ? item.labelZh : item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
