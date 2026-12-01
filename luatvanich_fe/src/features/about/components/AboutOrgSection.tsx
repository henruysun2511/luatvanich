"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { type AboutOrgKey } from "@/constants";
import { useSiteSetting } from "@/features/site-settings";

interface Props {
  isZh: boolean;
}

export function AboutOrgSection({ isZh }: Props) {
  const [selected, setSelected] = useState<AboutOrgKey>("hn");
  const ABOUT_ORG = useSiteSetting("about_org");
  const current = (isZh ? ABOUT_ORG.dataZh : ABOUT_ORG.dataVi)[selected];

  return (
    <section className="sec g" id="co-cau">
      <div className="w">
        <ScrollReveal className="hd">
          <div>
            <div className="ey">
              <b>{ABOUT_ORG.eyebrow.hanzi}</b>
              {isZh ? ABOUT_ORG.eyebrow.zh : ABOUT_ORG.eyebrow.vi}
            </div>
            <h2>{isZh ? ABOUT_ORG.title.zh : ABOUT_ORG.title.vi}</h2>
          </div>
          <p>{isZh ? ABOUT_ORG.subtitle.zh : ABOUT_ORG.subtitle.vi}</p>
        </ScrollReveal>

        <div className="orgv">
          <div className="mapc">
            <svg viewBox="0 0 600 430" aria-hidden="true">
              <defs>
                <pattern
                  id="about-dtm"
                  width="18"
                  height="18"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1.2" fill="#2d4278" />
                </pattern>
              </defs>
              <rect width="600" height="430" fill="url(#about-dtm)" />
              <circle
                cx="300"
                cy="215"
                r="190"
                fill="none"
                stroke="#c29a45"
                strokeOpacity="0.2"
                strokeDasharray="2 9"
              />
              <path
                className="rp"
                d="M432 95Q380 170 300 198Q210 230 162 335"
                fill="none"
                stroke="#f0d28a"
                strokeWidth="2.2"
                strokeDasharray="6 8"
              />
            </svg>

            <button
              type="button"
              className="mk"
              aria-pressed={selected === "hq"}
              onClick={() => setSelected("hq")}
              style={{ left: "72%", top: "22%" }}
            >
              <i />
              <span>
                <small>总所</small>
                {isZh ? "南宁" : "Nam Ninh"}
              </span>
            </button>

            <button
              type="button"
              className="mk"
              aria-pressed={selected === "st"}
              onClick={() => setSelected("st")}
              style={{ left: "50%", top: "46%" }}
            >
              <i />
              <span>
                <small>崇左</small>
                {isZh ? "崇左" : "Sùng Tả"}
              </span>
            </button>

            <button
              type="button"
              className="mk"
              aria-pressed={selected === "hn"}
              onClick={() => setSelected("hn")}
              style={{ left: "27%", top: "78%" }}
            >
              <i />
              <span>
                <small>河内</small>
                {isZh ? "河内" : "Hà Nội"}
              </span>
            </button>

            <div className="tcs">
              <button
                type="button"
                className="tc"
                aria-pressed={selected === "lt"}
                onClick={() => setSelected("lt")}
              >
                {isZh ? "中方律师" : "Luật sư phía Trung Quốc"} <b>6</b>
              </button>
              <button
                type="button"
                className="tc"
                aria-pressed={selected === "lv"}
                onClick={() => setSelected("lv")}
              >
                {isZh ? "越方律师" : "Luật sư phía Việt Nam"} <b>4</b>
              </button>
              <button
                type="button"
                className="tc"
                aria-pressed={selected === "dn"}
                onClick={() => setSelected("dn")}
              >
                {isZh ? "对外联络部" : "Bộ phận đối ngoại"} <b>2</b>
              </button>
            </div>
          </div>

          <aside className="op" aria-live="polite">
            <small>{current[0]}</small>
            <h3>{current[1]}</h3>
            <p>{current[2]}</p>
            <ul>
              {current[3].map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="ofn">
          <h3>
            {isZh
              ? ABOUT_ORG.partnerOfficesHeading.zh
              : ABOUT_ORG.partnerOfficesHeading.vi}
          </h3>
          <div className="chp">
            {ABOUT_ORG.partnerOffices.map((office) => (
              <span key={office.zh}>
                {isZh ? office.zh : office.vi} <i>{office.zh}</i>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
