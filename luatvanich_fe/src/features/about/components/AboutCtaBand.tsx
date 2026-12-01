"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSiteSetting } from "@/features/site-settings";

interface Props {
  isZh: boolean;
}

export function AboutCtaBand({ isZh }: Props) {
  const ABOUT_CTA_BAND = useSiteSetting("about_cta");
  return (
    <section className="band" id="lienhe-cta">
      <ScrollReveal className="w">
        <div>
          <div className="ey" style={{ color: "var(--gold2)" }}>
            <b>{ABOUT_CTA_BAND.eyebrow.hanzi}</b>
            {isZh ? ABOUT_CTA_BAND.eyebrow.zh : ABOUT_CTA_BAND.eyebrow.vi}
          </div>
          <h2 style={{ marginTop: "12px" }}>
            {isZh ? (
              <>
                {ABOUT_CTA_BAND.title.zh.prefix}
                <i>{ABOUT_CTA_BAND.title.zh.italic}</i>
                {ABOUT_CTA_BAND.title.zh.suffix}
              </>
            ) : (
              <>
                {ABOUT_CTA_BAND.title.vi.prefix}
                <i>{ABOUT_CTA_BAND.title.vi.italic}</i>
                {ABOUT_CTA_BAND.title.vi.suffix}
              </>
            )}
          </h2>
          <p>
            {isZh ? ABOUT_CTA_BAND.subtitle.zh : ABOUT_CTA_BAND.subtitle.vi}
          </p>
        </div>

        <div className="cta">
          <a className="btn g" href={ABOUT_CTA_BAND.phoneButton.href}>
            {isZh
              ? ABOUT_CTA_BAND.phoneButton.label.zh
              : ABOUT_CTA_BAND.phoneButton.label.vi}
          </a>
          <a className="btn ol" href={ABOUT_CTA_BAND.emailButton.href}>
            {isZh
              ? ABOUT_CTA_BAND.emailButton.label.zh
              : ABOUT_CTA_BAND.emailButton.label.vi}
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}
