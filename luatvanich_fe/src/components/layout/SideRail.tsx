"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { SealStamp } from "@/components/ui/seal-stamp";
import { scrollToAnchor } from "@/lib/utils";
import { useSideRail } from "@/components/layout/SideRailContext";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import {
  SIDERAIL_SECTIONS,
  SIDERAIL_ABOUT_SECTIONS,
  SIDERAIL_NHAT_HUY_SECTIONS,
  SIDERAIL_ANCHOR_IDS,
  SIDERAIL_PAGE_TITLES,
  SIDERAIL_CONTROLS,
} from "@/constants";
import { useSiteSetting } from "@/features/site-settings";

export function SideRail() {
  const SITE_INFO = useSiteSetting("site_info");
  const { isOpen, toggleRail } = useSideRail();
  const [activeSection, setActiveSection] = useState("top");
  const [scrollProgress, setScrollProgress] = useState(0);
  const params = useParams();
  const pathname = usePathname();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  const isHome =
    pathname === `/${lang}` ||
    pathname === `/${lang}/` ||
    pathname === "/" ||
    pathname === "";

  const isAbout =
    pathname === `/${lang}/about` || pathname === `/${lang}/about/`;

  const isNhatHuy =
    pathname === `/${lang}/nhat-huy` || pathname === `/${lang}/nhat-huy/`;

  // Trang hiển thị nav sections thay vì scroll bar
  const hasNavSections = isHome || isAbout || isNhatHuy;
  const activeSections = isAbout
    ? SIDERAIL_ABOUT_SECTIONS
    : isNhatHuy
      ? SIDERAIL_NHAT_HUY_SECTIONS
      : SIDERAIL_SECTIONS;
  const aboutAnchorIds = SIDERAIL_ABOUT_SECTIONS.map((s) => s.id);
  const nhatHuyAnchorIds = SIDERAIL_NHAT_HUY_SECTIONS.map((s) => s.id);

  let pageTitleObj: { vi: string; zh: string } = SIDERAIL_PAGE_TITLES.default;
  if (pathname.includes("/legal-services")) {
    pageTitleObj = SIDERAIL_PAGE_TITLES.legalServices;
  } else if (pathname.includes("/posts")) {
    pageTitleObj = SIDERAIL_PAGE_TITLES.posts;
  } else if (pathname.includes("/offices")) {
    pageTitleObj = SIDERAIL_PAGE_TITLES.offices;
  } else if (pathname.includes("/about")) {
    pageTitleObj = SIDERAIL_PAGE_TITLES.about;
  } else if (pathname.includes("/lawyers")) {
    pageTitleObj = pathname.split("/lawyers/")[1]
      ? SIDERAIL_PAGE_TITLES.lawyerDetail
      : SIDERAIL_PAGE_TITLES.lawyers;
  }
  const pageTitle = isZh ? pageTitleObj.zh : pageTitleObj.vi;

  useEffect(() => {
    const handleScroll = () => {
      const h = document.documentElement;
      const totalScroll = h.scrollHeight - h.clientHeight;
      if (totalScroll > 0) {
        const p = Math.min(Math.max((h.scrollTop / totalScroll) * 100, 0), 100);
        setScrollProgress(p);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (!hasNavSections) return;

    const anchorIds = isAbout
      ? aboutAnchorIds
      : isNhatHuy
        ? ["top", ...nhatHuyAnchorIds]
        : ["top", ...SIDERAIL_ANCHOR_IDS.slice(1)];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id || "top");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    anchorIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [hasNavSections, isAbout, isNhatHuy]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    if (scrollToAnchor(e, targetId)) {
      setActiveSection(targetId);
    }
  };
  return (
    <>
      {/* Thanh đo tiến trình cuộn trên đỉnh */}
      <div
        className={`fixed top-0 right-0 h-[3px] z-[90] pointer-events-none transition-[left] duration-300 ease-in-out ${
          isOpen ? "left-0 lg:left-[84px]" : "left-0"
        }`}
      >
        <div
          className="h-full bg-gradient-to-r from-vanich-red via-vanich-gold to-vanich-gold-light transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Thanh Rail bên trái */}
      <aside
        className={`fixed left-0 top-0 bottom-0 w-[84px] bg-vanich-navy-deep hidden lg:flex flex-col items-center justify-between py-[22px] z-40 border-r border-vanich-gold/35 select-none transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Con dấu đỉnh Vạn */}
        <Link
          href={`/${lang}#top`}
          onClick={(e) => isHome && handleNavClick(e, "top")}
          aria-label={
            isZh
              ? SIDERAIL_CONTROLS.homeAria.zh
              : SIDERAIL_CONTROLS.homeAria.vi
          }
          className="shrink-0 transition-transform hover:scale-105"
        >
          <SealStamp
            char={SITE_INFO.brand.sealChar}
            size="md"
            variant="gold"
            className="w-[46px] h-[46px]"
          />
        </Link>

        {hasNavSections ? (
          <nav className="flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <div className="min-h-full flex flex-col gap-5 items-center justify-center">
              {activeSections.map((item) => (
                <a
                  key={item.id}
                  href={isHome ? `/${lang}#${item.id}` : `#${item.id}`}
                  onClick={(e) => handleNavClick(e as React.MouseEvent<HTMLAnchorElement>, item.id)}
                  className={`shrink-0 flex flex-col items-center gap-1.5 text-[10.5px] font-sans font-medium tracking-wider transition-colors ${
                    activeSection === item.id
                      ? "text-vanich-gold-light"
                      : "text-vanich-mute-ice-dim hover:text-vanich-gold-light"
                  }`}
                >
                  <i
                    className={`font-royal font-bold text-[15px] not-italic ${
                      activeSection === item.id
                        ? "border-b-2 border-vanich-gold pb-0.5"
                        : ""
                    }`}
                  >
                    {item.num}
                  </i>
                  <span className="[writing-mode:vertical-rl] tracking-[2px] uppercase">
                    {isZh ? item.label.zh : item.label.vi}
                  </span>
                </a>
              ))}
            </div>
          </nav>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center gap-[18px] py-[26px]">
            <span className="[writing-mode:vertical-rl] text-vanich-gold-light font-semibold text-[11px] font-sans tracking-[4px] uppercase select-none">
              {pageTitle}
            </span>
            <div className="flex-1 w-[2px] bg-white/15 relative min-h-[60px] rounded-full overflow-hidden">
              <i
                className="absolute left-0 top-0 w-full bg-gradient-to-b from-vanich-gold-light to-vanich-red transition-all duration-75 not-italic"
                style={{ height: `${scrollProgress}%` }}
              />
            </div>
          </div>
        )}

        <div className="shrink-0 flex flex-col items-center gap-3">
          {/* Nút Toggle thu gọn thanh rail ở chân rail */}
          <button
            type="button"
            onClick={toggleRail}
            aria-label={
              isZh
                ? SIDERAIL_CONTROLS.collapse.zh
                : SIDERAIL_CONTROLS.collapse.vi
            }
            title={
              isZh
                ? SIDERAIL_CONTROLS.collapse.zh
                : SIDERAIL_CONTROLS.collapse.vi
            }
            className="w-[42px] h-[42px] flex items-center justify-center text-vanich-gold hover:text-vanich-gold-light transition-colors cursor-pointer group"
          >
            <PanelLeftClose className="size-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>
        </div>
      </aside>

      {/* Nút Toggle mở lại thanh rail khi rail đang bị ẩn */}
      {!isOpen && (
        <button
          type="button"
          onClick={toggleRail}
          aria-label={
            isZh ? SIDERAIL_CONTROLS.expand.zh : SIDERAIL_CONTROLS.expand.vi
          }
          title={
            isZh ? SIDERAIL_CONTROLS.expand.zh : SIDERAIL_CONTROLS.expand.vi
          }
          className="fixed left-2 bottom-6 w-10 h-10 text-vanich-gold hover:text-vanich-gold-light hidden lg:flex items-center justify-center z-50 transition-all cursor-pointer group hover:scale-110 drop-shadow-md"
        >
          <PanelLeftOpen className="size-7 group-hover:translate-x-0.5 transition-transform" />
        </button>
      )}
    </>
  );
}
