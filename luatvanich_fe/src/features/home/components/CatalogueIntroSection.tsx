"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSiteSetting, useSiteLang } from "@/features/site-settings";

export function CatalogueIntroSection() {
  const [activeTab, setActiveTab] = useState(0);
  const { isZh } = useSiteLang();
  const INTRO_SECTION = useSiteSetting("home_intro");

  const safeTabIdx = Math.min(activeTab, Math.max((INTRO_SECTION.tabs?.length || 1) - 1, 0));
  const currentTab = INTRO_SECTION.tabs[safeTabIdx] || INTRO_SECTION.tabs[0];
  const paragraphs = currentTab ? (isZh ? currentTab.paragraphsZh : currentTab.paragraphsVi) : [];

  return (
    <section className="sec" id="gioithieu">
      <div className="w">
        <div className="it">
          <ScrollReveal className="hd" variant="fadeLeft">
            <div className="ey">
              <b>{INTRO_SECTION.eyebrowNum}</b>
              {isZh ? INTRO_SECTION.eyebrowText.zh : INTRO_SECTION.eyebrowText.vi}
            </div>
            <h2>{isZh ? INTRO_SECTION.title.zh : INTRO_SECTION.title.vi}</h2>
            <p>{isZh ? INTRO_SECTION.subtitle.zh : INTRO_SECTION.subtitle.vi}</p>
            <div className="tl" role="tablist">
              {INTRO_SECTION.tabs.map((tab, idx) => (
                <button
                  key={idx}
                  role="tab"
                  aria-selected={activeTab === idx}
                  onClick={() => setActiveTab(idx)}
                >
                  {isZh ? tab.zh : tab.vi}
                  <span>{isZh ? tab.vi : tab.zh}</span>
                </button>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal className="tp" variant="fadeRight" delay={0.1} role="tabpanel">
            <div className="n" aria-hidden="true">
              0{activeTab + 1}
            </div>
            <div className="z">{isZh ? currentTab.vi : currentTab.zh}</div>
            <h3>{isZh ? currentTab.zh : currentTab.vi}</h3>
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
