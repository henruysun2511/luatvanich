"use client";

import React, { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

/* ------------------------------------------------------------------ */
/* Dữ liệu                                                             */
/* ------------------------------------------------------------------ */

/** 4 nhóm dịch vụ — bố cục bento (ô 1 cao, ô 2-3 xếp chồng, ô 4 dải ngang) */
const SERVICES = [
  {
    no: "01",
    img: "/images/services/service-1.jpg",
    alt: "Đầu tư và M&A",
    zh: "投资并购",
    title: "Đầu tư và M&A",
    tags: ["Thẩm định pháp lý", "Đàm phán triển khai dự án", "Thủ tục đầu tư ra nước ngoài (ODI)"],
    cell: "lg:col-span-7 lg:row-span-2 min-h-[360px] lg:min-h-0",
  },
  {
    no: "02",
    img: "/images/services/service-2.jpg",
    alt: "Cố vấn và tuân thủ",
    zh: "法律顾问与合规",
    title: "Cố vấn và tuân thủ",
    tags: ["Tư vấn pháp lý thường xuyên", "Rà soát hồ sơ hằng năm"],
    cell: "lg:col-span-5 min-h-[260px]",
  },
  {
    no: "03",
    img: "/images/services/service-3.jpg",
    alt: "Hỗ trợ doanh nghiệp",
    zh: "商事配套",
    title: "Hỗ trợ doanh nghiệp",
    tags: ["Đăng ký doanh nghiệp", "Thuê địa điểm", "Nhãn hiệu", "Tài khoản ngân hàng"],
    cell: "lg:col-span-5 min-h-[260px]",
  },
  {
    no: "04",
    img: "/images/services/service-4.jpg",
    alt: "Giải quyết tranh chấp",
    zh: "争议解决",
    title: "Giải quyết tranh chấp",
    tags: ["Tranh chấp dân sự", "Tranh chấp thương mại", "Vụ việc hình sự xuyên biên giới"],
    cell: "lg:col-span-12 min-h-[240px]",
  },
];

/** 5 lĩnh vực trọng điểm — sơ đồ tỏa tròn quanh "Việt Nam" */
const TRACKS = [
  {
    no: "01",
    hz: "智",
    zh: "AI算力",
    title: "Hạ tầng tính toán AI",
    desc: "Tư vấn đầu tư, cấp phép và triển khai khu hạ tầng tính toán AI tại Việt Nam.",
    tags: ["Tư vấn đầu tư", "Cấp phép", "Triển khai hạ tầng AI"],
  },
  {
    no: "02",
    hz: "建",
    zh: "基建工程",
    title: "Xây dựng hạ tầng",
    desc: "Thẩm định dự án, hợp đồng tổng thầu và quản lý rủi ro vận hành công trình.",
    tags: ["Thẩm định dự án", "Hợp đồng tổng thầu", "Rủi ro vận hành"],
  },
  {
    no: "03",
    hz: "地",
    zh: "地产开发",
    title: "Phát triển bất động sản",
    desc: "Pháp lý đất đai, thuê địa điểm khu công nghiệp, M&A và chuyển nhượng dự án.",
    tags: ["Pháp lý đất đai", "Thuê địa điểm KCN", "M&A và chuyển nhượng dự án"],
  },
  {
    no: "04",
    hz: "矿",
    zh: "矿产资源",
    title: "Tài nguyên khoáng sản",
    desc: "Thủ tục tiếp cận thị trường, cấp phép khai thác và tuân thủ chuyên ngành.",
    tags: ["Tiếp cận thị trường", "Cấp phép khai thác", "Tuân thủ chuyên ngành"],
  },
  {
    no: "05",
    hz: "农",
    zh: "现代农业",
    title: "Nông nghiệp hiện đại",
    desc: "Chuỗi cung ứng nông sản xuyên biên giới, quy tắc xuất xứ FTA và RCEP.",
    tags: ["Chuỗi cung ứng nông sản", "Quy tắc xuất xứ FTA", "RCEP"],
  },
];

/** Phạm vi công việc — tách từ đoạn mô tả để dễ quét mắt */
const SCOPE = [
  "M&A xuyên biên giới",
  "Thẩm định pháp lý",
  "Đàm phán triển khai dự án",
  "Tư vấn pháp lý thường xuyên",
  "Tranh chấp dân sự, thương mại",
  "Vụ việc hình sự xuyên biên giới",
  "Thủ tục đầu tư ra nước ngoài (ODI)",
  "Đăng ký doanh nghiệp tại Việt Nam",
  "Thuê địa điểm hoạt động",
  "Thủ tục đăng ký kinh doanh",
  "Đăng ký và chuyển nhượng nhãn hiệu",
  "Rà soát hồ sơ hằng năm",
  "Kiểm toán doanh nghiệp ở nước ngoài",
  "Mở tài khoản ngân hàng và tài khoản điện tử",
];

const SERIF = { fontFamily: "'Cormorant Garamond', Georgia, serif" } as const;
const HANZI = { fontFamily: "'Noto Serif SC', serif" } as const;

/** Tọa độ (%) của 5 nút trên đường tròn, bắt đầu từ đỉnh, cách đều 72° */
const RADIUS = 36;
const NODES = TRACKS.map((_, i) => {
  const a = ((-90 + i * 72) * Math.PI) / 180;
  return { x: 50 + RADIUS * Math.cos(a), y: 50 + RADIUS * Math.sin(a) };
});

/* ------------------------------------------------------------------ */
/* Thành phần                                                          */
/* ------------------------------------------------------------------ */

export function CatalogueServicesSection() {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(true); // dùng cho hiệu ứng mờ khi đổi nội dung
  const [auto, setAuto] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = (i: number) => {
    const next = (i + TRACKS.length) % TRACKS.length;
    if (next === active) return;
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
    if (!auto) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(active + 1), 6500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, active]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const track = TRACKS[active];

  return (
    <section id="dichvu" className="relative overflow-hidden bg-[#fffdf8] py-20 lg:py-28">
      {/* Chữ Hán khổng lồ làm nền */}
      <span
        aria-hidden
        className="pointer-events-none select-none absolute -right-6 top-4 text-[420px] leading-none font-bold text-transparent"
        style={{ ...HANZI, WebkitTextStroke: "1px rgba(11,29,63,0.07)" }}
      >
        业
      </span>

      <div className="relative mx-auto max-w-[1180px] px-6 sm:px-10">
        {/* ---------------- Tiêu đề ---------------- */}
        <ScrollReveal>
          <div className="mb-12 grid grid-cols-1 items-end gap-6 md:grid-cols-2 md:gap-12">
            <div>
              <div className="flex items-center text-xs font-medium uppercase tracking-[3px] text-[#a3171e]">
                <b className="mr-3 text-[15px] font-bold tracking-[4px]" style={HANZI}>
                  05
                </b>
                Dịch vụ 业务版图
              </div>
              <h2
                className="mt-3 text-[40px] font-bold leading-[1.08] text-[#0b1d3f] sm:text-[52px] after:mt-4 after:block after:h-[3px] after:w-14 after:bg-[#a3171e] after:content-['']"
                style={SERIF}
              >
                Dịch vụ pháp lý trọn gói
              </h2>
            </div>
            <p className="m-0 text-[15px] leading-relaxed text-[#5b6174]">
              Dịch vụ pháp lý xuyên biên giới trọn gói cho các hoạt động liên quan đến Việt Nam.{" "}
              <b className="text-[#0b1d3f]">全链条业务版图</b>
            </p>
          </div>
        </ScrollReveal>

        {/* ---------------- Bento 4 nhóm dịch vụ ---------------- */}
        <ScrollReveal delay={0.08}>
          <div className="grid grid-cols-1 gap-4 lg:auto-rows-[260px] lg:grid-cols-12">
            {SERVICES.map((s) => (
              <figure
                key={s.no}
                className={`group relative m-0 overflow-hidden bg-[#0b1d3f] shadow-[0_18px_40px_rgba(11,29,63,0.16)] ${s.cell}`}
              >
                <img
                  src={s.img}
                  alt={s.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06122b]/95 via-[#06122b]/35 to-[#06122b]/10 transition-colors duration-500 group-hover:from-[#06122b]/98 group-hover:via-[#06122b]/60" />

                {/* Khung vàng 4 góc khi rê chuột */}
                <span aria-hidden className="pointer-events-none absolute inset-3 border border-[#f0d28a]/0 transition-colors duration-500 group-hover:border-[#f0d28a]/70" />

                <span className="absolute left-0 top-5 bg-[#a3171e] px-4 py-1 text-sm font-bold tracking-[3px] text-white" style={SERIF}>
                  {s.no}
                </span>
                <span
                  aria-hidden
                  className="absolute right-5 top-4 text-xs font-semibold tracking-[4px] text-[#f0d28a]/80"
                  style={HANZI}
                >
                  {s.zh}
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                  <small className="mb-1 block text-xs font-semibold tracking-[4px] text-[#f0d28a]" style={HANZI}>
                    {s.zh}
                  </small>
                  <span className="block text-[30px] font-bold leading-tight sm:text-[36px]" style={SERIF}>
                    {s.title}
                  </span>
                  {/* Từ khóa dịch vụ: luôn hiện trên mobile, trượt lên khi rê chuột trên desktop */}
                  <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0 transition-all duration-500 lg:max-h-0 lg:translate-y-3 lg:opacity-0 lg:group-hover:max-h-32 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="border border-[#f0d28a]/50 bg-[#06122b]/50 px-3 py-1 text-[12px] text-[#f4e6c0] backdrop-blur-sm"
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
              <span className="block text-xs font-semibold uppercase tracking-[2.5px] text-[#a3171e]">
                五大赛道 · Lĩnh vực trọng điểm
              </span>
              <h3 className="mt-1 text-3xl font-bold text-[#0b1d3f] sm:text-4xl" style={SERIF}>
                Năm lĩnh vực đầu tư trọng tâm tại Việt Nam
              </h3>
            </div>
            <p className="m-0 max-w-md text-sm text-[#5b6174]">
              Văn phòng cung cấp dịch vụ pháp lý xuyên biên giới trọn gói cho các hoạt động liên quan đến Việt Nam.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Sơ đồ tỏa tròn (ẩn trên mobile, thay bằng dải chọn nhanh) */}
            <div className="hidden lg:col-span-7 lg:block">
              <div
                className="relative mx-auto aspect-square w-full max-w-[600px]"
                role="tablist"
                aria-label="Năm lĩnh vực trọng điểm"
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
                      stroke={i === active ? "#a3171e" : "#c29a45"}
                      strokeOpacity={i === active ? 0.9 : 0.35}
                      strokeWidth={i === active ? 0.5 : 0.25}
                      className="transition-all duration-500"
                    />
                  ))}
                </svg>

                {/* Tâm: Việt Nam */}
                <div className="absolute left-1/2 top-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#c29a45] bg-gradient-to-br from-[#071530] to-[#16336a] text-center text-white shadow-[0_0_0_10px_rgba(194,154,69,0.12),0_20px_44px_rgba(11,29,63,0.35)]">
                  <span className="text-[11px] font-semibold uppercase tracking-[3px] text-[#f0d28a]">Đầu tư tại</span>
                  <span className="text-3xl font-bold leading-none sm:text-4xl" style={SERIF}>
                    Việt Nam
                  </span>
                  <span className="mt-1 text-sm tracking-[6px] text-[#f0d28a]" style={HANZI}>
                    越南
                  </span>
                </div>

                {/* 5 nút lĩnh vực */}
                {TRACKS.map((t, i) => {
                  const isActive = i === active;
                  return (
                    <button
                      key={t.no}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => pick(i)}
                      className="group/n absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                      style={{ left: `${NODES[i].x}%`, top: `${NODES[i].y}%` }}
                    >
                      <span
                        className={`relative grid h-[88px] w-[88px] place-items-center rounded-full border-2 text-[40px] font-bold leading-none transition-all duration-300 group-focus-visible/n:ring-2 group-focus-visible/n:ring-[#c29a45] group-focus-visible/n:ring-offset-2 ${isActive
                            ? "scale-110 border-[#c29a45] bg-[#a3171e] text-white shadow-[0_0_0_8px_rgba(163,23,30,0.18),0_16px_32px_rgba(163,23,30,0.35)]"
                            : "border-[#c29a45] bg-white text-[#0b1d3f] shadow-[0_10px_24px_rgba(11,29,63,0.12)] group-hover/n:-translate-y-1 group-hover/n:border-[#a3171e]"
                          }`}
                        style={HANZI}
                      >
                        {t.hz}
                        <i
                          className={`absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold not-italic ${isActive ? "bg-[#f0d28a] text-[#06122b]" : "bg-[#0b1d3f] text-[#f0d28a]"
                            }`}
                          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                        >
                          {t.no}
                        </i>
                      </span>
                      <span
                        className={`absolute left-1/2 top-full mt-2 w-[140px] -translate-x-1/2 text-center text-[13px] font-semibold leading-tight transition-colors ${isActive ? "text-[#a3171e]" : "text-[#0b1d3f]"
                          }`}
                      >
                        {t.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dải chọn nhanh cho mobile */}
            <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden" role="tablist" aria-label="Năm lĩnh vực trọng điểm">
              {TRACKS.map((t, i) => (
                <button
                  key={t.no}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => pick(i)}
                  className={`flex shrink-0 items-center gap-2 border px-4 py-2.5 text-sm font-semibold transition-colors ${i === active
                      ? "border-[#0b1d3f] bg-[#0b1d3f] text-[#f0d28a]"
                      : "border-[#e7dcc3] bg-white text-[#5b6174]"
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
            <div className="lg:col-span-5">
              <article
                aria-live="polite"
                className="relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden border-t-4 border-t-[#a3171e] bg-gradient-to-br from-[#071530] via-[#0b1d3f] to-[#16336a] p-8 text-white shadow-[0_24px_54px_rgba(11,29,63,0.3)] sm:p-10"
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
                    <span className="text-lg font-bold tracking-[4px] text-[#f0d28a]" style={SERIF}>
                      {track.no} <span className="text-[#f0d28a]/50">/ 05</span>
                    </span>
                    <span className="text-sm tracking-[4px] text-[#f0d28a]/80" style={HANZI}>
                      {track.zh}
                    </span>
                  </div>
                  <h4 className="m-0 text-[36px] font-bold leading-[1.1] sm:text-[42px]" style={SERIF}>
                    {track.title}
                  </h4>
                  <p className="mb-6 mt-4 text-[15px] leading-relaxed text-[#dbe3f5]">{track.desc}</p>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {track.tags.map((t) => (
                      <li key={t} className="border border-[#f0d28a]/50 bg-white/5 px-3 py-1.5 text-[12.5px] text-[#f4e6c0]">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Điều khiển */}
                <div className="relative mt-8 flex items-center justify-between gap-4 border-t border-[#c29a45]/40 pt-5">
                  <div className="flex gap-2" role="group" aria-label="Chuyển lĩnh vực">
                    <button
                      type="button"
                      onClick={() => pick(active - 1)}
                      aria-label="Lĩnh vực trước"
                      className="grid h-11 w-11 place-items-center border border-[#c29a45]/60 text-lg text-[#f0d28a] transition-colors hover:bg-[#a3171e] hover:text-white"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => pick(active + 1)}
                      aria-label="Lĩnh vực sau"
                      className="grid h-11 w-11 place-items-center border border-[#c29a45]/60 text-lg text-[#f0d28a] transition-colors hover:bg-[#a3171e] hover:text-white"
                    >
                      →
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5" aria-hidden>
                      {TRACKS.map((t, i) => (
                        <span
                          key={t.no}
                          className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-7 bg-[#f0d28a]" : "w-1.5 bg-[#f0d28a]/35"
                            }`}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setAuto((v) => !v)}
                      aria-pressed={auto}
                      className="border border-[#c29a45]/50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[1.5px] text-[#f0d28a] transition-colors hover:bg-white/10"
                    >
                      {auto ? "Tạm dừng" : "Tự chạy"}
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </ScrollReveal>

        {/* ---------------- Phạm vi công việc ---------------- */}
        <ScrollReveal delay={0.16}>
          <div className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="border border-[#e7dcc3] border-t-[3px] border-t-[#c29a45] bg-white p-7 shadow-[0_14px_34px_rgba(11,29,63,0.07)] sm:p-9 lg:col-span-7">
              <span className="block text-xs font-semibold uppercase tracking-[2.5px] text-[#a3171e]">
                服务范围 · Phạm vi công việc
              </span>
              <h3 className="mb-5 mt-1 text-3xl font-bold text-[#0b1d3f]" style={SERIF}>
                Những việc văn phòng đảm nhận
              </h3>
              <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-2.5 p-0 sm:grid-cols-2">
                {SCOPE.map((item, i) => (
                  <li key={item} className="flex items-start gap-3 border-b border-[#f0ebd9] pb-2.5 text-[14px] text-[#27324a]">
                    <span className="mt-[3px] shrink-0 text-[11px] font-bold tracking-[1px] text-[#a3171e]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <details className="group/d mt-5 border-t border-[#e7dcc3] pt-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-semibold text-[#a3171e]">
                  Đọc mô tả đầy đủ
                  <span className="text-xl leading-none transition-transform group-open/d:rotate-45">+</span>
                </summary>
                <p className="mb-0 mt-3 text-[14px] leading-relaxed text-[#5b6174]">
                  Văn phòng tư vấn đầu tư và mua bán, sáp nhập (M&amp;A) xuyên biên giới, thẩm định pháp lý và đàm phán
                  triển khai dự án, tư vấn pháp lý thường xuyên, xử lý tranh chấp dân sự, thương mại và các vụ việc hình
                  sự xuyên biên giới. Văn phòng còn hỗ trợ thủ tục đầu tư ra nước ngoài (ODI), đăng ký doanh nghiệp tại
                  Việt Nam, thuê địa điểm hoạt động, thực hiện thủ tục đăng ký kinh doanh, đăng ký và chuyển nhượng nhãn
                  hiệu, rà soát hồ sơ hằng năm và kiểm toán doanh nghiệp ở nước ngoài, mở tài khoản ngân hàng và tài
                  khoản điện tử.
                </p>
              </details>
            </div>

            <blockquote className="relative m-0 flex flex-col justify-between overflow-hidden border-t-4 border-t-[#a3171e] bg-gradient-to-br from-[#0b1d3f] to-[#16336a] p-8 text-white shadow-[0_20px_44px_rgba(11,29,63,0.25)] sm:p-10 lg:col-span-5">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-2 -top-8 select-none text-[160px] font-bold leading-none text-[#f0d28a]/25"
                style={SERIF}
              >
                “
              </span>
              <p className="relative m-0 text-[22px] font-medium italic leading-[1.5] sm:text-[26px]" style={SERIF}>
                Với mạng lưới Vạn Ích và đội ngũ sử dụng tiếng Việt, tiếng Trung, có hai giấy phép hành nghề, văn phòng
                xây dựng giải pháp phù hợp với nhu cầu của từng khách hàng và thực tiễn tại Việt Nam, góp phần hỗ trợ
                hoạt động đầu tư hai chiều Việt–Trung lâu dài và ổn định.
              </p>
              <footer className="relative mt-8 flex items-center gap-3 border-t border-[#c29a45]/40 pt-4">
                <span className="grid h-10 w-10 place-items-center border border-[#f0d28a] text-lg font-bold text-[#f0d28a]" style={HANZI}>
                  万
                </span>
                <span className="text-xs font-semibold uppercase tracking-[2px] text-[#f0d28a]">
                  Vạn Ích · Việt – Trung
                </span>
              </footer>
            </blockquote>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}