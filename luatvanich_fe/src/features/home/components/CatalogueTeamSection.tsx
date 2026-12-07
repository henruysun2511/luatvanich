"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import {
  DEFAULT_SITE_SETTINGS,
  useSiteSetting,
  useSiteLang,
} from "@/features/site-settings";

type TabKey = "about" | "fields" | "honors" | "social";

export function LeaderShowcase() {
  const { isZh } = useSiteLang();
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const uid = useId();

  const teamSection = useSiteSetting("home_team");
  const fallback = DEFAULT_SITE_SETTINGS.home_team.leader;
  const leader = { ...fallback, ...teamSection.leader };

  const t = (v: { zh: string; vi: string }) => (isZh ? v.zh : v.vi);

  const paragraphs = (isZh ? leader.paragraphsZh : leader.paragraphsVi) ?? [];
  const chips = leader.chips ?? [];
  const quickInfo = leader.quickInfo || fallback.quickInfo || [];
  const fields = leader.fields || fallback.fields || [];
  const honors = leader.honors || fallback.honors || [];
  const socials = leader.socialFunctions || fallback.socialFunctions || [];
  const pillars = leader.experiencePillars || fallback.experiencePillars || [];
  const profileSlug = leader.profileSlug || "ling-chen";

  const tabs = [
    { key: "about" as TabKey, label: isZh ? "个人简介" : "Giới thiệu", show: paragraphs.length > 0 },
    { key: "fields" as TabKey, label: isZh ? "专业领域" : "Chuyên môn", show: fields.length > 0 },
    { key: "honors" as TabKey, label: isZh ? "个人荣誉" : "Danh hiệu", show: honors.length > 0 },
    { key: "social" as TabKey, label: isZh ? "社会职务" : "Chức vụ xã hội", show: socials.length > 0 },
  ].filter((tab) => tab.show);

  const [tab, setTab] = useState<TabKey>("about");
  const [openPillar, setOpenPillar] = useState(0);

  return (
    <div className="relative isolate overflow-x-clip bg-vanich-navy-deep text-white">
      {/* Nền: quầng sáng vàng + chữ Hán dọc cỡ lớn */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-[620px] w-[620px] rounded-full bg-vanich-gold/10 blur-[130px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-10 -z-10 select-none font-hanzi text-[150px] font-bold leading-none text-vanich-gold/[0.05] [writing-mode:vertical-rl] lg:text-[210px]"
      >
        {leader.zhTitle}
      </span>

      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-14 px-5 pb-16 pt-16 sm:px-8 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-10 lg:pb-24 lg:pt-24">
        {/* ================= CHÂN DUNG ĐẨY LÊN TRÊN SECTION ================= */}
        <ScrollReveal
          variant="fadeLeft"
          className="mx-auto -mt-[110px] w-full max-w-[420px] lg:-mt-[155px] lg:sticky lg:top-24 lg:self-start"
        >
          <div className="group relative">
            {/* Hai lớp viền chữ nhật lệch nhau */}
            <div aria-hidden="true" className="absolute -inset-3 border border-vanich-gold/35" />
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-5 translate-y-5 border border-vanich-gold/20 transition-transform duration-700 group-hover:translate-x-3 group-hover:translate-y-3"
            />

            <div className="relative aspect-[4/5] overflow-hidden border border-vanich-gold/50 bg-vanich-navy">
              <img
                src={leader.portrait}
                alt={leader.name}
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-1000 motion-safe:group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-vanich-navy-deep via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                <span className="inline-block border-y border-vanich-gold/60 px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[2.5px] text-vanich-gold-light">
                  {t(leader.badge)}
                </span>
              </div>
            </div>

            {/* Ấn chương đỏ */}
            <div
              aria-hidden="true"
              className="absolute -right-3 bottom-20 grid h-16 w-16 rotate-6 place-items-center bg-vanich-red shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:rotate-0 sm:-right-6"
            >
              <span className="grid h-[52px] w-[52px] place-items-center border border-white/70 font-hanzi text-3xl font-bold text-white">
                益
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* ================= TÊN + HỒ SƠ ================= */}
        <ScrollReveal variant="fadeRight" delay={0.1} className="min-w-0">
          <span className="block font-hanzi text-lg tracking-[5px] text-vanich-gold">
            {leader.zhTitle}
          </span>
          <h3 className="m-0 mt-1.5 font-royal text-[46px] font-bold leading-[1.05] text-white sm:text-[64px]">
            {leader.name}
          </h3>

          <p className="m-0 mt-2.5 font-sans text-[15px] font-semibold leading-relaxed text-vanich-gold-light sm:text-[17px]">
            {t(leader.role)}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {chips.map((chip, i) => (
              <span
                key={i}
                className="border border-vanich-gold/45 bg-vanich-navy-deep/40 px-4 py-1.5 font-sans text-[12.5px] font-medium text-vanich-gold-light"
              >
                {t(chip)}
              </span>
            ))}
          </div>

          {/* Thanh tab */}
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-2 border-b border-vanich-gold/25">
            {tabs.map((item) => (
              <button
                key={item.key}
                type="button"
                aria-pressed={tab === item.key}
                onClick={() => setTab(item.key)}
                className={`-mb-px shrink-0 cursor-pointer border-b-2 bg-transparent px-0 pb-3 font-sans text-xs font-semibold uppercase tracking-[2px] transition-colors ${tab === item.key
                  ? "border-vanich-gold text-vanich-gold-light"
                  : "border-transparent text-vanich-mute-ice hover:text-white"
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Nội dung tab (luôn nằm trong DOM, tốt cho SEO) */}
          <div className="min-h-[260px] pt-7">
            <div hidden={tab !== "about"} className="space-y-4">
              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`m-0 font-sans text-[14px] leading-[1.9] text-vanich-mute-ice-light ${i === 0
                    ? "first-letter:float-left first-letter:mr-3 first-letter:font-royal first-letter:text-[58px] first-letter:leading-[0.95] first-letter:text-vanich-gold"
                    : ""
                    }`}
                >
                  {p}
                </p>
              ))}
            </div>

            <div hidden={tab !== "fields"}>
              <div className="grid grid-cols-1 gap-px bg-vanich-gold/25 sm:grid-cols-2">
                {fields.map((f, i) => (
                  <div
                    key={i}
                    className="bg-vanich-navy-deep p-5 transition-colors hover:bg-vanich-navy"
                  >
                    <span className="block font-royal text-3xl font-bold text-vanich-gold/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-2 block font-sans text-sm font-medium leading-relaxed text-white">
                      {t(f)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div hidden={tab !== "honors"}>
              <ol className="m-0 ml-2 list-none border-l border-vanich-gold/40 p-0">
                {honors.map((h, i) => (
                  <li key={i} className="relative pb-6 pl-7 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[5px] top-2 h-[9px] w-[9px] rotate-45 bg-vanich-gold"
                    />
                    <span className="block font-royal text-2xl font-bold leading-none text-vanich-gold-light">
                      {h.year}
                    </span>
                    <span className="mt-1.5 block font-sans text-[13px] leading-relaxed text-vanich-mute-ice-light">
                      {t(h.text)}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div hidden={tab !== "social"}>
              <ul className="m-0 list-none p-0">
                {socials.map((s, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 border-b border-vanich-gold/15 py-3 font-sans text-[13px] leading-relaxed text-vanich-mute-ice-light first:pt-0"
                  >
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-vanich-red-bright" />
                    {t(s)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* ================= DẢI THÔNG TIN NHANH ================= */}
      {quickInfo.length > 0 && (
        <div className="border-y border-vanich-gold/30 bg-vanich-navy/60">
          <dl className="mx-auto my-0 flex max-w-[1180px] flex-wrap px-5 sm:px-8 lg:px-10">
            {quickInfo.map((info, i) => (
              <div key={i} className="min-w-[220px] flex-1 py-5 pr-6">
                <dt className="font-sans text-[10px] font-semibold uppercase tracking-[2.5px] text-vanich-gold">
                  {t(info.label)}
                </dt>
                <dd className="m-0 mt-1.5 break-words font-sans text-[13px] leading-relaxed text-vanich-mute-ice-light">
                  {t(info.value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* ============ KINH NGHIỆM: CUỐN THƯ MỞ RỘNG ============ */}
      {pillars.length > 0 && (
        <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <ScrollReveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="block font-sans text-[11px] font-semibold uppercase tracking-[3px] text-vanich-gold">
                {isZh ? "执业实绩档案" : "Hồ sơ Kinh nghiệm Thực chiến"}
              </span>
              <h3 className="m-0 mt-2 font-royal text-2xl font-bold text-white sm:text-3xl">
                {isZh ? "三大核心业务板块与代表性项目" : "Ba trụ cột kinh nghiệm & các dự án tiêu biểu"}
              </h3>
            </div>
            <Link
              href={`/${lang}/lawyers/${profileSlug}`}
              className="inline-flex items-center gap-2 border border-vanich-gold/60 px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[1.5px] text-vanich-gold-light transition-colors hover:bg-vanich-gold hover:text-vanich-navy-deep"
            >
              {isZh ? "查看完整律师档案 →" : "Xem hồ sơ chi tiết →"}
            </Link>
          </ScrollReveal>

          <div className="flex flex-col gap-3 lg:min-h-[480px] lg:flex-row">
            {pillars.map((pillar, i) => {
              const open = openPillar === i;
              const panelId = `${uid}-pillar-${i}`;

              return (
                <div
                  key={pillar.num || i}
                  className={`relative min-w-0 overflow-hidden border transition-all duration-700 lg:basis-0 ${open
                    ? "border-vanich-gold/70 bg-vanich-navy lg:grow-[6]"
                    : "border-vanich-gold/25 bg-vanich-navy/40 hover:border-vanich-gold/60 lg:grow"
                    }`}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenPillar(i)}
                    className={`flex w-full cursor-pointer items-center gap-4 border-0 bg-transparent p-5 text-left ${open ? "" : "lg:h-full lg:flex-col lg:justify-between"
                      }`}
                  >
                    <span className="font-royal text-4xl font-bold leading-none text-vanich-gold">
                      {pillar.num}
                    </span>
                    <span
                      className={`font-royal text-lg font-bold leading-snug text-white ${open ? "sm:text-2xl" : "lg:rotate-180 lg:[writing-mode:vertical-rl]"
                        }`}
                    >
                      {t(pillar.title)}
                    </span>
                    {!open && (
                      <span aria-hidden="true" className="ml-auto text-2xl text-vanich-gold lg:ml-0">
                        +
                      </span>
                    )}
                  </button>

                  <div id={panelId} hidden={!open} className="px-5 pb-6">
                    <span className="inline-block bg-vanich-red px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-wider text-white">
                      {t(pillar.tag)}
                    </span>
                    <p className="mb-0 mt-3 font-sans text-[13px] leading-relaxed text-vanich-mute-ice">
                      {t(pillar.summary)}
                    </p>
                    <ul className="m-0 mt-5 list-none space-y-3 border-t border-vanich-gold/20 p-0 pt-5">
                      {(pillar.items || []).map((item, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-3 font-sans text-[13px] leading-relaxed text-vanich-mute-ice-light"
                        >
                          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-vanich-gold" />
                          <span>{t(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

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
      {/* Tiêu đề section */}
      <div className="w">
        <ScrollReveal className="hd" style={{ marginBottom: "170px" }}>
          <div className="ey">
            <b>{TEAM_SECTION.eyebrowNum}</b>
            {isZh ? TEAM_SECTION.eyebrowText.zh : TEAM_SECTION.eyebrowText.vi}
          </div>

          <h2>{isZh ? TEAM_SECTION.title.zh : TEAM_SECTION.title.vi}</h2>
        </ScrollReveal>
      </div>

      {/* Nhân vật tiêu điểm: Ling Chen */}
      <LeaderShowcase />

      {/* Đội ngũ luật sư - Hiển thị tuần tự */}
      <div id="tgrid" className="relative isolate overflow-hidden">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-0 select-none font-hanzi text-[320px] font-bold leading-none text-vanich-navy/[0.025] lg:text-[480px]"
        >
          律
        </span>

        <div className="relative mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="space-y-16 lg:space-y-24">
            {groups.map((group, groupIndex) => {
              const layoutClasses = (group.gridClass ?? "").split(/\s+/);
              const isHorizontal = layoutClasses.includes("f2");
              const isFourCols = layoutClasses.includes("f4");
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
                  <ScrollReveal variant="fadeLeft" duration={0.6}>
                    <div className="relative mb-8 border-b border-vanich-gold/40 pb-5 lg:mb-10 lg:pb-7">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex min-w-0 items-center gap-5">
                          <span
                            aria-hidden="true"
                            className="font-royal text-3xl font-bold leading-none text-vanich-gold sm:text-4xl"
                          >
                            {String(groupIndex + 1).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <h3
                              id={`team-group-${groupIndex}`}
                              className="font-royal text-2xl font-bold text-vanich-navy sm:text-3xl"
                            >
                              {isZh ? group.labelZh : group.labelVi}
                            </h3>
                            <p className="mt-1 font-hanzi text-xs tracking-[2px] text-vanich-mute">
                              {isZh ? group.labelVi : group.labelZh}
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

                  <div className={`grid gap-6 ${gridColsClass}`}>
                    {group.members.map((person, memberIndex) => {
                      const primaryName =
                        isZh && person.zhName ? person.zhName : person.name;
                      const secondaryName = isZh
                        ? person.name
                        : person.zhName;
                      const role = isZh ? person.role.zh : person.role.vi;
                      const bio = isZh ? person.bio.zh : person.bio.vi;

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
                          delay={Math.min(memberIndex % 3, 2) * 0.1}
                          duration={0.6}
                          amount={0.1}
                          className="h-full min-w-0"
                        >
                          <article
                            className={`group relative flex h-full min-w-0 flex-col overflow-hidden border border-vanich-line bg-white shadow-[0_8px_24px_rgba(11,29,63,0.05)] transition-all duration-500 hover:shadow-[0_16px_40px_rgba(11,29,63,0.12)] ${isHorizontal ? "sm:flex-row" : ""
                              }`}
                          >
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

                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-vanich-navy-deep/90 via-transparent to-transparent"
                              />

                              <span
                                aria-hidden="true"
                                className="absolute right-0 top-5 bg-vanich-navy-deep/90 px-3 py-1.5 font-royal text-lg font-semibold tracking-widest text-vanich-gold-light"
                              >
                                {String(memberIndex + 1).padStart(2, "0")}
                              </span>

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
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          {groups.length > 0 && (
            <ScrollReveal variant="scaleUp" delay={0.08} duration={0.6}>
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