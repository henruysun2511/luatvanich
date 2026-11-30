"use client";

import React from "react";
import Link from "next/link";

interface AboutHeroSectionProps {
  lang: string;
}

export function AboutHeroSection({ lang }: AboutHeroSectionProps) {
  const isZh = lang === "zh-CN";

  return (
    <section
      className="relative text-white overflow-hidden"
      style={{
        background:
          "radial-gradient(800px 420px at 85% 10%, rgba(194, 154, 69, 0.22), transparent 60%), radial-gradient(600px 400px at 0 100%, rgba(163, 23, 30, 0.32), transparent 60%), linear-gradient(135deg, #071530, #0f2a58 60%, #0b1d3f)",
      }}
    >
      {/* Chữ Hán chìm khổng lồ góc trái dưới (.ah::before) */}
      <div
        className="absolute -left-[30px] -bottom-[170px] font-bold leading-none text-transparent select-none pointer-events-none whitespace-nowrap z-0 text-[260px] lg:text-[520px]"
        style={{
          fontFamily: "'Noto Serif SC', serif",
          WebkitTextStroke: "1px rgba(194, 154, 69, 0.2)",
        }}
        aria-hidden="true"
      >
        万益
      </div>

      {/* Grid 2 cột (.w .ag) */}
      <div className="relative z-10 max-w-[1180px] mx-auto px-6 sm:px-10 pt-[44px] pb-[60px] lg:pb-[90px] grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 items-center">
        {/* Cột trái (.at) */}
        <div>
          {/* Breadcrumb (.crumb) */}
          <nav
            className="flex items-center gap-2.5 flex-wrap text-[13px] text-[#aab6d0] mb-[34px] font-sans"
            aria-label="Breadcrumb"
          >
            <Link
              href={`/${lang}`}
              className="hover:text-[#f0d28a] transition-colors"
            >
              {isZh ? "首页" : "Trang chủ"}
            </Link>
            <span className="opacity-50">/</span>
            <Link
              href={`/${lang}/about`}
              className="hover:text-[#f0d28a] transition-colors"
            >
              {isZh ? "关于我们" : "Giới thiệu"}
            </Link>
            <span className="opacity-50">/</span>
            <b className="font-normal text-[#f0d28a]">
              {isZh ? "关于万益" : "Về Vạn Ích"}
            </b>
          </nav>

          {/* Eyebrow (.ey) */}
          <div className="text-[12px] font-sans font-medium tracking-[3px] uppercase text-[#f0d28a] flex items-center">
            <b
              className="font-bold text-[15px] tracking-[4px] mr-3"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              关于我们
            </b>
            {isZh ? "关于万益" : "Giới thiệu"}
          </div>

          {/* Tiêu đề lớn (.at h1) */}
          <h1
            className="font-bold text-[60px] sm:text-[76px] lg:text-[120px] leading-[0.95] text-white mt-[14px] mb-[20px]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {isZh ? (
              <>
                关于
                <span className="block text-[#f0d28a] italic font-medium">
                  万益
                </span>
              </>
            ) : (
              <>
                Về
                <span className="block text-[#f0d28a] italic font-medium">
                  Vạn Ích
                </span>
              </>
            )}
          </h1>

          {/* Mô tả (.at p) */}
          <p className="text-[#b6c0d6] text-[16px] sm:text-[18px] max-w-[520px] mt-0 mb-[28px] leading-[1.7] font-sans">
            {isZh
              ? "从南宁总所到河内办公室：广西万益律师事务所的故事、组织架构与执业原则。"
              : "Từ trụ sở chính ở Nam Ninh đến văn phòng tại Hà Nội: câu chuyện, cách tổ chức và nguyên tắc làm việc của Văn phòng Luật sư Vạn Ích Quảng Tây."}
          </p>

          {/* Cụm nút CTA (.cta) */}
          <div className="flex gap-[14px] flex-wrap">
            <a
              href="#lienhe-cta"
              className="inline-flex items-center gap-[10px] hover:gap-[16px] bg-gradient-to-b from-[#c4252c] to-[#8f1218] text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-[28px] py-[16px] shadow-[0_8px_20px_rgba(163,23,30,0.3),inset_0_1px_0_rgba(255,255,255,0.25)] hover:brightness-110 transition-all"
            >
              {isZh ? "联系办公室" : "Liên hệ văn phòng"}
            </a>
            <a
              href="#chang-duong"
              className="inline-flex items-center gap-[10px] hover:gap-[16px] bg-transparent text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-[28px] py-[16px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10 transition-all"
            >
              {isZh ? "核心团队" : "Xem chặng đường"}
            </a>
          </div>

          {/* 3 chỉ số (.chp2) */}
          <ul className="list-none mt-[36px] mb-0 p-0 flex flex-wrap sm:flex-nowrap border-t border-[#c29a45]/45">
            <li className="pt-[16px] pr-[14px] sm:pr-[24px] mr-[14px] sm:mr-[24px] border-r border-[#c29a45]/30">
              <b
                className="block font-bold text-[40px] leading-none text-[#f0d28a]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                1996
              </b>
              <span className="text-[12.5px] text-[#b6c0d6] block max-w-[150px] leading-[1.4] mt-[4px]">
                {isZh ? "总所设立年份" : "Thành lập trụ sở chính"}
              </span>
            </li>
            <li className="pt-[16px] pr-[14px] sm:pr-[24px] mr-[14px] sm:mr-[24px] border-r border-[#c29a45]/30">
              <b
                className="block font-bold text-[40px] leading-none text-[#f0d28a]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                ≈ 300
              </b>
              <span className="text-[12.5px] text-[#b6c0d6] block max-w-[150px] leading-[1.4] mt-[4px]">
                {isZh ? "律师及专业人员" : "Luật sư và nhân sự"}
              </span>
            </li>
            <li className="pt-[16px] pr-0 mr-0">
              <b
                className="block font-bold text-[40px] leading-none text-[#f0d28a]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                3
              </b>
              <span className="text-[12.5px] text-[#b6c0d6] block max-w-[150px] leading-[1.4] mt-[4px]">
                {isZh
                  ? "南宁 · 崇左 · 河内"
                  : "Đầu mối: Nam Ninh, Sùng Tả, Hà Nội"}
              </span>
            </li>
          </ul>
        </div>

        {/* Cột phải: Collage ảnh nghiêng (.ac) + Con dấu tròn 1996 (.yr) */}
        <div className="relative h-[420px] lg:h-[560px]">
          <figure
            className="absolute left-0 top-[30px] w-[76%] aspect-[4/3.4] m-0 bg-white p-2 shadow-[0_26px_60px_rgba(0,0,0,0.45)]"
            style={{ transform: "rotate(-2.5deg)" }}
          >
            <img
              src="/images/office/catalogue_p1_xref49_1448x1086.jpeg"
              alt={
                isZh
                  ? "广西万益（河内）律师事务所"
                  : "Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội"
              }
              className="w-full h-full object-cover block"
            />
          </figure>

          <figure
            className="absolute right-0 bottom-0 w-[60%] aspect-[16/11] m-0 bg-white p-2 shadow-[0_26px_60px_rgba(0,0,0,0.45)]"
            style={{ transform: "rotate(3deg)" }}
          >
            <img
              src="/images/office/tap-the-van-ich.png"
              alt={
                isZh
                  ? "广西万益律师事务所律师团队"
                  : "Tập thể luật sư Vạn Ích Quảng Tây"
              }
              className="w-full h-full object-cover block"
            />
          </figure>

          {/* Con dấu tròn năm thành lập (.yr) */}
          <div
            className="absolute right-[4%] top-0 w-[100px] h-[100px] lg:w-[128px] lg:h-[128px] rounded-full border-[3px] border-[#f0d28a] grid place-content-center text-center shadow-[0_14px_30px_rgba(0,0,0,0.4)] z-[3]"
            style={{
              background: "linear-gradient(160deg, #c4252c, #7c1015)",
            }}
          >
            <b
              className="font-bold text-[30px] lg:text-[38px] leading-none text-white"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              1996
            </b>
            <small className="font-sans font-semibold text-[9.5px] lg:text-[10.5px] tracking-[2px] uppercase text-[#f0d28a] mt-1">
              {isZh ? "创立年份" : "Thành lập"}
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}
