"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSiteSetting } from "@/features/site-settings";

interface Props {
  isZh: boolean;
}

export function AboutPrinciplesSection({ isZh }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);
  const ABOUT_PRINCIPLES = useSiteSetting("about_principles");

  return (
    <section className="sec slant pr" id="nguyen-tac">
      <div className="w">
        <ScrollReveal className="hd" style={{ marginBottom: "34px" }}>
          <div>
            <div className="ey" style={{ color: "var(--gold2)" }}>
              <b>{ABOUT_PRINCIPLES.eyebrow.hanzi}</b>
              {isZh
                ? ABOUT_PRINCIPLES.eyebrow.zh
                : ABOUT_PRINCIPLES.eyebrow.vi}
            </div>
            <h2 style={{ color: "#fff" }}>
              {isZh ? ABOUT_PRINCIPLES.title.zh : ABOUT_PRINCIPLES.title.vi}
            </h2>
          </div>
          <p style={{ color: "#b6c0d6" }}>
            {isZh
              ? ABOUT_PRINCIPLES.subtitle.zh
              : ABOUT_PRINCIPLES.subtitle.vi}
          </p>
        </ScrollReveal>

        <div className="pa">
          {ABOUT_PRINCIPLES.items.map((item, idx) => (
            <article
              key={item.hz}
              tabIndex={0}
              className={activeIdx === idx ? "on" : undefined}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
            >
              <i>{item.hz}</i>
              <div>
                <small>{isZh ? item.tagZh : item.tagVi}</small>
                <h3>{isZh ? item.zh : item.vi}</h3>
                <p>{isZh ? item.descZh : item.descVi}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
