"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePublicLegalServiceBySlug, usePublicLegalServices } from "../../queries/useServiceQuery";
import { useQuery } from "@tanstack/react-query";
import { lawyersService } from "@/features/lawyers/services/lawyers.service";
import type { PricingPackage, ProcessStep, ScopeItem } from "../../types/service.types";
import type { LawyerPublicItem } from "@/features/lawyers/types/lawyers.types";
import { EmptyState } from "@/components/ui/empty-state";
import { DetailPageSkeleton } from "@/components/ui/loading-skeleton";
import { SERVICES_PAGE } from "@/constants/services.constants";
import { useSiteSetting } from "@/features/site-settings/context/SiteSettingsContext";

// ─── Helpers ────────────────────────────────────────────────────────────────

function billingLabel(type: string | null | undefined, isZh: boolean) {
  if (!type) return "—";
  const map = SERVICES_PAGE.detail.billingLabels[type];
  if (!map) return type;
  return isZh ? map.zh : map.vi;
}

// SVG avatar for lawyer card (matches template .lc svg)
function LawyerSVGAvatar({ seed }: { seed: number }) {
  const id = `lg${seed}`;
  const hairColor = seed % 2 === 0 ? "#2a1c16" : "#161214";
  return (
    <svg viewBox="0 0 100 125" aria-hidden="true" className="w-full h-full object-cover border-r-[3px] border-vanich-gold">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2c4a88" />
          <stop offset="1" stopColor="#0b1d3f" />
        </linearGradient>
      </defs>
      <rect width="100" height="125" fill={`url(#${id})`} />
      <circle cx="50" cy="52" r="40" fill="#f0d28a" opacity=".12" />
      <path d="M28 62c-7-34 11-48 22-48s29 14 22 48v30H28z" fill={hairColor} />
      <path d="M6 125c0-30 16-42 44-44 28 2 44 14 44 44z" fill="#0d121c" />
      <path d="M38 82l-10 43M62 82l10 43" stroke="#f0d28a" strokeWidth=".8" fill="none" opacity=".6" />
      <path d="M38 82l12 16 12-16v14l-12 29-12-29z" fill="#f3f5f9" />
      <path d="M47 96h6l3 29h-12z" fill="#a3171e" />
      <ellipse cx="50" cy="52" rx="15" ry="19" fill="#e0b293" />
      <path d="M34 48c-2-20 32-20 32 0-6-9-26-9-32 0z" fill={hairColor} />
    </svg>
  );
}

// ─── Skeleton ──────────────────────────────────────────────────────────────
function SkeletonHero() {
  return (
    <section className="relative bg-[linear-gradient(135deg,#071530,#0f2a58_60%,#0b1d3f)] text-white overflow-hidden py-24 animate-pulse">
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <div className="h-4 w-48 bg-white/20 rounded mb-8" />
        <div className="h-16 w-2/3 bg-white/20 rounded mb-5" />
        <div className="h-5 w-1/2 bg-white/10 rounded mb-8" />
        <div className="flex gap-4">
          <div className="h-12 w-40 bg-white/20 rounded" />
          <div className="h-12 w-40 bg-white/10 rounded" />
        </div>
      </div>
    </section>
  );
}

