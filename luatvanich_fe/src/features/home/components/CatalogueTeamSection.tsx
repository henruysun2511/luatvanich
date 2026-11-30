"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { TEAM_SECTION } from "@/constants";

export function CatalogueTeamSection() {
  const [activeGroup, setActiveGroup] = useState(0);
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  const currentGroup = TEAM_SECTION.groups[activeGroup];
  const leaderParagraphs = isZh
    ? TEAM_SECTION.leader.paragraphsZh
    : TEAM_SECTION.leader.paragraphsVi;

  return (
    <section
      className="sec bg-vanich-paper-warm"
      id="doingu"
      style={{ paddingBottom: 0 }}
    >
      <div className="w">
        <ScrollReveal className="hd" style={{ marginBottom: "170px" }}>
          <div className="ey">
            <b>{TEAM_SECTION.eyebrowNum}</b>
            {isZh ? TEAM_SECTION.eyebrowText.zh : TEAM_SECTION.eyebrowText.vi}
          </div>
          <h2>{isZh ? TEAM_SECTION.title.zh : TEAM_SECTION.title.vi}</h2>
        </ScrollReveal>
      </div>

      {/* Leader card prominence (.lcp) */}
      <div className="dk lcp">
        <ScrollReveal className="pt" variant="fadeLeft">
          <img
            src={TEAM_SECTION.leader.portrait}
            alt={TEAM_SECTION.leader.name}
          />
          <b>
            {isZh
              ? TEAM_SECTION.leader.badge.zh
              : TEAM_SECTION.leader.badge.vi}
          </b>
        </ScrollReveal>
        <ScrollReveal variant="fadeRight" delay={0.1}>
          <h3>
            <span>{TEAM_SECTION.leader.zhTitle}</span>
            {TEAM_SECTION.leader.name}
          </h3>
          <div className="rl">
            {isZh
              ? TEAM_SECTION.leader.role.zh
              : TEAM_SECTION.leader.role.vi}
          </div>
          <div className="chips">
            {TEAM_SECTION.leader.chips.map((chip, idx) => (
              <span key={idx}>{isZh ? chip.zh : chip.vi}</span>
            ))}
          </div>
          <div className="cols">
            {leaderParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Tabbed team grid */}
      <div className="w" style={{ paddingTop: "80px", paddingBottom: "110px" }}>
        <ScrollReveal className="seg" role="tablist">
          {TEAM_SECTION.groups.map((g, idx) => (
            <button
              key={idx}
              role="tab"
              aria-selected={activeGroup === idx}
              onClick={() => setActiveGroup(idx)}
            >
              {isZh ? g.labelZh : g.labelVi}
              <b>{isZh ? g.labelVi : g.labelZh}</b>
            </button>
          ))}
        </ScrollReveal>

        <ScrollReveal delay={0.1} id="tgrid">
          <div className={currentGroup.gridClass}>
            {currentGroup.members.map((p) => (
              <article key={p.id} className="pc">
                <div className="ph">
                  <img src={p.portrait} alt={p.name} />
                  <div>
                    <b>{isZh && p.zhName ? p.zhName : p.name}</b>
                    <em>{isZh ? p.name : p.zhName}</em>
                  </div>
                </div>
                <div className="bd">
                  <small>{isZh ? p.role.zh : p.role.vi}</small>
                  <p>{isZh ? p.bio.zh : p.bio.vi}</p>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
