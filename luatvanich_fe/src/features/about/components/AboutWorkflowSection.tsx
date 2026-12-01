"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSiteSetting } from "@/features/site-settings";

interface Props {
  isZh: boolean;
}

export function AboutWorkflowSection({ isZh }: Props) {
  const ABOUT_WORKFLOW = useSiteSetting("about_workflow");
  return (
    <section className="sec" id="cach-lam">
      <div className="w">
        <ScrollReveal className="hd">
          <div>
            <div className="ey">
              <b>{ABOUT_WORKFLOW.eyebrow.hanzi}</b>
              {isZh ? ABOUT_WORKFLOW.eyebrow.zh : ABOUT_WORKFLOW.eyebrow.vi}
            </div>
            <h2>
              {isZh ? ABOUT_WORKFLOW.title.zh : ABOUT_WORKFLOW.title.vi}
            </h2>
          </div>
          <p>{isZh ? ABOUT_WORKFLOW.subtitle.zh : ABOUT_WORKFLOW.subtitle.vi}</p>
        </ScrollReveal>

        <div className="steps4">
          {ABOUT_WORKFLOW.steps.map((step) => (
            <article key={step.num}>
              <span className="n">{step.num}</span>
              <i>{step.hanzi}</i>
              <h3>{isZh ? step.title.zh : step.title.vi}</h3>
              <p>{isZh ? step.desc.zh : step.desc.vi}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
