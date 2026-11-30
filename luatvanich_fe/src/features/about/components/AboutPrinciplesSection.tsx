"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface Props {
  isZh: boolean;
}

const PRINCIPLES = [
  {
    hz: "信",
    tagVi: "Điều 1",
    tagZh: "第一条",
    vi: "Chữ tín",
    zh: "诚信为本",
    descVi: "Đặt lợi ích hợp pháp của khách hàng lên trước.",
    descZh: "始终将客户的合法利益置于首位。",
  },
  {
    hz: "密",
    tagVi: "Điều 2",
    tagZh: "第二条",
    vi: "Bảo mật",
    zh: "严格保密",
    descVi: "Giữ kín thông tin được ủy thác.",
    descZh: "严格保护客户委托的所有商业与法律信息。",
  },
  {
    hz: "法",
    tagVi: "Điều 3",
    tagZh: "第三条",
    vi: "Tuân thủ",
    zh: "合规执业",
    descVi: "Tôn trọng pháp luật Việt Nam và Trung Quốc.",
    descZh: "严格遵守越南与中国的法律法规。",
  },
  {
    hz: "明",
    tagVi: "Điều 4",
    tagZh: "第四条",
    vi: "Minh bạch",
    zh: "公开透明",
    descVi: "Phương án và chi phí rõ ràng bằng văn bản.",
    descZh: "服务方案与收费标准均以书面形式明确。",
  },
  {
    hz: "伴",
    tagVi: "Điều 5",
    tagZh: "第五条",
    vi: "Đồng hành",
    zh: "全程陪伴",
    descVi: "Theo sát dự án đến khi hoàn tất.",
    descZh: "紧跟项目推进全过程直至顺利落地。",
  },
];

export function AboutPrinciplesSection({ isZh }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="sec slant pr" id="nguyen-tac">
      <div className="w">
        <ScrollReveal className="hd" style={{ marginBottom: "34px" }}>
          <div>
            <div className="ey" style={{ color: "var(--gold2)" }}>
              <b>准则</b>
              {isZh ? "执业准则" : "Nguyên tắc hành nghề"}
            </div>
            <h2 style={{ color: "#fff" }}>
              {isZh ? "我们坚守的五项原则" : "Năm điều văn phòng giữ"}
            </h2>
          </div>
          <p style={{ color: "#b6c0d6" }}>
            {isZh
              ? "无论案件大小均严格适用。鼠标悬停或点击各栏查看详情。"
              : "Các nguyên tắc áp dụng cho mọi vụ việc, dù lớn hay nhỏ. Rê chuột hoặc chạm vào từng cột để đọc."}
          </p>
        </ScrollReveal>

        <div className="pa">
          {PRINCIPLES.map((item, idx) => (
            <article
              key={item.hz}
              tabIndex={0}
              className={activeIdx === idx ? "on" : undefined}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
            >
              <i>{item.hz}</i>
              <div>
                <small>{isZh ? item.tagZh : item.tagVi}</small>
                <h3>{isZh ? item.zh : item.vi}</h3>
                <p>{isZh ? item.descZh : item.descVi}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
