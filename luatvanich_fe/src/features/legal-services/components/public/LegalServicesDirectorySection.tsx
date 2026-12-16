"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { usePublicLegalServices } from "../../queries/useServiceQuery";
import type { LegalServicePublicItem } from "../../types/service.types";
import { EmptyState } from "@/components/ui/empty-state";
import { CardGridSkeleton, ListRowSkeleton } from "@/components/ui/loading-skeleton";
import { SERVICES_PAGE } from "@/constants/services.constants";
import { useSiteSetting } from "@/features/site-settings/context/SiteSettingsContext";

// ─── Sub-components ──────────────────────────────────────────────────────────

interface ServiceRowProps {
  service: LegalServicePublicItem;
  index: number;
  lang: string;
  isGrid: boolean;
  isZh: boolean;
}
function ServiceRow({ service, index, lang, isGrid, isZh }: ServiceRowProps) {
  const href = `/${lang}/legal-services/${service.slug}`;
  const tags = service.tags ?? [];
  const duration = service.durationEstimate;

  if (isGrid) {
    return (
      <Link
        href={href}
        className="group relative block border border-vanich-line bg-white p-7 hover:shadow-[0_16px_32px_rgba(11,29,63,0.14)] hover:-translate-y-1 transition-all"
      >
        {service.hanziBadge && (
          <span
            className="absolute right-5 top-4 font-chinese font-bold text-[54px] leading-none text-vanich-gold/25 select-none pointer-events-none"
            aria-hidden="true"
          >
            {service.hanziBadge}
          </span>
        )}
        <h3 className="font-royal font-bold text-[26px] text-vanich-navy group-hover:text-vanich-red transition-colors mb-2">
          {service.title}
        </h3>
        {service.excerpt && (
          <p className="font-sans text-sm text-vanich-mute mb-3 line-clamp-2">
            {service.excerpt}
          </p>
        )}
        {tags.length > 0 && (
          <div className="flex gap-1.5 flex-wrap mb-4">
            {tags.slice(0, 3).map((t) => (
              <span
                key={t}
                className="border border-vanich-gold text-vanich-gold font-sans font-semibold text-[11px] px-2.5 py-0.5"
              >
                {t}
              </span>
            ))}
          </div>
        )}
        {duration && (
          <div className="flex gap-2.5 items-baseline mt-auto">
            <small className="font-sans font-semibold text-[10.5px] tracking-[2px] uppercase text-vanich-red">
              {isZh ? "服务周期" : "Thời gian"}
            </small>
            <b className="font-royal font-bold text-[22px] text-vanich-navy">{duration}</b>
          </div>
        )}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group grid grid-cols-[56px_74px_1fr_150px_34px] gap-6 items-center px-3.5 py-7 border-b border-vanich-line hover:bg-vanich-navy hover:text-white hover:pl-6 transition-all"
    >
      <span className="font-sans font-semibold text-[14px] text-vanich-red group-hover:text-vanich-gold-light">
        {String(index + 1).padStart(2, "0")}
      </span>
      {service.hanziBadge ? (
        <span
          className="font-chinese font-bold text-[46px] leading-none text-vanich-navy/90 group-hover:text-vanich-gold-light"
          aria-hidden="true"
        >
          {service.hanziBadge}
        </span>
      ) : (
        <span />
      )}
      <div>
        <h3 className="font-royal font-bold text-[31px] text-vanich-navy group-hover:text-white transition-colors leading-tight">
          {service.title}
        </h3>
        {service.excerpt && (
          <p className="font-sans mt-1 mb-2.5 text-vanich-mute text-[14.5px] max-w-[560px] group-hover:text-[#b6c0d6]">
            {service.excerpt}
          </p>
        )}
        {tags.length > 0 && (
          <div className="flex gap-1.5 flex-wrap">
            {tags.slice(0, 3).map((t) => (
              <span
                key={t}
                className="border border-vanich-gold text-vanich-gold font-sans font-semibold text-[11px] px-2.5 py-0.5 tracking-[0.5px]"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
      {duration && (
        <div>
          <small className="block font-sans font-semibold text-[10.5px] tracking-[2px] uppercase text-vanich-red group-hover:text-vanich-gold-light">
            {isZh ? "服务周期" : "Thời gian"}
          </small>
          <b className="font-royal font-bold text-[22px] text-vanich-navy group-hover:text-white">
            {duration}
          </b>
        </div>
      )}
      <span className="text-[22px] text-vanich-red group-hover:text-vanich-gold-light">→</span>
    </Link>
  );
}

// ─── Main ────────────────────────────────────────────────────────────────────

interface LegalServicesDirectorySectionProps {
  lang: string;
}

export function LegalServicesDirectorySection({ lang }: LegalServicesDirectorySectionProps) {
  const isZh = lang === "zh-CN";
  const { contact } = useSiteSetting("site_info");
  const hotline = contact.hanoiHotlines[1] ?? contact.hanoiHotlines[0];
  const [activePracticeAreaId, setActivePracticeAreaId] = useState<string>("all");
  const [isGrid, setIsGrid] = useState(false);

  const { data: rawServices, isLoading } = usePublicLegalServices(lang);
  const services: LegalServicePublicItem[] = Array.isArray(rawServices) ? rawServices : [];

  // Derive unique practice areas from services (data-driven, no hardcode)
  const practiceAreas = useMemo(() => {
    const seen = new Map<string, string>();
    for (const s of services) {
      if (s.practiceAreaId && s.practiceArea?.name) {
        seen.set(s.practiceAreaId, s.practiceArea.name);
      }
    }
    return Array.from(seen.entries()).map(([id, name]) => ({ id, name }));
  }, [services]);

  // Filter by practiceAreaId
  const filtered = useMemo(() => {
    if (activePracticeAreaId === "all") return services;
    return services.filter((s) => s.practiceAreaId === activePracticeAreaId);
  }, [services, activePracticeAreaId]);

  return (
    <>
      {/* ── Sticky filter bar ───────────────────────────────────────────────── */}
      <nav
        className="sticky top-20 z-40 bg-white/96 backdrop-blur-md border-b border-vanich-line"
        aria-label={isZh ? "筛选" : "Bộ lọc"}
      >
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 flex justify-between items-center">
          {/* Practice area chips */}
          <div
            className="flex gap-2 flex-wrap py-2.5"
            role="group"
            aria-label={isZh ? "分类" : "Danh mục"}
          >
            {/* "Tất cả" button */}
            <button
              aria-pressed={activePracticeAreaId === "all"}
              onClick={() => setActivePracticeAreaId("all")}
              className={`border px-[18px] py-2.5 font-sans font-semibold text-[13px] cursor-pointer transition-all ${
                activePracticeAreaId === "all"
                  ? "bg-vanich-navy text-vanich-gold-light border-vanich-navy"
                  : "bg-white border-vanich-line text-vanich-mute hover:border-vanich-red hover:text-vanich-red"
              }`}
            >
              {isZh ? SERVICES_PAGE.directory.allFilter.zh : SERVICES_PAGE.directory.allFilter.vi}
            </button>

            {practiceAreas.map((pa) => (
              <button
                key={pa.id}
                aria-pressed={activePracticeAreaId === pa.id}
                onClick={() => setActivePracticeAreaId(pa.id)}
                className={`border px-[18px] py-2.5 font-sans font-semibold text-[13px] cursor-pointer transition-all ${
                  activePracticeAreaId === pa.id
                    ? "bg-vanich-navy text-vanich-gold-light border-vanich-navy"
                    : "bg-white border-vanich-line text-vanich-mute hover:border-vanich-red hover:text-vanich-red"
                }`}
              >
                {pa.name}
              </button>
            ))}
          </div>

          {/* View toggle */}
          <div className="flex border border-vanich-line flex-shrink-0">
            <button
              aria-pressed={!isGrid}
              onClick={() => setIsGrid(false)}
              className={`px-4 py-2.5 font-sans font-semibold text-[13px] border-0 cursor-pointer ${
                !isGrid ? "bg-vanich-navy text-vanich-gold-light" : "bg-white text-vanich-mute"
              }`}
            >
              {isZh ? SERVICES_PAGE.directory.viewList.zh : SERVICES_PAGE.directory.viewList.vi}
            </button>
            <button
              aria-pressed={isGrid}
              onClick={() => setIsGrid(true)}
              className={`px-4 py-2.5 font-sans font-semibold text-[13px] border-0 cursor-pointer ${
                isGrid ? "bg-vanich-navy text-vanich-gold-light" : "bg-white text-vanich-mute"
              }`}
            >
              {isZh ? SERVICES_PAGE.directory.viewGrid.zh : SERVICES_PAGE.directory.viewGrid.vi}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Service list ─────────────────────────────────────────────────────── */}
      <section className="pt-12 pb-20">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
          {isLoading ? (
            isGrid ? (
              <CardGridSkeleton count={4} cols={2} />
            ) : (
              <ListRowSkeleton count={5} />
            )
          ) : filtered.length === 0 ? (
            <EmptyState
              title={isZh ? SERVICES_PAGE.directory.emptyTitle.zh : SERVICES_PAGE.directory.emptyTitle.vi}
              description={
                activePracticeAreaId !== "all"
                  ? isZh
                    ? SERVICES_PAGE.directory.emptyFilterDesc.zh
                    : SERVICES_PAGE.directory.emptyFilterDesc.vi
                  : isZh
                  ? SERVICES_PAGE.directory.emptyAllDesc.zh
                  : SERVICES_PAGE.directory.emptyAllDesc.vi
              }
              actionText={
                activePracticeAreaId !== "all"
                  ? isZh
                    ? SERVICES_PAGE.directory.resetFilterBtn.zh
                    : SERVICES_PAGE.directory.resetFilterBtn.vi
                  : isZh
                  ? SERVICES_PAGE.directory.contactBtn.zh
                  : SERVICES_PAGE.directory.contactBtn.vi
              }
              onAction={
                activePracticeAreaId !== "all"
                  ? () => setActivePracticeAreaId("all")
                  : undefined
              }
              actionHref={activePracticeAreaId === "all" ? `/${lang}#lienhe` : undefined}
              hanziSeal="律"
            />
          ) : isGrid ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filtered.map((s, i) => (
                <ServiceRow key={s.id} service={s} index={i} lang={lang} isGrid isZh={isZh} />
              ))}
            </div>
          ) : (
            <div className="border-t-2 border-vanich-red">
              {filtered.map((s, i) => (
                <ServiceRow key={s.id} service={s} index={i} lang={lang} isGrid={false} isZh={isZh} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA Band ─────────────────────────────────────────────────────────── */}
      <section
        id="lienhe-cta"
        className="relative bg-[radial-gradient(700px_400px_at_90%_0,rgba(194,154,69,0.2),transparent_60%),linear-gradient(135deg,#071530,#102a58)] text-white border-t-[4px] border-vanich-red py-[70px] overflow-hidden"
      >
        <div
          className="absolute left-[-30px] bottom-[-150px] font-chinese font-bold text-[520px] leading-none text-transparent select-none pointer-events-none"
          style={{ WebkitTextStroke: "1px rgba(194,154,69,0.18)" }}
          aria-hidden="true"
        >
          律
        </div>
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 relative flex justify-between items-center gap-8 flex-wrap">
          <div>
            <div className="text-[12px] font-sans font-medium tracking-[3px] uppercase text-vanich-gold-light flex items-center mb-3">
              <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">委托</b>
              {isZh ? "联系律师" : "Liên hệ luật sư"}
            </div>
            <h2 className="font-royal font-bold text-[46px] text-white mt-3 max-w-[620px] leading-tight">
              {isZh ? (
                <>
                  以越南语或{" "}
                  <i className="text-vanich-gold-light font-medium not-italic">中文</i>{" "}
                  与律师交谈
                </>
              ) : (
                <>
                  Nói chuyện với{" "}
                  <i className="text-vanich-gold-light font-medium not-italic">luật sư</i>{" "}
                  bằng tiếng Việt hoặc 中文
                </>
              )}
            </h2>
            <p className="font-sans text-[#b6c0d6] mt-2.5">
              {isZh
                ? "24小时工作日内回复 · 接案前书面报价"
                : "Phản hồi trong 24 giờ làm việc · Báo phí trước khi nhận vụ việc"}
            </p>
          </div>
          <div className="flex gap-3.5 flex-wrap">
            {hotline && (
              <a
                href={hotline.href}
                className="inline-flex items-center gap-2.5 bg-gradient-to-b from-vanich-gold-light to-vanich-gold text-vanich-navy font-sans font-semibold text-sm leading-5 tracking-normal normal-case px-7 py-4 hover:brightness-110 transition-all"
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
            <Link
              href={`/${lang}/luat-su`}
              className="inline-flex items-center gap-2.5 bg-transparent text-white font-sans font-semibold text-sm leading-5 tracking-normal normal-case px-7 py-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)] hover:bg-white/10 transition-all"
            >
              {isZh ? "预约律师" : "Đặt lịch gặp Luật sư"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
