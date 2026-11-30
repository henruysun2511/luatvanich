"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import { SealStamp } from "@/components/ui/seal-stamp";
import { scrollToAnchor } from "@/lib/utils";
import { SITE_INFO, HEADER_NAV } from "@/constants";

export function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  // Đóng dropdown khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".header-nav-wrap")) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const isHomeActive =
    pathname === "/" || pathname === `/${lang}` || pathname === `/${lang}/` || pathname === "/vi" || pathname === "/zh-CN";
  const isAboutActive =
    pathname?.startsWith(`/${lang}/about`) ||
    pathname?.startsWith(`/${lang}/lawyers`) ||
    pathname?.startsWith(`/${lang}/offices`);
  const isServicesActive = pathname?.startsWith(`/${lang}/legal-services`);
  const isPostsActive = pathname?.startsWith(`/${lang}/posts`);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId?: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (targetId) {
      scrollToAnchor(e, targetId);
    }
  };

  // Xử lý chuyển tab dịch vụ khi click từ Mega Menu
  const handleServiceSelect = (e: React.MouseEvent<HTMLAnchorElement>, tabIndex: number) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (isHomeActive) {
      if (scrollToAnchor(e, "linhvuc")) {
        window.dispatchEvent(new CustomEvent("vanich-select-tab", { detail: { tabIndex } }));
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#e7dcc3] shadow-[0_1px_0_rgba(201,162,74,0.55)] header-nav-wrap">
      {/* 1. Dải viền 4px gradient đỉnh (Đỏ thẫm - Đỏ chu sa 60% - Vàng kim) */}
      <div className="h-1 w-full bg-gradient-to-r from-[#7c1015] via-[#a3171e] via-60% to-[#c29a45]" />

      {/* 2. Khung điều hướng chính (Chiều cao chuẩn 78px) */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-[78px] flex items-center justify-between gap-6">
        {/* Logo thương hiệu chuẩn Catalogue: LUẬT VẠN ÍCH • 广西万益（河内）律师事务所 */}
        <Link
          href={`/${lang}#top`}
          onClick={(e) => handleNavClick(e, "top")}
          className="flex items-center gap-3 shrink-0"
          title={isZh ? SITE_INFO.brand.headerTitle.zh : SITE_INFO.brand.headerTitle.vi}
        >
          {/* Con dấu ấn triện chữ W hoàng gia */}
          <SealStamp
            char={SITE_INFO.brand.sealChar}
            size="md"
            variant="gold"
            className="w-[38px] h-[38px]"
          />
          <div>
            <b
              className={`block leading-tight text-[#0b1d3f] ${
                isZh
                  ? "font-hanzi font-bold text-[18px] lg:text-[20px] tracking-[1px]"
                  : "font-royal font-bold text-[20px] lg:text-[22px] tracking-[1.2px]"
              }`}
            >
              {isZh ? SITE_INFO.brand.shortName.zh : SITE_INFO.brand.shortName.vi}
            </b>
            <small
              className={`block font-semibold text-[#c29a45] mt-0.5 whitespace-nowrap ${
                isZh
                  ? "font-sans text-[9px] lg:text-[10px] tracking-[1px] uppercase"
                  : "font-hanzi text-[10px] lg:text-[11px] tracking-[1.5px] lg:tracking-[2px]"
              }`}
            >
              {isZh ? SITE_INFO.brand.subNameHeaderZh : SITE_INFO.brand.subName.vi}
            </small>
          </div>
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden xl:flex items-center gap-7 h-full text-[13.5px] font-sans font-semibold uppercase tracking-[0.7px] text-[#0b1d3f]">
          <ul className="flex items-center gap-7 h-full m-0 p-0 list-none">
            {/* 1. Trang chủ */}
            <li className="h-full flex items-center">
              <Link
                href={`/${lang}`}
                onClick={(e) => isHomeActive && handleNavClick(e, "top")}
                className={`flex items-center h-full border-b-[3px] transition-colors ${
                  isHomeActive
                    ? "text-[#a3171e] border-[#a3171e]"
                    : "border-transparent hover:text-[#a3171e]"
                }`}
              >
                {HEADER_NAV.topLevel.home}
              </Link>
            </li>

            {/* 2. Giới thiệu (Dropdown đơn) */}
            <li
              className="h-full flex items-center relative"
              onMouseEnter={() => setOpenDropdown("gioithieu")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href={`/${lang}/about`}
                onClick={() => setOpenDropdown(null)}
                className={`flex items-center h-full border-b-[3px] transition-colors ${
                  isAboutActive
                    ? "text-[#a3171e] border-[#a3171e]"
                    : "border-transparent hover:text-[#a3171e]"
                }`}
              >
                {HEADER_NAV.topLevel.about}
              </Link>
              <button
                type="button"
                className="w-5 h-full bg-none border-0 cursor-pointer text-[#0b1d3f] grid place-items-center p-0 hover:text-[#a3171e]"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown(openDropdown === "gioithieu" ? null : "gioithieu");
                }}
                aria-expanded={openDropdown === "gioithieu"}
                aria-label="Mở menu Giới thiệu"
              >
                <span
                  className={`inline-block w-[7px] h-[7px] border-r-[1.5px] border-b-[1.5px] border-current transition-transform ${
                    openDropdown === "gioithieu" ? "-rotate-[135deg] -translate-y-0.5" : "rotate-45 -translate-y-0.5"
                  }`}
                />
              </button>

              {openDropdown === "gioithieu" && (
                <div className="absolute top-full -left-4 min-w-[300px] bg-white border border-[#e7dcc3] border-t-[3px] border-t-[#c29a45] shadow-[0_22px_44px_rgba(10,26,58,0.2)] py-2.5 z-50 normal-case animate-in fade-in slide-in-from-top-2">
                  {HEADER_NAV.aboutDropdown.map((item) => (
                    <Link
                      key={item.hrefSuffix}
                      href={`/${lang}${item.hrefSuffix}`}
                      onClick={() => setOpenDropdown(null)}
                      className="flex justify-between items-center gap-5 px-6 py-3 font-sans font-medium text-sm text-[#0f1b33] hover:bg-[#fbf7ee] hover:text-[#a3171e] transition-colors"
                    >
                      <span>{item.label}</span>
                      <em className="font-hanzi font-bold text-sm not-italic text-[#c29a45]">{item.zhLabel}</em>
                    </Link>
                  ))}
                </div>
              )}
            </li>

            {/* 3. Dịch vụ pháp lý (MEGA MENU 3 CỘT CHUẨN MẪU) */}
            <li
              className="h-full flex items-center relative"
              onMouseEnter={() => setOpenDropdown("dichvu")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href={`/${lang}/legal-services`}
                onClick={() => setOpenDropdown(null)}
                className={`flex items-center h-full border-b-[3px] transition-colors ${
                  isServicesActive
                    ? "text-[#a3171e] border-[#a3171e]"
                    : "border-transparent hover:text-[#a3171e]"
                }`}
              >
                {HEADER_NAV.topLevel.services}
              </Link>
              <button
                type="button"
                className="w-5 h-full bg-none border-0 cursor-pointer text-[#0b1d3f] grid place-items-center p-0 hover:text-[#a3171e]"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown(openDropdown === "dichvu" ? null : "dichvu");
                }}
                aria-expanded={openDropdown === "dichvu"}
                aria-label="Mở menu Dịch vụ pháp lý"
              >
                <span
                  className={`inline-block w-[7px] h-[7px] border-r-[1.5px] border-b-[1.5px] border-current transition-transform ${
                    openDropdown === "dichvu" ? "-rotate-[135deg] -translate-y-0.5" : "rotate-45 -translate-y-0.5"
                  }`}
                />
              </button>

              {openDropdown === "dichvu" && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[780px] bg-white border border-[#e7dcc3] border-t-[3px] border-t-[#c29a45] shadow-[0_22px_44px_rgba(10,26,58,0.2)] grid grid-cols-[1fr_1fr_250px] z-50 normal-case animate-in fade-in slide-in-from-top-2">
                  {HEADER_NAV.servicesMegaMenu.columns.map((col) => (
                    <div key={col.title} className="py-5 px-0 border-r border-[#e7dcc3]">
                      <div className="flex justify-between items-center px-6 pb-2">
                        <small className="font-sans font-semibold text-[11px] tracking-[2px] uppercase text-[#c29a45]">
                          {col.title}
                        </small>
                        <Link
                          href={`/${lang}/legal-services`}
                          onClick={() => setOpenDropdown(null)}
                          className="text-[11px] text-[#85151b] hover:underline"
                        >
                          {col.allLabel}
                        </Link>
                      </div>
                      {col.items.map((item) => (
                        <Link
                          key={item.tabIndex}
                          href={isHomeActive ? `/${lang}#linhvuc` : `/${lang}/legal-services`}
                          onClick={(e) => handleServiceSelect(e, item.tabIndex)}
                          className="flex justify-between items-center gap-4 px-6 py-3 font-sans font-medium text-sm text-[#0f1b33] hover:bg-[#fbf7ee] hover:text-[#a3171e] transition-colors"
                        >
                          <span>{item.label}</span>
                          <em className="font-hanzi font-bold text-sm not-italic text-[#c29a45]">{item.zhLabel}</em>
                        </Link>
                      ))}
                    </div>
                  ))}

                  {/* Cột 3: Hộp tư vấn nhanh (.pm Navy Card) */}
                  <div className="bg-[#0b1d3f] text-white p-6 flex flex-col justify-center gap-2">
                    <b className="font-royal font-bold text-[22px] leading-tight text-white">
                      {HEADER_NAV.servicesMegaMenu.urgentBox.title}
                    </b>
                    <span className="font-royal font-bold text-[22px] text-[#f0d28a]">
                      {HEADER_NAV.servicesMegaMenu.urgentBox.phone}
                    </span>
                    <p className="m-0 text-xs text-[#b6c0d6] leading-relaxed">
                      {HEADER_NAV.servicesMegaMenu.urgentBox.description}
                    </p>
                    <Link
                      href={isHomeActive ? `/${lang}#lienhe` : `/${lang}/offices`}
                      onClick={(e) => isHomeActive && handleNavClick(e, "lienhe")}
                      className="btn-royal !px-4 !py-2.5 !text-xs !mt-2 justify-center"
                    >
                      {HEADER_NAV.servicesMegaMenu.urgentBox.cta}
                    </Link>
                  </div>
                </div>
              )}
            </li>

            {/* 4. Cẩm nang (Dropdown đơn) */}
            <li
              className="h-full flex items-center relative"
              onMouseEnter={() => setOpenDropdown("camnang")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href={`/${lang}/posts`}
                onClick={() => setOpenDropdown(null)}
                className={`flex items-center h-full border-b-[3px] transition-colors ${
                  isPostsActive
                    ? "text-[#a3171e] border-[#a3171e]"
                    : "border-transparent hover:text-[#a3171e]"
                }`}
              >
                {HEADER_NAV.topLevel.handbook}
              </Link>
              <button
                type="button"
                className="w-5 h-full bg-none border-0 cursor-pointer text-[#0b1d3f] grid place-items-center p-0 hover:text-[#a3171e]"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown(openDropdown === "camnang" ? null : "camnang");
                }}
                aria-expanded={openDropdown === "camnang"}
                aria-label="Mở menu Cẩm nang"
              >
                <span
                  className={`inline-block w-[7px] h-[7px] border-r-[1.5px] border-b-[1.5px] border-current transition-transform ${
                    openDropdown === "camnang" ? "-rotate-[135deg] -translate-y-0.5" : "rotate-45 -translate-y-0.5"
                  }`}
                />
              </button>

              {openDropdown === "camnang" && (
                <div className="absolute top-full -left-4 min-w-[300px] bg-white border border-[#e7dcc3] border-t-[3px] border-t-[#c29a45] shadow-[0_22px_44px_rgba(10,26,58,0.2)] py-2.5 z-50 normal-case animate-in fade-in slide-in-from-top-2">
                  {HEADER_NAV.handbookDropdown.map((item) => (
                    <Link
                      key={item.hrefSuffix}
                      href={`/${lang}${item.hrefSuffix}`}
                      onClick={(e) =>
                        item.anchorId ? handleNavClick(e, item.anchorId) : setOpenDropdown(null)
                      }
                      className="flex justify-between items-center gap-5 px-6 py-3 font-sans font-medium text-sm text-[#0f1b33] hover:bg-[#fbf7ee] hover:text-[#a3171e] transition-colors"
                    >
                      <span>{item.label}</span>
                      <em className="font-hanzi font-bold text-sm not-italic text-[#c29a45]">{item.zhLabel}</em>
                    </Link>
                  ))}
                </div>
              )}
            </li>
          </ul>
        </nav>

        {/* Nút Đặt lịch tư vấn bên phải */}
        <div className="flex items-center gap-3">
          <Link
            href={isHomeActive ? `/${lang}#lienhe` : `/${lang}/offices`}
            onClick={(e) => isHomeActive && handleNavClick(e, "lienhe")}
            className="btn-royal !py-3 !px-6 !text-xs shrink-0 hidden sm:inline-flex"
          >
            {HEADER_NAV.topLevel.cta}
          </Link>

          {/* Nút Hamburger cho Mobile / Tablet */}
          <button
            type="button"
            className="xl:hidden bg-none border border-[#e7dcc3] px-4 py-2 font-sans font-semibold text-xs text-[#0b1d3f] cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? HEADER_NAV.topLevel.mobileMenuOpen : HEADER_NAV.topLevel.mobileMenuClosed}
          </button>
        </div>
      </div>

      {/* Drawer Menu Mobile (Hiển thị <= 1180px) */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b-2 border-[#c29a45] shadow-2xl max-h-[calc(100vh-78px)] overflow-y-auto">
          <ul className="flex flex-col m-0 p-0 list-none text-xs font-semibold uppercase">
            {HEADER_NAV.mobileItems.map((item) => {
              const isActive =
                item.matchKey === "home"
                  ? isHomeActive
                  : item.matchKey === "services"
                  ? isServicesActive
                  : item.matchKey === "posts"
                  ? isPostsActive
                  : pathname?.startsWith(`/${lang}${item.hrefSuffix}`);
              return (
                <li key={item.matchKey} className="border-t border-[#e7dcc3]">
                  <Link
                    href={`/${lang}${item.hrefSuffix}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block p-4 ${isActive ? "text-[#a3171e] bg-[#fbf7ee]" : "text-[#0b1d3f]"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="border-t border-[#e7dcc3] p-4 bg-[#fbf7ee]">
              <Link
                href={isHomeActive ? `/${lang}#lienhe` : `/${lang}/offices`}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (isHomeActive) handleNavClick(e, "lienhe");
                }}
                className="btn-royal w-full justify-center !py-3 text-center"
              >
                {HEADER_NAV.topLevel.mobileCta}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
