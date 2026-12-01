"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import { SealStamp } from "@/components/ui/seal-stamp";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { scrollToAnchor } from "@/lib/utils";
import { HEADER_NAV } from "@/constants";
import { useSiteSetting, useSiteLang } from "@/features/site-settings";
import { usePublicLegalServices } from "@/features/legal-services/queries/useServiceQuery";
import { usePublicPostCategoriesTree } from "@/features/posts/queries/usePostCategoriesQuery";
import { usePublicPosts } from "@/features/posts/queries/usePostsQuery";

export function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const pathname = usePathname();
  const { lang, isZh } = useSiteLang();
  const SITE_INFO = useSiteSetting("site_info");

  // Truy vấn dữ liệu động từ API (tự động cache 5 phút & đa ngôn ngữ)
  const { data: publicServices, isLoading: isServicesLoading } =
    usePublicLegalServices(lang);
  const { data: postCategories, isLoading: isCategoriesLoading } =
    usePublicPostCategoriesTree(undefined, lang);
  const { data: latestPostsData, isLoading: isPostsLoading } = usePublicPosts(
    { limit: 4 },
    lang,
  );

  const hasDynamicServices = Boolean(publicServices && publicServices.length > 0);
  const midPoint = hasDynamicServices ? Math.ceil(publicServices!.length / 2) : 0;
  const col1Services = hasDynamicServices ? publicServices!.slice(0, midPoint) : [];
  const col2Services = hasDynamicServices ? publicServices!.slice(midPoint) : [];

  const hasDynamicCategories = Boolean(postCategories && postCategories.length > 0);
  const topCategories = hasDynamicCategories ? postCategories!.slice(0, 5) : [];
  const featuredHandbookPosts = latestPostsData?.items?.slice(0, 4) ?? [];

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
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[540px] bg-white border border-vanich-line border-t-[3px] border-t-vanich-gold shadow-[0_22px_44px_rgba(10,26,58,0.2)] grid grid-cols-2 z-50 normal-case animate-in fade-in slide-in-from-top-2">
                  {isServicesLoading ? (
                    // Trạng thái Loading Shimmer 2 cột
                    <>
                      <div className="py-5 px-6 space-y-3 border-r border-vanich-line">
                        <div className="h-4 w-28 bg-vanich-ink/10 rounded animate-pulse mb-3" />
                        <div className="h-5 w-full bg-vanich-ink/5 rounded animate-pulse" />
                        <div className="h-5 w-4/5 bg-vanich-ink/5 rounded animate-pulse" />
                        <div className="h-5 w-3/4 bg-vanich-ink/5 rounded animate-pulse" />
                      </div>
                      <div className="py-5 px-6 space-y-3">
                        <div className="h-4 w-28 bg-vanich-ink/10 rounded animate-pulse mb-3" />
                        <div className="h-5 w-full bg-vanich-ink/5 rounded animate-pulse" />
                        <div className="h-5 w-4/5 bg-vanich-ink/5 rounded animate-pulse" />
                        <div className="h-5 w-3/4 bg-vanich-ink/5 rounded animate-pulse" />
                      </div>
                    </>
                  ) : hasDynamicServices ? (
                    // Trạng thái Render Động theo danh sách Dịch vụ DB
                    <>
                      <div className="py-5 px-0 border-r border-vanich-line">
                        <div className="flex justify-between items-center px-6 pb-2">
                          <small className="font-sans font-semibold text-[11px] tracking-[2px] uppercase text-vanich-gold">
                            {isZh ? "企业与投资" : "Doanh nghiệp & Đầu tư"}
                          </small>
                          <Link
                            href={`/${lang}/legal-services`}
                            onClick={() => setOpenDropdown(null)}
                            className="text-[11px] text-vanich-red-deep hover:underline"
                          >
                            {isZh ? "查看全部 →" : "Tất cả →"}
                          </Link>
                        </div>
                        {col1Services.slice(0, 4).map((service) => (
                          <Link
                            key={service.id}
                            href={`/${lang}/legal-services/${service.slug}`}
                            onClick={() => setOpenDropdown(null)}
                            className="flex justify-between items-center gap-3 px-6 py-2.5 font-sans font-medium text-sm text-vanich-ink hover:bg-vanich-paper hover:text-vanich-red transition-colors group"
                          >
                            <span className="line-clamp-1 group-hover:text-vanich-red transition-colors">
                              {service.title}
                            </span>
                            {service.hanziBadge && (
                              <em className="font-hanzi font-bold text-sm not-italic text-vanich-gold shrink-0">
                                {service.hanziBadge}
                              </em>
                            )}
                          </Link>
                        ))}
                      </div>

                      <div className="py-5 px-0">
                        <div className="flex justify-between items-center px-6 pb-2">
                          <small className="font-sans font-semibold text-[11px] tracking-[2px] uppercase text-vanich-gold">
                            {isZh ? "争议与交易" : "Tranh chấp & Giao dịch"}
                          </small>
                          <Link
                            href={`/${lang}/legal-services`}
                            onClick={() => setOpenDropdown(null)}
                            className="text-[11px] text-vanich-red-deep hover:underline"
                          >
                            {isZh ? "查看全部 →" : "Tất cả →"}
                          </Link>
                        </div>
                        {col2Services.slice(0, 4).map((service) => (
                          <Link
                            key={service.id}
                            href={`/${lang}/legal-services/${service.slug}`}
                            onClick={() => setOpenDropdown(null)}
                            className="flex justify-between items-center gap-3 px-6 py-2.5 font-sans font-medium text-sm text-vanich-ink hover:bg-vanich-paper hover:text-vanich-red transition-colors group"
                          >
                            <span className="line-clamp-1 group-hover:text-vanich-red transition-colors">
                              {service.title}
                            </span>
                            {service.hanziBadge && (
                              <em className="font-hanzi font-bold text-sm not-italic text-vanich-gold shrink-0">
                                {service.hanziBadge}
                              </em>
                            )}
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    // Trạng thái Fallback khi chưa có dịch vụ nào trong DB
                    <>
                      {HEADER_NAV.servicesMegaMenu.columns.map((col, colIdx) => (
                        <div
                          key={colIdx}
                          className={`py-5 px-0 ${colIdx === 0 ? "border-r border-vanich-line" : ""}`}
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
                      <div className="col-span-2 bg-vanich-paper/80 px-6 py-2 border-t border-vanich-line flex justify-between items-center text-[11px] text-vanich-gold">
                        <span>
                          {isZh
                            ? "服务内容更新中，欢迎直接咨询"
                            : "Dịch vụ đang cập nhật, liên hệ để được tư vấn"}
                        </span>
                        <Link
                          href={isHomeActive ? `/${lang}#lienhe` : `/${lang}/offices`}
                          onClick={() => setOpenDropdown(null)}
                          className="text-vanich-red font-semibold hover:underline"
                        >
                          {isZh ? "立即咨询 →" : "Liên hệ ngay →"}
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              )}
            </li>

            {/* 4. Cẩm nang (Dropdown đơn động) */}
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
                <div className="absolute top-full -left-4 min-w-[360px] max-w-[400px] bg-white border border-vanich-line border-t-[3px] border-t-vanich-gold shadow-[0_22px_44px_rgba(10,26,58,0.2)] py-2.5 z-50 normal-case animate-in fade-in slide-in-from-top-2">
                  {isCategoriesLoading && isPostsLoading ? (
                    // Loading skeleton cho cẩm nang
                    <div className="py-2 px-6 space-y-2.5">
                      <div className="h-4 w-3/4 bg-vanich-ink/10 rounded animate-pulse" />
                      <div className="h-4 w-1/2 bg-vanich-ink/5 rounded animate-pulse" />
                      <div className="h-4 w-2/3 bg-vanich-ink/5 rounded animate-pulse" />
                    </div>
                  ) : (
                    <>
                      {/* 1. Bài viết mới / tiêu điểm (trỏ thẳng vào chi tiết bài viết) */}
                      {featuredHandbookPosts.length > 0 && (
                        <>
                          <div className="flex justify-between items-center px-6 pb-1.5 pt-1">
                            <small className="font-sans font-semibold text-[11px] tracking-[2px] uppercase text-vanich-gold">
                              {isZh ? "精选文章" : "Bài viết mới"}
                            </small>
                            <Link
                              href={`/${lang}/posts`}
                              onClick={() => setOpenDropdown(null)}
                              className="text-[11px] text-vanich-red-deep hover:underline"
                            >
                              {isZh ? "全部 →" : "Tất cả →"}
                            </Link>
                          </div>
                          {featuredHandbookPosts.map((post) => (
                            <Link
                              key={post.id}
                              href={`/${lang}/posts/${post.slug}`}
                              onClick={() => setOpenDropdown(null)}
                              className="flex justify-between items-center gap-3 px-6 py-2 font-sans font-medium text-sm text-vanich-ink hover:bg-vanich-paper hover:text-vanich-red transition-colors group"
                            >
                              <span className="line-clamp-1 group-hover:text-vanich-red transition-colors">
                                {post.title}
                              </span>
                              {post.category?.hanziBadge && (
                                <em className="font-hanzi font-bold text-xs not-italic text-vanich-gold shrink-0">
                                  {post.category.hanziBadge}
                                </em>
                              )}
                            </Link>
                          ))}
                        </>
                      )}

                      {/* 2. Chuyên mục (lọc danh sách theo ?category=) */}
                      {hasDynamicCategories && (
                        <>
                          {featuredHandbookPosts.length > 0 && (
                            <div className="border-t border-vanich-line/70 my-1.5 mx-4" />
                          )}
                          <div className="flex justify-between items-center px-6 pb-1.5 pt-1">
                            <small className="font-sans font-semibold text-[11px] tracking-[2px] uppercase text-vanich-gold">
                              {isZh ? "文章专栏" : "Chuyên mục"}
                            </small>
                          </div>
                          {topCategories.map((cat) => (
                            <Link
                              key={cat.id}
                              href={`/${lang}/posts?category=${cat.slug}`}
                              onClick={() => setOpenDropdown(null)}
                              className="flex justify-between items-center gap-4 px-6 py-2 font-sans font-medium text-sm text-vanich-ink hover:bg-vanich-paper hover:text-vanich-red transition-colors group"
                            >
                              <span className="line-clamp-1 group-hover:text-vanich-red transition-colors">
                                {cat.name}
                              </span>
                              {cat.hanziBadge && (
                                <em className="font-hanzi font-bold text-sm not-italic text-vanich-gold shrink-0">
                                  {cat.hanziBadge}
                                </em>
                              )}
                            </Link>
                          ))}
                        </>
                      )}
                    </>
                  )}

                  <div className="border-t border-vanich-line/70 my-1.5 mx-4" />
                  <Link
                    href={`/${lang}/posts`}
                    onClick={() => setOpenDropdown(null)}
                    className="flex justify-between items-center gap-5 px-6 py-2 font-sans font-semibold text-xs uppercase tracking-wider text-vanich-red-deep hover:bg-vanich-paper transition-colors"
                  >
                    <span>{isZh ? "查看全部法律文章 →" : "Xem tất cả cẩm nang pháp lý →"}</span>
                  </Link>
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

              const isExpandable =
                item.matchKey === "services" || item.matchKey === "posts";
              const isExpanded = expandedMobile === item.matchKey;

              return (
                <li key={item.matchKey} className="border-t border-vanich-line">
                  <div className="flex items-center justify-between">
                    <Link
                      href={`/${lang}${item.hrefSuffix}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block flex-1 p-4 ${
                        isActive
                          ? "text-vanich-red bg-vanich-paper"
                          : "text-vanich-navy"
                      }`}
                    >
                      {isZh ? item.label.zh : item.label.vi}
                    </Link>

                    {isExpandable && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMobile(isExpanded ? null : item.matchKey)
                        }
                        className="px-5 py-4 text-vanich-navy hover:text-vanich-red"
                        aria-label="Toggle sub-menu"
                      >
                        <span
                          className={`inline-block w-2 h-2 border-r-2 border-b-2 border-current transition-transform ${
                            isExpanded ? "-rotate-[135deg] -translate-y-0.5" : "rotate-45"
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {/* Sub-menu Dịch vụ pháp lý Mobile */}
                  {item.matchKey === "services" && isExpanded && (
                    <div className="bg-vanich-paper/50 border-t border-vanich-line/60 py-2 px-4 normal-case space-y-1">
                      {hasDynamicServices ? (
                        publicServices!.slice(0, 6).map((srv) => (
                          <Link
                            key={srv.id}
                            href={`/${lang}/legal-services/${srv.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex justify-between items-center py-2 px-3 text-xs text-vanich-ink hover:text-vanich-red hover:bg-white rounded"
                          >
                            <span className="line-clamp-1">{srv.title}</span>
                            {srv.hanziBadge && (
                              <em className="font-hanzi font-bold text-xs text-vanich-gold not-italic shrink-0 ml-2">
                                {srv.hanziBadge}
                              </em>
                            )}
                          </Link>
                        ))
                      ) : (
                        HEADER_NAV.servicesMegaMenu.columns.flatMap((c) => c.items).map((ci) => (
                          <Link
                            key={ci.tabIndex}
                            href={isHomeActive ? `/${lang}#linhvuc` : `/${lang}/legal-services`}
                            onClick={(e) => {
                              setMobileMenuOpen(false);
                              handleServiceSelect(e, ci.tabIndex);
                            }}
                            className="flex justify-between items-center py-2 px-3 text-xs text-vanich-ink hover:text-vanich-red hover:bg-white rounded"
                          >
                            <span>{isZh ? ci.label.zh : ci.label.vi}</span>
                            <em className="font-hanzi font-bold text-xs text-vanich-gold not-italic shrink-0 ml-2">
                              {isZh ? ci.subLabel.zh : ci.subLabel.vi}
                            </em>
                          </Link>
                        ))
                      )}
                      <Link
                        href={`/${lang}/legal-services`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-2 px-3 text-xs font-semibold text-vanich-red-deep hover:underline"
                      >
                        {isZh ? "查看全部法律服务 →" : "Xem tất cả dịch vụ pháp lý →"}
                      </Link>
                    </div>
                  )}

                  {/* Sub-menu Cẩm nang Mobile */}
                  {item.matchKey === "posts" && isExpanded && (
                    <div className="bg-vanich-paper/50 border-t border-vanich-line/60 py-2 px-4 normal-case space-y-1">
                      {featuredHandbookPosts.map((post) => (
                        <Link
                          key={post.id}
                          href={`/${lang}/posts/${post.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex justify-between items-center py-2 px-3 text-xs text-vanich-ink hover:text-vanich-red hover:bg-white rounded"
                        >
                          <span className="line-clamp-1">{post.title}</span>
                          {post.category?.hanziBadge && (
                            <em className="font-hanzi font-bold text-xs text-vanich-gold not-italic shrink-0 ml-2">
                              {post.category.hanziBadge}
                            </em>
                          )}
                        </Link>
                      ))}
                      {hasDynamicCategories &&
                        topCategories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/${lang}/posts?category=${cat.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex justify-between items-center py-2 px-3 text-xs text-vanich-ink hover:text-vanich-red hover:bg-white rounded"
                          >
                            <span className="line-clamp-1">{cat.name}</span>
                            {cat.hanziBadge && (
                              <em className="font-hanzi font-bold text-xs text-vanich-gold not-italic shrink-0 ml-2">
                                {cat.hanziBadge}
                              </em>
                            )}
                          </Link>
                        ))}
                      <Link
                        href={`/${lang}/posts`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-2 px-3 text-xs font-semibold text-vanich-red-deep hover:underline"
                      >
                        {isZh ? "查看全部文章专栏 →" : "Xem tất cả bài viết →"}
                      </Link>
                    </div>
                  )}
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
