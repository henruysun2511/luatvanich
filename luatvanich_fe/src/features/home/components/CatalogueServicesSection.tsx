"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const FIVE_TRACKS = [
  {
    no: "01",
    hz: "智",
    zh: "AI算力",
    title: "Hạ tầng tính toán AI",
    desc: "Tư vấn đầu tư, cấp phép và triển khai khu hạ tầng tính toán AI tại Việt Nam.",
    heightClass: "lg:min-h-[220px]",
  },
  {
    no: "02",
    hz: "建",
    zh: "基建工程",
    title: "Xây dựng hạ tầng",
    desc: "Thẩm định dự án, hợp đồng tổng thầu và quản lý rủi ro vận hành công trình.",
    heightClass: "lg:min-h-[250px]",
  },
  {
    no: "03",
    hz: "地",
    zh: "地产开发",
    title: "Phát triển bất động sản",
    desc: "Pháp lý đất đai, thuê địa điểm khu công nghiệp, M&A và chuyển nhượng dự án.",
    heightClass: "lg:min-h-[280px]",
  },
  {
    no: "04",
    hz: "矿",
    zh: "矿产资源",
    title: "Tài nguyên khoáng sản",
    desc: "Thủ tục tiếp cận thị trường, cấp phép khai thác và tuân thủ chuyên ngành.",
    heightClass: "lg:min-h-[310px]",
  },
  {
    no: "05",
    hz: "农",
    zh: "现代农业",
    title: "Nông nghiệp hiện đại",
    desc: "Chuỗi cung ứng nông sản xuyên biên giới, quy tắc xuất xứ FTA và RCEP.",
    heightClass: "lg:min-h-[340px]",
  },
];

