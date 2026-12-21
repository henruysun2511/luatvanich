"use client";

import React, { useState } from "react";
import { Globe, Share2, Search } from "lucide-react";

interface SeoSerpPreviewProps {
  siteUrl: string;
  siteNameVi: string;
  siteNameZh: string;
  titleVi: string;
  titleZh: string;
  descriptionVi: string;
  descriptionZh: string;
  ogImage: string;
  pathSuffix: string;
}

function getLengthStatus(len: number, min: number, max: number) {
  if (len === 0) return { color: "text-slate-400", bar: "bg-slate-200", label: "Chưa nhập" };
  if (len < min) return { color: "text-amber-600", bar: "bg-amber-400", label: "Hơi ngắn" };
  if (len <= max) return { color: "text-emerald-600", bar: "bg-emerald-500", label: "Chuẩn SEO" };
  return { color: "text-rose-600", bar: "bg-rose-500", label: "Quá dài (có thể bị cắt)" };
}

export function SeoSerpPreview({
  siteUrl,
  siteNameVi,
  siteNameZh,
  titleVi,
  titleZh,
  descriptionVi,
  descriptionZh,
  ogImage,
  pathSuffix,
}: SeoSerpPreviewProps) {
  const [previewLang, setPreviewLang] = useState<"vi" | "zh">("vi");
  const [mode, setMode] = useState<"google" | "social">("google");

  const isZh = previewLang === "zh";
  const activeTitle = (isZh ? titleZh || titleVi : titleVi || titleZh) || "Tiêu đề trang";
  const activeDesc =
    (isZh ? descriptionZh || descriptionVi : descriptionVi || descriptionZh) ||
    "Mô tả trang hiển thị trên kết quả tìm kiếm Google và mạng xã hội.";
  const activeSiteName = isZh ? siteNameZh : siteNameVi;

  const cleanBase = (siteUrl || "https://vanichlawhanoi.vn").replace(/\/$/, "");
  const displayUrl = `${cleanBase}/${isZh ? "zh-CN" : "vi"}${pathSuffix}`;

  const titleStatus = getLengthStatus(activeTitle.length, 30, 60);
  const descStatus = getLengthStatus(activeDesc.length, 100, 160);

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-vanich-navy-deep uppercase tracking-wide">
          <Search className="size-3.5 text-vanich-red-deep" />
          <span>Xem trước kết quả tìm kiếm & Chia sẻ</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Ngôn ngữ preview */}
          <div className="inline-flex rounded-md border border-slate-300 bg-white p-0.5 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setPreviewLang("vi")}
              className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
                previewLang === "vi"
                  ? "bg-vanich-navy-deep text-white"
                  : "text-slate-600 hover:text-vanich-navy-deep"
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setPreviewLang("zh")}
              className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
                previewLang === "zh"
                  ? "bg-vanich-navy-deep text-white"
                  : "text-slate-600 hover:text-vanich-navy-deep"
              }`}
            >
              中文
            </button>
          </div>

          {/* Chế độ Google / Social */}
          <div className="inline-flex rounded-md border border-slate-300 bg-white p-0.5 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setMode("google")}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded cursor-pointer transition-colors ${
                mode === "google"
                  ? "bg-vanich-red-deep text-white"
                  : "text-slate-600 hover:text-vanich-navy-deep"
              }`}
            >
              <Globe className="size-3" />
              Google
            </button>
            <button
              type="button"
              onClick={() => setMode("social")}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded cursor-pointer transition-colors ${
                mode === "social"
                  ? "bg-vanich-red-deep text-white"
                  : "text-slate-600 hover:text-vanich-navy-deep"
              }`}
            >
              <Share2 className="size-3" />
              Social OG
            </button>
          </div>
        </div>
      </div>

      {/* Preview Card */}
      {mode === "google" ? (
        <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="size-5 rounded-full bg-vanich-navy-deep text-vanich-gold-light flex items-center justify-center text-[10px] font-bold">
              W
            </span>
            <div className="min-w-0">
              <div className="font-medium text-slate-800 truncate">{activeSiteName}</div>
              <div className="text-[11px] text-slate-500 truncate">{displayUrl}</div>
            </div>
          </div>
          <h4 className="text-[17px] leading-snug font-medium text-[#1a0dab] hover:underline line-clamp-1 pt-0.5">
            {activeTitle}
          </h4>
          <p className="text-[13px] leading-relaxed text-[#4d5156] line-clamp-2 m-0">
            {activeDesc}
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-2xs max-w-md">
          <div className="aspect-[1200/630] bg-slate-100 relative overflow-hidden border-b border-slate-200 flex items-center justify-center">
            {ogImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={ogImage} alt={activeTitle} className="w-full h-full object-cover" />
            ) : (
              <span className="text-xs text-slate-400">Chưa có ảnh OG (1200×630)</span>
            )}
          </div>
          <div className="p-3 bg-[#f2f3f5] space-y-0.5">
            <div className="text-[10px] uppercase tracking-wider text-slate-500 truncate">
              {cleanBase.replace(/^https?:\/\//, "")}
            </div>
            <div className="text-sm font-bold text-slate-900 line-clamp-1">{activeTitle}</div>
            <div className="text-xs text-slate-600 line-clamp-2">{activeDesc}</div>
          </div>
        </div>
      )}

      {/* Bộ đếm ký tự chuẩn SEO */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <div className="bg-white border border-slate-200 rounded-lg p-2.5">
          <div className="flex items-center justify-between text-[11px] mb-1">
            <span className="font-semibold text-slate-600">
              Độ dài Title ({activeTitle.length}/60)
            </span>
            <span className={`font-bold ${titleStatus.color}`}>{titleStatus.label}</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all ${titleStatus.bar}`}
              style={{ width: `${Math.min((activeTitle.length / 70) * 100, 100)}%` }}
            />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-2.5">
          <div className="flex items-center justify-between text-[11px] mb-1">
            <span className="font-semibold text-slate-600">
              Độ dài Description ({activeDesc.length}/160)
            </span>
            <span className={`font-bold ${descStatus.color}`}>{descStatus.label}</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all ${descStatus.bar}`}
              style={{ width: `${Math.min((activeDesc.length / 180) * 100, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
