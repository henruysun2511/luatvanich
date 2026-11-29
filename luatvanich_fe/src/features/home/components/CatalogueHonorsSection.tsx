"use client";

import React, { useRef } from "react";
import { useParams } from "next/navigation";

interface HonorItem {
  id: string;
  year: string;
  zh: string;
  vi: string;
  img: string;
}

const HONORS: HonorItem[] = [
  {
    id: "h1",
    year: "2005",
    zh: "全国优秀律师事务所",
    vi: "Hãng luật xuất sắc toàn quốc",
    img: "/images/catalogue/honors/h1.jpg",
  },
  {
    id: "h2",
    year: "2011",
    zh: "全国优秀律师事务所",
    vi: "Hãng luật xuất sắc toàn quốc",
    img: "/images/catalogue/honors/h2.jpg",
  },
  {
    id: "h3",
    year: "2008–10",
    zh: "广西优秀律师事务所",
    vi: "Hãng luật xuất sắc Quảng Tây",
    img: "/images/catalogue/honors/h3.jpg",
  },
  {
    id: "h4",
    year: "2020",
    zh: "全国文明单位",
    vi: "Đơn vị văn minh toàn quốc",
    img: "/images/catalogue/honors/h4.jpg",
  },
  {
    id: "h5",
    year: "2019",
    zh: "司法行政先进集体",
    vi: "Tập thể tiên tiến tư pháp",
    img: "/images/catalogue/honors/h5.jpg",
  },
  {
    id: "h6",
    year: "2023",
    zh: "公共法律服务先进集体",
    vi: "Tập thể dịch vụ pháp luật công",
    img: "/images/catalogue/honors/h6.jpg",
  },
];

