"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const INTRO_TABS = [
  {
    zh: "品牌定位",
    vi: "Vai trò tại ASEAN",
    paragraphs: [
      "Được Bộ Tư pháp Việt Nam chấp thuận thành lập, chi nhánh Hà Nội là đầu mối dịch vụ pháp lý xuyên biên giới của Vạn Ích tại ASEAN.",
      "Văn phòng hỗ trợ hoạt động đầu tư và thương mại Việt–Trung trong các lĩnh vực hạ tầng, vật liệu xây dựng, bất động sản, khoáng sản, y tế, hạ tầng tính toán AI và nông nghiệp hiện đại.",
      "Kết hợp kinh nghiệm thực tiễn tại hai nước với mạng lưới ASEAN, văn phòng xây dựng giải pháp phù hợp cho từng dự án, từ triển khai đầu tư, quản lý rủi ro vận hành đến xử lý rủi ro và giải quyết tranh chấp.",
    ],
  },
  {
    zh: "机构背景",
    vi: "Nền tảng và phạm vi hoạt động",
    paragraphs: [
      "Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội là chi nhánh ở nước ngoài của Văn phòng Luật sư Vạn Ích Quảng Tây, đơn vị được vinh danh là văn phòng luật sư xuất sắc toàn quốc.",
      "Chi nhánh đã hoàn tất thủ tục lưu hồ sơ tại Bộ Tư pháp Trung Quốc, tuân thủ pháp luật Việt Nam và phối hợp với luật sư được cấp phép hành nghề tại Việt Nam để cung cấp dịch vụ pháp lý bằng tiếng Việt và tiếng Trung.",
    ],
  },
  {
    zh: "跨境法律服务",
    vi: "Dịch vụ pháp lý xuyên biên giới",
    paragraphs: [
      "Dựa trên mạng lưới dịch vụ pháp lý tại ASEAN của trụ sở chính và lợi thế cửa khẩu của chi nhánh Sùng Tả, văn phòng hỗ trợ doanh nghiệp Trung Quốc đầu tư, giao thương, triển khai dự án hạ tầng, khoáng sản và phát triển chuỗi cung ứng tại Việt Nam.",
      "Đội ngũ am hiểu pháp luật hai nước, từ thủ tục đầu tư ra nước ngoài của Trung Quốc (ODI), điều kiện tiếp cận thị trường Việt Nam, quy tắc xuất xứ theo các FTA và RCEP đến trọng tài thương mại.",
      "Dịch vụ bao quát thẩm định dự án, thành lập và triển khai hoạt động, quản lý tuân thủ và rủi ro vận hành, giải quyết tranh chấp, đồng thời kết nối với cơ quan có thẩm quyền và các doanh nghiệp hàng đầu tại Việt Nam.",
    ],
  },
  {
    zh: "区位布局",
    vi: "Vị trí và mạng lưới",
    paragraphs: [
      "Văn phòng đặt tại khu vực hành chính trọng điểm của Hà Nội, gần cơ quan quản lý đầu tư nước ngoài, tổ chức trọng tài và công chứng.",
      "Mạng lưới Nam Ninh, Sùng Tả và Hà Nội lấy Hà Nội làm đầu mối tại Việt Nam, kết nối với Nam Ninh và các cửa khẩu tại Sùng Tả.",
      "Mạng lưới phục vụ các vùng công nghiệp trọng điểm ở cả ba miền, bao gồm Hà Nội, Bắc Ninh, Hải Phòng, Lạng Sơn và Cao Bằng, giúp đáp ứng kịp thời nhu cầu pháp lý của các dự án Việt–Trung.",
    ],
  },
];

export function CatalogueIntroSection() {
  const [activeTab, setActiveTab] = useState(0);
  const currentTab = INTRO_TABS[activeTab];

  return (
    <section className="sec" id="gioithieu">
      <div className="w">
        <div className="it">
          <ScrollReveal className="hd" variant="fadeLeft">
            <div className="ey">
              <b>01</b>Giới thiệu 简介
            </div>
            <h2>Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội</h2>
            <p>
              Chi nhánh nước ngoài của văn phòng luật sư xuất sắc toàn quốc, phục
              vụ đầu tư và giao thương Việt–Trung bằng hai ngôn ngữ.
            </p>
            <div className="tl" role="tablist">
              {INTRO_TABS.map((tab, idx) => (
                <button
                  key={idx}
                  role="tab"
                  aria-selected={activeTab === idx}
                  onClick={() => setActiveTab(idx)}
                >
                  {tab.vi}
                  <span>{tab.zh}</span>
                </button>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal className="tp" variant="fadeRight" delay={0.1} role="tabpanel">
            <div className="n" aria-hidden="true">
              0{activeTab + 1}
            </div>
            <div className="z">{currentTab.zh}</div>
            <h3>{currentTab.vi}</h3>
            {currentTab.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
