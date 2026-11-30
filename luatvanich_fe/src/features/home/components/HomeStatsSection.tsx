"use client";

import React, { useRef, useEffect } from "react";
import { useParams } from "next/navigation";
import { HOME_STATS } from "@/constants";
import type { StatItem } from "../types/home.types";

interface HomeStatsSectionProps {
  stats?: StatItem[];
}

export function HomeStatsSection({ stats = HOME_STATS }: HomeStatsSectionProps) {
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("stat-visible");
          } else {
            e.target.classList.remove("stat-visible");
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    itemRefs.current.forEach((el) => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 bg-vanich-paper-soft border-b border-vanich-line-warm">
      {stats.map((item, idx) => (
        <div
          key={idx}
          ref={(el) => { itemRefs.current[idx] = el; }}
          className="stat-reveal relative p-8 sm:p-10 border-r border-b lg:border-b-0 border-vanich-line-warm group transition-colors hover:bg-vanich-paper-hover"
        >
          <span
            className="absolute right-6 top-6 font-normal text-4xl sm:text-5xl text-vanich-gold-dim select-none"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            {item.hz}
          </span>
          <b className="block font-normal text-5xl sm:text-6xl text-vanich-navy leading-none tracking-tight"
             style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            {item.num}
          </b>
          <span className="block mt-3 text-vanich-mute text-xs sm:text-sm font-medium tracking-wide">
            {isZh && item.labelZh ? item.labelZh : item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
