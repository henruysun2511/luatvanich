"use client";

import React from "react";
import { useParams } from "next/navigation";

interface AdvantageItem {
  zh: string;
  vi: string;
  descVi: string;
  descZh: string;
}

const ADVANTAGES: AdvantageItem[] = [
  {
    zh: "双支点联动优势",
    vi: "Phối hợp giữa các đầu mối",
    descVi:
      "Nam Ninh, nơi tổ chức thường trực Hội chợ Trung Quốc–ASEAN, phối hợp với chi nhánh Sùng Tả tại cửa khẩu và văn phòng Hà Nội để đồng thời rà soát tuân thủ tại Trung Quốc, thực hiện thủ tục phê duyệt và làm việc với cơ quan nhà nước tại Việt Nam.",
    descZh:
      "中国—东盟博览会常设举办地南宁总所，联动中越边境崇左口岸分所与越南河内分所，实现国内涉外合规备案、通关口岸协助与越南全境法律落地的高效同频共振。",
  },
  {
    zh: "双法域闭环研判",
    vi: "Tư vấn theo pháp luật hai nước",
    descVi:
      "Đối chiếu quy định của Trung Quốc và Việt Nam để tư vấn thủ tục đầu tư ra nước ngoài (ODI), điều kiện tiếp cận thị trường, chuyển vốn góp qua biên giới và quy tắc xuất xứ RCEP.",
    descZh:
      "深度穿透中国法与越南法，全面覆盖企业境外投资备案（ODI）、外资市场准入前置审查、跨境资金合法合规出入境通道及RCEP原产地战略布局。",
  },
  {
    zh: "实体赛道深度深耕",
    vi: "Am hiểu các ngành trọng điểm",
    descVi:
      "Tập trung vào công trình hạ tầng, phát triển đất đai, khai khoáng, sản xuất vật liệu xây dựng, thương mại nông sản và khu hạ tầng tính toán AI. Đội ngũ am hiểu tập quán kinh doanh và chính sách ngành tại Việt Nam.",
    descZh:
      "重点扎根交通能源基建、工业地产开发、矿产资源勘查采选、建材制造、农产品跨境商贸及AI算力中心等高门槛实体赛道，洞悉越南各行业产业政策与准入潜规则。",
  },
  {
    zh: "中越双语全周期服务",
    vi: "Hỗ trợ song ngữ trong suốt quá trình",
    descVi:
      "Luật sư sử dụng tiếng Việt và tiếng Trung hỗ trợ từ đàm phán, thành lập và triển khai hoạt động đến kiểm soát rủi ro hằng ngày, xử lý tranh chấp và soạn văn bản pháp lý chính thức bằng hai ngôn ngữ.",
    descZh:
      "双语资深涉外律师团队贯穿项目全生命周期，从初期商业谈判、公司架构设计、证照申领，到日常合规运维、重大危机公关及双语法律文本起草审查。",
  },
  {
    zh: "前置式风险防控",
    vi: "Nhận diện rủi ro từ sớm",
    descVi:
      "Phối hợp với cơ quan có thẩm quyền, khu công nghiệp và tổ chức trọng tài tại Việt Nam để sớm nhận diện rủi ro về đầu tư, thuế và xuất xứ, giúp doanh nghiệp tránh sai sót và hạn chế chi phí phát sinh.",
    descZh:
      "紧密对接越南各中央部委、重点省市工业园区及VIAC等仲裁机构，提前排查外资投资准入、税务反避税调查及产地合规风险，最大化降低中资企业境外试错成本。",
  },
];

export function CatalogueAdvantagesSection() {
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  return (
    <section
      className="sec py-20 lg:py-28 relative overflow-hidden bg-[#06122b] text-white scroll-mt-20 border-b border-[#c29a45]/30"
      id="uuthe"
    >
      {/* Chữ Hán chìm trang trí mờ góc phải */}
      <span
        className="absolute -right-8 top-5 font-hanzi font-bold text-[300px] lg:text-[420px] text-white/[0.025] leading-none pointer-events-none select-none"
        aria-hidden="true"
      >
        优
      </span>

      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 relative z-10">
        {/* Header section */}
        <div className="max-w-[760px] mb-16 space-y-4">
          <div className="ey font-sans text-xs font-semibold tracking-[3px] uppercase text-[#f0d28a] flex items-center gap-3">
            <b className="font-hanzi font-bold text-base tracking-[4px]">04</b>
            <span>{isZh ? "核心优势 · 护航出海" : "Lợi thế 核心优势"}</span>
          </div>

          <h2 className="font-royal text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.12]">
            {isZh
              ? "五大核心优势，降低中资出海试错成本"
              : "Năm lợi thế giúp doanh nghiệp giảm rủi ro và chi phí khi đầu tư vào Việt Nam"}
          </h2>

          <div className="w-14 h-[3px] bg-[#a3171e]" />

          <p className="text-sm sm:text-[15px] text-[#b6c0d6] leading-relaxed">
            {isZh
              ? "专业、合规、稳健的跨境法律架构，助力中资企业行稳致远。"
              : "五大核心优势，降低出海试错成本 · Giải pháp pháp lý đồng bộ, vững chắc."}
          </p>
        </div>

        {/* Danh sách 5 lợi thế */}
        <div className="space-y-8 sm:space-y-10 max-w-[980px] mx-auto">
          {ADVANTAGES.map((adv, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={idx}
                className={`grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-center ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Số thứ tự nghệ thuật Cormorant Garamond */}
                <div
                  className={`md:col-span-4 flex ${
                    isEven
                      ? "md:order-2 md:justify-start"
                      : "md:order-1 md:justify-end"
                  }`}
                >
                  <span
                    className="font-royal font-bold text-7xl sm:text-8xl lg:text-[120px] text-transparent leading-none select-none"
                    style={{ WebkitTextStroke: "1.5px #c29a45" }}
                  >
                    0{idx + 1}
                  </span>
                </div>

                {/* Thẻ nội dung kính mờ */}
                <div
                  className={`md:col-span-8 bg-white/[0.06] border border-[#c29a45]/40 p-6 sm:p-8 backdrop-blur-md shadow-lg ${
                    isEven ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <em className="not-italic block font-hanzi text-xs font-bold text-[#f0d28a] tracking-[3px] uppercase mb-1">
                    {adv.zh}
                  </em>
                  <h3 className="font-royal text-xl sm:text-2xl font-bold text-white mb-2 leading-snug">
                    {isZh ? adv.zh : adv.vi}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#c9d3e8] leading-relaxed text-justify m-0">
                    {isZh ? adv.descZh : adv.descVi}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
