"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";

interface TabData {
  zh: string;
  vi: string;
  paragraphsVi: string[];
  paragraphsZh: string[];
}

const TABS: TabData[] = [
  {
    zh: "品牌定位",
    vi: "Vai trò tại ASEAN",
    paragraphsVi: [
      "Được Bộ Tư pháp Việt Nam chấp thuận thành lập, chi nhánh Hà Nội là đầu mối dịch vụ pháp lý xuyên biên giới của Vạn Ích tại ASEAN.",
      "Văn phòng hỗ trợ hoạt động đầu tư và thương mại Việt–Trung trong các lĩnh vực hạ tầng, vật liệu xây dựng, bất động sản, khoáng sản, y tế, hạ tầng tính toán AI và nông nghiệp hiện đại.",
      "Kết hợp kinh nghiệm thực tiễn tại hai nước với mạng lưới ASEAN, văn phòng xây dựng giải pháp phù hợp cho từng dự án, từ triển khai đầu tư, quản lý rủi ro vận hành đến xử lý rủi ro và giải quyết tranh chấp.",
    ],
    paragraphsZh: [
      "经越南司法部批准设立，万益河内分所是万益面向东盟的跨境法律服务核心枢纽。",
      "分所全方位护航中越双向投资与商贸往来，重点深耕AI算力基建、交通基建、产业地产、矿产资源、现代农业及医疗健康等关键产业赛道。",
      "依托中越两大法域实务底蕴与东盟协作网络，为中资出海企业量身定制全流程法律风控闭环与涉外争议解决方案。",
    ],
  },
  {
    zh: "机构背景",
    vi: "Nền tảng và phạm vi hoạt động",
    paragraphsVi: [
      "Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội là chi nhánh ở nước ngoài của Văn phòng Luật sư Vạn Ích Quảng Tây, đơn vị được vinh danh là văn phòng luật sư xuất sắc toàn quốc.",
      "Chi nhánh đã hoàn tất thủ tục lưu hồ sơ tại Bộ Tư pháp Trung Quốc, tuân thủ pháp luật Việt Nam và phối hợp với luật sư được cấp phép hành nghề tại Việt Nam để cung cấp dịch vụ pháp lý bằng tiếng Việt và tiếng Trung.",
    ],
    paragraphsZh: [
      "广西万益（河内）律师事务所是全国优秀律师事务所——广西万益律师事务所设立的境外分支机构。",
      "分所已在中国司法部完成境外设立合规备案，严格遵循越南法治准则，深度联合越南本土持牌律师与法学博士，提供中越双语无缝对接的高水准涉外法律服务。",
    ],
  },
  {
    zh: "跨境法律服务",
    vi: "Dịch vụ pháp lý xuyên biên giới",
    paragraphsVi: [
      "Dựa trên mạng lưới dịch vụ pháp lý tại ASEAN của trụ sở chính và lợi thế cửa khẩu của chi nhánh Sùng Tả, văn phòng hỗ trợ doanh nghiệp Trung Quốc đầu tư, giao thương, triển khai dự án hạ tầng, khoáng sản và phát triển chuỗi cung ứng tại Việt Nam.",
      "Đội ngũ am hiểu pháp luật hai nước, từ thủ tục đầu tư ra nước ngoài của Trung Quốc (ODI), điều kiện tiếp cận thị trường Việt Nam, quy tắc xuất xứ theo các FTA và RCEP đến trọng tài thương mại.",
      "Dịch vụ bao quát thẩm định dự án, thành lập và triển khai hoạt động, quản lý tuân thủ và rủi ro vận hành, giải quyết tranh chấp, đồng thời kết nối với cơ quan có thẩm quyền và các doanh nghiệp hàng đầu tại Việt Nam.",
    ],
    paragraphsZh: [
      "立足总所东盟涉外协作网络及崇左边境口岸分所优势，协同赋能中资企业赴越投资落地、产能出海、基础设施建设与矿产资源深加工。",
      "团队精通中越双方法律法规体系，全面覆盖中国境外投资备案（ODI）、越南外商直接投资准入（FDI）、RCEP原产地规则与跨境商事仲裁。",
      "业务贯穿项目法律尽职调查、公司合规设立、日常运营风控、重大跨境争议裁决，深度联动中越双边政府部门与标杆企业。",
    ],
  },
  {
    zh: "区位布局",
    vi: "Vị trí và mạng lưới",
    paragraphsVi: [
      "Văn phòng đặt tại khu vực hành chính trọng điểm của Hà Nội, gần cơ quan quản lý đầu tư nước ngoài, tổ chức trọng tài và công chứng.",
      "Mạng lưới Nam Ninh, Sùng Tả và Hà Nội lấy Hà Nội làm đầu mối tại Việt Nam, kết nối với Nam Ninh và các cửa khẩu tại Sùng Tả.",
      "Mạng lưới phục vụ các vùng công nghiệp trọng điểm ở cả ba miền, bao gồm Hà Nội, Bắc Ninh, Hải Phòng, Lạng Sơn và Cao Bằng, giúp đáp ứng kịp thời nhu cầu pháp lý của các dự án Việt–Trung.",
    ],
    paragraphsZh: [
      "分所坐落于越南首都河内重点涉外政商核心枢纽，邻近越南各中央部委、外资投资审批机构及主要仲裁中心。",
      "构建“南宁总所 – 崇左口岸分所 – 河内分所”跨境金三角联动网络，以河内为核心辐射越南全国。",
      "高效服务覆盖北部湾及越南各重点工业重镇，包括河内、北宁、海防、谅山、高平及南部经济中心，全天候快速响应客户需求。",
    ],
  },
];

