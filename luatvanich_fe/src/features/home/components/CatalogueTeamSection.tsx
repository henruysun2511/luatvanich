
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import {
  DEFAULT_SITE_SETTINGS,
  useSiteSetting,
  useSiteLang,
} from "@/features/site-settings";

/* ============================================================
   LEADER SHOWCASE
   Royal Editorial — Founder's Dossier
   ============================================================ */

export function LeaderShowcase() {
  const { isZh } = useSiteLang();
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const [openPillars, setOpenPillars] = useState<Record<number, boolean>>({});
  const togglePillar = (idx: number) =>
    setOpenPillars((prev) => ({ ...prev, [idx]: !prev[idx] }));

  const teamSection = useSiteSetting("home_team");
  const fallback = DEFAULT_SITE_SETTINGS.home_team.leader;
  const leader = { ...fallback, ...teamSection.leader };

  const t = (value: { vi: string; zh: string }) =>
    isZh ? value.zh : value.vi;

  const paragraphs =
    (isZh ? leader.paragraphsZh : leader.paragraphsVi) ?? [];

  const chips = leader.chips ?? [];
  const quickInfo = leader.quickInfo ?? fallback.quickInfo ?? [];
  const fields = leader.fields ?? fallback.fields ?? [];
  const honors = leader.honors ?? fallback.honors ?? [];
  const socials =
    leader.socialFunctions ?? fallback.socialFunctions ?? [];
  const pillars =
    leader.experiencePillars ?? fallback.experiencePillars ?? [];

  const profileSlug = leader.profileSlug || "ling-chen";
  const profileHref = `/${lang}/lawyers/${profileSlug}`;

  const headingFont = isZh ? "font-hanzi" : "font-royal";

  return (
    <div className="relative isolate">
      {/* =====================================================
          01. FOUNDER'S PORTRAIT
          Chân dung nhà sáng lập
      ===================================================== */}
      <div className="relative isolate overflow-x-clip bg-vanich-navy-deep text-white">
        {/* Họa tiết nền */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-32 h-[650px] w-[650px] rounded-full bg-vanich-gold/10 blur-[140px]"
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-0 select-none font-hanzi text-[320px] font-bold leading-none text-vanich-gold/[0.035] lg:text-[540px]"
        >
          律
        </span>

        <div className="relative mx-auto max-w-[1180px] px-5 pb-12 pt-10 sm:px-8 lg:px-10 lg:pb-20 lg:pt-14">
          {/* Bố cục chân dung và thông tin */}
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[5.5fr_6.5fr] lg:gap-14">
            {/* Chân dung */}
            <ScrollReveal
              variant="fadeLeft"
              className="mx-auto -mt-[95px] w-full max-w-[460px] lg:-mt-[150px] lg:max-w-none"
            >
              <div className="group relative pb-4 pr-4">
                {/* Khung vàng lệch phía sau */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-4 right-0 top-4 border border-vanich-gold/50 transition-transform duration-700 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:translate-y-1"
                />

                <div className="relative aspect-[4/5] overflow-hidden border border-vanich-gold/40 bg-vanich-navy">
                  <img
                    src={leader.portrait}
                    alt={leader.name}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 motion-safe:group-hover:scale-[1.035]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-vanich-navy-deep/80 via-transparent to-transparent"
                  />

                  {/* Chú thích chân dung */}
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div>
                      <span className="block font-hanzi text-lg tracking-[4px] text-vanich-gold-light">
                        {leader.zhTitle}
                      </span>

                      <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[3px] text-white">
                        {t(leader.badge)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Ấn triện thương hiệu */}
                <div
                  aria-hidden="true"
                  className="absolute -right-1 bottom-12 grid h-[74px] w-[74px] rotate-3 place-items-center bg-vanich-red shadow-xl"
                >
                  <span className="grid h-[60px] w-[60px] place-items-center border border-white/60 font-hanzi text-4xl font-bold text-white">
                    益
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Tên và thông tin */}
            <ScrollReveal
              variant="fadeRight"
              delay={0.1}
              className="min-w-0"
            >
              <div className="relative min-w-0">
                <div className="mb-5 flex items-center gap-4">
                  <span className="h-px w-12 shrink-0 bg-vanich-gold" />

                  <span className="font-hanzi text-lg font-semibold tracking-[5px] text-vanich-gold-light">
                    {leader.zhTitle}
                  </span>
                </div>

                <h3 className="m-0 break-words font-royal text-[56px] font-bold leading-[0.95] text-white sm:text-[76px] lg:text-[94px]">
                  {leader.name}
                </h3>

                <p className="mb-0 mt-6 text-[15px] font-medium leading-[1.9] text-vanich-gold-light sm:text-[17px]">
                  {t(leader.role)}
                </p>

                {chips.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {chips.map((chip, i) => (
                      <span
                        key={i}
                        className="border border-vanich-gold/45 bg-vanich-navy-deep/40 px-3.5 py-1.5 font-sans text-[12.5px] font-medium text-vanich-gold-light"
                      >
                        {t(chip)}
                      </span>
                    ))}
                  </div>
                )}

                <Link
                  href={profileHref}
                  className="group mt-7 inline-flex items-center gap-6 bg-vanich-gold px-6 py-4 text-xs font-bold uppercase tracking-[1.5px] text-vanich-navy-deep transition-colors hover:bg-vanich-gold-light"
                >
                  {isZh
                    ? "查看完整律师档案"
                    : "Xem hồ sơ chi tiết"}

                  <span
                    aria-hidden="true"
                    className="text-xl leading-none transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                  >
                    ↗
                  </span>
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Các đoạn giới thiệu nằm dưới cả ảnh và phần tên/tag */}
          {paragraphs.length > 0 && (
            <ScrollReveal delay={0.1}>
              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-vanich-gold/25 pt-8 md:grid-cols-2 md:gap-10">
                {paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="m-0 text-sm leading-[1.9] text-vanich-mute-pale sm:text-[15px]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </ScrollReveal>
          )}

          {/* Dải năng lực nổi bật */}
          {chips.length > 0 && (
            <ScrollReveal delay={0.1}>
              <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-vanich-gold/25 bg-vanich-gold/25 sm:grid-cols-2 lg:grid-cols-4">
                {chips.map((chip, i) => (
                  <div
                    key={i}
                    className="group relative bg-vanich-navy-deep p-6 transition-colors hover:bg-vanich-navy"
                  >
                    <span
                      aria-hidden="true"
                      className="block font-royal text-4xl font-semibold leading-none text-vanich-gold-light"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span className="mt-4 block text-sm font-medium leading-relaxed text-vanich-gold-light">
                      {t(chip)}
                    </span>

                    <span
                      aria-hidden="true"
                      className="mt-4 block h-px w-7 bg-vanich-gold/60 transition-all duration-500 group-hover:w-14"
                    />
                  </div>
                ))}
              </div>
            </ScrollReveal>
          )}
        </div>
      </div>

      {/* =====================================================
          02. PROFESSIONAL DOSSIER
          Năng lực và chuyên môn
      ===================================================== */}
      <div className="relative overflow-hidden bg-vanich-paper-warm">
        <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
          {/* Tiêu đề */}
          <ScrollReveal className="mb-10">
            <span className="block font-hanzi text-xs font-semibold tracking-[3px] text-vanich-red">
              01 — 专业档案
            </span>

            <h3
              className={`mb-0 mt-2 text-4xl font-bold leading-tight text-vanich-navy sm:text-5xl ${headingFont}`}
            >
              {isZh
                ? "专业能力与执业经验"
                : "Năng lực & chuyên môn"}
            </h3>

            <span className="mt-4 block h-[3px] w-14 bg-vanich-red" />
          </ScrollReveal>

          <div className="grid items-start gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
            {/* Tiểu sử */}
            <ScrollReveal variant="fadeLeft">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-8 bg-vanich-gold" />

                  <h4
                    className={`m-0 text-2xl font-bold text-vanich-navy ${headingFont}`}
                  >
                    {isZh ? "个人简介" : "Giới thiệu"}
                  </h4>
                </div>

                <div className="space-y-5">
                  {paragraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className={`m-0 text-sm leading-[2] text-vanich-ink-soft sm:text-[15px] ${i === 0 && !isZh
                        ? "first-letter:float-left first-letter:mr-3 first-letter:font-royal first-letter:text-[68px] first-letter:font-bold first-letter:leading-[0.9] first-letter:text-vanich-gold-dark"
                        : ""
                        }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Lĩnh vực chuyên môn */}
            {fields.length > 0 && (
              <ScrollReveal variant="fadeRight">
                <div className="relative overflow-hidden border border-vanich-line bg-white p-6 sm:p-8">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-0 select-none font-hanzi text-[110px] font-bold leading-none text-vanich-gold/[0.06]"
                  >
                    法
                  </span>

                  <h4
                    className={`relative m-0 text-2xl font-bold text-vanich-navy ${headingFont}`}
                  >
                    {isZh
                      ? "专业领域"
                      : "Lĩnh vực chuyên môn"}
                  </h4>

                  <div className="relative mt-5 divide-y divide-vanich-line">
                    {fields.map((field, i) => (
                      <div
                        key={i}
                        className="group flex items-center gap-5 py-5"
                      >
                        <span
                          aria-hidden="true"
                          className="font-royal text-3xl font-semibold text-vanich-gold"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>

                        <span className="flex-1 text-sm font-semibold leading-relaxed text-vanich-navy">
                          {t(field)}
                        </span>

                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rotate-45 bg-vanich-gold"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>

          {/* Thông tin nhanh */}
          {quickInfo.length > 0 && (
            <ScrollReveal>
              <dl className="mb-0 mt-12 grid grid-cols-1 gap-px border border-vanich-line bg-vanich-line sm:grid-cols-2">
                {quickInfo.map((info, i) => (
                  <div
                    key={i}
                    className="min-w-0 bg-vanich-paper-cream p-5 sm:p-6"
                  >
                    <dt className="text-[11px] font-semibold uppercase tracking-[2px] text-vanich-red">
                      {t(info.label)}
                    </dt>

                    <dd className="m-0 mt-3 break-words text-sm font-medium leading-relaxed text-vanich-navy">
                      {t(info.value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </ScrollReveal>
          )}

          {/* =================================================
              03. HONORS & DISTINCTIONS
              Danh hiệu và chức vụ xã hội
          ================================================= */}
          {(honors.length > 0 || socials.length > 0) && (
            <div className="mt-16 border-t border-vanich-gold/40 pt-12 lg:mt-20 lg:pt-16">
              <ScrollReveal className="mb-10">
                <span className="block font-hanzi text-xs font-semibold tracking-[3px] text-vanich-red">
                  02 — 荣誉与社会职务
                </span>

                <h3
                  className={`mb-0 mt-2 text-4xl font-bold text-vanich-navy sm:text-5xl ${headingFont}`}
                >
                  {isZh
                    ? "荣誉与社会贡献"
                    : "Dấu ấn & cống hiến"}
                </h3>
              </ScrollReveal>

              <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                {/* Timeline danh hiệu */}
                {honors.length > 0 && (
                  <ScrollReveal variant="fadeLeft">
                    <h4
                      className={`m-0 text-2xl font-bold text-vanich-navy ${headingFont}`}
                    >
                      {isZh ? "个人荣誉" : "Danh hiệu cá nhân"}
                    </h4>

                    <ol className="m-0 mt-7 list-none p-0">
                      {honors.map((honor, i) => (
                        <li
                          key={i}
                          className="relative grid grid-cols-[65px_1fr] gap-5 pb-7 last:pb-0 sm:grid-cols-[90px_1fr]"
                        >
                          <span className="font-royal text-3xl font-bold leading-none text-vanich-gold-dark sm:text-4xl">
                            {honor.year}
                          </span>

                          <div className="relative border-l border-vanich-gold/50 pl-5">
                            <span
                              aria-hidden="true"
                              className="absolute -left-[5px] top-2 h-[9px] w-[9px] rotate-45 bg-vanich-gold"
                            />

                            <p className="m-0 text-sm leading-[1.85] text-vanich-ink-soft">
                              {t(honor.text)}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </ScrollReveal>
                )}

                {/* Chức vụ xã hội */}
                {socials.length > 0 && (
                  <ScrollReveal variant="fadeRight">
                    <h4
                      className={`m-0 text-2xl font-bold text-vanich-navy ${headingFont}`}
                    >
                      {isZh ? "社会职务" : "Chức vụ xã hội"}
                    </h4>

                    <ul className="m-0 mt-5 list-none divide-y divide-vanich-line p-0">
                      {socials.map((social, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-4 py-4"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-vanich-red"
                          />

                          <span className="text-sm leading-[1.85] text-vanich-ink-soft">
                            {t(social)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </ScrollReveal>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =====================================================
          04. SELECTED EXPERIENCE
          Ba trụ cột kinh nghiệm
      ===================================================== */}
      {pillars.length > 0 && (
        <div className="relative isolate overflow-hidden bg-vanich-navy text-white">
          {/* Họa tiết nền */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 bottom-0 select-none font-hanzi text-[300px] font-bold leading-none text-vanich-gold/[0.035]"
          >
            业
          </span>

          <div className="relative mx-auto max-w-[1180px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
            {/* Tiêu đề kinh nghiệm */}
            <ScrollReveal className="mb-10">
              <span className="block font-hanzi text-xs font-semibold tracking-[3px] text-vanich-gold">
                03 — 执业实绩
              </span>

              <h3
                className={`mb-0 mt-3 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl ${headingFont}`}
              >
                {isZh
                  ? "三大核心业务板块与代表性项目"
                  : "Ba trụ cột kinh nghiệm & các dự án tiêu biểu"}
              </h3>

              <span className="mt-5 block h-[3px] w-14 bg-vanich-red-bright" />
            </ScrollReveal>

            {/* Các trụ cột */}
            <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
              {pillars.map((pillar, i) => (
                <ScrollReveal
                  key={i}
                  delay={Math.min(i, 3) * 0.1}
                  className="h-full min-w-0"
                >
                  <article className="group relative flex h-full flex-col overflow-hidden border border-vanich-gold/30 bg-vanich-navy-deep transition-colors duration-500 hover:border-vanich-gold">
                    {/* Đường vàng phía trên */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-50 bg-vanich-gold transition-transform duration-500 group-hover:scale-x-100"
                    />

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      {/* Số thứ tự */}
                      <div className="mb-6 flex items-start justify-between gap-4">
                        <span className="font-royal text-[64px] font-semibold leading-none text-vanich-gold/70">
                          {pillar.num}
                        </span>

                        <span
                          aria-hidden="true"
                          className="grid h-10 w-10 shrink-0 rotate-45 place-items-center border border-vanich-gold/40"
                        >
                          <span className="-rotate-45 font-hanzi text-lg text-vanich-gold-light">
                            {["政", "商", "贸"][i % 3]}
                          </span>
                        </span>
                      </div>

                      {/* Nhãn kinh nghiệm */}
                      <div>
                        <span className="inline-block border border-vanich-gold/40 px-3 py-1.5 text-[11px] font-semibold leading-relaxed text-vanich-gold-light">
                          {t(pillar.tag)}
                        </span>
                      </div>

                      {/* Tiêu đề */}
                      <h4
                        className={`mb-0 mt-5 text-2xl font-bold leading-snug text-white ${headingFont}`}
                      >
                        {t(pillar.title)}
                      </h4>

                      {/* Mô tả */}
                      <p className="mb-6 mt-4 text-[13px] leading-[1.9] text-vanich-mute-pale">
                        {t(pillar.summary)}
                      </p>

                      {/* Dự án tiêu biểu */}
                      {(pillar.items?.length ?? 0) > 0 && (
                        <div className="mt-auto border-t border-vanich-gold/25 pt-5">
                          <button
                            type="button"
                            aria-expanded={Boolean(openPillars[i])}
                            onClick={() => togglePillar(i)}
                            className="flex w-full cursor-pointer items-center justify-between gap-3 bg-transparent p-0 text-left text-xs font-semibold uppercase tracking-wider text-vanich-gold-light transition-colors hover:text-white"
                          >
                            <span>
                              {isZh ? "代表性项目" : "Dự án tiêu biểu"}
                            </span>

                            <span
                              aria-hidden="true"
                              className={`text-2xl leading-none transition-transform duration-300 ease-out ${
                                openPillars[i] ? "rotate-45 text-white" : ""
                              }`}
                            >
                              +
                            </span>
                          </button>

                          <AnimatePresence initial={false}>
                            {openPillars[i] && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{
                                  duration: 0.35,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="overflow-hidden"
                              >
                                <ul className="m-0 list-none space-y-4 p-0 pt-5">
                                  {pillar.items.map((item, j) => (
                                    <li
                                      key={j}
                                      className="flex items-start gap-3 text-[13px] leading-[1.8] text-vanich-mute-pale"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-vanich-gold"
                                      />

                                      <span>{t(item)}</span>
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   CATALOGUE TEAM SECTION
   Đội ngũ luật sư Trung – Việt
   ============================================================ */

export function CatalogueTeamSection() {
  const { isZh } = useSiteLang();
  const TEAM_SECTION = useSiteSetting("home_team");

  const groups = (TEAM_SECTION.groups ?? []).filter(
    (group) => group.members?.length > 0
  );

  return (
    <section
      className="sec bg-vanich-paper-warm"
      id="doingu"
      style={{ paddingBottom: 0 }}
    >
      {/* =====================================================
          TIÊU ĐỀ SECTION
      ===================================================== */}
      <div className="w">
        <ScrollReveal className="hd mb-[120px] lg:mb-[175px]">
          <div className="ey">
            <b>{TEAM_SECTION.eyebrowNum}</b>

            {isZh
              ? TEAM_SECTION.eyebrowText.zh
              : TEAM_SECTION.eyebrowText.vi}
          </div>

          <h2>
            {isZh
              ? TEAM_SECTION.title.zh
              : TEAM_SECTION.title.vi}
          </h2>
        </ScrollReveal>
      </div>

      {/* =====================================================
          NHÂN VẬT TIÊU ĐIỂM — LING CHEN
      ===================================================== */}
      <LeaderShowcase />

      {/* =====================================================
          ĐỘI NGŨ LUẬT SƯ — HIỂN THỊ TUẦN TỰ
      ===================================================== */}
      <div
        id="tgrid"
        className="relative isolate overflow-hidden"
      >
        {/* Họa tiết chữ Hán */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-0 select-none font-hanzi text-[320px] font-bold leading-none text-vanich-navy/[0.025] lg:text-[480px]"
        >
          律
        </span>

        <div className="relative mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="space-y-16 lg:space-y-24">
            {groups.map((group, groupIndex) => {
              const layoutClasses = (
                group.gridClass ?? ""
              ).split(/\s+/);

              const isHorizontal =
                layoutClasses.includes("f2");

              const isFourCols =
                layoutClasses.includes("f4");

              const gridColsClass = isHorizontal
                ? "grid-cols-1 md:grid-cols-2"
                : isFourCols
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

              return (
                <section
                  key={`${group.labelVi}-${groupIndex}`}
                  aria-labelledby={`team-group-${groupIndex}`}
                  className="relative min-w-0"
                >
                  {/* Tiêu đề nhóm */}
                  <ScrollReveal
                    variant="fadeLeft"
                    duration={0.6}
                  >
                    <div className="relative mb-8 border-b border-vanich-gold/40 pb-5 lg:mb-10 lg:pb-7">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex min-w-0 items-center gap-5">
                          <span
                            aria-hidden="true"
                            className="font-royal text-5xl font-bold leading-none text-vanich-gold sm:text-6xl"
                          >
                            {String(groupIndex + 1).padStart(
                              2,
                              "0"
                            )}
                          </span>

                          <div className="min-w-0">
                            <h3
                              id={`team-group-${groupIndex}`}
                              className="font-royal text-2xl font-bold text-vanich-navy sm:text-3xl"
                            >
                              {isZh
                                ? group.labelZh
                                : group.labelVi}
                            </h3>

                            <p className="mt-1 font-hanzi text-xs tracking-[2px] text-vanich-mute">
                              {isZh
                                ? group.labelVi
                                : group.labelZh}
                            </p>
                          </div>
                        </div>

                        <span className="border border-vanich-gold/40 bg-white px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-widest text-vanich-navy">
                          {group.members.length}{" "}
                          {isZh ? "位成员" : "thành viên"}
                        </span>
                      </div>
                    </div>
                  </ScrollReveal>

                  {/* Danh sách thành viên */}
                  <div className={`grid gap-6 ${gridColsClass}`}>
                    {group.members.map(
                      (person, memberIndex) => {
                        const primaryName =
                          isZh && person.zhName
                            ? person.zhName
                            : person.name;

                        const secondaryName = isZh
                          ? person.name
                          : person.zhName;

                        const role = isZh
                          ? person.role.zh
                          : person.role.vi;

                        const bio = isZh
                          ? person.bio.zh
                          : person.bio.vi;

                        return (
                          <ScrollReveal
                            key={person.id}
                            variant={
                              isHorizontal
                                ? memberIndex % 2 === 0
                                  ? "fadeLeft"
                                  : "fadeRight"
                                : "fadeUp"
                            }
                            delay={
                              Math.min(memberIndex % 3, 2) *
                              0.1
                            }
                            duration={0.6}
                            amount={0.1}
                            className="h-full min-w-0"
                          >
                            <article
                              className={`group relative flex h-full min-w-0 flex-col overflow-hidden border border-vanich-line bg-white shadow-[0_8px_24px_rgba(11,29,63,0.05)] transition-all duration-500 hover:shadow-[0_16px_40px_rgba(11,29,63,0.12)] ${isHorizontal
                                ? "sm:flex-row"
                                : ""
                                }`}
                            >
                              {/* Chân dung luật sư */}
                              <div
                                className={`relative shrink-0 overflow-hidden bg-vanich-navy ${isHorizontal
                                  ? "aspect-[4/5] sm:w-[44%]"
                                  : "aspect-[4/5] w-full"
                                  }`}
                              >
                                <img
                                  src={person.portrait}
                                  alt={person.name}
                                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Gradient chân dung */}
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-vanich-navy-deep/90 via-transparent to-transparent"
                                />

                                {/* Số thứ tự */}
                                {/* Tên luật sư */}
                                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                                  <b className="block font-royal text-2xl font-bold leading-tight">
                                    {primaryName}
                                  </b>

                                  {secondaryName && (
                                    <em className="mt-1 block font-hanzi text-xs not-italic tracking-[2px] text-vanich-gold-light">
                                      {secondaryName}
                                    </em>
                                  )}
                                </div>
                              </div>

                              {/* Thông tin luật sư */}
                              <div className="flex flex-1 flex-col border-t-[3px] border-t-vanich-gold p-5 sm:p-6">
                                <small className="mb-2 block font-sans text-[14.5px] font-semibold leading-snug text-vanich-red">
                                  {role}
                                </small>

                                <p className="m-0 font-sans text-[13.5px] leading-relaxed text-vanich-mute">
                                  {bio}
                                </p>
                              </div>
                            </article>
                          </ScrollReveal>
                        );
                      }
                    )}
                  </div>
                </section>
              );
            })}
          </div>

          {/* =================================================
              HỌA TIẾT KẾT THÚC SECTION
          ================================================= */}
          {groups.length > 0 && (
            <ScrollReveal
              variant="scaleUp"
              delay={0.08}
              duration={0.6}
            >
              <div className="mt-16 flex items-center gap-5 lg:mt-20">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-vanich-gold/50" />

                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 rotate-45 place-items-center border border-vanich-gold/60"
                >
                  <span className="-rotate-45 font-hanzi text-lg font-semibold text-vanich-gold-dark">
                    益
                  </span>
                </span>

                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-vanich-gold/50" />
              </div>
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  );
}
