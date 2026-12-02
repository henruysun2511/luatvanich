"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSiteLang, useSiteSetting } from "@/features/site-settings";

export function CatalogueWhyChooseSection() {
  const { isZh } = useSiteLang();
  const data = useSiteSetting("home_why_choose");

  return (
    <section
      className="sec dk why-choose"
      id="taisao"
      style={
        data.backgroundImage
          ? { backgroundImage: `url("${data.backgroundImage}")` }
          : undefined
      }
      data-watermark={data.watermarkChar || "信"}
    >
      <div className="why-bg-overlay" aria-hidden="true" />
      <div className="why-watermark" aria-hidden="true">
        {data.watermarkChar || "信"}
      </div>

      <div className="w relative z-10">
        <ScrollReveal className="why-head">
          <div className="why-eyebrow">
            {isZh ? data.eyebrow.zh : data.eyebrow.vi}
          </div>
          <h2>{isZh ? data.title.zh : data.title.vi}</h2>
          <div className="why-rule" aria-hidden="true" />
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="why-cols">
          <div className="why-col">
            {(data.leftParagraphs || []).map((p, idx) => (
              <p key={idx}>{isZh ? p.zh : p.vi}</p>
            ))}
          </div>
          <div className="why-col">
            {(data.rightParagraphs || []).map((p, idx) => (
              <p key={idx}>{isZh ? p.zh : p.vi}</p>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
