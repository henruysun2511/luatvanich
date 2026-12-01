"use client";

import React from "react";
import type { PublicOfficeItem } from "../../types/offices.types";
import { OFFICES_PAGE } from "@/constants/offices.constants";

interface OfficesFilterBarProps {
  lang: string;
  selectedCountry: "all" | "vn" | "cn";
  onSelectCountry: (c: "all" | "vn" | "cn") => void;
  offices: PublicOfficeItem[];
  activeOfficeId?: string;
}

export function OfficesFilterBar({
  lang,
  selectedCountry,
  onSelectCountry,
  offices,
  activeOfficeId,
}: OfficesFilterBarProps) {
  const isZh = lang === "zh-CN";

  const countries = [
    { id: "all" as const, label: isZh ? OFFICES_PAGE.filter.all.zh : OFFICES_PAGE.filter.all.vi },
    { id: "vn" as const, label: isZh ? OFFICES_PAGE.filter.vn.zh : OFFICES_PAGE.filter.vn.vi },
    { id: "cn" as const, label: isZh ? OFFICES_PAGE.filter.cn.zh : OFFICES_PAGE.filter.cn.vi },
  ];

  const handleScrollToOffice = (code: string) => {
    const el = document.getElementById(`o-${code}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getCityName = (code: string) => {
    const c = (code || "").toLowerCase();
    if (c.includes("hanoi") || c.includes("hn")) return isZh ? "河内" : "Hà Nội";
    if (c.includes("chongzuo") || c.includes("sungta")) return isZh ? "崇左" : "Sùng Tả";
    if (c.includes("nanning") || c.includes("namninh")) return isZh ? "南宁" : "Nam Ninh";
    if (c.includes("bacninh") || c.includes("bn")) return isZh ? "北宁" : "Bắc Ninh";
    if (c.includes("beijing") || c.includes("backinh")) return isZh ? "北京" : "Bắc Kinh";
    return isZh ? "办事处" : "Văn phòng";
  };

  return (
    <nav className="of-sn" aria-label={isZh ? "选择办公室" : "Chọn văn phòng"}>
      <div className="w">
        <div className="of-ch" role="group" aria-label="Lọc theo quốc gia">
          {countries.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={selectedCountry === c.id}
              onClick={() => onSelectCountry(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="of-pills">
          {offices.map((of) => {
            const isTarget = activeOfficeId === of.id;
            return (
              <button
                key={of.id}
                type="button"
                className={isTarget ? "on" : ""}
                onClick={() => handleScrollToOffice(of.code)}
              >
                {getCityName(of.code)}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
