"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

/* ------------------------------------------------------------------ */
/* Dữ liệu                                                             */
/* ------------------------------------------------------------------ */

/** Ba đầu mối phối hợp: vẽ như một tuyến "metro" nối Nam Ninh – Sùng Tả – Hà Nội */
const HUBS = [
  {
    key: "nn",
    vi: "Nam Ninh",
    zh: "南宁",
    role: "Đầu mối chính",
    country: "Trung Quốc",
    desc: "Đầu mối chính của mạng lưới tại Trung Quốc.",
  },
  {
    key: "st",
    vi: "Sùng Tả",
    zh: "崇左",
    role: "Cửa khẩu",
    country: "Trung Quốc",
    desc: "Kết nối khu vực cửa khẩu giữa hai nước.",
  },
  {
    key: "hn",
    vi: "Hà Nội",
    zh: "河内",
    role: "Trung tâm Việt Nam",
    country: "Việt Nam",
    desc: "Trung tâm phục vụ khách hàng tại Việt Nam.",
  },
];

type RegionKey = "bac" | "trung" | "nam";

const REGIONS: { key: RegionKey; vi: string; zh: string; hz: string; places: string[] }[] = [
  { key: "bac", vi: "Miền Bắc", zh: "越南北部", hz: "北", places: ["Hà Nội", "Bắc Ninh", "Cao Bằng", "Lạng Sơn", "Quảng Ninh", "Hải Phòng"] },
  { key: "trung", vi: "Miền Trung", zh: "越南中部", hz: "中", places: ["Thanh Hóa", "Nghệ An", "Đà Nẵng"] },
  { key: "nam", vi: "Miền Nam", zh: "越南南部", hz: "南", places: ["TP. Hồ Chí Minh", "Bình Dương", "Đồng Nai", "Long An"] },
];

/** Thứ tự các điểm trên "dải đất hình chữ S" từ Bắc xuống Nam (sơ đồ minh họa) */
const SPINE: { region: RegionKey; name: string }[] = [
  { region: "bac", name: "Cao Bằng" },
  { region: "bac", name: "Lạng Sơn" },
  { region: "bac", name: "Quảng Ninh" },
  { region: "bac", name: "Hải Phòng" },
  { region: "bac", name: "Bắc Ninh" },
  { region: "bac", name: "Hà Nội" },
  { region: "trung", name: "Thanh Hóa" },
  { region: "trung", name: "Nghệ An" },
  { region: "trung", name: "Đà Nẵng" },
  { region: "nam", name: "Đồng Nai" },
  { region: "nam", name: "Bình Dương" },
  { region: "nam", name: "TP. Hồ Chí Minh" },
  { region: "nam", name: "Long An" },
];

const SERIF = { fontFamily: "'Cormorant Garamond', Georgia, serif" } as const;
const HANZI = { fontFamily: "'Noto Serif SC', serif" } as const;

/** Tọa độ điểm thứ i (0..12) trên đường cong chữ S, hệ tọa độ viewBox 300x520 */
const N = SPINE.length - 1;
const px = (t: number) => 150 + 55 * Math.sin(t * 2 * Math.PI);
const py = (t: number) => 34 + 452 * t;
const point = (i: number) => ({ x: px(i / N), y: py(i / N) });

/** Chuỗi path "M x,y L x,y ..." lấy mẫu đường cong từ chỉ số a đến b */
function curve(a: number, b: number, steps = 48) {
  const out: string[] = [];
  for (let k = 0; k <= steps; k++) {
    const t = (a + ((b - a) * k) / steps) / N;
    out.push(`${px(t).toFixed(1)},${py(t).toFixed(1)}`);
  }
  return "M" + out.join(" L");
}

const RANGE: Record<RegionKey, [number, number]> = {
  bac: [0, 5],
  trung: [6, 8],
  nam: [9, 12],
};

/* ------------------------------------------------------------------ */
/* Thành phần                                                          */
/* ------------------------------------------------------------------ */

