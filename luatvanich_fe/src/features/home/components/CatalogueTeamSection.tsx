"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface TeamMember {
  id: string;
  name: string;
  zhName: string;
  role: string;
  bio: string;
}

interface TeamGroup {
  labelVi: string;
  labelZh: string;
  gridClass: string;
  members: TeamMember[];
}

// Toàn bộ ảnh đội ngũ đã được quy hoạch về /public/images/lawyers/
const PORTRAIT_MAP: Record<string, string> = {
  lb: "/images/lawyers/ling-bin.jpg",
  wu: "/images/lawyers/wu-guanghong.jpg",
  jz: "/images/lawyers/jiang-nvzhen.jpg",
  la: "/images/lawyers/liu-ai.jpg",
  qk: "/images/lawyers/qin-kaiyi.jpg",
  hc: "/images/lawyers/luat-su-hoang-thuong-quan-portrait.jpeg",
  lt: "/images/lawyers/luat-su-le-chi-chinh-card.png",
  at: "/images/lawyers/tran-anh-tu.jpg",
  th: "/images/lawyers/tran-thi-hang.jpg",
  ht: "/images/lawyers/luat-su-tuong-nu-trinh-portrait.jpeg",
  dh: "/images/lawyers/luat-su-lieu-ai-portrait.jpeg",
  tm: "/images/lawyers/luat-su-dam-khai-dat-portrait.jpeg",
};

function getPortrait(id: string): string {
  return PORTRAIT_MAP[id];
}

const TEAM_GROUPS: TeamGroup[] = [
  {
    labelVi: "Phía Trung Quốc",
    labelZh: "中方",
    gridClass: "tg",
    members: [
      {
        id: "lb",
        name: "Ling Bin",
        zhName: "凌斌",
        role: "Giám đốc trụ sở chính · 广西万益总所主任",
        bio: "Giám đốc trụ sở chính Vạn Ích Quảng Tây, Bí thư Đảng ủy. Luật sư hạng nhất, tiến sĩ, nghiên cứu sau tiến sĩ về luật tại Đại học Chính pháp Tây Nam. Luật sư xuất sắc toàn quốc do Bộ Tư pháp Trung Quốc công nhận.",
      },
      {
        id: "wu",
        name: "Wu Guanghong",
        zhName: "伍光红",
        role: "Giáo sư, luật sư",
        bio: "Giáo sư, luật sư, Tiến sĩ Luật tại Đại học Quốc gia Hà Nội. Hướng dẫn nghiên cứu sinh tại Học viện Luật, Đại học Dân tộc Quảng Tây, đồng thời hướng dẫn nghiên cứu sinh tại Trường Đại học Luật, Đại học Quốc gia Hà Nội.",
      },
      {
        id: "jz",
        name: "Jiang Nvzhen",
        zhName: "蒋女贞",
        role: "Tư vấn đầu tư nước ngoài",
        bio: "Thành thạo tiếng Trung và tiếng Việt.",
      },
      {
        id: "la",
        name: "Liu Ai",
        zhName: "柳爱",
        role: "Cử nhân ĐH Sư phạm Nam Kinh",
        bio: "Luật sư Trung Quốc được cấp phép tại Việt Nam.",
      },
      {
        id: "qk",
        name: "Qin Kaiyi",
        zhName: "覃恺逸",
        role: "Thạc sĩ · Đầu tư xuyên biên giới",
        bio: "Thương mại quốc tế, đầu tư và thành lập công ty.",
      },
      {
        id: "hc",
        name: "Huang Changjun",
        zhName: "黄嫦君",
        role: "Thạc sĩ · Doanh nghiệp, dân thương",
        bio: "Tư vấn doanh nghiệp, dân sự và thương mại.",
      },
    ],
  },
  {
    labelVi: "Phía Việt Nam",
    labelZh: "越方",
    gridClass: "tg f4",
    members: [
      {
        id: "lt",
        name: "Lê Chí Trinh",
        zhName: "黎志贞",
        role: "Luật sư Việt Nam · Tiến sĩ",
        bio: "Luật sư Việt Nam. Tiến sĩ, từng được đào tạo bằng tiếng Trung.",
      },
      {
        id: "at",
        name: "Trần Anh Tú",
        zhName: "陈英秀",
        role: "Luật sư Việt Nam · Tiến sĩ Luật",
        bio: "Tư vấn đầu tư Việt–Trung, M&A, tuân thủ và tranh chấp thương mại. Thành thạo tiếng Trung.",
      },
      {
        id: "th",
        name: "Trần Thị Hằng",
        zhName: "陈氏恒",
        role: "Luật sư Việt Nam · Tiến sĩ",
        bio: "Luật sư hành nghề tại Việt Nam, có bằng tiến sĩ tại Việt Nam.",
      },
      {
        id: "ht",
        name: "Hoàng Thương Hà",
        zhName: "",
        role: "Luật sư Việt Nam · 10+ năm kinh nghiệm",
        bio: "Luật sư Việt Nam. Tư vấn đầu tư, M&A và tuân thủ pháp luật.",
      },
    ],
  },
  {
    labelVi: "Bộ phận đối ngoại",
    labelZh: "对外联络部",
    gridClass: "tg f2",
    members: [
      {
        id: "dh",
        name: "Dương Huyền",
        zhName: "杨玄 · 部长",
        role: "Trưởng bộ phận",
        bio: "Phụ trách liên hệ với Bộ Công an, Bộ Nội vụ, Bộ Tài chính, Bộ Khoa học và Công nghệ, Bộ Nông nghiệp và Môi trường, Bộ Giáo dục và Đào tạo, và Bộ Y tế.",
      },
      {
        id: "tm",
        name: "Trần Trà My",
        zhName: "陈茶媚 · 副部长",
        role: "Phó trưởng bộ phận",
        bio: "Tiến sĩ Kinh tế tại Đại học Kinh tế và Thương mại Đối ngoại ở Bắc Kinh. Thành thạo tiếng Việt, tiếng Trung và tiếng Anh. Phụ trách liên hệ với Bộ Công Thương, Bộ Xây dựng và Ngân hàng Nhà nước Việt Nam.",
      },
    ],
  },
];