export function CatalogueHonorsSection() {
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: direction * 320, behavior: "smooth" });
    }
  };

  return (
    <section
      className="sec py-20 lg:py-28 relative overflow-hidden bg-[#fbf7ee] scroll-mt-20 border-b border-[#e7dcc3]"
      id="nentang"
    >
      {/* Chữ Hán chìm trang trí mờ góc phải */}
      <span
        className="absolute -right-8 top-5 font-hanzi font-bold text-[300px] lg:text-[420px] text-[#0b1d3f]/[0.035] leading-none pointer-events-none select-none"
        aria-hidden="true"
      >
        荣
      </span>

      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 relative z-10">
        {/* Header section */}
        <div className="max-w-[700px] mb-12 space-y-4">
          <div className="ey font-sans text-xs font-semibold tracking-[3px] uppercase text-[#a3171e] flex items-center gap-3">
            <b className="font-hanzi font-bold text-base tracking-[4px]">02</b>
            <span>{isZh ? "荣誉资质 · 法律底蕴" : "Danh hiệu & chứng chỉ 荣誉资质"}</span>
          </div>

          <h2 className="font-royal text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0b1d3f] leading-[1.12]">
            {isZh
              ? "立足东盟前沿 · 赋能中越双向投资"
              : "Kết nối ASEAN, hỗ trợ đầu tư hai chiều Việt–Trung"}
          </h2>

          <div className="w-14 h-[3px] bg-[#a3171e]" />

          <p className="text-sm sm:text-[15px] text-[#5b6174] leading-relaxed">
            {isZh
              ? "依托中国总所深厚专业底蕴与越南司法部完备合规资质，构建双向跨境法务护航体系。"
              : "Dịch vụ pháp lý xuyên biên giới hai chiều, dựa trên nền tảng trụ sở chính và hệ thống giấy phép đầy đủ."}{" "}
            <b className="text-[#0b1d3f] font-hanzi">立足东盟前沿 · 赋能中越双向投资</b>
          </p>
        </div>

        {/* Banner ảnh tập thể lớn & 2 chỉ số */}
        <div className="relative overflow-hidden border border-[#e7dcc3] bg-[#0b1d3f] text-white shadow-md mb-16">
          <img
            src="/images/catalogue/team/team-group.jpg"
            alt="Tập thể luật sư Vạn Ích Quảng Tây"
            className="w-full h-[280px] sm:h-[400px] lg:h-[480px] object-cover object-center brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06122b]/95 via-[#06122b]/40 to-transparent flex flex-col justify-end p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <small className="block font-hanzi text-xs sm:text-sm text-[#f0d28a] tracking-[3px] uppercase mb-1">
                  广西万益律师事务所律师团队
                </small>
                <h3 className="font-royal text-2xl sm:text-4xl font-bold text-white tracking-wide">
                  {isZh ? "广西万益律师团队合影" : "Tập thể luật sư Vạn Ích Quảng Tây"}
                </h3>
              </div>

              <div className="flex items-center gap-6 sm:gap-10 border-t sm:border-t-0 sm:border-l border-white/20 pt-4 sm:pt-0 sm:pl-10">
                <div>
                  <b className="block font-royal font-bold text-3xl sm:text-4xl text-[#f0d28a] leading-none">
                    1996
                  </b>
                  <span className="block text-xs text-[#c9d3e8] mt-1">
                    {isZh ? "总所设立年份" : "Năm thành lập trụ sở chính"}
                  </span>
                </div>
                <div>
                  <b className="block font-royal font-bold text-3xl sm:text-4xl text-[#f0d28a] leading-none">
                    ≈ 300
                  </b>
                  <span className="block text-xs text-[#c9d3e8] mt-1">
                    {isZh ? "专业律师与团队" : "Luật sư & nhân sự chuyên môn"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Danh hiệu của trụ sở chính */}
        <div className="mb-14">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#e7dcc3]">
            <div>
              <h3 className="font-royal text-2xl font-bold text-[#0b1d3f]">
                {isZh ? "总所部分荣誉资质" : "Một số danh hiệu của trụ sở chính"}
              </h3>
              <small className="font-hanzi text-xs text-[#8c7853] tracking-widest uppercase">
                总所部分荣誉
              </small>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => scroll(-1)}
                aria-label="Xem trước"
                className="w-10 h-10 border border-[#c29a45] text-[#0b1d3f] hover:bg-[#0b1d3f] hover:text-[#f0d28a] flex items-center justify-center transition-colors"
              >
                ←
              </button>
              <button
                onClick={() => scroll(1)}
                aria-label="Xem tiếp"
                className="w-10 h-10 border border-[#c29a45] text-[#0b1d3f] hover:bg-[#0b1d3f] hover:text-[#f0d28a] flex items-center justify-center transition-colors"
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scroll-smooth pb-4 scrollbar-none"
            style={{ scrollbarWidth: "none" }}
          >
            {HONORS.map((item) => (
              <figure
                key={item.id}
                className="shrink-0 w-[240px] sm:w-[280px] bg-white border border-[#e7dcc3] p-4 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="aspect-[4/3] overflow-hidden bg-stone-100 mb-3 border border-stone-200">
                  <img
                    src={item.img}
                    alt={item.vi}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <span className="block font-royal font-bold text-lg text-[#a3171e]">
                  {item.year}
                </span>
                <b className="block font-royal font-bold text-sm text-[#0b1d3f] mt-1 leading-snug">
                  {isZh ? item.zh : item.vi}
                </b>
                <span className="block font-hanzi text-xs text-[#8c7853] mt-0.5">
                  {isZh ? item.vi : item.zh}
                </span>
              </figure>
            ))}
          </div>
        </div>

        {/* Giấy phép hoạt động và hành nghề */}
        <div className="pt-8 border-t border-[#e7dcc3]">
          <div className="mb-6">
            <h3 className="font-royal text-2xl font-bold text-[#0b1d3f]">
              {isZh ? "执业许可与合规登记" : "Đăng ký hoạt động và giấy phép hành nghề"}
            </h3>
            <small className="font-hanzi text-xs text-[#8c7853] tracking-widest uppercase">
              执业许可与登记
            </small>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white border border-[#e7dcc3] p-5 flex items-start gap-4 shadow-xs">
              <span className="w-12 h-12 shrink-0 bg-[#0b1d3f] text-[#f0d28a] font-hanzi font-bold text-2xl flex items-center justify-center border border-[#c29a45]">
                登
              </span>
              <div>
                <em className="not-italic block font-hanzi text-xs text-[#8c7853] mb-1">
                  河内分支机构活动登记证
                </em>
                <b className="block font-royal font-bold text-base text-[#0b1d3f] leading-snug">
                  {isZh ? "越南司法部设立许可" : "Giấy đăng ký hoạt động Hà Nội"}
                </b>
                <span className="block text-xs text-[#5b6174] mt-1">
                  {isZh ? "许可证号：73/TP/ĐKHĐ-ĐN" : "Số: 73/TP/ĐKHĐ-ĐN do Bộ Tư pháp cấp"}
                </span>
              </div>
            </div>

            <div className="bg-white border border-[#e7dcc3] p-5 flex items-start gap-4 shadow-xs">
              <span className="w-12 h-12 shrink-0 bg-[#0b1d3f] text-[#f0d28a] font-hanzi font-bold text-2xl flex items-center justify-center border border-[#c29a45]">
                证
              </span>
              <div>
                <em className="not-italic block font-hanzi text-xs text-[#8c7853] mb-1">
                  凌晨律师执业许可证
                </em>
                <b className="block font-royal font-bold text-base text-[#0b1d3f] leading-snug">
                  {isZh ? "外国律师执业许可证" : "Giấy phép hành nghề LS. Lăng Thần"}
                </b>
                <span className="block text-xs text-[#5b6174] mt-1">
                  {isZh ? "外国律师在越执业资格" : "Hành nghề luật sư nước ngoài tại Việt Nam"}
                </span>
              </div>
            </div>

            <div className="bg-white border border-[#e7dcc3] p-5 flex items-start gap-4 shadow-xs">
              <span className="w-12 h-12 shrink-0 bg-[#0b1d3f] text-[#f0d28a] font-hanzi font-bold text-2xl flex items-center justify-center border border-[#c29a45]">
                许
              </span>
              <div>
                <em className="not-italic block font-hanzi text-xs text-[#8c7853] mb-1">
                  越南执业许可证（越中双语）
                </em>
                <b className="block font-royal font-bold text-base text-[#0b1d3f] leading-snug">
                  {isZh ? "越中双语涉外执业资质" : "Chứng chỉ hành nghề song ngữ"}
                </b>
                <span className="block text-xs text-[#5b6174] mt-1">
                  {isZh ? "合规覆盖两国双重法域" : "Khép kín hai nền pháp luật Việt – Trung"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
