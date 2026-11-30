"use client";

import React, { useRef } from "react";
import { useParams } from "next/navigation";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { HONORS_SECTION } from "@/constants";

export function CatalogueHonorsSection() {
  const wallRef = useRef<HTMLDivElement>(null);
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  const handleScroll = (dir: number) => {
    if (wallRef.current) {
      wallRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
    }
  };

  return (
    <section className="sec g" id="nentang">
      <div className="fw">
        <div className="w">
          <ScrollReveal className="hd">
            <div className="ey">
              <b>{HONORS_SECTION.eyebrowNum}</b>
              {isZh
                ? HONORS_SECTION.eyebrowText.zh
                : HONORS_SECTION.eyebrowText.vi}
            </div>
            <h2>
              {isZh ? HONORS_SECTION.title.zh : HONORS_SECTION.title.vi}
            </h2>
            <p>
              {isZh
                ? HONORS_SECTION.subtitlePrefix.zh
                : HONORS_SECTION.subtitlePrefix.vi}
              {!isZh && <b>{HONORS_SECTION.subtitleHighlightZh}</b>}
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal className="gp" variant="scaleUp">
          <img
            src={HONORS_SECTION.groupPhoto.src}
            alt={
              isZh
                ? HONORS_SECTION.groupPhoto.alt.zh
                : HONORS_SECTION.groupPhoto.alt.vi
            }
          />
          <div className="in">
            <div>
              <small>
                {isZh
                  ? HONORS_SECTION.groupPhoto.title.vi
                  : HONORS_SECTION.groupPhoto.zhLabel}
              </small>
              <h3>
                {isZh
                  ? HONORS_SECTION.groupPhoto.title.zh
                  : HONORS_SECTION.groupPhoto.title.vi}
              </h3>
            </div>
            <div className="st">
              {HONORS_SECTION.groupPhoto.stats.map((stat, idx) => (
                <div key={idx}>
                  <b>{stat.num}</b>
                  <span>{isZh ? stat.label.zh : stat.label.vi}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="w">
          <ScrollReveal className="sub">
            <div>
              <h3>
                {isZh
                  ? HONORS_SECTION.honorsHeading.title.zh
                  : HONORS_SECTION.honorsHeading.title.vi}
              </h3>
              <small>
                {isZh
                  ? HONORS_SECTION.honorsHeading.title.vi
                  : HONORS_SECTION.honorsHeading.zh}
              </small>
            </div>
            <div className="ctl">
              <button
                className="ar2"
                onClick={() => handleScroll(-1)}
                aria-label={isZh ? "上一项" : "Trước"}
              >
                ←
              </button>
              <button
                className="ar2"
                onClick={() => handleScroll(1)}
                aria-label={isZh ? "下一项" : "Sau"}
              >
                →
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="wall" ref={wallRef}>
              {HONORS_SECTION.honorsList.map((item) => (
                <figure key={item.id} className="pl" style={{ margin: 0 }}>
                  <span className="y">{item.year}</span>
                  <img
                    src={item.src}
                    alt={`${isZh ? item.zh : item.vi} ${item.year}`}
                  />
                  <p>
                    <em>{isZh ? item.vi : item.zh}</em>
                    {isZh ? item.zh : item.vi} · {item.year}
                  </p>
                </figure>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal
            className="sub"
            style={{ marginTop: "70px", marginBottom: 0 }}
          >
            <div>
              <h3>
                {isZh
                  ? HONORS_SECTION.licensesHeading.title.zh
                  : HONORS_SECTION.licensesHeading.title.vi}
              </h3>
              <small>
                {isZh
                  ? HONORS_SECTION.licensesHeading.title.vi
                  : HONORS_SECTION.licensesHeading.zh}
              </small>
            </div>
          </ScrollReveal>

          <ScrollReveal className="lic" delay={0.1} style={{ marginTop: "22px" }}>
            {HONORS_SECTION.licensesList.map((lic, idx) => (
              <div key={idx}>
                <i>{lic.char}</i>
                <span>
                  <em>{isZh ? lic.vi : lic.zh}</em>
                  <b>{isZh ? lic.zh : lic.vi}</b>
                </span>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
