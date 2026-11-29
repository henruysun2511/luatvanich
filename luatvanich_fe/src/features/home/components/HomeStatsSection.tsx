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
    <div className="nums">
      {stats.map((item, idx) => (
        <div key={idx}>
          <i>{item.hz}</i>
          <b>{item.num}</b>
          <span>{isZh && item.labelZh ? item.labelZh : item.label}</span>
        </div>
      ))}
    </div>
  );
}