// ─── Eyebrow ──────────────────────────────────────────────────────────────
function Eyebrow({ hanzi, label, light = false }: { hanzi?: string; label: string; light?: boolean }) {
  return (
    <div className={`font-sans font-medium text-[12px] tracking-[3px] uppercase flex items-center ${light ? "text-vanich-gold-light" : "text-vanich-red"}`}>
      {hanzi && <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">{hanzi}</b>}
      {label}
    </div>
  );
}

// ─── Section Header (.hd) ─────────────────────────────────────────────────
function SectionHeader({
  eyeHanzi,
  eyeLabel,
  title,
  desc,
  singleCol = false,
}: {
  eyeHanzi?: string;
  eyeLabel: string;
  title: string;
  desc?: string;
  singleCol?: boolean;
}) {
  return (
    <div
      className={`mb-11 ${singleCol ? "" : "grid grid-cols-1 lg:grid-cols-2 gap-12 items-end"}`}
    >
      <div>
        <Eyebrow hanzi={eyeHanzi} label={eyeLabel} />
        <h2 className="font-royal font-bold text-[36px] sm:text-[46px] text-vanich-navy mt-3 mb-0 after:block after:w-14 after:h-[3px] after:bg-vanich-red after:mt-4">
          {title}
        </h2>
      </div>
      {desc && !singleCol && (
        <p className="font-sans text-vanich-mute m-0">{desc}</p>
      )}
    </div>
  );
}

// ─── Checkmark list (.ck) ─────────────────────────────────────────────────
function CheckList({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="list-none p-0 m-0">
      {items.map((item, i) => (
        <li
          key={i}
          className={`relative pl-8 py-2.5 border-t text-[15px] ${light
            ? "border-white/20 text-[#dbe3f5]"
            : "border-vanich-line text-vanich-ink-soft"
            } before:content-[''] before:absolute before:left-1 before:top-[18px] before:w-2.5 before:h-2.5 before:rotate-45 ${light ? "before:bg-vanich-gold-light" : "before:bg-vanich-red"
            }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────

interface LegalServiceDetailViewProps {
  lang: string;
  slug?: string;
}

export function LegalServiceDetailView({ lang, slug }: LegalServiceDetailViewProps) {
  const isZh = lang === "zh-CN";
  const { contact } = useSiteSetting("site_info");
  const hotline = contact.hanoiHotlines[1] ?? contact.hanoiHotlines[0];
  const [activeNav, setActiveNav] = useState<string>("tongquan");

  // Data fetching
  const { data: service, isLoading, isError } = usePublicLegalServiceBySlug(slug ?? "", lang);

  const { data: allLawyers = [] } = useQuery({
    queryKey: ["lawyers-public", lang],
    queryFn: () => lawyersService.getPublicLawyers(lang),
    staleTime: 1000 * 60 * 5,
  });
  const displayLawyers: LawyerPublicItem[] = allLawyers.slice(0, 4);

  const { data: allServices = [] } = usePublicLegalServices(lang);
  const relatedServices = allServices
    .filter((s) => s.slug !== slug && s.practiceAreaId === service?.practiceAreaId)
    .slice(0, 3);

  // Always-visible nav
  const navItems = [
    { id: "tongquan", vi: "Tổng quan", zh: "总览" },
    { id: "phamvi", vi: "Phạm vi", zh: "范围" },
    { id: "vidu", vi: "Ví dụ", zh: "示例" },
    { id: "quytrinh", vi: "Quy trình", zh: "流程" },
    { id: "goi", vi: "Gói dịch vụ", zh: "方案" },
    { id: "luat-su", vi: "Luật sư phụ trách", zh: "团队" },
    { id: "hoidap", vi: "Hỏi đáp", zh: "问答" },
  ];

  // ScrollSpy
  useEffect(() => {
    const ids = navItems.map((n) => n.id);
    const handleScroll = () => {
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveNav(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // States
  if (isLoading) return <DetailPageSkeleton />;
  if (isError || !service) {
    return (
      <EmptyState
        variant="fullpage"
        title={isZh ? "未找到该法律服务" : "Không tìm thấy dịch vụ pháp lý"}
        description={
          isZh
            ? "该法律服务可能已被归档、调整链接或尚未正式发布。请返回服务目录查看其他业务领域。"
            : "Dịch vụ pháp lý này có thể đã thay đổi đường dẫn hoặc đang được cập nhật. Vui lòng quay lại danh mục dịch vụ để tra cứu."
        }
        actionText={isZh ? "返回法律服务名录" : "Quay lại danh mục dịch vụ"}
        actionHref={`/${lang}/legal-services`}
        hanziSeal="律"
      />
    );
  }

  const hasScope = service.scopeItems && service.scopeItems.length > 0;
  const hasSteps = service.processSteps && service.processSteps.length > 0;
  const hasPackages = service.pricingPackages && service.pricingPackages.length > 0;
  const hasWhen = service.whenNeededCases && service.whenNeededCases.length > 0;

  // Placeholder data
  const placeholderSteps: ProcessStep[] = SERVICES_PAGE.detail.placeholderSteps.map((s) => ({
    hanzi: s.hanzi,
    timeline: isZh ? s.timeline.zh : s.timeline.vi,
    title: isZh ? s.title.zh : s.title.vi,
    desc: isZh ? s.desc.zh : s.desc.vi,
  }));
  const placeholderScope: ScopeItem[] = [
    { hanzi: "待", title: isZh ? "即将更新" : "Chưa cập nhật", desc: isZh ? "内容即将更新" : "Nội dung sắp được cập nhật" },
    { hanzi: "更", title: isZh ? "即将更新" : "Chưa cập nhật", desc: isZh ? "内容即将更新" : "Nội dung sắp được cập nhật" },
    { hanzi: "新", title: isZh ? "即将更新" : "Chưa cập nhật", desc: isZh ? "内容即将更新" : "Nội dung sắp được cập nhật" },
  ];
  const placeholderPackages: PricingPackage[] = [
    { name: isZh ? "基础" : "Cơ bản", hanzi: "基", price: "", features: [isZh ? "即将更新" : "Thông tin sắp được cập nhật"], isPopular: false },
    { name: isZh ? "标准" : "Tiêu chuẩn", hanzi: "标", price: "", features: [isZh ? "即将更新" : "Thông tin sắp được cập nhật"], isPopular: true },
    { name: isZh ? "高级" : "Nâng cao", hanzi: "高", price: "", features: [isZh ? "即将更新" : "Thông tin sắp được cập nhật"], isPopular: false },
  ];

  const displaySteps = hasSteps ? service.processSteps! : placeholderSteps;
  const displayScope = hasScope ? service.scopeItems! : placeholderScope;
  const displayPackages = hasPackages ? service.pricingPackages! : placeholderPackages;

  // Sidebar TOC items
  const tocItems = navItems.map((n) => ({ id: n.id, label: isZh ? n.zh : n.vi }));

  return (
    <>
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 1. Hero (.ph) */}
      <section
        className="relative bg-[radial-gradient(800px_420px_at_85%_10%,rgba(194,154,69,0.2),transparent_60%),radial-gradient(600px_400px_at_0%_100%,rgba(163,23,30,0.3),transparent_60%),linear-gradient(135deg,#071530,#0f2a58_60%,#0b1d3f)] text-white overflow-hidden"
      >
        {/* Hanzi watermark */}
        {service.hanziBadge && (
          <div
            className="absolute right-[30px] -bottom-[130px] font-chinese font-bold text-[260px] sm:text-[380px] lg:text-[480px] leading-none text-transparent select-none pointer-events-none z-0"
            style={{ WebkitTextStroke: "1px rgba(194,154,69,0.22)" }}
            aria-hidden="true"
          >
            {service.hanziBadge}
          </div>
        )}

        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 relative z-10 pt-11 pb-[70px]">
          {/* Breadcrumb */}
          <nav className="flex gap-2.5 flex-wrap text-[13px] text-[#aab6d0] mb-[34px] font-sans" aria-label="Breadcrumb">
            <Link href={`/${lang}`} className="hover:text-vanich-gold-light transition-colors">
              {isZh ? "首页" : "Trang chủ"}
            </Link>
            <span className="before:content-['/'] before:mr-2.5 before:opacity-50">
              <Link href={`/${lang}/legal-services`} className="hover:text-vanich-gold-light transition-colors">
                {isZh ? "法律服务" : "Dịch vụ pháp lý"}
              </Link>
            </span>
            <span className="before:content-['/'] before:mr-2.5 before:opacity-50">
              <b className="font-normal text-vanich-gold-light">{service.title}</b>
            </span>
          </nav>

          {/* Title block */}
          <div className="max-w-[780px]">
            <div className="font-sans font-medium text-[12px] tracking-[3px] uppercase text-vanich-gold-light flex items-center mb-2">
              {service.hanziBadge && (
                <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">{service.hanziBadge}</b>
              )}
              {service.practiceArea?.name ?? (isZh ? "法律服务" : "Dịch vụ pháp lý")}
            </div>
            <h1 className="font-royal font-bold text-[48px] sm:text-[64px] lg:text-[78px] leading-[1.08] text-white my-4 lg:my-5">
              {service.title}
            </h1>
            {service.excerpt && (
              <p className="text-[#b6c0d6] text-base sm:text-[18px] max-w-[600px] leading-relaxed mb-8 font-sans">
                {service.excerpt}
              </p>
            )}
            <div className="flex gap-3.5 flex-wrap">
              <a
                href="#lienhe-cta"
                className="inline-flex items-center gap-2.5 bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-[0_8px_20px_rgba(163,23,30,0.3)] hover:brightness-110 transition-all"
              >
                {isZh ? "预约律师咨询" : "Đặt lịch tư vấn"}
              </a>
              <a
                href="#goi"
                className="inline-flex items-center gap-2.5 bg-transparent text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10 transition-all"
              >
                {isZh ? "查看服务方案" : "Xem gói dịch vụ"}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 2. Fact bar (.fa) */}
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10 -mt-[46px] relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 bg-white shadow-[0_18px_50px_rgba(11,29,63,0.18)] border-t-[3px] border-vanich-gold">
          {[
            { label: isZh ? "服务周期" : "Thời gian", value: service.durationEstimate ?? "—" },
            { label: isZh ? "计费方式" : "Hình thức phí", value: billingLabel(service.billingType, isZh) },
            { label: isZh ? "工作语言" : "Ngôn ngữ", value: service.supportedLanguages ?? "VI · 中文" },
            { label: isZh ? "主办律师" : "Luật sư phụ trách", value: displayLawyers.length > 0 ? `${displayLawyers.length} ${isZh ? "位" : "người"}` : "Vạn Ích" },
          ].map((fa, i) => (
            <div
              key={i}
              className={`px-6 lg:px-7 py-6 ${i < 3 ? "border-r border-vanich-line" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""}`}
            >
              <small className="font-sans font-semibold text-[11px] tracking-[2px] uppercase text-vanich-red block mb-1">
                {fa.label}
              </small>
              <b className="font-royal font-bold text-2xl lg:text-[28px] text-vanich-navy block">{fa.value}</b>
            </div>
          ))}
        </div>
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 3. Sticky sub-nav (.sn) */}
      <nav
        className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-vanich-line mt-6"
        aria-label="Mục trong trang"
      >
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 flex gap-7 overflow-x-auto whitespace-nowrap">
          {tocItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`py-4 font-sans font-semibold text-[13px] tracking-wide border-b-[3px] transition-colors flex-none ${activeNav === item.id
                ? "text-vanich-red border-b-vanich-red"
                : "text-vanich-mute border-b-transparent hover:text-vanich-red"
                }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 4. Layout: article + aside */}
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-[70px] pt-[70px] pb-[90px]">

          {/* ── LEFT: Article ─────────────────────────────────────────────────── */}
          <article>

            {/* ── §1 Tổng quan ───────────────────────────────────────────────── */}
            <section id="tongquan" className="scroll-mt-[150px] space-y-10">
              {/* Top: Title & Overview Content (full article width) */}
              <div>
                <Eyebrow hanzi={service.hanziBadge ?? "总"} label={isZh ? "总览" : "Tổng quan"} />
                <h2 className="font-royal font-bold text-[32px] sm:text-[44px] lg:text-[46px] leading-[1.15] text-vanich-navy mt-3 mb-6">
                  {service.excerpt ?? service.title}
                </h2>
                {service.contentHtml ? (
                  <div
                    className="font-sans text-[16.5px] leading-[1.9] text-[#27324a] [&_p]:mb-5 [&_h2]:font-royal [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-vanich-navy [&_h2]:mt-6 [&_h2]:mb-3"
                    dangerouslySetInnerHTML={{ __html: service.contentHtml }}
                  />
                ) : service.excerpt ? (
                  <p className="font-sans text-[16.5px] leading-[1.9] text-[#27324a]">{service.excerpt}</p>
                ) : (
                  <p className="font-sans text-[16.5px] leading-[1.9] text-vanich-mute italic">
                    {isZh ? "内容即将更新。" : "Nội dung giới thiệu chi tiết sẽ được cập nhật sớm."}
                  </p>
                )}
              </div>

              {/* Bottom: Creative "Bạn cần dịch vụ này khi" Scenario Grid */}
              <div className="relative bg-[#fbf7ee] border border-vanich-line border-t-[3px] border-t-vanich-red p-6 sm:p-8 overflow-hidden">
                {/* Subtle watermark hanzi */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -right-3 -bottom-6 font-chinese font-bold text-[140px] leading-none text-vanich-gold/10"
                >
                  {service.hanziBadge ?? "案"}
                </span>

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <div>
                      <span className="font-sans font-semibold text-[11px] tracking-[2.5px] uppercase text-vanich-red block mb-1">
                        {isZh ? "适用场景" : "Dấu hiệu nhận biết"}
                      </span>
                      <h3 className="font-royal font-bold text-[26px] sm:text-[30px] text-vanich-navy m-0 leading-tight">
                        {isZh ? "您在何种情况下需要此服务" : "Bạn cần dịch vụ này khi"}
                      </h3>
                    </div>
                    {hasWhen && (
                      <span className="font-sans text-[11px] font-semibold tracking-[1.5px] uppercase px-3 py-1 bg-white border border-vanich-line text-vanich-navy">
                        {service.whenNeededCases!.length} {isZh ? "项核心情形" : "tình huống"}
                      </span>
                    )}
                  </div>

                  {hasWhen ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {service.whenNeededCases!.map((item, idx) => (
                        <div
                          key={idx}
                          className="group bg-white border border-vanich-line p-4 sm:p-5 flex items-start gap-3.5 shadow-[0_4px_14px_rgba(11,29,63,0.04)] transition-all duration-200 hover:border-vanich-gold hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(11,29,63,0.09)]"
                        >
                          <span className="flex-none w-8 h-8 bg-vanich-navy text-vanich-gold-light border border-vanich-gold/60 font-royal font-bold text-[15px] flex items-center justify-center group-hover:bg-vanich-red group-hover:text-white group-hover:border-vanich-red transition-colors">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <p className="font-sans text-[14.5px] leading-[1.65] text-vanich-ink-soft m-0 pt-0.5">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="font-sans text-sm text-vanich-mute italic m-0">
                      {isZh ? "内容即将更新。" : "Thông tin tình huống sẽ được cập nhật sớm."}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* ── §2 Phạm vi (.g3) ─────────────────────────────────────────────── */}
            <section id="phamvi" className="scroll-mt-[150px] mt-20 pt-20 border-t border-vanich-line">
              <SectionHeader
                eyeHanzi="范"
                eyeLabel={isZh ? "工作范围" : "Phạm vi công việc"}
                title={isZh ? "我们承接的具体事项" : "Chúng tôi đảm nhận những gì"}
                desc={isZh ? "您可以选择单项或全套服务。" : "Bạn có thể chọn từng phần hoặc trọn gói."}
              />
              {!hasScope && (
                <p className="font-sans text-xs text-vanich-mute mb-4 italic">
                  {isZh ? "以下为占位内容，实际内容即将更新。" : "Nội dung bên dưới là tạm thời, sẽ được cập nhật sớm."}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayScope.map((item: ScopeItem, idx) => (
                  <div
                    key={idx}
                    className="relative bg-gradient-to-br from-vanich-navy to-[#16336a] text-white border border-vanich-gold/30 border-t-[3px] border-t-vanich-gold p-7 lg:p-[30px] shadow-[0_12px_30px_rgba(11,29,63,0.16)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(11,29,63,0.28)] hover:border-vanich-gold after:content-[''] after:absolute after:right-2.5 after:bottom-2.5 after:w-5 after:h-5 after:border-r-[1.5px] after:border-b-[1.5px] after:border-vanich-gold"
                  >
                    {item.hanzi && (
                      <i className="font-chinese font-bold not-italic text-[54px] leading-none text-vanich-gold-light block">
                        {item.hanzi}
                      </i>
                    )}
                    <h3 className="font-royal font-bold text-[26px] mt-3 mb-2 text-white">{item.title}</h3>
                    <p className="font-sans text-[14.5px] text-[#cbd5e1] m-0 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── §3 Ví dụ đối chiếu (.bl) ─────────────────────────────────────── */}
            <section id="vidu" className="scroll-mt-[150px] mt-20 pt-20 border-t border-vanich-line">
              <SectionHeader
                eyeHanzi="示"
                eyeLabel={isZh ? "对照示例" : "Ví dụ đối chiếu"}
                title={
                  service.comparisonExample?.title ||
                  (isZh ? "双语条款对比示意" : "Điểm lệch được đánh dấu như thế nào")
                }
                desc={
                  service.comparisonExample?.desc ||
                  (isZh ? "每项条款并排比较，让您直观看到差异所在。" : "Mỗi điều khoản được so sánh song song để bạn thấy ngay chỗ khác nhau.")
                }
              />
              {service.comparisonExample ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 border border-vanich-line bg-white shadow-[0_10px_30px_rgba(11,29,63,0.07)]">
                    <div className="p-6 lg:p-7">
                      <div className="flex justify-between font-sans font-semibold text-[11.5px] tracking-[2px] uppercase text-vanich-mute border-b border-vanich-line pb-2.5 mb-3.5">
                        <span>{isZh ? "越南语版本" : "Bản tiếng Việt"}</span>
                        <span>{service.comparisonExample.viClause}</span>
                      </div>
                      <h3 className="font-royal font-bold text-[22px] text-vanich-navy mb-2">
                        {service.comparisonExample.viTerm}
                      </h3>
                      <div
                        className="font-sans text-[15px] leading-[1.7] m-0 text-vanich-ink-soft [&_mark]:bg-vanich-red/10 [&_mark]:text-vanich-red-dark [&_mark]:px-1 [&_mark]:font-semibold [&_mark]:border-b-2 [&_mark]:border-vanich-red"
                        dangerouslySetInnerHTML={{ __html: service.comparisonExample.viContent }}
                      />
                    </div>
                    <div className="p-6 lg:p-7 bg-[#fbf9f4] border-t md:border-t-0 md:border-l border-vanich-line">
                      <div className="flex justify-between font-sans font-semibold text-[11.5px] tracking-[2px] uppercase text-vanich-mute border-b border-vanich-line pb-2.5 mb-3.5">
                        <span>{isZh ? "中文版本" : "Bản tiếng Trung"}</span>
                        <span>{service.comparisonExample.zhClause}</span>
                      </div>
                      <h3 className="font-chinese font-bold text-[22px] text-vanich-navy mb-2">
                        {service.comparisonExample.zhTerm}
                      </h3>
                      <div
                        className="font-chinese text-[16px] leading-[2] m-0 text-vanich-ink-soft [&_mark]:bg-vanich-red/10 [&_mark]:text-vanich-red-dark [&_mark]:px-1 [&_mark]:font-semibold [&_mark]:border-b-2 [&_mark]:border-vanich-red"
                        dangerouslySetInnerHTML={{ __html: service.comparisonExample.zhContent }}
                      />
                    </div>
                    {/* Flag alert */}
                    <div className="col-span-1 md:col-span-2 bg-vanich-red text-white px-7 py-3.5 flex gap-4 items-center font-sans text-[14px]">
                      <b className="font-sans font-semibold text-[11px] tracking-[2px] uppercase border border-white/50 px-2.5 py-1 whitespace-nowrap flex-none">
                        {service.comparisonExample.flagLabel || (isZh ? "发现差异" : "Phát hiện lệch")}
                      </b>
                      <span>{service.comparisonExample.flagContent}</span>
                    </div>
                  </div>
                  {service.comparisonExample.note && (
                    <p className="font-sans text-[12.5px] text-vanich-mute mt-3 italic">
                      {service.comparisonExample.note}
                    </p>
                  )}
                </>
              ) : (
                <div className="border border-vanich-line bg-white p-8 text-center font-sans text-vanich-mute">
                  <div className="font-chinese text-[56px] text-vanich-gold/25 leading-none mb-2">例</div>
                  {isZh
                    ? "该服务的双语条款对照示例即将更新。"
                    : "Ví dụ đối chiếu điều khoản cho dịch vụ này sẽ được cập nhật sớm."}
                </div>
              )}
            </section>

            {/* ── §4 Quy trình (.st4) ──────────────────────────────────────────── */}
            <section id="quytrinh" className="scroll-mt-[150px] mt-20 pt-20 border-t border-vanich-line">
              <SectionHeader
                eyeHanzi="流"
                eyeLabel={isZh ? "服务流程" : "Quy trình dịch vụ"}
                title={isZh ? "从接案到交付" : "Từ tiếp nhận đến bàn giao"}
                desc={isZh ? "每个步骤均有书面文件和明确时限。" : "Mọi bước đều có văn bản và thời hạn rõ ràng."}
              />
              {!hasSteps && (
                <p className="font-sans text-xs text-vanich-mute mb-4 italic">
                  {isZh ? "以下为占位内容，实际内容即将更新。" : "Nội dung bên dưới là tạm thời, sẽ được cập nhật sớm."}
                </p>
              )}
              {/* 4-step horizontal (.st4) */}
              <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8">
                {/* Gold connecting line (desktop only) */}
                <div className="hidden lg:block absolute left-0 right-0 top-[27px] h-px bg-vanich-gold z-0" />
                {displaySteps.map((step: ProcessStep, idx) => (
                  <div key={idx} className="relative z-10 pr-7">
                    {/* Step box */}
                    <div
                      className="w-[54px] h-[54px] bg-vanich-navy text-vanich-gold-light font-chinese font-bold text-[24px] flex items-center justify-center border border-vanich-gold"
                    >
                      {step.hanzi ?? String(idx + 1).padStart(2, "0")}
                    </div>
                    {step.timeline && (
                      <small className="block mt-4 font-sans font-semibold text-[11px] tracking-[2px] uppercase text-vanich-red">
                        {step.timeline}
                      </small>
                    )}
                    <h3 className="font-royal font-bold text-[25px] text-vanich-navy mt-1 mb-1.5">{step.title}</h3>
                    <p className="font-sans text-[14.5px] text-vanich-mute m-0 leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── §5 Gói dịch vụ (.pk) ─────────────────────────────────────────── */}
            <section id="goi" className="scroll-mt-[150px] mt-20 pt-20 border-t border-vanich-line">
              <SectionHeader
                eyeHanzi="方"
                eyeLabel={isZh ? "服务方案" : "Gói dịch vụ"}
                title={isZh ? "选择适合您的方案" : "Chọn gói phù hợp với bạn"}
                desc={isZh ? "报价以书面形式在接案前确认，金额视合同复杂程度而定。" : "Báo phí bằng văn bản trước khi nhận vụ việc. Mức phí tùy độ phức tạp."}
              />
              {!hasPackages && (
                <p className="font-sans text-xs text-vanich-mute mb-4 italic">
                  {isZh ? "以下为占位内容，实际内容即将更新。" : "Nội dung bên dưới là tạm thời, sẽ được cập nhật sớm."}
                </p>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {displayPackages.map((pkg: PricingPackage, idx) => (
                  <div
                    key={idx}
                    className={`relative flex flex-col p-[34px_30px] ${pkg.isPopular
                      ? "bg-gradient-to-br from-vanich-navy to-[#16336a] text-white border-t-[4px] border-vanich-red -translate-y-3.5 shadow-[0_24px_50px_rgba(11,29,63,0.3)]"
                      : "bg-white border border-vanich-line"
                      }`}
                  >
                    {pkg.isPopular && (
                      <span className="absolute -top-3.5 right-5 bg-vanich-red text-white font-sans font-semibold text-[11px] tracking-[2px] uppercase px-3.5 py-1">
                        {isZh ? "推荐" : "Phổ biến"}
                      </span>
                    )}
                    {pkg.hanzi && (
                      <span className={`font-chinese font-bold text-[48px] leading-none mb-1 block ${pkg.isPopular ? "text-vanich-gold-light/60" : "text-vanich-gold/40"}`}>
                        {pkg.hanzi}
                      </span>
                    )}
                    <h3 className={`font-royal font-bold text-[32px] mb-0 ${pkg.isPopular ? "text-white" : "text-vanich-navy"}`}>
                      {pkg.name}
                    </h3>
                    {pkg.price && (
                      <p className={`font-sans font-bold text-[17px] mt-1 mb-4 ${pkg.isPopular ? "text-vanich-gold-light" : "text-vanich-red"}`}>
                        {pkg.price}
                      </p>
                    )}
                    <div className="flex-1 mt-4">
                      <CheckList items={pkg.features} light={pkg.isPopular} />
                    </div>
                    <a
                      href="#lienhe-cta"
                      className={`mt-8 block text-center font-sans font-semibold text-[12px] tracking-[1.3px] uppercase py-3 transition-all ${pkg.isPopular
                        ? "bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white hover:brightness-110"
                        : "border border-vanich-navy text-vanich-navy hover:bg-vanich-navy hover:text-white"
                        }`}
                    >
                      {isZh ? "立即咨询" : "Nhận báo phí"}
                    </a>
                  </div>
                ))}
              </div>
            </section>

            {/* ── §6 Luật sư (.lg2) ────────────────────────────────────────────── */}
            <section id="luat-su" className="scroll-mt-[150px] mt-20 pt-20 border-t border-vanich-line">
              <SectionHeader
                eyeHanzi="团"
                eyeLabel={isZh ? "主办律师" : "Luật sư phụ trách"}
                title={isZh ? "直接处理您案件的律师" : "Người trực tiếp xử lý vụ việc của bạn"}
                desc={isZh ? "团队成员均可用越南语和中文工作。" : "Các luật sư đều làm việc bằng tiếng Việt và tiếng Trung."}
              />
              {displayLawyers.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {displayLawyers.map((lawyer: LawyerPublicItem, idx) => (
                    <Link
                      key={lawyer.id}
                      href={`/${lang}/luat-su/${lawyer.slug}`}
                      className="group grid grid-cols-[150px_1fr] bg-white border border-vanich-line transition-all duration-200 hover:border-vanich-gold hover:shadow-[0_16px_32px_rgba(11,29,63,0.12)]"
                    >
                      {/* Avatar */}
                      <div className="overflow-hidden">
                        {lawyer.avatarUrl ? (
                          <Image
                            src={lawyer.avatarUrl}
                            alt={lawyer.fullName}
                            width={150}
                            height={188}
                            className="object-cover w-full h-full border-r-[3px] border-vanich-gold"
                          />
                        ) : (
                          <LawyerSVGAvatar seed={idx} />
                        )}
                      </div>
                      {/* Info */}
                      <div className="p-5 lg:p-6">
                        <h3 className="font-royal font-bold text-[24px] text-vanich-navy group-hover:text-vanich-red transition-colors mb-0">
                          {lawyer.fullName}
                          {lawyer.title && (
                            <i className="font-chinese not-italic text-[14px] text-vanich-red font-semibold tracking-[2px] ml-1.5">
                              {/* Chinese title if available */}
                            </i>
                          )}
                        </h3>
                        {lawyer.title && (
                          <small className="font-sans text-vanich-mute text-[13px] block mt-0.5">{lawyer.title}</small>
                        )}
                        {lawyer.experienceYears && (
                          <p className="font-sans text-[14px] text-[#27324a] mt-2 mb-2">
                            {isZh ? `${lawyer.experienceYears} 年执业经验` : `${lawyer.experienceYears} năm kinh nghiệm`}
                          </p>
                        )}
                        {lawyer.primaryArea && (
                          <p className="font-sans text-[13px] text-vanich-mute mb-2">{lawyer.primaryArea}</p>
                        )}
                        <span className="font-sans font-semibold text-[13px] text-vanich-red mt-auto">
                          {isZh ? "查看档案 →" : "Xem hồ sơ →"}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 font-sans text-vanich-mute italic">
                  {isZh ? "团队信息即将公布" : "Thông tin đội ngũ sẽ được cập nhật"}
                </div>
              )}
              <div className="text-center mt-10">
                <Link
                  href={`/${lang}/luat-su`}
                  className="inline-flex items-center gap-2 font-sans font-semibold text-[13px] tracking-[1.5px] uppercase text-vanich-navy border border-vanich-navy px-8 py-3.5 hover:bg-vanich-navy hover:text-white transition-all"
                >
                  {isZh ? "查看全部律师 →" : "Xem toàn bộ đội ngũ →"}
                </Link>
              </div>
            </section>

            {/* ── §7 Hỏi đáp (.fq) ─────────────────────────────────────────────── */}
            <section id="hoidap" className="scroll-mt-[150px] mt-20 pt-20 border-t border-vanich-line">
              <SectionHeader
                eyeHanzi="问"
                eyeLabel={isZh ? "常见问题" : "Hỏi đáp"}
                title={isZh ? "您可能想了解的问题" : "Câu hỏi thường gặp"}
                singleCol
              />
              <div className="border-t-[2px] border-vanich-red">
                {service.faqItems && service.faqItems.length > 0 ? (
                  service.faqItems.map((faq, i) => (
                    <details
                      key={i}
                      className="border-b border-vanich-line py-[22px] px-1 group"
                      {...(i === 0 ? { open: true } : {})}
                    >
                      <summary className="cursor-pointer list-none flex justify-between gap-5 font-royal font-bold text-[21px] text-vanich-navy [&::-webkit-details-marker]:hidden">
                        {faq.question}
                        <span className="text-vanich-red font-sans font-normal text-[26px] leading-none flex-none group-open:hidden">+</span>
                        <span className="text-vanich-red font-sans font-normal text-[26px] leading-none flex-none hidden group-open:block">–</span>
                      </summary>
                      <p className="font-sans text-vanich-mute text-[15px] mt-3 mb-0 max-w-[720px] leading-relaxed">
                        {faq.answer}
                      </p>
                    </details>
                  ))
                ) : (
                  <div className="border-b border-vanich-line py-5 px-1 font-royal font-bold text-[21px] text-vanich-mute flex justify-between items-center">
                    <span>
                      {isZh ? "常见问题内容即将更新" : "Nội dung hỏi đáp cho dịch vụ này sẽ được cập nhật sớm"}
                    </span>
                    <span className="font-sans font-normal text-vanich-gold text-[26px]">+</span>
                  </div>
                )}
              </div>
            </section>

          </article>

          {/* ── RIGHT: Aside (sticky) ──────────────────────────────────────────── */}
          <aside className="sticky top-[112px] self-start flex flex-col gap-[22px] hidden lg:flex">

            {/* TOC */}
            <div className="bg-white border border-vanich-line p-6">
              <h4 className="font-sans font-semibold text-[11.5px] tracking-[2.5px] uppercase text-vanich-red mb-3.5">
                {isZh ? "页面目录" : "Mục trong trang"}
              </h4>
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`block py-2 pl-4 border-l-2 font-sans text-[14px] transition-all duration-150 ${activeNav === item.id
                    ? "border-vanich-red text-vanich-navy font-semibold"
                    : "border-vanich-line text-vanich-mute hover:border-vanich-red hover:text-vanich-navy"
                    }`}
                >
                  {item.label}
                </a>
              ))}
            </div>


            {/* Related services list (.ll) */}
            {relatedServices.length > 0 && (
              <div className="bg-white border border-vanich-line p-6">
                <h4 className="font-sans font-semibold text-[11.5px] tracking-[2.5px] uppercase text-vanich-red mb-0">
                  {isZh ? "相关服务" : "Dịch vụ liên quan"}
                </h4>
                {relatedServices.map((s) => (
                  <Link
                    key={s.id}
                    href={`/${lang}/legal-services/${s.slug}`}
                    className="flex justify-between gap-3 py-2.5 border-t border-vanich-line font-sans text-[14.5px] hover:text-vanich-red transition-colors"
                  >
                    <span>{s.title}</span>
                    {s.hanziBadge && (
                      <em className="font-chinese not-italic font-bold text-[15px] text-vanich-gold flex-none">{s.hanziBadge}</em>
                    )}
                  </Link>
                ))}
              </div>
            )}

          </aside>
        </div>
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 5. Related services (.rc3) */}
      {relatedServices.length > 0 && (
        <section className="py-[60px] bg-[#f7f5f0]">
          <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-6">
              <div>
                <Eyebrow hanzi="相" label={isZh ? "相关服务" : "Dịch vụ liên quan"} />
                <h2 className="font-royal font-bold text-[36px] sm:text-[38px] text-vanich-navy mt-3 mb-0 after:block after:w-14 after:h-[3px] after:bg-vanich-red after:mt-4">
                  {isZh ? "您可能也需要" : "Có thể bạn cũng cần"}
                </h2>
              </div>
              <p className="font-sans text-vanich-mute m-0" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedServices.map((s) => (
                <Link
                  key={s.id}
                  href={`/${lang}/legal-services/${s.slug}`}
                  className="group bg-white border border-vanich-line flex flex-col shadow-[0_10px_28px_rgba(11,29,63,0.07)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(11,29,63,0.14)]"
                >
                  {/* Cover */}
                  <div
                    className="relative aspect-[3/2] flex items-center justify-center overflow-hidden"
                    style={{ background: "linear-gradient(135deg,#0a1a3a,#25408a)" }}
                  >
                    {/* Practice area label */}
                    {s.practiceArea?.name && (
                      <span className="absolute left-0 top-[18px] bg-vanich-red text-white font-sans font-semibold text-[11px] tracking-[1.5px] uppercase px-3.5 py-1.5 z-10">
                        {s.practiceArea.name}
                      </span>
                    )}
                    {/* Hanzi */}
                    <i className="font-chinese not-italic font-bold text-[84px] leading-none text-vanich-gold-light/90">
                      {s.hanziBadge ?? "法"}
                    </i>
                    {/* Inner border */}
                    <span className="absolute inset-3 border border-vanich-gold/40 pointer-events-none" />
                  </div>
                  {/* Body */}
                  <div className="p-5 lg:p-[20px_22px_24px] flex flex-col flex-1">
                    <h3 className="font-royal font-bold text-[24px] text-vanich-navy group-hover:text-vanich-red transition-colors mb-2">
                      {s.title}
                    </h3>
                    {s.excerpt && (
                      <p className="font-sans text-vanich-mute text-[14px] leading-relaxed line-clamp-2 m-0 mb-3 flex-1">
                        {s.excerpt}
                      </p>
                    )}
                    <span className="font-sans font-semibold text-[13px] text-vanich-red">
                      {isZh ? "了解更多 →" : "Xem chi tiết →"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 6. CTA Band (.band) */}
      <section
        id="lienhe-cta"
        className="relative bg-[radial-gradient(700px_400px_at_90%_0,rgba(194,154,69,0.2),transparent_60%),linear-gradient(135deg,#071530,#102a58)] text-white border-t-[4px] border-vanich-red py-[70px] overflow-hidden"
      >
        {/* Hanzi watermark */}
        <div
          className="absolute -left-[30px] -bottom-[150px] font-chinese font-bold text-[520px] leading-none text-transparent select-none pointer-events-none"
          style={{ WebkitTextStroke: "1px rgba(194,154,69,0.18)" }}
          aria-hidden="true"
        >
          律
        </div>
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 relative z-10 flex justify-between items-center gap-7 flex-wrap">
          <div>
            <Eyebrow hanzi="委" label={isZh ? "委托律师" : "Liên hệ luật sư"} light />
            <h2 className="font-royal font-bold text-[38px] sm:text-[46px] text-white mt-3 max-w-[620px] leading-[1.1]">
              {isZh ? (
                <>用越南语或 <i className="text-vanich-gold-light font-medium">中文</i> 与律师沟通</>
              ) : (
                <>Nói chuyện với <i className="text-vanich-gold-light font-medium">luật sư</i> bằng tiếng Việt hoặc 中文</>
              )}
            </h2>
            <p className="font-sans text-[#b6c0d6] mt-2.5">
              {isZh
                ? "工作日24小时内回复 · 接案前先报价"
                : "Phản hồi trong 24 giờ làm việc · Báo phí trước khi nhận vụ việc"}
            </p>
          </div>
          <div className="flex gap-3.5 flex-wrap">
            {hotline && (
              <a
                href={hotline.href}
                className="inline-flex items-center gap-2.5 bg-gradient-to-b from-vanich-gold-light to-vanich-gold text-vanich-navy font-sans font-semibold text-sm leading-5 tracking-normal normal-case px-7 py-4 hover:brightness-105 transition-all"
              >
                {`${isZh ? "致电" : "Gọi"} ${hotline.label}`}
              </a>
            )}
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                aria-label={`${isZh ? "发送邮件至" : "Gửi email tới"} ${contact.email}`}
                className="inline-flex max-w-full items-center gap-2.5 bg-transparent text-white font-sans font-semibold text-sm leading-5 tracking-normal normal-case px-7 py-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)] hover:bg-white/10 transition-all"
              >
                <span className="break-all">{contact.email}</span>
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
