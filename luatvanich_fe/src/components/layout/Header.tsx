"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import { SealStamp } from "@/components/ui/seal-stamp";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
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
    pathname === "/" ||
    pathname === `/${lang}` ||
    pathname === `/${lang}/` ||
    pathname === "/vi" ||
    pathname === "/zh-CN";
  const isAboutActive =
    pathname?.startsWith(`/${lang}/about`) ||
    pathname?.startsWith(`/${lang}/lawyers`) ||
    pathname?.startsWith(`/${lang}/offices`);
  const isServicesActive = pathname?.startsWith(`/${lang}/legal-services`);
  const isPostsActive = pathname?.startsWith(`/${lang}/posts`);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId?: string
  ) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (targetId) {
      scrollToAnchor(e, targetId);
    }
  };

  // Xử lý chuyển tab dịch vụ khi click từ Mega Menu
  const handleServiceSelect = (
    e: React.MouseEvent<HTMLAnchorElement>,
    tabIndex: number
  ) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (isHomeActive) {
      if (scrollToAnchor(e, "linhvuc")) {
        window.dispatchEvent(
          new CustomEvent("vanich-select-tab", { detail: { tabIndex } })
        );
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-vanich-line shadow-[0_1px_0_rgba(201,162,74,0.55)] header-nav-wrap">
      {/* 1. Dải viền 4px gradient đỉnh */}
      <div className="h-1 w-full bg-gradient-to-r from-vanich-red-dark via-vanich-red via-60% to-vanich-gold" />

      {/* 2. Khung điều hướng chính (Chiều cao chuẩn 78px) */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-[78px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Logo thương hiệu chuẩn Catalogue */}
        <Link
          href={`/${lang}#top`}
          onClick={(e) => handleNavClick(e, "top")}
          className="flex items-center gap-3 shrink-0"
          title={
            isZh
              ? SITE_INFO.brand.headerTitle.zh
              : SITE_INFO.brand.headerTitle.vi
          }
        >
          <SealStamp
            char={SITE_INFO.brand.sealChar}
            size="md"
            variant="gold"
            className="w-[38px] h-[38px]"
          />
          <div>
            <b
              className={`block leading-tight text-vanich-navy ${
                isZh
                  ? "font-hanzi font-bold text-[18px] lg:text-[20px] tracking-[1px]"
                  : "font-royal font-bold text-[20px] lg:text-[22px] tracking-[1.2px]"
              }`}
            >
              {isZh
                ? SITE_INFO.brand.shortName.zh
                : SITE_INFO.brand.shortName.vi}
            </b>
            <small
              className={`block font-semibold text-vanich-gold mt-0.5 whitespace-nowrap ${
                isZh
                  ? "font-sans text-[9px] lg:text-[10px] tracking-[1px] uppercase"
                  : "font-hanzi text-[10px] lg:text-[11px] tracking-[1.5px] lg:tracking-[2px]"
              }`}
            >
              {isZh
                ? SITE_INFO.brand.subNameHeaderZh
                : SITE_INFO.brand.subName.vi}
            </small>
          </div>
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden xl:flex items-center gap-6 h-full text-[13.5px] font-sans font-semibold uppercase tracking-[0.7px] text-vanich-navy">
          <ul className="flex items-center gap-6 h-full m-0 p-0 list-none">
            {/* 1. Trang chủ */}
            <li className="h-full flex items-center">
              <Link
                href={`/${lang}`}
                onClick={(e) => isHomeActive && handleNavClick(e, "top")}
                className={`flex items-center h-full border-b-[3px] transition-colors ${
                  isHomeActive
                    ? "text-vanich-red border-vanich-red"
                    : "border-transparent hover:text-vanich-red"
                }`}
              >
                {isZh
                  ? HEADER_NAV.topLevel.home.zh
                  : HEADER_NAV.topLevel.home.vi}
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
                    ? "text-vanich-red border-vanich-red"
                    : "border-transparent hover:text-vanich-red"
                }`}
              >
                {isZh
                  ? HEADER_NAV.topLevel.about.zh
                  : HEADER_NAV.topLevel.about.vi}
              </Link>
              <button
                type="button"
                className="w-5 h-full bg-none border-0 cursor-pointer text-vanich-navy grid place-items-center p-0 hover:text-vanich-red"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown(
                    openDropdown === "gioithieu" ? null : "gioithieu"
                  );
                }}
                aria-expanded={openDropdown === "gioithieu"}
                aria-label={
                  isZh
                    ? HEADER_NAV.aria.openAbout.zh
                    : HEADER_NAV.aria.openAbout.vi
                }
              >
                <span
                  className={`inline-block w-[7px] h-[7px] border-r-[1.5px] border-b-[1.5px] border-current transition-transform ${
                    openDropdown === "gioithieu"
                      ? "-rotate-[135deg] -translate-y-0.5"
                      : "rotate-45 -translate-y-0.5"
                  }`}
                />
              </button>

              {openDropdown === "gioithieu" && (
                <div className="absolute top-full -left-4 min-w-[300px] bg-white border border-vanich-line border-t-[3px] border-t-vanich-gold shadow-[0_22px_44px_rgba(10,26,58,0.2)] py-2.5 z-50 normal-case animate-in fade-in slide-in-from-top-2">
                  {HEADER_NAV.aboutDropdown.map((item) => (
                    <Link
                      key={item.hrefSuffix}
                      href={`/${lang}${item.hrefSuffix}`}
                      onClick={() => setOpenDropdown(null)}
                      className="flex justify-between items-center gap-5 px-6 py-3 font-sans font-medium text-sm text-vanich-ink hover:bg-vanich-paper hover:text-vanich-red transition-colors"
                    >
                      <span>{isZh ? item.label.zh : item.label.vi}</span>
                      <em className="font-hanzi font-bold text-sm not-italic text-vanich-gold">
                        {isZh ? item.subLabel.zh : item.subLabel.vi}
                      </em>
                    </Link>
                  ))}
                </div>
              )}
            </li>

            {/* 3. Dịch vụ pháp lý (MEGA MENU 3 CỘT) */}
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
                    ? "text-vanich-red border-vanich-red"
                    : "border-transparent hover:text-vanich-red"
                }`}
              >
                {isZh
                  ? HEADER_NAV.topLevel.services.zh
                  : HEADER_NAV.topLevel.services.vi}
              </Link>
              <button
                type="button"
                className="w-5 h-full bg-none border-0 cursor-pointer text-vanich-navy grid place-items-center p-0 hover:text-vanich-red"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown(openDropdown === "dichvu" ? null : "dichvu");
                }}
                aria-expanded={openDropdown === "dichvu"}
                aria-label={
                  isZh
                    ? HEADER_NAV.aria.openServices.zh
                    : HEADER_NAV.aria.openServices.vi
                }
              >
                <span
                  className={`inline-block w-[7px] h-[7px] border-r-[1.5px] border-b-[1.5px] border-current transition-transform ${
                    openDropdown === "dichvu"
                      ? "-rotate-[135deg] -translate-y-0.5"
                      : "rotate-45 -translate-y-0.5"
                  }`}
                />
              </button>

              {openDropdown === "dichvu" && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[780px] bg-white border border-vanich-line border-t-[3px] border-t-vanich-gold shadow-[0_22px_44px_rgba(10,26,58,0.2)] grid grid-cols-[1fr_1fr_250px] z-50 normal-case animate-in fade-in slide-in-from-top-2">
                  {HEADER_NAV.servicesMegaMenu.columns.map((col, colIdx) => (
                    <div
                      key={colIdx}
                      className="py-5 px-0 border-r border-vanich-line"
                    >
                      <div className="flex justify-between items-center px-6 pb-2">
                        <small className="font-sans font-semibold text-[11px] tracking-[2px] uppercase text-vanich-gold">
                          {isZh ? col.title.zh : col.title.vi}
                        </small>
                        <Link
                          href={`/${lang}/legal-services`}
                          onClick={() => setOpenDropdown(null)}
                          className="text-[11px] text-vanich-red-deep hover:underline"
                        >
                          {isZh ? col.allLabel.zh : col.allLabel.vi}
                        </Link>
                      </div>
                      {col.items.map((item) => (
                        <Link
                          key={item.tabIndex}
                          href={
                            isHomeActive
                              ? `/${lang}#linhvuc`
                              : `/${lang}/legal-services`
                          }
                          onClick={(e) => handleServiceSelect(e, item.tabIndex)}
                          className="flex justify-between items-center gap-4 px-6 py-3 font-sans font-medium text-sm text-vanich-ink hover:bg-vanich-paper hover:text-vanich-red transition-colors"
                        >
                          <span>{isZh ? item.label.zh : item.label.vi}</span>
                          <em className="font-hanzi font-bold text-sm not-italic text-vanich-gold">
                            {isZh ? item.subLabel.zh : item.subLabel.vi}
                          </em>
                        </Link>
                      ))}
                    </div>
                  ))}

                  {/* Cột 3: Hộp tư vấn nhanh (.pm Navy Card) */}
                  <div className="bg-vanich-navy text-white p-6 flex flex-col justify-center gap-2">
                    <b className="font-royal font-bold text-[22px] leading-tight text-white">
                      {isZh
                        ? HEADER_NAV.servicesMegaMenu.urgentBox.title.zh
                        : HEADER_NAV.servicesMegaMenu.urgentBox.title.vi}
                    </b>
                    <span className="font-royal font-bold text-[22px] text-vanich-gold-light">
                      {HEADER_NAV.servicesMegaMenu.urgentBox.phone}
                    </span>
                    <p className="m-0 text-xs text-vanich-mute-ice leading-relaxed">
                      {isZh
                        ? HEADER_NAV.servicesMegaMenu.urgentBox.description.zh
                        : HEADER_NAV.servicesMegaMenu.urgentBox.description.vi}
                    </p>
                    <Link
                      href={isHomeActive ? `/${lang}#lienhe` : `/${lang}/offices`}
                      onClick={(e) =>
                        isHomeActive && handleNavClick(e, "lienhe")
                      }
                      className="btn-royal !px-4 !py-2.5 !text-xs !mt-2 justify-center"
                    >
                      {isZh
                        ? HEADER_NAV.servicesMegaMenu.urgentBox.cta.zh
                        : HEADER_NAV.servicesMegaMenu.urgentBox.cta.vi}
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
                    ? "text-vanich-red border-vanich-red"
                    : "border-transparent hover:text-vanich-red"
                }`}
              >
                {isZh
                  ? HEADER_NAV.topLevel.handbook.zh
                  : HEADER_NAV.topLevel.handbook.vi}
              </Link>
              <button
                type="button"
                className="w-5 h-full bg-none border-0 cursor-pointer text-vanich-navy grid place-items-center p-0 hover:text-vanich-red"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown(
                    openDropdown === "camnang" ? null : "camnang"
                  );
                }}
                aria-expanded={openDropdown === "camnang"}
                aria-label={
                  isZh
                    ? HEADER_NAV.aria.openHandbook.zh
                    : HEADER_NAV.aria.openHandbook.vi
                }
              >
                <span
                  className={`inline-block w-[7px] h-[7px] border-r-[1.5px] border-b-[1.5px] border-current transition-transform ${
                    openDropdown === "camnang"
                      ? "-rotate-[135deg] -translate-y-0.5"
                      : "rotate-45 -translate-y-0.5"
                  }`}
                />
              </button>

              {openDropdown === "camnang" && (
                <div className="absolute top-full -left-4 min-w-[300px] bg-white border border-vanich-line border-t-[3px] border-t-vanich-gold shadow-[0_22px_44px_rgba(10,26,58,0.2)] py-2.5 z-50 normal-case animate-in fade-in slide-in-from-top-2">
                  {HEADER_NAV.handbookDropdown.map((item) => (
                    <Link
                      key={item.hrefSuffix}
                      href={`/${lang}${item.hrefSuffix}`}
                      onClick={(e) =>
                        item.anchorId
                          ? handleNavClick(e, item.anchorId)
                          : setOpenDropdown(null)
                      }
                      className="flex justify-between items-center gap-5 px-6 py-3 font-sans font-medium text-sm text-vanich-ink hover:bg-vanich-paper hover:text-vanich-red transition-colors"
                    >
                      <span>{isZh ? item.label.zh : item.label.vi}</span>
                      <em className="font-hanzi font-bold text-sm not-italic text-vanich-gold">
                        {isZh ? item.subLabel.zh : item.subLabel.vi}
                      </em>
                    </Link>
                  ))}
                </div>
              )}
            </li>
          </ul>
        </nav>

        {/* Nút chuyển ngôn ngữ + Đặt lịch tư vấn bên phải */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <LanguageSwitcher variant="header" />

          <Link
            href={isHomeActive ? `/${lang}#lienhe` : `/${lang}/offices`}
            onClick={(e) => isHomeActive && handleNavClick(e, "lienhe")}
            className="btn-royal !py-3 !px-5 !text-xs shrink-0 hidden sm:inline-flex"
          >
            {isZh ? HEADER_NAV.topLevel.cta.zh : HEADER_NAV.topLevel.cta.vi}
          </Link>

          {/* Nút Hamburger cho Mobile / Tablet */}
          <button
            type="button"
            className="xl:hidden bg-none border border-vanich-line px-3.5 py-2 font-sans font-semibold text-xs text-vanich-navy cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen
              ? isZh
                ? HEADER_NAV.topLevel.mobileMenuOpen.zh
                : HEADER_NAV.topLevel.mobileMenuOpen.vi
              : isZh
              ? HEADER_NAV.topLevel.mobileMenuClosed.zh
              : HEADER_NAV.topLevel.mobileMenuClosed.vi}
          </button>
        </div>
      </div>

      {/* Drawer Menu Mobile (Hiển thị <= 1180px) */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b-2 border-vanich-gold shadow-2xl max-h-[calc(100vh-78px)] overflow-y-auto">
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
                <li key={item.matchKey} className="border-t border-vanich-line">
                  <Link
                    href={`/${lang}${item.hrefSuffix}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block p-4 ${
                      isActive
                        ? "text-vanich-red bg-vanich-paper"
                        : "text-vanich-navy"
                    }`}
                  >
                    {isZh ? item.label.zh : item.label.vi}
                  </Link>
                </li>
              );
            })}
            <li className="border-t border-vanich-line p-4 bg-vanich-paper space-y-3">
              <LanguageSwitcher
                variant="mobile"
                onSelect={() => setMobileMenuOpen(false)}
              />
              <Link
                href={isHomeActive ? `/${lang}#lienhe` : `/${lang}/offices`}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (isHomeActive) handleNavClick(e, "lienhe");
                }}
                className="btn-royal w-full justify-center !py-3 text-center"
              >
                {isZh
                  ? HEADER_NAV.topLevel.mobileCta.zh
                  : HEADER_NAV.topLevel.mobileCta.vi}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
