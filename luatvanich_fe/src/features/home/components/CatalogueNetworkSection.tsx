"use client";

import React from "react";
import { useParams } from "next/navigation";

export function CatalogueNetworkSection() {
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  return (
    <section
      className="sec py-20 lg:py-28 relative overflow-hidden bg-[#fbf7ee] scroll-mt-20 border-b border-[#e7dcc3]"
      id="mangluoi"
    >
      {/* Chữ Hán chìm trang trí mờ góc phải */}
      <span
        className="absolute -right-8 top-5 font-hanzi font-bold text-[300px] lg:text-[420px] text-[#0b1d3f]/[0.035] leading-none pointer-events-none select-none"
        aria-hidden="true"
      >
        网
      </span>

      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 relative z-10">
        {/* Header section */}
        <div className="max-w-[760px] mb-12 space-y-4">
          <div className="ey font-sans text-xs font-semibold tracking-[3px] uppercase text-[#a3171e] flex items-center gap-3">
            <b className="font-hanzi font-bold text-base tracking-[4px]">06</b>
            <span>{isZh ? "跨境网络 · 辐射全域" : "Mạng lưới 跨境服务网络"}</span>
          </div>

          <h2 className="font-royal text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0b1d3f] leading-[1.12]">
            {isZh
              ? "全域跨境服务网络：国内枢纽联动越南重点省市"
              : "Mạng lưới dịch vụ từ Quảng Tây đến ba miền Việt Nam"}
          </h2>

          <div className="w-14 h-[3px] bg-[#a3171e]" />

          <p className="text-sm sm:text-[15px] text-[#5b6174] leading-relaxed">
            {isZh
              ? "南宁东盟核心枢纽 ↔ 崇左边境前沿口岸 ↔ 河内涉外分所 ↔ 辐射越南北部、中部、南部工业重镇。"
              : "全域跨境服务网络｜国内枢纽联动越南全境重点省市"}
          </p>
        </div>

        {/* Sơ đồ tuyến hành lang SVG */}
        <div className="bg-[#06122b] border border-[#c29a45]/40 p-6 sm:p-10 shadow-xl mb-12 overflow-hidden">
          <svg
            className="w-full max-h-[380px] select-none"
            viewBox="0 0 640 400"
            role="img"
            aria-label="Sơ đồ Nam Ninh, Sùng Tả, Hà Nội và ba miền Việt Nam"
          >
            {/* Đường nối hành lang */}
            <g fill="none" stroke="#c29a45" strokeWidth="2" strokeDasharray="6 4">
              <path d="M70 200H230" />
              <path d="M230 200H390" />
              <path d="M390 200Q470 200 520 70" />
              <path d="M390 200H520" />
              <path d="M390 200Q470 200 520 330" />
            </g>

            {/* Vòng xung động hiệu ứng sóng */}
            <g fill="#c29a45" opacity="0.3">
              <circle cx="230" cy="200" r="16" className="animate-ping" />
              <circle cx="390" cy="200" r="20" className="animate-ping" />
            </g>

            {/* Các điểm nút (Nodes) */}
            <g fill="#f0d28a" stroke="#06122b" strokeWidth="3">
              <circle cx="70" cy="200" r="9" />
              <circle cx="230" cy="200" r="9" />
              <circle cx="390" cy="200" r="12" fill="#a3171e" stroke="#f0d28a" />
              <circle cx="520" cy="70" r="8" />
              <circle cx="520" cy="200" r="8" />
              <circle cx="520" cy="330" r="8" />
            </g>

            {/* Nhãn chữ Nam Ninh */}
            <text x="35" y="160" fill="#ffffff" fontSize="15" fontWeight="bold" fontFamily="var(--font-royal)">
              Nam Ninh
            </text>
            <text x="45" y="235" fill="#f0d28a" fontSize="13" fontWeight="bold" fontFamily="var(--font-hanzi)">
              南宁
            </text>
            <text x="25" y="255" fill="#9bb0d1" fontSize="11" fontFamily="var(--font-sans)">
              {isZh ? "东盟核心总所" : "Đầu mối chính"}
            </text>

            {/* Nhãn chữ Sùng Tả */}
            <text x="195" y="160" fill="#ffffff" fontSize="15" fontWeight="bold" fontFamily="var(--font-royal)">
              Sùng Tả
            </text>
            <text x="210" y="235" fill="#f0d28a" fontSize="13" fontWeight="bold" fontFamily="var(--font-hanzi)">
              崇左
            </text>
            <text x="190" y="255" fill="#9bb0d1" fontSize="11" fontFamily="var(--font-sans)">
              {isZh ? "边境前沿口岸" : "Cửa khẩu"}
            </text>

            {/* Nhãn chữ Hà Nội (Trung tâm) */}
            <text x="355" y="155" fill="#ffffff" fontSize="18" fontWeight="bold" fontFamily="var(--font-royal)">
              Hà Nội
            </text>
            <text x="375" y="235" fill="#f0d28a" fontSize="15" fontWeight="bold" fontFamily="var(--font-hanzi)">
              河内
            </text>
            <text x="325" y="258" fill="#f0d28a" fontSize="11" fontWeight="bold" fontFamily="var(--font-sans)">
              {isZh ? "越南涉外核心分所" : "Trung tâm Việt Nam"}
            </text>

            {/* Nhãn Miền Bắc */}
            <text x="540" y="65" fill="#ffffff" fontSize="14" fontWeight="bold" fontFamily="var(--font-royal)">
              Miền Bắc
            </text>
            <text x="540" y="85" fill="#9bb0d1" fontSize="11" fontFamily="var(--font-hanzi)">
              越南北部（北宁·海防）
            </text>

            {/* Nhãn Miền Trung */}
            <text x="540" y="195" fill="#ffffff" fontSize="14" fontWeight="bold" fontFamily="var(--font-royal)">
              Miền Trung
            </text>
            <text x="540" y="215" fill="#9bb0d1" fontSize="11" fontFamily="var(--font-hanzi)">
              越南中部（岘港·广南）
            </text>

            {/* Nhãn Miền Nam */}
            <text x="540" y="325" fill="#ffffff" fontSize="14" fontWeight="bold" fontFamily="var(--font-royal)">
              Miền Nam
            </text>
            <text x="540" y="345" fill="#9bb0d1" fontSize="11" fontFamily="var(--font-hanzi)">
              越南南部（胡志明·平阳）
            </text>
          </svg>
        </div>

        {/* 3 Khối trạm đầu mối */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white border border-[#e7dcc3] p-6 shadow-xs">
            <span className="block font-hanzi text-xs font-bold text-[#a3171e] tracking-widest uppercase mb-1">
              总所枢纽
            </span>
            <h3 className="font-royal text-xl font-bold text-[#0b1d3f] mb-2">
              {isZh ? "南宁总所 · 中国-东盟核心" : "Trụ sở chính Nam Ninh"}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#5b6174] leading-relaxed text-justify">
              {isZh
                ? "位于中国面向东盟开放合作前沿，总览全所涉外战略协同，负责国内审批备案及大型投资主体对接。"
                : "Tọa lạc tại trung tâm cửa ngõ ASEAN của Trung Quốc, quy tụ gần 300 nhân sự chuyên môn, phụ trách thủ tục phê duyệt và thẩm định cấp cao."}
            </p>
          </div>

          <div className="bg-white border border-[#e7dcc3] p-6 shadow-xs">
            <span className="block font-hanzi text-xs font-bold text-[#a3171e] tracking-widest uppercase mb-1">
              口岸前沿
            </span>
            <h3 className="font-royal text-xl font-bold text-[#0b1d3f] mb-2">
              {isZh ? "崇左口岸分所 · 陆路咽喉" : "Chi nhánh Cửa khẩu Sùng Tả"}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#5b6174] leading-relaxed text-justify">
              {isZh
                ? "紧邻友谊关、浦寨等中越陆路核心枢纽，专注于边境跨境通关、加工制造落地及物流商贸合规。"
                : "Nằm sát các cửa khẩu quốc tế Hữu Nghị Quan, Pò Chài, hỗ trợ trực tiếp lưu chuyển hàng hóa, thương mại biên giới và xử lý hải quan."}
            </p>
          </div>

          <div className="bg-white border border-[#e7dcc3] p-6 shadow-xs">
            <span className="block font-hanzi text-xs font-bold text-[#a3171e] tracking-widest uppercase mb-1">
              越南总部
            </span>
            <h3 className="font-royal text-xl font-bold text-[#0b1d3f] mb-2">
              {isZh ? "河内涉外分所 · 辐射全越" : "Chi nhánh Hà Nội · Trọng tâm"}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#5b6174] leading-relaxed text-justify">
              {isZh
                ? "经越南司法部批准设立，位于越南首都涉外核心区，紧密联动部委与各省工业园区，提供全流程落地法务。"
                : "Được Bộ Tư pháp cấp phép hoạt động tại Hà Nội, trực tiếp làm việc với các cơ quan quản lý và tòa án, hỗ trợ doanh nghiệp trên toàn lãnh thổ Việt Nam."}
            </p>
          </div>
        </div>

        {/* Ảnh hoạt động giao lưu hợp tác */}
        <div className="relative overflow-hidden border border-[#e7dcc3] bg-[#0b1d3f] shadow-md">
          <img
            src="/images/catalogue/network/network-exchange.jpg"
            alt="Hoạt động giao lưu Việt–Trung"
            className="w-full h-[260px] sm:h-[340px] object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06122b]/90 via-transparent to-transparent flex items-end p-6 sm:p-8">
            <div className="text-white space-y-1">
              <small className="font-hanzi text-xs text-[#f0d28a] tracking-widest uppercase">
                中越跨境法治交流与合作
              </small>
              <h4 className="font-royal text-lg sm:text-2xl font-bold">
                {isZh
                  ? "常态化开展中越双边法治研讨、经贸论坛与政企交流"
                  : "Hoạt động giao lưu hợp tác pháp lý và xúc tiến đầu tư Việt – Trung"}
              </h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