export function CatalogueTeamSection() {
  const [activeGroup, setActiveGroup] = useState(0);
  const currentGroup = TEAM_GROUPS[activeGroup];

  return (
    <section
      className="sec"
      id="doingu"
      style={{ paddingBottom: 0, background: "#fffdf8" }}
    >
      <div className="w">
        <ScrollReveal className="hd" style={{ marginBottom: "170px" }}>
          <div className="ey">
            <b>03</b>Đội ngũ 核心团队
          </div>
          <h2>Thành viên nòng cốt của đội ngũ luật sư Trung – Việt</h2>
        </ScrollReveal>
      </div>

      {/* Leader card prominence (.lcp) */}
      <div className="dk lcp">
        <ScrollReveal className="pt" variant="fadeLeft">
          <img src="/images/lawyers/luat-su-lang-than-portrait.jpeg" alt="Ling Chen" />
          <b>Người sáng lập</b>
        </ScrollReveal>
        <ScrollReveal variant="fadeRight" delay={0.1}>
          <h3>
            <span>凌晨主任</span>Ling Chen
          </h3>
          <div className="rl">Người sáng lập và Trưởng chi nhánh Hà Nội</div>
          <div className="chips">
            <span>Giám đốc điều hành Chi nhánh Sùng Tả</span>
            <span>Hai giấy phép hành nghề</span>
            <span>Song ngữ Việt – Trung</span>
            <span>Hơn 10 năm kinh nghiệm</span>
          </div>
          <div className="cols">
            <p>
              Đồng thời là Giám đốc điều hành Chi nhánh Sùng Tả. Cử nhân Luật,
              từng học tại Trường Đại học Hà Nội năm 2010. Ông sử dụng tiếng
              Việt và tiếng Trung, có hai giấy phép hành nghề và kinh nghiệm xử
              lý các vụ việc có yếu tố nước ngoài.
            </p>
            <p>
              Ủy viên Chính hiệp Sùng Tả khóa IV, V, VI; cố vấn lập pháp cho Đại
              hội Đại biểu Nhân dân Sùng Tả; thành viên Ủy ban Pháp luật ASEAN
              thuộc Hiệp hội Luật sư Quảng Tây. Danh hiệu gồm cá nhân tiên tiến
              về phổ biến pháp luật toàn khu, luật sư xuất sắc Sùng Tả và đảng
              viên xuất sắc ngành luật sư Quảng Tây.
            </p>
            <p>
              Hơn 10 năm kinh nghiệm pháp lý xuyên biên giới Việt–Trung. Ông tư
              vấn đầu tư, M&amp;A, đàm phán, thẩm định pháp lý và xử lý vụ việc
              dân sự, thương mại, hình sự xuyên biên giới. Ông am hiểu RCEP và
              pháp luật Việt Nam trong các lĩnh vực quốc tế, AI, hạ tầng, khai
              khoáng, bất động sản và nông nghiệp hiện đại. Ông cũng hỗ trợ các
              tổ chức, doanh nghiệp Việt Nam tại Trung Quốc và các dự án hai
              chiều.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Tabbed team grid */}
      <div className="w" style={{ paddingTop: "80px", paddingBottom: "110px" }}>
        <ScrollReveal className="seg" role="tablist">
          {TEAM_GROUPS.map((g, idx) => (
            <button
              key={idx}
              role="tab"
              aria-selected={activeGroup === idx}
              onClick={() => setActiveGroup(idx)}
            >
              {g.labelVi}
              <b>{g.labelZh}</b>
            </button>
          ))}
        </ScrollReveal>

        <ScrollReveal delay={0.1} id="tgrid">
          <div className={currentGroup.gridClass}>
            {currentGroup.members.map((p, idx) => (
              <article key={idx} className="pc">
                <div className="ph">
                  <img
                    src={getPortrait(p.id)}
                    alt={p.name}
                  />
                  <div>
                    <b>{p.name}</b>
                    <em>{p.zhName}</em>
                  </div>
                </div>
                <div className="bd">
                  <small>{p.role}</small>
                  <p>{p.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
