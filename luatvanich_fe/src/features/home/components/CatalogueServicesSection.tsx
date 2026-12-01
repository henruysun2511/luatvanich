"use client";

import React, { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSiteSetting, useSiteLang } from "@/features/site-settings";

const SERIF = { fontFamily: "'Cormorant Garamond', Georgia, serif" } as const;
const HANZI = { fontFamily: "'Noto Serif SC', serif" } as const;

const RADIUS = 36;

/* ------------------------------------------------------------------ */
/* Thành phần                                                          */
/* ------------------------------------------------------------------ */

export function CatalogueServicesSection() {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(true); // dùng cho hiệu ứng mờ khi đổi nội dung
  const [auto, setAuto] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { isZh } = useSiteLang();
  const SERVICES_SECTION = useSiteSetting("home_services");

  const SERVICES = SERVICES_SECTION.cards || [];
  const TRACKS = SERVICES_SECTION.tracks || [];
  const SCOPE = SERVICES_SECTION.scope || { vi: [], zh: [] };
  const safeActive = Math.min(active, Math.max(TRACKS.length - 1, 0));
  const angleStep = 360 / Math.max(TRACKS.length, 1);
  const NODES = TRACKS.map((_, i) => {
    const a = ((-90 + i * angleStep) * Math.PI) / 180;
    return { x: 50 + RADIUS * Math.cos(a), y: 50 + RADIUS * Math.sin(a) };
  });

  const scopeList = isZh ? SCOPE.zh : SCOPE.vi;

  const go = (i: number) => {
    if (TRACKS.length === 0) return;
    const next = (i + TRACKS.length) % TRACKS.length;
    if (next === safeActive) return;
    setShown(false);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setActive(next);
      setShown(true);
    }, 140);
  };

  const pick = (i: number) => {
    setAuto(false); // người dùng tự chọn thì dừng tự chạy
    go(i);
  };

  // Tự chuyển lĩnh vực mỗi 6,5 giây (tôn trọng "giảm chuyển động")
  useEffect(() => {
    if (!auto || TRACKS.length <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(safeActive + 1), 6500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, safeActive, TRACKS.length]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const track = TRACKS[safeActive];

  return (
    <section id="dichvu" className="relative overflow-hidden bg-vanich-paper-warm py-20 lg:py-28">
      {/* Chữ Hán khổng lồ làm nền */}
      <span
        aria-hidden
        className="pointer-events-none select-none absolute -right-6 top-4 text-[420px] leading-none font-bold text-transparent font-hanzi text-stroke-navy"
      >
        业
      </span>

      <div className="relative mx-auto max-w-[1180px] px-6 sm:px-10">
        {/* ---------------- Tiêu đề ---------------- */}
        <ScrollReveal>
          <div className="mb-12 grid grid-cols-1 items-end gap-6 md:grid-cols-2 md:gap-12">
            <div>
              <div className="flex items-center text-xs font-medium uppercase tracking-[3px] text-vanich-red">
                <b className="mr-3 text-[15px] font-bold tracking-[4px]" style={HANZI}>
                  {SERVICES_SECTION.eyebrowNum}
                </b>
                {isZh
                  ? SERVICES_SECTION.eyebrowText.zh
                  : SERVICES_SECTION.eyebrowText.vi}
              </div>
              <h2
                className="mt-3 text-[40px] font-bold leading-[1.08] text-vanich-navy sm:text-[52px] after:mt-4 after:block after:h-[3px] after:w-14 after:bg-vanich-red after:content-['']"
                style={SERIF}
              >
                {isZh ? SERVICES_SECTION.title.zh : SERVICES_SECTION.title.vi}
              </h2>
            </div>
            <p className="m-0 text-[15px] leading-relaxed text-vanich-mute">
              {isZh ? SERVICES_SECTION.subtitle.zh : SERVICES_SECTION.subtitle.vi}{" "}
              <b className="text-vanich-navy">
                {isZh
                  ? SERVICES_SECTION.subtitleBadge.zh
                  : SERVICES_SECTION.subtitleBadge.vi}
              </b>
            </p>
          </div>
        </ScrollReveal>

        {/* ---------------- Bento 4 nhóm dịch vụ ---------------- */}
        <ScrollReveal delay={0.08}>
          <div className="grid grid-cols-1 gap-4 lg:auto-rows-[260px] lg:grid-cols-12">
            {SERVICES.map((s) => (
              <figure
                key={s.no}
                className={`group relative m-0 overflow-hidden bg-vanich-navy shadow-[0_18px_40px_rgba(11,29,63,0.16)] ${s.cell}`}
              >
                <img
                  src={s.img}
                  alt={isZh ? s.alt.zh : s.alt.vi}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-vanich-navy-deep/95 via-vanich-navy-deep/35 to-vanich-navy-deep/10 transition-colors duration-500 group-hover:from-vanich-navy-deep/98 group-hover:via-vanich-navy-deep/60" />

                {/* Khung vàng 4 góc khi rê chuột */}
                <span aria-hidden className="pointer-events-none absolute inset-3 border border-vanich-gold-light/0 transition-colors duration-500 group-hover:border-vanich-gold-light/70" />

                <span className="absolute left-0 top-5 bg-vanich-red px-4 py-1 text-sm font-bold tracking-[3px] text-white" style={SERIF}>
                  {s.no}
                </span>
                <span
                  aria-hidden
                  className="absolute right-5 top-4 text-xs font-semibold tracking-[4px] text-vanich-gold-light/80"
                  style={HANZI}
                >
                  {isZh ? s.title.vi : s.zh}
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                  <small className="mb-1 block text-xs font-semibold tracking-[4px] text-vanich-gold-light" style={HANZI}>
                    {isZh ? s.title.vi : s.zh}
                  </small>
                  <span className="block text-[30px] font-bold leading-tight sm:text-[36px]" style={SERIF}>
                    {isZh ? s.title.zh : s.title.vi}
                  </span>
                  <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0 transition-all duration-500 lg:max-h-0 lg:translate-y-3 lg:opacity-0 lg:group-hover:max-h-32 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    {(isZh ? s.tags.zh : s.tags.vi).map((t) => (
                      <li
                        key={t}
                        className="border border-vanich-gold-light/50 bg-vanich-navy-deep/50 px-3 py-1 text-[12px] text-[#f4e6c0] backdrop-blur-sm"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </figcaption>
              </figure>
            ))}
          </div>
        </ScrollReveal>

        {/* ---------------- 5 lĩnh vực: sơ đồ tỏa tròn ---------------- */}
        <ScrollReveal delay={0.12}>
          <div className="mb-6 mt-20 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[2.5px] text-vanich-red">
                {isZh
                  ? SERVICES_SECTION.tracksHeading.eyebrow.zh
                  : `五大赛道 · ${SERVICES_SECTION.tracksHeading.eyebrow.vi}`}
              </span>
              <h3 className="mt-1 text-3xl font-bold text-vanich-navy sm:text-4xl" style={SERIF}>
                {isZh
                  ? SERVICES_SECTION.tracksHeading.title.zh
                  : SERVICES_SECTION.tracksHeading.title.vi}
              </h3>
            </div>
            <p className="m-0 max-w-md text-sm text-vanich-mute">
              {isZh
                ? SERVICES_SECTION.tracksHeading.hint.zh
                : SERVICES_SECTION.tracksHeading.hint.vi}
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Sơ đồ tỏa tròn */}
            <div className="hidden lg:col-span-7 lg:block">
              <div
                className="relative mx-auto aspect-square w-full max-w-[600px]"
                role="tablist"
                aria-label={
                  isZh
                    ? SERVICES_SECTION.tracksHeading.title.zh
                    : SERVICES_SECTION.tracksHeading.title.vi
                }
              >
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
                  <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="#c29a45" strokeOpacity="0.45" strokeWidth="0.25" strokeDasharray="1 1.6" />
                  <circle cx="50" cy="50" r="22" fill="none" stroke="#0b1d3f" strokeOpacity="0.12" strokeWidth="0.25" />
                  <circle cx="50" cy="50" r="47" fill="none" stroke="#0b1d3f" strokeOpacity="0.07" strokeWidth="0.25" />
                  {NODES.map((n, i) => (
                    <line
                      key={i}
                      x1="50"
                      y1="50"
                      x2={n.x}
                      y2={n.y}
                      stroke={i === safeActive ? "#a3171e" : "#c29a45"}
                      strokeOpacity={i === safeActive ? 0.9 : 0.35}
                      strokeWidth={i === safeActive ? 0.5 : 0.25}
                      className="transition-all duration-500"
                    />
                  ))}
                </svg>

                {/* Tâm */}
                <div className="absolute left-1/2 top-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-vanich-gold bg-gradient-to-br from-vanich-navy-dark to-vanich-navy-light text-center text-white shadow-[0_0_0_10px_rgba(194,154,69,0.12),0_20px_44px_rgba(11,29,63,0.35)]">
                  <span className="text-[11px] font-semibold uppercase tracking-[3px] text-vanich-gold-light">
                    {isZh
                      ? SERVICES_SECTION.tracksHeading.centerTop.zh
                      : SERVICES_SECTION.tracksHeading.centerTop.vi}
                  </span>
                  <span className="text-3xl font-bold leading-none sm:text-4xl" style={SERIF}>
                    {isZh
                      ? SERVICES_SECTION.tracksHeading.centerMain.zh
                      : SERVICES_SECTION.tracksHeading.centerMain.vi}
                  </span>
                  <span className="mt-1 text-sm tracking-[6px] text-vanich-gold-light" style={HANZI}>
                    {SERVICES_SECTION.tracksHeading.centerSub}
                  </span>
                </div>

                {/* Các nút lĩnh vực */}
                {TRACKS.map((t, i) => {
                  const isActive = i === safeActive;
                  return (
                    <button
                      key={`${t.no}_${i}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => pick(i)}
                      className="group/n absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                      style={{ left: `${NODES[i].x}%`, top: `${NODES[i].y}%` }}
                    >
                      <span
                        className={`relative grid h-[88px] w-[88px] place-items-center rounded-full border-2 text-[40px] font-bold leading-none transition-all duration-300 group-focus-visible/n:ring-2 group-focus-visible/n:ring-vanich-gold group-focus-visible/n:ring-offset-2 ${isActive
                          ? "scale-110 border-vanich-gold bg-vanich-red text-white shadow-[0_0_0_8px_rgba(163,23,30,0.18),0_16px_32px_rgba(163,23,30,0.35)]"
                          : "border-vanich-gold bg-white text-vanich-navy shadow-[0_10px_24px_rgba(11,29,63,0.12)] group-hover/n:-translate-y-1 group-hover/n:border-vanich-red"
                          }`}
                        style={HANZI}
                      >
                        {t.hz}
                        <i
                          className={`absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold not-italic ${isActive ? "bg-vanich-gold-light text-vanich-navy-deep" : "bg-vanich-navy text-vanich-gold-light"
                            }`}
                          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                        >
                          {t.no}
                        </i>
                      </span>
                      <span
                        className={`absolute left-1/2 top-full mt-2 w-[140px] -translate-x-1/2 text-center text-[13px] font-semibold leading-tight transition-colors ${isActive ? "text-vanich-red" : "text-vanich-navy"
                          }`}
                      >
                        {isZh ? t.title.zh : t.title.vi}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dải chọn nhanh cho mobile */}
            <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden" role="tablist">
              {TRACKS.map((t, i) => (
                <button
                  key={`${t.no}_${i}`}
                  type="button"
                  role="tab"
                  aria-selected={i === safeActive}
                  onClick={() => pick(i)}
                  className={`flex shrink-0 items-center gap-2 border px-4 py-2.5 text-sm font-semibold transition-colors ${i === safeActive
                    ? "border-vanich-navy bg-vanich-navy text-vanich-gold-light"
                    : "border-vanich-line bg-white text-vanich-mute"
                    }`}
                >
                  <span className="text-xl leading-none" style={HANZI}>
                    {t.hz}
                  </span>
                  {t.no}
                </button>
              ))}
            </div>

            {/* Khung chi tiết */}
            {track && (
              <div className="lg:col-span-5">
                <article
                  aria-live="polite"
                  className="relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden border-t-4 border-t-vanich-red bg-gradient-to-br from-vanich-navy-dark via-vanich-navy to-vanich-navy-light p-8 text-white shadow-[0_24px_54px_rgba(11,29,63,0.3)] sm:p-10"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -bottom-12 -right-4 select-none text-[300px] font-bold leading-none text-transparent"
                    style={{ ...HANZI, WebkitTextStroke: "1px rgba(240,210,138,0.3)" }}
                  >
                    {track.hz}
                  </span>

                  <div
                    className={`relative transition-all duration-300 ${shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                      }`}
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="text-lg font-bold tracking-[4px] text-vanich-gold-light" style={SERIF}>
                        {track.no}{" "}
                        <span className="text-vanich-gold-light/50">
                          / {String(TRACKS.length).padStart(2, "0")}
                        </span>
                      </span>
                      <span className="text-sm tracking-[4px] text-vanich-gold-light/80" style={HANZI}>
                        {isZh ? track.title.vi : track.zh}
                      </span>
                    </div>
                    <h4 className="m-0 text-[36px] font-bold leading-[1.1] sm:text-[42px]" style={SERIF}>
                      {isZh ? track.title.zh : track.title.vi}
                    </h4>
                    <p className="mb-6 mt-4 text-[15px] leading-relaxed text-vanich-mute-frost">
                      {isZh ? track.desc.zh : track.desc.vi}
                    </p>
                    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                      {(isZh ? track.tags.zh : track.tags.vi).map((t) => (
                        <li key={t} className="border border-vanich-gold-light/50 bg-white/5 px-3 py-1.5 text-[12.5px] text-[#f4e6c0]">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Điều khiển */}
                  <div className="relative mt-8 flex items-center justify-between gap-4 border-t border-vanich-gold/40 pt-5">
                    <div className="flex gap-2" role="group" aria-label={isZh ? "切换赛道" : "Chuyển lĩnh vực"}>
                      <button
                        type="button"
                        onClick={() => pick(safeActive - 1)}
                        aria-label={isZh ? "上一个赛道" : "Lĩnh vực trước"}
                        className="grid h-11 w-11 place-items-center border border-vanich-gold/60 text-lg text-vanich-gold-light transition-colors hover:bg-vanich-red hover:text-white"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={() => pick(safeActive + 1)}
                        aria-label={isZh ? "下一个赛道" : "Lĩnh vực sau"}
                        className="grid h-11 w-11 place-items-center border border-vanich-gold/60 text-lg text-vanich-gold-light transition-colors hover:bg-vanich-red hover:text-white"
                      >
                        →
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1.5" aria-hidden>
                        {TRACKS.map((t, i) => (
                          <span
                            key={`${t.no}_${i}`}
                            className={`h-1.5 rounded-full transition-all duration-300 ${i === safeActive ? "w-7 bg-vanich-gold-light" : "w-1.5 bg-vanich-gold-light/35"
                              }`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setAuto((v) => !v)}
                        aria-pressed={auto}
                        className="border border-vanich-gold/50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[1.5px] text-vanich-gold-light transition-colors hover:bg-white/10"
                      >
                        {auto ? (isZh ? "暂停" : "Tạm dừng") : isZh ? "自动" : "Tự chạy"}
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* ---------------- Phạm vi công việc ---------------- */}
        <ScrollReveal delay={0.16}>
          <div className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="border border-vanich-line border-t-[3px] border-t-vanich-gold bg-white p-7 shadow-[0_14px_34px_rgba(11,29,63,0.07)] sm:p-9 lg:col-span-7">
              <span className="block text-xs font-semibold uppercase tracking-[2.5px] text-vanich-red">
                {isZh
                  ? SERVICES_SECTION.scopeHeading.eyebrow.zh
                  : `服务范围 · ${SERVICES_SECTION.scopeHeading.eyebrow.vi}`}
              </span>
              <h3 className="mb-5 mt-1 text-3xl font-bold text-vanich-navy" style={SERIF}>
                {isZh
                  ? SERVICES_SECTION.scopeHeading.title.zh
                  : SERVICES_SECTION.scopeHeading.title.vi}
              </h3>
              <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-2.5 p-0 sm:grid-cols-2">
                {scopeList.map((item, i) => (
                  <li key={item} className="flex items-start gap-3 border-b border-[#f0ebd9] pb-2.5 text-[14px] text-vanich-ink-soft">
                    <span className="mt-[3px] shrink-0 text-[11px] font-bold tracking-[1px] text-vanich-red">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <details className="group/d mt-5 border-t border-vanich-line pt-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-semibold text-vanich-red">
                  {isZh ? "查看完整说明" : "Đọc mô tả đầy đủ"}
                  <span className="text-xl leading-none transition-transform group-open/d:rotate-45">+</span>
                </summary>
                <p className="mb-0 mt-3 text-[14px] leading-relaxed text-vanich-mute">
                  {isZh
                    ? "业务涵盖：跨境投资并购、项目尽职调查、跨境项目落地谈判、常年法律顾问、跨境民商事争议处理、跨境刑事法律业务；配套ODI备案、越南公司注册、实体地址租赁、工商代办、商标注册与转让、境外公司年审审计、银行及电子账户开户等商事配套服务。"
                    : "Văn phòng tư vấn đầu tư và mua bán, sáp nhập (M&A) xuyên biên giới, thẩm định pháp lý và đàm phán triển khai dự án, tư vấn pháp lý thường xuyên, xử lý tranh chấp dân sự, thương mại và các vụ việc hình sự xuyên biên giới. Văn phòng còn hỗ trợ thủ tục đầu tư ra nước ngoài (ODI), đăng ký doanh nghiệp tại Việt Nam, thuê địa điểm hoạt động, thực hiện thủ tục đăng ký kinh doanh, đăng ký và chuyển nhượng nhãn hiệu, rà soát hồ sơ hằng năm và kiểm toán doanh nghiệp ở nước ngoài, mở tài khoản ngân hàng và tài khoản điện tử."}
                </p>
              </details>
            </div>

            <blockquote className="relative m-0 flex flex-col justify-between overflow-hidden border-t-4 border-t-vanich-red bg-gradient-to-br from-vanich-navy to-vanich-navy-light p-8 text-white shadow-[0_20px_44px_rgba(11,29,63,0.25)] sm:p-10 lg:col-span-5">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-2 -top-8 select-none text-[160px] font-bold leading-none text-vanich-gold-light/25"
                style={SERIF}
              >
                “
              </span>
              <p className="relative m-0 text-[22px] font-medium italic leading-[1.5] sm:text-[26px]" style={SERIF}>
                {isZh
                  ? SERVICES_SECTION.scopeHeading.description.zh
                  : SERVICES_SECTION.scopeHeading.description.vi}
              </p>
              <footer className="relative mt-8 flex items-center gap-3 border-t border-vanich-gold/40 pt-4">
                <span className="grid h-10 w-10 place-items-center border border-vanich-gold-light text-lg font-bold text-vanich-gold-light" style={HANZI}>
                  万
                </span>
                <span className="text-xs font-semibold uppercase tracking-[2px] text-vanich-gold-light">
                  {isZh ? "广西万益 · 河内分所" : "Vạn Ích · Việt – Trung"}
                </span>
              </footer>
            </blockquote>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}