export function CatalogueServicesSection() {
  const [activeTrack, setActiveTrack] = useState(4);
  return (
    <section className="sec" id="dichvu">
      <div className="w">
        <ScrollReveal className="hd">
          <div className="ey">
            <b>05</b>Dịch vụ 业务版图
          </div>
          <h2>Dịch vụ pháp lý trọn gói</h2>
          <p>
            Dịch vụ pháp lý xuyên biên giới trọn gói cho các hoạt động liên quan
            đến Việt Nam. <b>全链条业务版图</b>
          </p>
        </ScrollReveal>

        <ScrollReveal className="bn" delay={0.08}>
          <figure>
            <span className="k">01</span>
            <img
              src="/images/services/service-1.jpg"
              alt="Đầu tư và M&A"
            />
            <figcaption>
              <small>投资并购</small>Đầu tư và M&amp;A
            </figcaption>
          </figure>
          <figure>
            <span className="k">02</span>
            <img
              src="/images/services/service-2.jpg"
              alt="Cố vấn và tuân thủ"
            />
            <figcaption>
              <small>法律顾问与合规</small>Cố vấn và tuân thủ
            </figcaption>
          </figure>
          <figure>
            <span className="k">03</span>
            <img
              src="/images/services/service-3.jpg"
              alt="Hỗ trợ doanh nghiệp"
            />
            <figcaption>
              <small>商事配套</small>Hỗ trợ doanh nghiệp
            </figcaption>
          </figure>
          <figure>
            <span className="k">04</span>
            <img
              src="/images/services/service-4.jpg"
              alt="Giải quyết tranh chấp"
            />
            <figcaption>
              <small>争议解决</small>Giải quyết tranh chấp
            </figcaption>
          </figure>
        </ScrollReveal>

        {/* 5 lĩnh vực trọng điểm — Layout bậc thang (tham khảo .steps4 v2) */}
        <ScrollReveal delay={0.12}>
          <div className="mt-12 mb-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
              <div>
                <span className="block font-sans text-xs font-semibold tracking-[2.5px] uppercase text-[#a3171e]">
                  五大赛道 · Lĩnh vực trọng điểm
                </span>
                <h3
                  className="text-2xl sm:text-3xl font-bold text-[#0b1d3f] mt-1"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Năm lĩnh vực đầu tư trọng tâm tại Việt Nam
                </h3>
              </div>
              <p className="text-sm text-[#5b6174] max-w-md m-0">
                Văn phòng cung cấp dịch vụ pháp lý xuyên biên giới trọn gói cho các hoạt động liên quan đến Việt Nam.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
              {FIVE_TRACKS.map((track, idx) => {
                const isActive = activeTrack === idx;
                return (
                  <article
                    key={track.no}
                    onClick={() => setActiveTrack(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveTrack(idx);
                      }
                    }}
                    className={`relative overflow-hidden p-6 cursor-pointer transition-all duration-300 border border-b-4 hover:-translate-y-1.5 ${
                      track.heightClass
                    } flex flex-col justify-between ${
                      isActive
                        ? "bg-gradient-to-br from-[#0b1d3f] to-[#16336a] text-white border-[#c29a45]/50 border-b-[#a3171e] shadow-[0_18px_36px_rgba(11,29,63,0.22)]"
                        : "bg-white text-[#0f1b33] border-[#e7dcc3] border-b-[#c29a45] hover:border-b-[#a3171e] shadow-[0_10px_26px_rgba(11,29,63,0.07)]"
                    }`}
                  >
                    <i
                      aria-hidden="true"
                      className={`absolute -right-1 top-1 text-[96px] leading-none font-bold not-italic select-none pointer-events-none ${
                        isActive ? "text-[#f0d28a]/15" : "text-[#0b1d3f]/[0.06]"
                      }`}
                      style={{ fontFamily: "'Noto Serif SC', serif" }}
                    >
                      {track.hz}
                    </i>

                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className={`text-sm font-bold tracking-[3px] ${
                          isActive ? "text-[#f0d28a]" : "text-[#a3171e]"
                        }`}
                      >
                        {track.no}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          isActive ? "text-[#f0d28a]/80" : "text-[#c29a45]"
                        }`}
                        style={{ fontFamily: "'Noto Serif SC', serif" }}
                      >
                        {track.zh}
                      </span>
                    </div>

                    <div className="relative z-10 mt-8">
                      <h4
                        className={`text-2xl font-bold leading-tight mb-2 ${
                          isActive ? "text-white" : "text-[#0b1d3f]"
                        }`}
                        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                      >
                        {track.title}
                      </h4>
                      <p
                        className={`text-[13.5px] leading-relaxed m-0 ${
                          isActive ? "text-[#dbe3f5]" : "text-[#5b6174]"
                        }`}
                      >
                        {track.desc}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal className="sc" delay={0.16} style={{ marginTop: "32px" }}>
          <div>
            <p>
              Văn phòng tư vấn đầu tư và mua bán, sáp nhập (M&amp;A) xuyên biên
              giới, thẩm định pháp lý và đàm phán triển khai dự án, tư vấn pháp
              lý thường xuyên, xử lý tranh chấp dân sự, thương mại và các vụ
              việc hình sự xuyên biên giới. Văn phòng còn hỗ trợ thủ tục đầu tư
              ra nước ngoài (ODI), đăng ký doanh nghiệp tại Việt Nam, thuê địa
              điểm hoạt động, thực hiện thủ tục đăng ký kinh doanh, đăng ký và
              chuyển nhượng nhãn hiệu, rà soát hồ sơ hằng năm và kiểm toán doanh
              nghiệp ở nước ngoài, mở tài khoản ngân hàng và tài khoản điện tử.
            </p>
          </div>

          <div>
            <p>
              Với mạng lưới Vạn Ích và đội ngũ sử dụng tiếng Việt, tiếng Trung,
              có hai giấy phép hành nghề, văn phòng xây dựng giải pháp phù hợp
              với nhu cầu của từng khách hàng và thực tiễn tại Việt Nam, góp
              phần hỗ trợ hoạt động đầu tư hai chiều Việt–Trung lâu dài và ổn
              định.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
