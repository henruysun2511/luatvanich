"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { type RegionKey } from "@/constants";
import { useSiteSetting, useSiteLang } from "@/features/site-settings";

const SERIF = { fontFamily: "'Cormorant Garamond', Georgia, serif" } as const;
const HANZI = { fontFamily: "'Noto Serif SC', serif" } as const;

const px = (t: number) => 150 + 55 * Math.sin(t * 2 * Math.PI);
const py = (t: number) => 34 + 452 * t;
const point = (i: number, n: number) => ({ x: px(i / n), y: py(i / n) });

/** Chuỗi path "M x,y L x,y ..." lấy mẫu đường cong từ chỉ số a đến b */
function curve(a: number, b: number, n: number, steps = 48) {
  const out: string[] = [];
  for (let k = 0; k <= steps; k++) {
    const t = (a + ((b - a) * k) / steps) / n;
    out.push(`${px(t).toFixed(1)},${py(t).toFixed(1)}`);
  }
  return "M" + out.join(" L");
}

/* ------------------------------------------------------------------ */
/* Thành phần                                                          */
/* ------------------------------------------------------------------ */

export function CatalogueNetworkSection() {
  const [region, setRegion] = useState<RegionKey>("bac");
  const [hot, setHot] = useState<string | null>(null);
  const { isZh } = useSiteLang();
  const NETWORK_SECTION = useSiteSetting("home_network");
  const HUBS = NETWORK_SECTION.hubs || [];
  const REGIONS = NETWORK_SECTION.regions || [];
  const SPINE = NETWORK_SECTION.spine || [];
  const N = Math.max(SPINE.length - 1, 1);

  const getRegionRange = (rKey: RegionKey): [number, number] => {
    const indices = SPINE.map((s, idx) => (s.region === rKey ? idx : -1)).filter((idx) => idx !== -1);
    if (indices.length === 0) return [0, 0];
    return [indices[0], indices[indices.length - 1]];
  };

  const RANGE: Record<RegionKey, [number, number]> = {
    bac: getRegionRange("bac"),
    trung: getRegionRange("trung"),
    nam: getRegionRange("nam"),
  };
  const [range0, range1] = RANGE[region];

  return (
    <section id="mangluoi" className="relative overflow-hidden bg-vanich-paper py-20 lg:py-28">
      <span
        aria-hidden
        className="pointer-events-none absolute -left-8 bottom-0 select-none text-[420px] font-bold leading-none text-transparent font-hanzi text-stroke-gold"
      >
        网
      </span>

      <div className="relative mx-auto max-w-[1180px] px-6 sm:px-10">
        {/* ---------------- Tiêu đề ---------------- */}
        <ScrollReveal>
          <div className="mb-14 grid grid-cols-1 items-end gap-6 md:grid-cols-2 md:gap-12">
            <div>
              <div className="flex items-center text-xs font-medium uppercase tracking-[3px] text-vanich-red">
                <b className="mr-3 text-[15px] font-bold tracking-[4px]" style={HANZI}>
                  {NETWORK_SECTION.eyebrowNum}
                </b>
                {isZh
                  ? NETWORK_SECTION.eyebrowText.zh
                  : NETWORK_SECTION.eyebrowText.vi}
              </div>
              <h2
                className="mt-3 text-[38px] font-bold leading-[1.1] text-vanich-navy sm:text-[50px] after:mt-4 after:block after:h-[3px] after:w-14 after:bg-vanich-red after:content-['']"
                style={SERIF}
              >
                {isZh ? NETWORK_SECTION.title.zh : NETWORK_SECTION.title.vi}
              </h2>
            </div>
            <p className="m-0 text-[15px] leading-relaxed text-vanich-mute">
              {isZh
                ? NETWORK_SECTION.subtitle.zh
                : NETWORK_SECTION.subtitle.vi}
            </p>
          </div>
        </ScrollReveal>

        {/* ---------------- Tuyến đầu mối (metro) ---------------- */}
        <ScrollReveal delay={0.05}>
          <p className="mx-auto mb-12 max-w-[780px] text-center text-[22px] italic leading-[1.5] text-vanich-navy sm:text-[26px]" style={SERIF}>
            {isZh
              ? "以南宁为国内总枢纽，崇左为沿边前沿支点，河内为越南区域中心。"
              : "Nam Ninh là đầu mối chính tại Trung Quốc, Sùng Tả kết nối khu vực cửa khẩu, còn Hà Nội là trung tâm phục vụ khách hàng tại Việt Nam."}
          </p>

          <div className="relative">
            {/* Đường ray: ngang trên desktop, dọc trên mobile */}
            <div aria-hidden className="absolute bottom-10 left-[19px] top-10 w-[3px] bg-vanich-gold/50 md:hidden" />
            <div
              aria-hidden
              className="absolute left-[16.66%] right-[16.66%] top-[22px] hidden h-[3px] md:block"
            >
              <span className="absolute left-0 top-0 h-full w-1/2 bg-vanich-gold" />
              <span
                className="absolute right-0 top-0 h-full w-1/2"
                style={{
                  backgroundImage: "repeating-linear-gradient(90deg,#a3171e 0 10px,transparent 10px 18px)",
                }}
              />
              <span className="absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap bg-vanich-paper px-2 text-[11px] font-semibold uppercase tracking-[2px] text-vanich-red">
                {isZh ? "跨境联动" : "Qua biên giới 跨境"}
              </span>
              <i className="net-anim absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-vanich-gold-light shadow-[0_0_0_4px_rgba(240,210,138,0.35)]" style={{ animation: "netRun 7s linear infinite" }} />
            </div>

            <ol className="relative m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3 md:gap-8">
              {HUBS.map((h, i) => (
                <li key={h.key} className="relative pl-14 md:pl-0 md:pt-[68px] md:text-center">
                  <span
                    className={`absolute left-0 top-2 grid h-10 w-10 place-items-center rounded-full border-[3px] border-vanich-paper text-sm font-bold text-white shadow-[0_0_0_2px_#c29a45] md:left-1/2 md:top-0 md:-translate-x-1/2 ${i === 2 ? "bg-vanich-red" : "bg-vanich-navy"
                      }`}
                    style={SERIF}
                  >
                    {i + 1}
                  </span>

                  <article
                    className={`group relative h-full overflow-hidden border border-vanich-line border-b-4 p-7 text-left transition-all duration-300 hover:-translate-y-1.5 md:text-center ${i === 2
                      ? "border-b-vanich-red bg-gradient-to-br from-vanich-navy to-vanich-navy-light text-white shadow-[0_22px_44px_rgba(11,29,63,0.28)]"
                      : "border-b-vanich-gold bg-white text-vanich-ink shadow-[0_12px_28px_rgba(11,29,63,0.08)] hover:border-b-vanich-red"
                      }`}
                  >
                    <i
                      aria-hidden
                      className={`absolute -right-2 -top-3 select-none text-[120px] font-bold not-italic leading-none ${i === 2 ? "text-vanich-gold-light/15" : "text-vanich-navy/[0.06]"
                        }`}
                      style={HANZI}
                    >
                      {h.zh[0]}
                    </i>
                    <span
                      className={`relative inline-block border px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[2px] ${i === 2 ? "border-vanich-gold-light/60 text-vanich-gold-light" : "border-vanich-gold text-vanich-red"
                        }`}
                    >
                      {isZh ? h.country.zh : h.country.vi}
                    </span>
                    <h3 className="relative mt-3 text-[40px] font-bold leading-none" style={SERIF}>
                      {isZh ? h.zh : h.vi}
                      <span
                        className={`ml-3 text-lg tracking-[5px] ${i === 2 ? "text-vanich-gold-light" : "text-vanich-red"}`}
                        style={HANZI}
                      >
                        {isZh ? h.vi : h.zh}
                      </span>
                    </h3>
                    <p className={`relative m-0 mt-3 text-[11.5px] font-semibold uppercase tracking-[2px] ${i === 2 ? "text-vanich-gold-light" : "text-vanich-gold"}`}>
                      {isZh ? h.role.zh : h.role.vi}
                    </p>
                    <p className={`relative m-0 mt-2 text-[14px] leading-relaxed ${i === 2 ? "text-vanich-mute-frost" : "text-vanich-mute"}`}>
                      {isZh ? h.desc.zh : h.desc.vi}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </ScrollReveal>

        {/* ---------------- Ba miền Việt Nam: dải chữ S + danh sách ---------------- */}
        <div className="mt-24 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Dải đất hình chữ S */}
          <ScrollReveal className="lg:col-span-5" variant="fadeLeft">
            <div className="relative h-full overflow-hidden border border-vanich-navy bg-[radial-gradient(500px_300px_at_80%_0%,rgba(194,154,69,0.22),transparent_60%),linear-gradient(135deg,#071530,#10295a)] p-6 shadow-[0_22px_48px_rgba(11,29,63,0.25)] sm:p-8">
              <div className="mb-2 flex items-end justify-between gap-4">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[2.5px] text-vanich-gold-light">
                    {isZh ? "越南全境 · 重点省市" : "越南全境 · Ba miền Việt Nam"}
                  </span>
                  <h3 className="m-0 mt-1 text-[28px] font-bold leading-tight text-white" style={SERIF}>
                    {isZh ? "越南南北服务网络" : "Dải đất hình chữ S"}
                  </h3>
                </div>
                <span className="text-[11px] text-[#9fb0d0]">
                  {isZh ? "服务节点示意" : "Sơ đồ minh họa"}
                </span>
              </div>

              <svg viewBox="0 0 300 520" className="mx-auto block h-auto w-full max-w-[420px]" role="img" aria-label={isZh ? "越南北中南重点省市服务示意图" : "Sơ đồ các tỉnh thành theo ba miền từ Bắc xuống Nam"}>
                <defs>
                  <pattern id="netDots" width="14" height="14" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="#2d4278" />
                  </pattern>
                </defs>
                <rect width="300" height="520" fill="url(#netDots)" opacity="0.7" />

                <path d={curve(0, N, N, 120)} fill="none" stroke="#c29a45" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="3 5" />
                <path
                  d={curve(range0, range1, N, 60)}
                  fill="none"
                  stroke="#f0d28a"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="12 8"
                  className="net-anim"
                  style={{ animation: "netFlow 2.4s linear infinite" }}
                />

                {SPINE.map((s, i) => {
                  const p = point(i, N);
                  const onRegion = s.region === region;
                  const isHot = hot === s.name || hot === s.nameZh;
                  const right = p.x >= 150;
                  return (
                    <g key={s.name}>
                      {isHot && (
                        <circle cx={p.x} cy={p.y} r="6" fill="none" stroke="#f0d28a" strokeWidth="1.5" className="net-anim" style={{ animation: "netPulse 1.2s ease-out infinite" }} />
                      )}
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={onRegion ? 6.5 : 4}
                        fill={isHot ? "#a3171e" : onRegion ? "#f0d28a" : "#4a5f8f"}
                        stroke="#06122b"
                        strokeWidth="2.5"
                        className="transition-all duration-300"
                      />
                      <text
                        x={right ? p.x + 13 : p.x - 13}
                        y={p.y + 3.5}
                        textAnchor={right ? "start" : "end"}
                        fontSize="10"
                        fontFamily={isZh ? "'Noto Serif SC', sans-serif" : "'Be Vietnam Pro', sans-serif"}
                        fontWeight={onRegion ? 600 : 400}
                        fill={onRegion ? "#ffffff" : "#8ea0c6"}
                        className="transition-all duration-300"
                      >
                        {isZh ? s.nameZh : s.name}
                      </text>
                    </g>
                  );
                })}

                {REGIONS.map((r) => {
                  const mid = (RANGE[r.key][0] + RANGE[r.key][1]) / 2;
                  const t = mid / N;
                  return (
                    <text
                      key={r.key}
                      x={px(t) < 150 ? 270 : 30}
                      y={py(t) + 6}
                      textAnchor="middle"
                      fontSize="26"
                      fontFamily="'Noto Serif SC', serif"
                      fontWeight="700"
                      fill="#f0d28a"
                      opacity={r.key === region ? 0.9 : 0.25}
                      className="transition-opacity duration-300"
                    >
                      {r.hz}
                    </text>
                  );
                })}
              </svg>
            </div>
          </ScrollReveal>

          {/* Danh sách ba miền dạng accordion */}
          <ScrollReveal className="lg:col-span-7" variant="fadeRight" delay={0.1}>
            <div className="flex h-full flex-col gap-4" role="tablist" aria-label={isZh ? "越南三大区域" : "Ba miền Việt Nam"}>
              {REGIONS.map((r) => {
                const on = r.key === region;
                const placesList = isZh ? r.placesZh : r.places;
                return (
                  <div
                    key={r.key}
                    className={`relative overflow-hidden border transition-all duration-500 ${on
                      ? "border-vanich-navy bg-gradient-to-br from-vanich-navy to-vanich-navy-light text-white shadow-[0_22px_44px_rgba(11,29,63,0.26)]"
                      : "border-vanich-line bg-white text-vanich-ink shadow-[0_10px_24px_rgba(11,29,63,0.06)] hover:border-vanich-gold"
                      }`}
                  >
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute -right-3 -top-6 select-none text-[170px] font-bold leading-none ${on ? "text-vanich-gold-light/12" : "text-vanich-navy/[0.05]"
                        }`}
                      style={HANZI}
                    >
                      {r.hz}
                    </span>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-expanded={on}
                      onClick={() => setRegion(r.key)}
                      className="relative flex w-full items-center gap-5 p-6 text-left"
                    >
                      <span
                        className={`grid h-14 w-14 shrink-0 place-items-center border text-3xl font-bold ${on ? "border-vanich-gold-light text-vanich-gold-light" : "border-vanich-gold text-vanich-navy"
                          }`}
                        style={HANZI}
                      >
                        {r.hz}
                      </span>
                      <span className="flex-1">
                        <small className={`block text-xs font-semibold tracking-[4px] ${on ? "text-vanich-gold-light" : "text-vanich-red"}`} style={HANZI}>
                          {isZh ? r.vi : r.zh}
                        </small>
                        <b className="block text-[32px] font-bold leading-none" style={SERIF}>
                          {isZh ? r.zh : r.vi}
                        </b>
                      </span>
                      <span className={`text-right text-[11px] font-semibold uppercase tracking-[2px] ${on ? "text-vanich-gold-light" : "text-vanich-mute"}`}>
                        <span className="block text-[28px] leading-none tracking-normal" style={SERIF}>
                          {placesList.length}
                        </span>
                        {isZh ? "重点省市" : "tỉnh, thành"}
                      </span>
                    </button>

                    <div className={`grid transition-all duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <ul className="relative m-0 flex list-none flex-wrap gap-2.5 px-6 pb-6 pt-0">
                          {placesList.map((p) => (
                            <li key={p}>
                              <button
                                type="button"
                                tabIndex={on ? 0 : -1}
                                onMouseEnter={() => setHot(p)}
                                onMouseLeave={() => setHot(null)}
                                onFocus={() => setHot(p)}
                                onBlur={() => setHot(null)}
                                className="border border-vanich-gold-light/55 bg-white/10 px-4 py-2 text-[14px] text-[#f4e6c0] transition-colors hover:bg-vanich-red hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-vanich-gold-light"
                              >
                                {p}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* ---------------- Ảnh hoạt động + lời kết (banner điện ảnh) ---------------- */}
        <ScrollReveal className="mt-20" delay={0.08}>
          <figure className="group relative m-0 min-h-[460px] overflow-hidden bg-vanich-navy-deep shadow-[0_28px_60px_rgba(11,29,63,0.3)]">
            <img
              src={NETWORK_SECTION.banner.image}
              alt={isZh ? NETWORK_SECTION.banner.alt.zh : NETWORK_SECTION.banner.alt.vi}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1400ms] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-vanich-navy-deep via-vanich-navy-deep/55 to-vanich-navy-deep/10" />
            <span aria-hidden className="pointer-events-none absolute inset-4 border border-vanich-gold-light/30 sm:inset-6" />

            <figcaption className="relative z-10 flex min-h-[460px] flex-col justify-end gap-8 p-8 text-white sm:p-12 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-md">
                <small className="mb-2 block text-sm font-semibold tracking-[6px] text-vanich-gold-light" style={HANZI}>
                  {isZh ? NETWORK_SECTION.banner.title.vi : NETWORK_SECTION.banner.zhLabel}
                </small>
                <span className="block text-[38px] font-bold leading-[1.1] sm:text-[46px]" style={SERIF}>
                  {isZh ? NETWORK_SECTION.banner.title.zh : NETWORK_SECTION.banner.title.vi}
                </span>
              </div>

              <blockquote className="relative m-0 max-w-[520px] border-l-4 border-l-vanich-red bg-vanich-navy-deep/65 p-6 backdrop-blur-md sm:p-7">
                <span aria-hidden className="absolute -top-5 left-4 select-none text-[80px] font-bold leading-none text-vanich-gold-light" style={SERIF}>
                  “
                </span>
                <p className="m-0 pt-3 text-[16px] italic leading-relaxed text-[#eef2fb] sm:text-[17px]">
                  {isZh ? NETWORK_SECTION.banner.quote.zh : NETWORK_SECTION.banner.quote.vi}
                </p>
              </blockquote>
            </figcaption>
          </figure>
        </ScrollReveal>
      </div>
    </section>
  );
}