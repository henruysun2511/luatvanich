"use client";

import React from "react";
import { useParams } from "next/navigation";
import { scrollToAnchor } from "@/lib/utils";

export function HeroSection() {
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  return (
    <section
      className="hero relative min-h-[700px] text-white flex items-center overflow-hidden bg-[#06122b] scroll-mt-20"
      id="top"
    >
      {/* 1. Ảnh kiến trúc Tòa tháp Cửu Châu Quốc Tế (Jiuzhou International) với hiệu ứng Ken Burns */}
      <img
        src="/images/office/catalogue_p1_xref49_1448x1086.jpeg"
        alt={
          isZh
            ? "广西万益律师事务所总部大楼及河内分所"
            : "Sảnh Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội"
        }
        className="absolute inset-0 w-full h-full object-cover object-[60%_50%] pointer-events-none animate-ken-burns z-0 select-none"
      />

      {/* 2. Lớp phủ Gradient kép (Dual Gradient Overlay) chuẩn vanich-catalogue:
             - Gradient ngang 100deg: đậm bên trái (96% -> 72%) để chữ H1 đọc cực nét, nhạt bên phải (30%) để lộ kiến trúc & trụ thư pháp
             - Gradient đứng 0deg: 85% ở đáy để hòa nhập tự nhiên vào dải ticker/stats */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(100deg, rgba(6, 18, 43, 0.96) 18%, rgba(6, 18, 43, 0.72) 52%, rgba(6, 18, 43, 0.30) 100%), linear-gradient(0deg, rgba(6, 18, 43, 0.85) 0%, transparent 40%)",
        }}
        aria-hidden="true"
      />

      {/* 3. Chữ Hán chìm khổng lồ 万益 (.big) */}
      <div
        className="big absolute -left-[10px] -bottom-[70px] z-[1] font-hanzi font-bold text-[180px] lg:text-[340px] leading-none text-transparent select-none pointer-events-none whitespace-nowrap"
        style={{ WebkitTextStroke: "1px rgba(194, 154, 69, 0.25)" }}
        aria-hidden="true"
      >
        万益
      </div>

      {/* 4. Khối nội dung chính (.w) */}
      <div className="relative z-[2] w-full max-w-[1160px] mx-auto px-6 sm:px-10 pt-[70px] pb-[120px] lg:pb-[150px]">
        {/* Tag đỏ - vàng kim chuẩn catalog */}
        <span className="inline-block bg-gradient-to-r from-[#a3171e] to-[#7c1015] text-[#f0d28a] px-5 py-[7px] border border-[#f0d28a]/50 font-sans italic text-[13px] tracking-[2px] shadow-sm mb-6">
          {isZh ? "广西万益（河内）律师事务所" : "广西万益（河内）律师事务所"}
        </span>

        {/* Tiêu đề H1 chuẩn catalog */}
        <h1 className="font-royal font-bold uppercase text-[36px] sm:text-[44px] lg:text-[76px] leading-[1.05] tracking-[-0.5px] max-w-[760px] mt-6 mb-[18px] text-white">
          {isZh ? (
            <>
              广西万益律师事务所{" "}
              <i className="font-royal font-medium italic bg-gradient-to-r from-[#f6dc98] via-[#c29a45] via-[55%] to-[#f6dc98] bg-clip-text text-transparent">
                河内分所
              </i>
            </>
          ) : (
            <>
              Văn phòng Luật sư{" "}
              <i className="font-royal font-medium italic bg-gradient-to-r from-[#f6dc98] via-[#c29a45] via-[55%] to-[#f6dc98] bg-clip-text text-transparent">
                Vạn Ích
              </i>{" "}
              Quảng Tây tại Hà Nội
            </>
          )}
        </h1>

        {/* Đoạn mô tả định vị thương hiệu (.hero p) */}
        <p className="text-[#c9d3e8] max-w-[470px] text-[15px] sm:text-[17px] leading-relaxed mb-8">
          {isZh
            ? "立足东盟前沿 · 赋能中越双向投资 · 护航跨境法治走廊。"
            : "Kết nối Việt–Trung, đồng hành pháp lý vững chắc."}
        </p>

        {/* Cụm nút CTA (.cta) */}
        <div className="flex items-center gap-[30px] flex-wrap">
          <a
            href="#lienhe"
            onClick={(e) => scrollToAnchor(e, "lienhe")}
            className="inline-flex items-center gap-3 hover:gap-4.5 bg-gradient-to-b from-[#c4252c] to-[#8f1218] text-white font-sans font-semibold text-[13px] tracking-[1.4px] uppercase px-7 py-4 shadow-[0_8px_20px_rgba(163,23,30,0.35)] transition-all duration-200"
          >
            {isZh ? "联系咨询 →" : "Liên hệ tư vấn →"}
          </a>
          <a
            href="#gioithieu"
            onClick={(e) => scrollToAnchor(e, "gioithieu")}
            className="font-sans font-medium text-[14px] text-white border-b border-current pb-0.5 hover:text-[#f0d28a] transition-colors"
          >
            {isZh ? "查看介绍" : "Xem giới thiệu"}
          </a>
        </div>
      </div>

      {/* 5. Trụ thư pháp chữ Hán dọc góc phải (.vz) */}
      <div
        className="hidden lg:block absolute right-[max(24px,calc((100vw-var(--rail,0px)-1160px)/2+10px))] bottom-[150px] z-[2] font-hanzi font-bold text-[26px] text-[#f0d28a] tracking-[12px] py-[22px] px-[12px] bg-[#06122b]/75 border border-[#c29a45] backdrop-blur-[6px] select-none pointer-events-none"
        style={{ writingMode: "vertical-rl" }}
        aria-hidden="true"
      >
        连接中越 · 法律护航
      </div>
    </section>
  );
}