export function CatalogueNetworkSection() {
  const [region, setRegion] = useState<RegionKey>("bac");
  const [hot, setHot] = useState<string | null>(null);
  const [range0, range1] = RANGE[region];

  return (
    <section id="mangluoi" className="relative overflow-hidden bg-[#fbf7ee] py-20 lg:py-28">
      {/* Keyframes cục bộ, tự tắt khi người dùng chọn "giảm chuyển động" */}
      <style>{`
        @keyframes netRun{0%{left:0;opacity:0}8%{opacity:1}92%{opacity:1}100%{left:100%;opacity:0}}
        @keyframes netRunV{0%{top:0;opacity:0}8%{opacity:1}92%{opacity:1}100%{top:100%;opacity:0}}
        @keyframes netFlow{to{stroke-dashoffset:-60}}
        @keyframes netPulse{0%{r:6;opacity:.8}100%{r:15;opacity:0}}
        @media (prefers-reduced-motion:reduce){.net-anim{animation:none!important}}
      `}</style>

      <span
        aria-hidden
        className="pointer-events-none absolute -left-8 bottom-0 select-none text-[420px] font-bold leading-none text-transparent"
        style={{ ...HANZI, WebkitTextStroke: "1px rgba(194,154,69,0.25)" }}
      >
        网
      </span>

      <div className="relative mx-auto max-w-[1180px] px-6 sm:px-10">
        {/* ---------------- Tiêu đề ---------------- */}
        <ScrollReveal>
          <div className="mb-14 grid grid-cols-1 items-end gap-6 md:grid-cols-2 md:gap-12">
            <div>
              <div className="flex items-center text-xs font-medium uppercase tracking-[3px] text-[#a3171e]">
                <b className="mr-3 text-[15px] font-bold tracking-[4px]" style={HANZI}>
                  06
                </b>
                Mạng lưới 跨境服务网络
              </div>
              <h2
                className="mt-3 text-[38px] font-bold leading-[1.1] text-[#0b1d3f] sm:text-[50px] after:mt-4 after:block after:h-[3px] after:w-14 after:bg-[#a3171e] after:content-['']"
                style={SERIF}
              >
                Mạng lưới dịch vụ từ Quảng Tây đến ba miền Việt Nam
              </h2>
            </div>
            <p className="m-0 text-[15px] leading-relaxed text-[#5b6174]">
              全域跨境服务网络｜国内枢纽联动越南全境重点省市
            </p>
          </div>
        </ScrollReveal>

        {/* ---------------- Tuyến đầu mối (metro) ---------------- */}
        <ScrollReveal delay={0.05}>
          <p className="mx-auto mb-12 max-w-[780px] text-center text-[22px] italic leading-[1.5] text-[#0b1d3f] sm:text-[26px]" style={SERIF}>
            Nam Ninh là đầu mối chính tại Trung Quốc, Sùng Tả kết nối khu vực cửa khẩu, còn Hà Nội là trung tâm phục vụ
            khách hàng tại Việt Nam.
          </p>

          <div className="relative">
            {/* Đường ray: ngang trên desktop, dọc trên mobile */}
            <div aria-hidden className="absolute bottom-10 left-[19px] top-10 w-[3px] bg-[#c29a45]/50 md:hidden" />
            <div
              aria-hidden
              className="absolute left-[16.66%] right-[16.66%] top-[22px] hidden h-[3px] md:block"
            >
              {/* đoạn trong nước Trung Quốc: nét liền */}
              <span className="absolute left-0 top-0 h-full w-1/2 bg-[#c29a45]" />
              {/* đoạn qua biên giới: nét đứt đỏ */}
              <span
                className="absolute right-0 top-0 h-full w-1/2"
                style={{
                  backgroundImage: "repeating-linear-gradient(90deg,#a3171e 0 10px,transparent 10px 18px)",
                }}
              />
              <span className="absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap bg-[#fbf7ee] px-2 text-[11px] font-semibold uppercase tracking-[2px] text-[#a3171e]">
                Qua biên giới 跨境
              </span>
              {/* Điểm sáng chạy dọc tuyến */}
              <i className="net-anim absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#f0d28a] shadow-[0_0_0_4px_rgba(240,210,138,0.35)]" style={{ animation: "netRun 7s linear infinite" }} />
            </div>

            <ol className="relative m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3 md:gap-8">
              {HUBS.map((h, i) => (
                <li key={h.key} className="relative pl-14 md:pl-0 md:pt-[68px] md:text-center">
                  {/* Nút ga */}
                  <span
                    className={`absolute left-0 top-2 grid h-10 w-10 place-items-center rounded-full border-[3px] border-[#fbf7ee] text-sm font-bold text-white shadow-[0_0_0_2px_#c29a45] md:left-1/2 md:top-0 md:-translate-x-1/2 ${i === 2 ? "bg-[#a3171e]" : "bg-[#0b1d3f]"
                      }`}
                    style={SERIF}
                  >
                    {i + 1}
                  </span>

                  <article
                    className={`group relative h-full overflow-hidden border border-[#e7dcc3] border-b-4 p-7 text-left transition-all duration-300 hover:-translate-y-1.5 md:text-center ${i === 2
                        ? "border-b-[#a3171e] bg-gradient-to-br from-[#0b1d3f] to-[#16336a] text-white shadow-[0_22px_44px_rgba(11,29,63,0.28)]"
                        : "border-b-[#c29a45] bg-white text-[#0f1b33] shadow-[0_12px_28px_rgba(11,29,63,0.08)] hover:border-b-[#a3171e]"
                      }`}
                  >
                    <i
                      aria-hidden
                      className={`absolute -right-2 -top-3 select-none text-[120px] font-bold not-italic leading-none ${i === 2 ? "text-[#f0d28a]/15" : "text-[#0b1d3f]/[0.06]"
                        }`}
                      style={HANZI}
                    >
                      {h.zh[0]}
                    </i>
                    <span
                      className={`relative inline-block border px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[2px] ${i === 2 ? "border-[#f0d28a]/60 text-[#f0d28a]" : "border-[#c29a45] text-[#a3171e]"
                        }`}
                    >
                      {h.country}
                    </span>
                    <h3 className="relative mt-3 text-[40px] font-bold leading-none" style={SERIF}>
                      {h.vi}
                      <span
                        className={`ml-3 text-lg tracking-[5px] ${i === 2 ? "text-[#f0d28a]" : "text-[#a3171e]"}`}
                        style={HANZI}
                      >
                        {h.zh}
                      </span>
                    </h3>
                    <p className={`relative m-0 mt-3 text-[11.5px] font-semibold uppercase tracking-[2px] ${i === 2 ? "text-[#f0d28a]" : "text-[#c29a45]"}`}>
                      {h.role}
                    </p>
                    <p className={`relative m-0 mt-2 text-[14px] leading-relaxed ${i === 2 ? "text-[#dbe3f5]" : "text-[#5b6174]"}`}>
                      {h.desc}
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
            <div className="relative h-full overflow-hidden border border-[#0b1d3f] bg-[radial-gradient(500px_300px_at_80%_0%,rgba(194,154,69,0.22),transparent_60%),linear-gradient(135deg,#071530,#10295a)] p-6 shadow-[0_22px_48px_rgba(11,29,63,0.25)] sm:p-8">
              <div className="mb-2 flex items-end justify-between gap-4">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[2.5px] text-[#f0d28a]">
                    越南全境 · Ba miền Việt Nam
                  </span>
                  <h3 className="m-0 mt-1 text-[28px] font-bold leading-tight text-white" style={SERIF}>
                    Dải đất hình chữ S
                  </h3>
                </div>
                <span className="text-[11px] text-[#9fb0d0]">Sơ đồ minh họa</span>
              </div>

              <svg viewBox="0 0 300 520" className="mx-auto block h-auto w-full max-w-[420px]" role="img" aria-label="Sơ đồ các tỉnh thành theo ba miền từ Bắc xuống Nam">
                <defs>
                  <pattern id="netDots" width="14" height="14" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="#2d4278" />
                  </pattern>
                </defs>
                <rect width="300" height="520" fill="url(#netDots)" opacity="0.7" />

                {/* Đường nền cả dải */}
                <path d={curve(0, N, 120)} fill="none" stroke="#c29a45" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="3 5" />
                {/* Đoạn của miền đang chọn */}
                <path
                  d={curve(range0, range1, 60)}
                  fill="none"
                  stroke="#f0d28a"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="12 8"
                  className="net-anim"
                  style={{ animation: "netFlow 2.4s linear infinite" }}
                />

                {SPINE.map((s, i) => {
                  const p = point(i);
                  const onRegion = s.region === region;
                  const isHot = hot === s.name;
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
                        fontFamily="'Be Vietnam Pro', sans-serif"
                        fontWeight={onRegion ? 600 : 400}
                        fill={onRegion ? "#ffffff" : "#8ea0c6"}
                        className="transition-all duration-300"
                      >
                        {s.name}
                      </text>
                    </g>
                  );
                })}

                {/* Nhãn chữ Hán cho từng miền */}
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
            <div className="flex h-full flex-col gap-4" role="tablist" aria-label="Ba miền Việt Nam">
              {REGIONS.map((r) => {
                const on = r.key === region;
                return (
                  <div
                    key={r.key}
                    className={`relative overflow-hidden border transition-all duration-500 ${on
                        ? "border-[#0b1d3f] bg-gradient-to-br from-[#0b1d3f] to-[#16336a] text-white shadow-[0_22px_44px_rgba(11,29,63,0.26)]"
                        : "border-[#e7dcc3] bg-white text-[#0f1b33] shadow-[0_10px_24px_rgba(11,29,63,0.06)] hover:border-[#c29a45]"
                      }`}
                  >
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute -right-3 -top-6 select-none text-[170px] font-bold leading-none ${on ? "text-[#f0d28a]/12" : "text-[#0b1d3f]/[0.05]"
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
                        className={`grid h-14 w-14 shrink-0 place-items-center border text-3xl font-bold ${on ? "border-[#f0d28a] text-[#f0d28a]" : "border-[#c29a45] text-[#0b1d3f]"
                          }`}
                        style={HANZI}
                      >
                        {r.hz}
                      </span>
                      <span className="flex-1">
                        <small className={`block text-xs font-semibold tracking-[4px] ${on ? "text-[#f0d28a]" : "text-[#a3171e]"}`} style={HANZI}>
                          {r.zh}
                        </small>
                        <b className="block text-[32px] font-bold leading-none" style={SERIF}>
                          {r.vi}
                        </b>
                      </span>
                      <span className={`text-right text-[11px] font-semibold uppercase tracking-[2px] ${on ? "text-[#f0d28a]" : "text-[#5b6174]"}`}>
                        <span className="block text-[28px] leading-none tracking-normal" style={SERIF}>
                          {r.places.length}
                        </span>
                        tỉnh, thành
                      </span>
                    </button>

                    <div className={`grid transition-all duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <ul className="relative m-0 flex list-none flex-wrap gap-2.5 px-6 pb-6 pt-0">
                          {r.places.map((p) => (
                            <li key={p}>
                              <button
                                type="button"
                                tabIndex={on ? 0 : -1}
                                onMouseEnter={() => setHot(p)}
                                onMouseLeave={() => setHot(null)}
                                onFocus={() => setHot(p)}
                                onBlur={() => setHot(null)}
                                className="border border-[#f0d28a]/55 bg-white/10 px-4 py-2 text-[14px] text-[#f4e6c0] transition-colors hover:bg-[#a3171e] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f0d28a]"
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
          <figure className="group relative m-0 min-h-[460px] overflow-hidden bg-[#06122b] shadow-[0_28px_60px_rgba(11,29,63,0.3)]">
            <img
              src="/images/network/network-exchange.jpg"
              alt="Hoạt động giao lưu Việt–Trung"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1400ms] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06122b] via-[#06122b]/55 to-[#06122b]/10" />
            <span aria-hidden className="pointer-events-none absolute inset-4 border border-[#f0d28a]/30 sm:inset-6" />

            <figcaption className="relative z-10 flex min-h-[460px] flex-col justify-end gap-8 p-8 text-white sm:p-12 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-md">
                <small className="mb-2 block text-sm font-semibold tracking-[6px] text-[#f0d28a]" style={HANZI}>
                  中越交流活动
                </small>
                <span className="block text-[38px] font-bold leading-[1.1] sm:text-[46px]" style={SERIF}>
                  Hoạt động giao lưu Việt–Trung
                </span>
              </div>

              <blockquote className="relative m-0 max-w-[520px] border-l-4 border-l-[#a3171e] bg-[#06122b]/65 p-6 backdrop-blur-md sm:p-7">
                <span aria-hidden className="absolute -top-5 left-4 select-none text-[80px] font-bold leading-none text-[#f0d28a]" style={SERIF}>
                  “
                </span>
                <p className="m-0 pt-3 text-[16px] italic leading-relaxed text-[#eef2fb] sm:text-[17px]">
                  Đội ngũ Việt–Trung phối hợp hỗ trợ các dự án thuộc nhiều ngành, từ Trung Quốc đến các vùng công nghiệp
                  trọng điểm ở cả ba miền Việt Nam.
                </p>
              </blockquote>
            </figcaption>
          </figure>
        </ScrollReveal>
      </div>
    </section>
  );
}