"use client";

import React from "react";
import Link from "next/link";
import { OFFICES_PAGE } from "@/constants/offices.constants";

interface OfficesHeroSectionProps {
  lang: string;
}

export function OfficesHeroSection({ lang }: OfficesHeroSectionProps) {
  const isZh = lang === "zh-CN";
  const { hero } = OFFICES_PAGE;

  return (
    <section className="of-hero">
      <div className="w">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href={`/${lang}`}>{isZh ? hero.breadcrumbHome.zh : hero.breadcrumbHome.vi}</Link>
          <span>
            <Link href={`/${lang}/about`}>{isZh ? hero.breadcrumbAbout.zh : hero.breadcrumbAbout.vi}</Link>
          </span>
          <span>
            <b>{isZh ? hero.breadcrumbCurrent.zh : hero.breadcrumbCurrent.vi}</b>
          </span>
        </nav>

        <div style={{ maxWidth: "840px" }}>
          <div className="ey" style={{ color: "var(--gold2)" }}>
            <b>{hero.eyebrowHanzi}</b>
            {isZh ? hero.eyebrowLabel.zh : hero.eyebrowLabel.vi}
          </div>

          <h1>
            {isZh ? hero.titlePrefix.zh : hero.titlePrefix.vi}
            <i>{isZh ? hero.titleHighlight.zh : hero.titleHighlight.vi}</i>
          </h1>

          <p>
            {isZh ? hero.description.zh : hero.description.vi}
          </p>
        </div>
      </div>
    </section>
  );
}
