"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSiteSetting } from "@/features/site-settings";

interface Props {
  isZh: boolean;
}

export function AboutFaqSection({ isZh }: Props) {
  const ABOUT_FAQS = useSiteSetting("about_faqs");
  const list = isZh ? ABOUT_FAQS.listZh : ABOUT_FAQS.listVi;

  return (
    <section className="sec g" id="hoi-dap">
      <div className="w fqw">
        <ScrollReveal className="fql">
          <div className="ey">
            <b>{ABOUT_FAQS.eyebrow.hanzi}</b>
            {isZh ? ABOUT_FAQS.eyebrow.zh : ABOUT_FAQS.eyebrow.vi}
          </div>
          <h2>{isZh ? ABOUT_FAQS.title.zh : ABOUT_FAQS.title.vi}</h2>
          <p>{isZh ? ABOUT_FAQS.subtitle.zh : ABOUT_FAQS.subtitle.vi}</p>
          <a className="btn" href={ABOUT_FAQS.cta.href}>
            {isZh ? ABOUT_FAQS.cta.zh : ABOUT_FAQS.cta.vi}
          </a>
          <span className="qm" aria-hidden="true">
            问
          </span>
        </ScrollReveal>

        <div className="fq">
          {list.map((item, idx) => (
            <details key={idx} open={Boolean(item.defaultOpen)}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
