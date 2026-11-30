"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";

interface LanguageSwitcherProps {
  variant?: "header" | "mobile" | "rail";
  onSelect?: () => void;
}

export function LanguageSwitcher({
  variant = "header",
  onSelect,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || "/vi";
  const params = useParams();
  const currentLang = (params?.lang as string) || "vi";
  const isZh = currentLang === "zh-CN" || currentLang === "zh";

  const buildHref = (targetLang: "vi" | "zh-CN") => {
    const segments = pathname.split("/");
    if (segments[1] === "vi" || segments[1] === "zh-CN" || segments[1] === "zh") {
      segments[1] = targetLang;
      return segments.join("/") || `/${targetLang}`;
    }
    return `/${targetLang}${pathname === "/" ? "" : pathname}`;
  };

  if (variant === "rail") {
    return (
      <div
        className="flex flex-col items-center gap-1 border border-vanich-gold/40 bg-vanich-navy/80 p-1 text-[10px] font-sans font-semibold tracking-wider"
        role="group"
        aria-label="Chuyển đổi ngôn ngữ"
      >
        <Link
          href={buildHref("vi")}
          onClick={onSelect}
          className={`px-2 py-1 transition-colors ${
            !isZh
              ? "bg-vanich-red text-white"
              : "text-vanich-mute-ice hover:text-vanich-gold-light"
          }`}
        >
          VI
        </Link>
        <Link
          href={buildHref("zh-CN")}
          onClick={onSelect}
          className={`px-2 py-1 font-hanzi transition-colors ${
            isZh
              ? "bg-vanich-red text-white"
              : "text-vanich-mute-ice hover:text-vanich-gold-light"
          }`}
        >
          中文
        </Link>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center border border-vanich-line bg-vanich-paper p-0.5 text-[11px] font-sans font-semibold tracking-wider ${
        variant === "mobile" ? "w-full justify-center" : "shrink-0"
      }`}
      role="group"
      aria-label={isZh ? "切换语言" : "Chuyển đổi ngôn ngữ"}
    >
      <Link
        href={buildHref("vi")}
        onClick={onSelect}
        className={`px-2.5 py-1.5 transition-colors ${
          !isZh
            ? "bg-vanich-navy text-vanich-gold-light"
            : "text-vanich-navy hover:text-vanich-red"
        } ${variant === "mobile" ? "flex-1 text-center" : ""}`}
      >
        VI
      </Link>
      <Link
        href={buildHref("zh-CN")}
        onClick={onSelect}
        className={`px-2.5 py-1.5 font-hanzi transition-colors ${
          isZh
            ? "bg-vanich-navy text-vanich-gold-light"
            : "text-vanich-navy hover:text-vanich-red"
        } ${variant === "mobile" ? "flex-1 text-center" : ""}`}
      >
        中文
      </Link>
    </div>
  );
}