export function CatalogueIntroSection() {
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  const [activeTab, setActiveTab] = useState(0);

  const currentTab = TABS[activeTab];

  return (
    <section
      className="sec py-20 lg:py-28 relative overflow-hidden bg-white scroll-mt-20 border-b border-[#e7dcc3]"
      id="gioithieu"
    >
      {/* Chữ Hán chìm trang trí mờ góc phải */}
      <span
        className="absolute -right-8 top-5 font-hanzi font-bold text-[300px] lg:text-[420px] text-[#0b1d3f]/[0.035] leading-none pointer-events-none select-none"
        aria-hidden="true"
      >
        万
      </span>

      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Cột trái: Heading & Danh sách Tab */}
          <div className="lg:col-span-5 space-y-6">
            <div className="ey font-sans text-xs font-semibold tracking-[3px] uppercase text-[#a3171e] flex items-center gap-3">
              <b className="font-hanzi font-bold text-base tracking-[4px]">01</b>
              <span>{isZh ? "关于万益 简介" : "Giới thiệu 简介"}</span>
            </div>

            <h2 className="font-royal text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0b1d3f] leading-[1.12]">
              {isZh ? (
                <>
                  广西万益（河内）
                  <br />
                  律师事务所
                </>
              ) : (
                <>
                  Văn phòng Luật sư
                  <br />
                  Vạn Ích Quảng Tây tại Hà Nội
                </>
              )}
            </h2>

            <div className="w-14 h-[3px] bg-[#a3171e]" />

            <p className="text-sm sm:text-[15px] text-[#5b6174] leading-relaxed">
              {isZh
                ? "经越南司法部批准设立的中国涉外律师机构，全国优秀律师事务所海外分所，为中越双向投资与经贸提供双语法律护航。"
                : "Chi nhánh nước ngoài của văn phòng luật sư xuất sắc toàn quốc, phục vụ đầu tư và giao thương Việt–Trung bằng hai ngôn ngữ."}
            </p>

            {/* Tab list */}
            <div className="space-y-2 pt-4" role="tablist">
              {TABS.map((tab, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={idx}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(idx)}
                    className={`w-full text-left p-4 sm:px-5 sm:py-4 transition-all duration-200 border flex items-center justify-between group ${
                      isActive
                        ? "bg-[#0b1d3f] border-[#0b1d3f] text-white shadow-md"
                        : "bg-[#fbf7ee] border-[#e7dcc3] text-[#0b1d3f] hover:bg-[#f6f0e2]"
                    }`}
                  >
                    <div>
                      <b className="block font-royal font-bold text-base sm:text-lg">
                        {isZh ? tab.zh : tab.vi}
                      </b>
                      <span
                        className={`text-xs font-hanzi block mt-0.5 ${
                          isActive ? "text-[#f0d28a]" : "text-[#8c7853]"
                        }`}
                      >
                        {isZh ? tab.vi : tab.zh}
                      </span>
                    </div>
                    <span
                      className={`font-royal font-bold text-lg transition-transform ${
                        isActive
                          ? "text-[#f0d28a] translate-x-1"
                          : "text-stone-400 group-hover:translate-x-1"
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cột phải: Tab panel hiển thị nội dung chi tiết */}
          <div className="lg:col-span-7 bg-[#fbf7ee] border border-[#e7dcc3] p-8 sm:p-12 relative overflow-hidden shadow-sm">
            {/* Số thứ tự lớn chìm Cormorant Garamond */}
            <div
              className="absolute right-6 -top-4 font-royal font-bold text-[120px] sm:text-[150px] text-[#c29a45]/15 select-none pointer-events-none leading-none"
              aria-hidden="true"
            >
              0{activeTab + 1}
            </div>

            <div className="relative z-10 space-y-5">
              <span className="inline-block font-hanzi font-bold text-sm tracking-[3px] text-[#c29a45] uppercase">
                {currentTab.zh}
              </span>

              <h3 className="font-royal text-2xl sm:text-3xl font-bold text-[#0b1d3f] leading-snug">
                {isZh ? currentTab.zh : currentTab.vi}
              </h3>

              <div className="w-12 h-0.5 bg-[#c29a45]" />

              <div className="space-y-4 pt-2">
                {(isZh ? currentTab.paragraphsZh : currentTab.paragraphsVi).map(
                  (p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-[15.5px] text-[#474f66] leading-relaxed text-justify"
                    >
                      {p}
                    </p>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
