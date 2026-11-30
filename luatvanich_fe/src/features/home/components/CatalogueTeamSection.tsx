"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { TEAM_SECTION } from "@/constants";

export function CatalogueTeamSection() {
  const [activeGroup, setActiveGroup] = useState(0);
  const currentGroup = TEAM_SECTION.groups[activeGroup];

  return (
    <section
      className="sec"
      id="doingu"
      style={{ paddingBottom: 0, background: "#fffdf8" }}
    >
      <div className="w">
        <ScrollReveal className="hd" style={{ marginBottom: "170px" }}>
          <div className="ey">
            <b>{TEAM_SECTION.eyebrowNum}</b>
            {TEAM_SECTION.eyebrowText}
          </div>
          <h2>{TEAM_SECTION.title}</h2>
        </ScrollReveal>
      </div>

      {/* Leader card prominence (.lcp) */}
      <div className="dk lcp">
        <ScrollReveal className="pt" variant="fadeLeft">
          <img
            src={TEAM_SECTION.leader.portrait}
            alt={TEAM_SECTION.leader.name}
          />
          <b>{TEAM_SECTION.leader.badge}</b>
        </ScrollReveal>
        <ScrollReveal variant="fadeRight" delay={0.1}>
          <h3>
            <span>{TEAM_SECTION.leader.zhTitle}</span>
            {TEAM_SECTION.leader.name}
          </h3>
          <div className="rl">{TEAM_SECTION.leader.role}</div>
          <div className="chips">
            {TEAM_SECTION.leader.chips.map((chip, idx) => (
              <span key={idx}>{chip}</span>
            ))}
          </div>
          <div className="cols">
            {TEAM_SECTION.leader.paragraphs.map((p, idx) => (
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
              {g.labelVi}
              <b>{g.labelZh}</b>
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
                    <b>{p.name}</b>
                    <em>{p.zhName}</em>
                  </div>
                </div>
                <div className="bd">
                  <small>{p.role}</small>
                  <p>{p.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
