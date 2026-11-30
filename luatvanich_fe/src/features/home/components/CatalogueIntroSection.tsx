"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { INTRO_SECTION } from "@/constants";

export function CatalogueIntroSection() {
  const [activeTab, setActiveTab] = useState(0);
  const currentTab = INTRO_SECTION.tabs[activeTab];

  return (
    <section className="sec" id="gioithieu">
      <div className="w">
        <div className="it">
          <ScrollReveal className="hd" variant="fadeLeft">
            <div className="ey">
              <b>{INTRO_SECTION.eyebrowNum}</b>
              {INTRO_SECTION.eyebrowText}
            </div>
            <h2>{INTRO_SECTION.title}</h2>
            <p>{INTRO_SECTION.subtitle}</p>
            <div className="tl" role="tablist">
              {INTRO_SECTION.tabs.map((tab, idx) => (
                <button
                  key={idx}
                  role="tab"
                  aria-selected={activeTab === idx}
                  onClick={() => setActiveTab(idx)}
                >
                  {tab.vi}
                  <span>{tab.zh}</span>
                </button>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal className="tp" variant="fadeRight" delay={0.1} role="tabpanel">
            <div className="n" aria-hidden="true">
              0{activeTab + 1}
            </div>
            <div className="z">{currentTab.zh}</div>
            <h3>{currentTab.vi}</h3>
            {currentTab.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
