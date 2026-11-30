"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ADVANTAGES_SECTION } from "@/constants";

export function CatalogueAdvantagesSection() {
  return (
    <section className="sec dk" id="uuthe">
      <div className="w">
        <ScrollReveal className="hd">
          <div className="ey">
            <b>{ADVANTAGES_SECTION.eyebrowNum}</b>
            {ADVANTAGES_SECTION.eyebrowText}
          </div>
          <h2>{ADVANTAGES_SECTION.title}</h2>
          <p>{ADVANTAGES_SECTION.subtitleZh}</p>
        </ScrollReveal>

        <div className="adv" id="adv">
          {ADVANTAGES_SECTION.items.map((item, idx) => (
            <ScrollReveal
              key={idx}
              className="av"
              variant={idx % 2 === 0 ? "fadeLeft" : "fadeRight"}
              amount={0.2}
              duration={0.65}
            >
              <div className="no" aria-hidden="true">
                0{idx + 1}
              </div>
              <div className="tx">
                <em>{item.zh}</em>
                <h3>{item.vi}</h3>
                <p>{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
