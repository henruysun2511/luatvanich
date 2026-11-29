"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";

interface LawyerMember {
  id: string;
  nameVi: string;
  nameZh: string;
  role: string;
  bio: string;
  img: string;
}

interface TeamGroup {
  labelVi: string;
  labelZh: string;
  members: LawyerMember[];
}

const TEAM_GROUPS: TeamGroup[] = [
  {
    labelVi: "Phía Trung Quốc",
    labelZh: "中方团队",
    members: [
      {
        id: "lb",
        nameVi: "Ling Bin",
        nameZh: "凌斌",
        role: "Giám đốc trụ sở chính · 广西万益总所主任",
        bio: "Giám đốc trụ sở chính Vạn Ích Quảng Tây, Bí thư Đảng ủy. Luật sư hạng nhất, tiến sĩ, nghiên cứu sau tiến sĩ về luật tại Đại học Chính pháp Tây Nam. Luật sư xuất sắc toàn quốc do Bộ Tư pháp Trung Quốc công nhận.",
        img: "/images/catalogue/team/lb.jpg",
      },
      {
        id: "wu",
        nameVi: "Wu Guanghong",
        nameZh: "伍光红",
        role: "Giáo sư · Tiến sĩ Luật",
        bio: "Giáo sư, luật sư, Tiến sĩ Luật tại Đại học Quốc gia Hà Nội. Hướng dẫn nghiên cứu sinh tại Học viện Luật, Đại học Dân tộc Quảng Tây, đồng thời hướng dẫn nghiên cứu sinh tại Trường Đại học Luật, Đại học Quốc gia Hà Nội.",
        img: "/images/catalogue/team/wu.jpg",
      },
      {
        id: "jz",
        nameVi: "Jiang Nvzhen",
        nameZh: "蒋女贞",
        role: "Tư vấn đầu tư nước ngoài · 涉外总协调",
        bio: "Cố vấn cấp cao về FDI và M&A, thành thạo tiếng Trung và tiếng Việt, phụ trách điều phối chiến lược các dự án đầu tư xuyên biên giới.",
        img: "/images/catalogue/team/jz.jpg",
      },
      {
        id: "la",
        nameVi: "Liu Ai",
        nameZh: "柳爱",
        role: "Luật sư Trung Quốc tại Việt Nam",
        bio: "Cử nhân Đại học Sư phạm Nam Kinh. Luật sư Trung Quốc được cấp phép hành nghề tại Việt Nam, chuyên sâu thương mại quốc tế.",
        img: "/images/catalogue/team/la.jpg",
      },
      {
        id: "qk",
        nameVi: "Qin Kaiyi",
        nameZh: "覃恺逸",
        role: "Thạc sĩ · Đầu tư xuyên biên giới",
        bio: "Thương mại quốc tế, đầu tư FDI và thành lập doanh nghiệp, tư vấn cấu trúc vốn FDI vào các khu công nghiệp Việt Nam.",
        img: "/images/catalogue/team/qk.jpg",
      },
      {
        id: "hc",
        nameVi: "Huang Changjun",
        nameZh: "黄嫦君",
        role: "Thạc sĩ · Doanh nghiệp & Dân thương",
        bio: "Tư vấn doanh nghiệp, dân sự và thương mại, rà soát hợp đồng song ngữ và tuân thủ pháp lý cho doanh nghiệp sản xuất.",
        img: "/images/catalogue/team/hc.jpg",
      },
    ],
  },
  {
    labelVi: "Phía Việt Nam",
    labelZh: "越方团队",
    members: [
      {
        id: "lt",
        nameVi: "Lê Chí Trinh",
        nameZh: "黎志贞",
        role: "Luật sư Việt Nam · Tiến sĩ",
        bio: "Luật sư thành viên đoàn luật sư Việt Nam. Tiến sĩ luật, được đào tạo chuyên sâu về pháp luật thương mại bằng tiếng Trung.",
        img: "/images/catalogue/team/lt.jpg",
      },
      {
        id: "at",
        nameVi: "Trần Anh Tú",
        nameZh: "陈英秀",
        role: "Luật sư Việt Nam · Tiến sĩ Luật",
        bio: "Tư vấn đầu tư Việt–Trung, M&A, tuân thủ và giải quyết tranh chấp thương mại. Thành thạo tiếng Trung và pháp luật hai nước.",
        img: "/images/catalogue/team/at.jpg",
      },
      {
        id: "th",
        nameVi: "Trần Thị Hằng",
        nameZh: "陈氏恒",
        role: "Luật sư Việt Nam · Tiến sĩ",
        bio: "Luật sư hành nghề tại Việt Nam, có bằng tiến sĩ luật, giàu kinh nghiệm trong lĩnh vực tố tụng trọng tài VIAC và cấp phép FDI.",
        img: "/images/catalogue/team/th.jpg",
      },
      {
        id: "ht",
        nameVi: "Hoàng Thương Hà",
        nameZh: "黄商河",
        role: "Luật sư Việt Nam · 10+ năm kinh nghiệm",
        bio: "Luật sư Việt Nam. Chuyên sâu tư vấn đầu tư, M&A và tuân thủ pháp lý sau cấp phép cho các tập đoàn sản xuất FDI.",
        img: "/images/catalogue/team/ht.jpg",
      },
    ],
  },
  {
    labelVi: "Bộ phận đối ngoại",
    labelZh: "对外联络部",
    members: [
      {
        id: "dh",
        nameVi: "Dương Huyền",
        nameZh: "杨玄 · 部长",
        role: "Trưởng bộ phận đối ngoại",
        bio: "Phụ trách liên hệ làm việc với các cơ quan quản lý nhà nước: Bộ Công an, Bộ Nội vụ, Bộ Tài chính, Bộ Kế hoạch & Đầu tư, Bộ Y tế.",
        img: "/images/catalogue/team/dh.jpg",
      },
      {
        id: "tm",
        nameVi: "Trần Trà My",
        nameZh: "陈茶媚 · 副部长",
        role: "Phó trưởng bộ phận đối ngoại",
        bio: "Tiến sĩ Kinh tế tại Đại học Kinh tế & Thương mại Đối ngoại Bắc Kinh (UIBE). Thành thạo tiếng Việt, tiếng Trung và tiếng Anh. Phụ trách liên hệ với Bộ Công Thương, Bộ Xây dựng và Ngân hàng Nhà nước.",
        img: "/images/catalogue/team/tm.jpg",
      },
    ],
  },
];

