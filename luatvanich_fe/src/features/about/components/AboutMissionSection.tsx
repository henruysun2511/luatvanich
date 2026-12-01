"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSiteSetting } from "@/features/site-settings";

interface Props {
  isZh: boolean;
}

export function AboutMissionSection({ isZh }: Props) {
  const ABOUT_MISSION = useSiteSetting("about_mission");
  return (
    <section className="sec slant ms" id="su-menh">
      <img
        className="bgm"
        src={ABOUT_MISSION.bgImage}
        alt=""
        aria-hidden="true"
      />
      <div className="w">
        <ScrollReveal className="ms-h">
          <div className="ey" style={{ color: "var(--gold2)" }}>
            <b>{ABOUT_MISSION.eyebrow.hanzi}</b>
            {isZh ? ABOUT_MISSION.eyebrow.zh : ABOUT_MISSION.eyebrow.vi}
          </div>
          <h2>{isZh ? ABOUT_MISSION.title.zh : ABOUT_MISSION.title.vi}</h2>
          <p>{isZh ? ABOUT_MISSION.subtitle.zh : ABOUT_MISSION.subtitle.vi}</p>
        </ScrollReveal>

        <div className="stair">
          {ABOUT_MISSION.cards.map((card, idx) => (
            <ScrollReveal key={card.hanzi} variant="fadeUp" delay={idx * 0.1}>
              <article>
                <i>{card.hanzi}</i>
                <h3>{isZh ? card.title.zh : card.title.vi}</h3>
                <p>{isZh ? card.desc.zh : card.desc.vi}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
