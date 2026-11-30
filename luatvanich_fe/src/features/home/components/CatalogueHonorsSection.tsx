"use client";

import React, { useRef } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { HONORS_SECTION } from "@/constants";

export function CatalogueHonorsSection() {
  const wallRef = useRef<HTMLDivElement>(null);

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
              {HONORS_SECTION.eyebrowText}
            </div>
            <h2>{HONORS_SECTION.title}</h2>
            <p>
              {HONORS_SECTION.subtitlePrefix}
              <b>{HONORS_SECTION.subtitleHighlightZh}</b>
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal className="gp" variant="scaleUp">
          <img
            src={HONORS_SECTION.groupPhoto.src}
            alt={HONORS_SECTION.groupPhoto.alt}
          />
          <div className="in">
            <div>
              <small>{HONORS_SECTION.groupPhoto.zhLabel}</small>
              <h3>{HONORS_SECTION.groupPhoto.title}</h3>
            </div>
            <div className="st">
              {HONORS_SECTION.groupPhoto.stats.map((stat, idx) => (
                <div key={idx}>
                  <b>{stat.num}</b>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="w">
          <ScrollReveal className="sub">
            <div>
              <h3>{HONORS_SECTION.honorsHeading.title}</h3>
              <small>{HONORS_SECTION.honorsHeading.zh}</small>
            </div>
            <div className="ctl">
              <button
                className="ar2"
                onClick={() => handleScroll(-1)}
                aria-label="Trước"
              >
                ←
              </button>
              <button
                className="ar2"
                onClick={() => handleScroll(1)}
                aria-label="Sau"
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
                  <img src={item.src} alt={`${item.vi} ${item.year}`} />
                  <p>
                    <em>{item.zh}</em>
                    {item.vi} · {item.year}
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
              <h3>{HONORS_SECTION.licensesHeading.title}</h3>
              <small>{HONORS_SECTION.licensesHeading.zh}</small>
            </div>
          </ScrollReveal>

          <ScrollReveal className="lic" delay={0.1} style={{ marginTop: "22px" }}>
            {HONORS_SECTION.licensesList.map((lic, idx) => (
              <div key={idx}>
                <i>{lic.char}</i>
                <span>
                  <em>{lic.zh}</em>
                  <b>{lic.vi}</b>
                </span>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