export function CatalogueTeamSection() {
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  const [activeGroup, setActiveGroup] = useState(0);

  return (
    <section
      className="sec py-20 lg:py-28 relative overflow-hidden bg-[#fffdf8] scroll-mt-20 border-b border-[#e7dcc3]"
      id="doingu"
    >
      {/* Chữ Hán chìm trang trí mờ góc phải */}
      <span
        className="absolute -right-8 top-5 font-hanzi font-bold text-[300px] lg:text-[420px] text-[#0b1d3f]/[0.035] leading-none pointer-events-none select-none"
        aria-hidden="true"
      >
        团
      </span>

      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 relative z-10">
        {/* Header section */}
        <div className="max-w-[700px] mb-12 space-y-4">
          <div className="ey font-sans text-xs font-semibold tracking-[3px] uppercase text-[#a3171e] flex items-center gap-3">
            <b className="font-hanzi font-bold text-base tracking-[4px]">03</b>
            <span>{isZh ? "核心团队 · 双语法学英才" : "Đội ngũ 核心团队"}</span>
          </div>

          <h2 className="font-royal text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0b1d3f] leading-[1.12]">
            {isZh
              ? "汇聚中越两国双语法学博士与资深律师"
              : "Thành viên nòng cốt của đội ngũ luật sư Trung – Việt"}
          </h2>

          <div className="w-14 h-[3px] bg-[#a3171e]" />
        </div>

        {/* Tiêu điểm Người sáng lập - LS. Lăng Thần */}
        <div className="bg-[#06122b] text-white border border-[#c29a45]/40 p-6 sm:p-10 lg:p-12 shadow-xl mb-16 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Ảnh chân dung */}
            <div className="lg:col-span-4 flex flex-col items-center sm:items-start">
              <div className="relative border-2 border-[#c29a45] p-1.5 bg-[#0b1d3f] shadow-lg">
                <img
                  src="/images/catalogue/team/ling-chen.jpg"
                  alt="Luật sư Lăng Thần - Ling Chen"
                  className="w-[220px] sm:w-[260px] aspect-[3/4] object-cover object-top"
                />
                <span className="absolute bottom-3 left-3 bg-[#a3171e] text-[#f0d28a] font-sans font-semibold text-xs px-3 py-1 uppercase tracking-wider">
                  {isZh ? "创始人 · 主任" : "Người sáng lập"}
                </span>
              </div>
            </div>

            {/* Thông tin tiểu sử */}
            <div className="lg:col-span-8 space-y-5">
              <div>
                <h3 className="font-royal text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-wide">
                  <span className="font-hanzi text-[#f0d28a] mr-3">凌晨主任</span>
                  Ling Chen
                </h3>
                <div className="text-sm font-medium text-[#c9d3e8] mt-1">
                  {isZh
                    ? "广西万益（河内）律师事务所创始人兼主任"
                    : "Người sáng lập và Trưởng chi nhánh Hà Nội"}
                </div>
              </div>

              {/* Chips chứng nhận */}
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="bg-white/10 border border-[#c29a45]/50 text-[#f0d28a] text-xs px-3 py-1 font-medium">
                  {isZh ? "崇左口岸分所执行主任" : "Giám đốc điều hành Chi nhánh Sùng Tả"}
                </span>
                <span className="bg-white/10 border border-[#c29a45]/50 text-[#f0d28a] text-xs px-3 py-1 font-medium">
                  {isZh ? "持有中越双重执业许可" : "Hai giấy phép hành nghề"}
                </span>
                <span className="bg-white/10 border border-[#c29a45]/50 text-[#f0d28a] text-xs px-3 py-1 font-medium">
                  {isZh ? "中越双语无缝沟通" : "Song ngữ Việt – Trung"}
                </span>
                <span className="bg-white/10 border border-[#c29a45]/50 text-[#f0d28a] text-xs px-3 py-1 font-medium">
                  {isZh ? "10+年涉外跨境实战" : "Hơn 10 năm kinh nghiệm"}
                </span>
              </div>

              {/* Mô tả chi tiết */}
              <div className="text-sm text-[#b6c0d6] leading-relaxed space-y-3 pt-2 border-t border-white/15">
                <p>
                  {isZh
                    ? "法学学士，曾就读于越南河内大学法学院。深耕中越跨境法律实务十余年，通晓两国法律准则与商业习惯，专注于企业赴越直接投资（FDI）、跨境并购重组、合规风控及涉外重大商事争议仲裁。"
                    : "Đồng thời là Giám đốc điều hành Chi nhánh Sùng Tả. Cử nhân Luật, từng theo học chuyên sâu tại Trường Đại học Hà Nội. Hơn 10 năm dẫn dắt các vụ việc đầu tư xuyên biên giới, hỗ trợ hàng trăm doanh nghiệp Trung Quốc đầu tư an toàn vào Việt Nam."}
                </p>
                <p>
                  {isZh
                    ? "常年受邀担任多个在越大型中资产业园区、基础设施建设集团及跨国制造业企业首席法律顾问，在越南司法行政与商界拥有深厚互信基础。"
                    : "Chuyên sâu tư vấn mua bán sáp nhập (M&A), quy tắc xuất xứ RCEP, tuân thủ sau cấp phép và đại diện tố tụng tại Trung tâm Trọng tài Quốc tế Việt Nam (VIAC)."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Chuyển đổi nhóm luật sư (Segmented Tabs) */}
        <div className="mb-8">
          <div className="flex border-b border-[#e7dcc3] gap-2">
            {TEAM_GROUPS.map((g, idx) => {
              const isActive = activeGroup === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveGroup(idx)}
                  className={`px-5 py-3 font-royal font-bold text-base transition-colors relative flex items-center gap-2 ${
                    isActive
                      ? "text-[#0b1d3f] border-b-2 border-[#a3171e]"
                      : "text-[#5b6174] hover:text-[#0b1d3f]"
                  }`}
                >
                  <span>{isZh ? g.labelZh : g.labelVi}</span>
                  <b className="font-hanzi text-xs opacity-75">
                    ({isZh ? g.labelVi : g.labelZh})
                  </b>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lưới danh sách thành viên */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_GROUPS[activeGroup].members.map((member) => (
            <article
              key={member.id}
              className="bg-white border border-[#e7dcc3] p-5 shadow-xs hover:shadow-md transition-shadow group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-20 shrink-0 overflow-hidden bg-stone-100 border border-stone-200">
                    <img
                      src={member.img}
                      alt={member.nameVi}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <b className="block font-royal font-bold text-lg text-[#0b1d3f] leading-snug">
                      {member.nameVi}{" "}
                      <span className="font-hanzi text-sm text-[#a3171e]">
                        {member.nameZh}
                      </span>
                    </b>
                    <em className="not-italic block font-sans text-xs text-[#8c7853] mt-1 font-medium leading-snug">
                      {member.role}
                    </em>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-[#5b6174] leading-relaxed line-clamp-4 text-justify">
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
