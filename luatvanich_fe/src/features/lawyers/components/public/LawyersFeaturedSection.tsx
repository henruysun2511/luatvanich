"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { usePublicFeaturedLawyers } from "../../queries/useLawyersQuery";
import type { LawyerPublicItem, LawyerTeamGroup } from "../../types/lawyers.types";
import { LawyerBookingDialog } from "./LawyerBookingDialog";

interface LawyersFeaturedSectionProps {
  lang: string;
}

const GROUP_TABS: {
  key: LawyerTeamGroup;
  labelVi: string;
  labelZh: string;
  gridClass: string;
  limit: number;
}[] = [
  {
    key: "chinese_team",
    labelVi: "Phía Trung Quốc",
    labelZh: "中方律师",
    gridClass: "tg",
    limit: 6,
  },
  {
    key: "vietnamese_team",
    labelVi: "Phía Việt Nam",
    labelZh: "越方律师",
    gridClass: "tg f4",
    limit: 4,
  },
  {
    key: "external_affairs",
    labelVi: "Bộ phận đối ngoại",
    labelZh: "对外联络部",
    gridClass: "tg f2",
    limit: 2,
  },
];

export function LawyersFeaturedSection({ lang }: LawyersFeaturedSectionProps) {
  const isZh = lang === "zh-CN" || lang === "zh";
  const apiLang = isZh ? "zh-CN" : "vi";
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [bookingLawyer, setBookingLawyer] = useState<LawyerPublicItem | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleOpenBooking = (lawyerToBook?: LawyerPublicItem | null) => {
    setBookingLawyer(lawyerToBook || null);
    setIsBookingOpen(true);
  };

  const result = usePublicFeaturedLawyers(apiLang, 500);
  const { data: lawyers = [] as LawyerPublicItem[], isLoading, isError } = result;

  const leader: LawyerPublicItem | undefined = useMemo(
    () =>
      lawyers.find((l) => l.teamGroup === "core_leadership") ||
      lawyers.find((l) => l.isFeatured),
    [lawyers],
  );

  const groupedMembers = useMemo(() => {
    const map: Record<string, LawyerPublicItem[]> = {
      chinese_team: [],
      vietnamese_team: [],
      external_affairs: [],
    };
    for (const item of lawyers as LawyerPublicItem[]) {
      if (item.id === leader?.id) continue;
      if (map[item.teamGroup]) {
        map[item.teamGroup].push(item);
      }
    }
    for (const key of Object.keys(map)) {
      map[key].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
    }
    return map;
  }, [lawyers, leader?.id]);

  const currentTab = GROUP_TABS[activeTabIdx];
  const currentMembers = (groupedMembers[currentTab.key] || []).slice(
    0,
    currentTab.limit,
  );

  if (isError) return null;
  if (!isLoading && lawyers.length === 0) return null;

  return (
    <section
      className="sec bg-vanich-paper-warm"
      id="doi-ngu-tieu-bieu"
      style={{ paddingBottom: 0 }}
    >
      <div className="w">
        <ScrollReveal className="hd" style={{ marginBottom: "170px" }}>
          <div className="ey">
            <b>{isZh ? "核心团队" : "Đội ngũ"}</b>
            {isZh ? "中越律师团队核心成员" : "Luật sư tiêu biểu · 核心团队"}
          </div>
          <h2>
            {isZh
              ? "中越律师团队核心成员"
              : "Thành viên nòng cốt của đội ngũ luật sư Trung – Việt"}
          </h2>
        </ScrollReveal>
      </div>

      {isLoading ? (
        <div className="w py-16">
          <div className="h-64 w-full bg-vanich-navy/10 animate-pulse mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-72 bg-vanich-line/30 animate-pulse border border-vanich-line"
              />
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Leader card prominence (.lcp) */}
          {leader && (
            <div className="dk lcp">
              <ScrollReveal className="pt" variant="fadeLeft">
                <Link href={`/${lang}/lawyers/${leader.slug}`} className="block">
                  <img
                    src={leader.avatarUrl || "/images/lawyers/ling-chen.jpeg"}
                    alt={leader.fullName}
                  />
                </Link>
                <b>{isZh ? "创始人" : "Người sáng lập"}</b>
              </ScrollReveal>
              <ScrollReveal variant="fadeRight" delay={0.1}>
                <Link
                  href={`/${lang}/lawyers/${leader.slug}`}
                  className="hover:opacity-90 transition-opacity inline-block"
                >
                  <h3>
                    {isZh ? (
                      <>
                        <span>{leader.latinName || leader.fullName}</span>
                        {leader.fullName}
                      </>
                    ) : (
                      <>
                        <span>{leader.secondaryTitle ? "凌晨主任" : ""}</span>
                        {leader.fullName}
                      </>
                    )}
                  </h3>
                </Link>
                {leader.title && <div className="rl">{leader.title}</div>}
                {leader.highlights && leader.highlights.length > 0 && (
                  <div className="chips">
                    {leader.highlights.map((chip, idx) => (
                      <span key={idx}>{chip}</span>
                    ))}
                  </div>
                )}
                {leader.bio && (
                  <div className="cols">
                    {leader.bio
                      .split(/\n\s*\n|\n/)
                      .map((p) => p.trim())
                      .filter(Boolean)
                      .map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                  </div>
                )}
                <div className="flex gap-3 mt-5 items-center flex-wrap">
                  <Link
                    href={`/${lang}/lawyers/${leader.slug}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-vanich-navy text-white text-xs font-semibold uppercase tracking-wider hover:bg-vanich-navy/90 transition-all shadow-sm"
                  >
                    {isZh ? "查看完整档案" : "Xem hồ sơ chi tiết"} &rarr;
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleOpenBooking(leader)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white text-xs font-semibold uppercase tracking-wider hover:brightness-110 transition-all shadow-sm cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    {isZh ? "预约律师面谈" : "Đặt lịch với luật sư"}
                  </button>
                </div>
              </ScrollReveal>
            </div>
          )}

          {/* Tabbed team grid */}
          <div
            className="w"
            style={{ paddingTop: "80px", paddingBottom: "110px" }}
          >
            <ScrollReveal className="seg" role="tablist">
              {GROUP_TABS.map((g, idx) => (
                <button
                  key={g.key}
                  role="tab"
                  aria-selected={activeTabIdx === idx}
                  onClick={() => setActiveTabIdx(idx)}
                >
                  {isZh ? g.labelZh : g.labelVi}
                  <b>{isZh ? g.labelVi : g.labelZh}</b>
                </button>
              ))}
            </ScrollReveal>

            <ScrollReveal delay={0.1} id="tgrid" amount="some">
              <div className={currentTab.gridClass}>
                {currentMembers.map((member) => (
                  <Link
                    key={member.id}
                    href={`/${lang}/lawyers/${member.slug}`}
                    className="block group"
                  >
                    <article className="pc h-full transition-transform duration-300 group-hover:-translate-y-1">
                      <div className="ph">
                        <img
                          src={
                            member.avatarUrl ||
                            "/images/lawyers/ling-bin.png"
                          }
                          alt={member.fullName}
                        />
                        <div>
                          <b>{member.fullName}</b>
                          {member.latinName &&
                            member.latinName !== member.fullName && (
                              <em>{member.latinName}</em>
                            )}
                        </div>
                      </div>
                      <div className="bd flex flex-col justify-between">
                        <div>
                          <small>
                            {member.title}
                            {member.academicTitle
                              ? ` · ${member.academicTitle}`
                              : ""}
                          </small>
                          <p>{member.bio}</p>
                        </div>
                        <div className="mt-3 pt-2 border-t border-vanich-line/40 flex justify-between items-center text-xs">
                          <span className="text-vanich-red font-semibold text-[11px] group-hover:underline">
                            {isZh ? "查看详情" : "Xem hồ sơ"} &rarr;
                          </span>
                          <span
                            role="button"
                            tabIndex={0}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleOpenBooking(member);
                            }}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-vanich-navy hover:text-vanich-red transition-colors px-2 py-0.5 border border-vanich-line-soft hover:border-vanich-red bg-white cursor-pointer shadow-xs"
                          >
                            <Calendar className="w-3 h-3 text-vanich-red" />
                            {isZh ? "预约面谈" : "Đặt lịch"}
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </>
      )}

      {/* Modal Dialog Đặt lịch hẹn luật sư */}
      <LawyerBookingDialog
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        lawyer={bookingLawyer}
        lang={lang}
      />
    </section>
  );
}
