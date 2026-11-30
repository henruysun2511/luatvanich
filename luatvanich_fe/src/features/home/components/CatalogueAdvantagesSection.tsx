"use client";

import React from "react";
import { useParams } from "next/navigation";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ADVANTAGES_SECTION } from "@/constants";

export function CatalogueAdvantagesSection() {
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  return (
    <section className="sec dk" id="uuthe">
      <div className="w">
        <ScrollReveal className="hd">
          <div className="ey">
            <b>{ADVANTAGES_SECTION.eyebrowNum}</b>
            {isZh
              ? ADVANTAGES_SECTION.eyebrowText.zh
              : ADVANTAGES_SECTION.eyebrowText.vi}
          </div>
          <h2>
            {isZh ? ADVANTAGES_SECTION.title.zh : ADVANTAGES_SECTION.title.vi}
          </h2>
          {!isZh && <p>{ADVANTAGES_SECTION.subtitleZh}</p>}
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
                <em>{isZh ? item.vi : item.zh}</em>
                <h3>{isZh ? item.zh : item.vi}</h3>
                <p>{isZh ? item.descZh : item.descVi}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
