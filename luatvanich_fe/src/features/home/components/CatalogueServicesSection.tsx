"use client";

import React from "react";
import { useParams } from "next/navigation";

interface ServiceBanner {
  id: string;
  num: string;
  zh: string;
  vi: string;
  img: string;
}

const SERVICE_BANNERS: ServiceBanner[] = [
  {
    id: "s1",
    num: "01",
    zh: "投资并购",
    vi: "Đầu tư và M&A",
    img: "/images/catalogue/services/service-1.jpg",
  },
  {
    id: "s2",
    num: "02",
    zh: "法律顾问与合规",
    vi: "Cố vấn và tuân thủ",
    img: "/images/catalogue/services/service-2.jpg",
  },
  {
    id: "s3",
    num: "03",
    zh: "商事配套",
    vi: "Hỗ trợ doanh nghiệp",
    img: "/images/catalogue/services/service-3.jpg",
  },
  {
    id: "s4",
    num: "04",
    zh: "争议解决",
    vi: "Giải quyết tranh chấp",
    img: "/images/catalogue/services/service-4.jpg",
  },
];

const FIVE_SECTORS = [
  { num: "01", vi: "Hạ tầng tính toán AI", zh: "AI算力基建" },
  { num: "02", vi: "Xây dựng hạ tầng", zh: "基础设施建设" },
  { num: "03", vi: "Phát triển bất động sản", zh: "房地产与产业园区" },
  { num: "04", vi: "Tài nguyên khoáng sản", zh: "矿产资源勘采" },
  { num: "05", vi: "Nông nghiệp hiện đại", zh: "现代农业产业链" },
];

export function CatalogueServicesSection() {
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  return (
    <section
      className="sec py-20 lg:py-28 relative overflow-hidden bg-white scroll-mt-20 border-b border-[#e7dcc3]"
      id="dichvu"
    >
      {/* Chữ Hán chìm trang trí mờ góc phải */}
      <span
        className="absolute -right-8 top-5 font-hanzi font-bold text-[300px] lg:text-[420px] text-[#0b1d3f]/[0.035] leading-none pointer-events-none select-none"
        aria-hidden="true"
      >
        服
      </span>

      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 relative z-10">
        {/* Header section */}
        <div className="max-w-[700px] mb-12 space-y-4">
          <div className="ey font-sans text-xs font-semibold tracking-[3px] uppercase text-[#a3171e] flex items-center gap-3">
            <b className="font-hanzi font-bold text-base tracking-[4px]">05</b>
            <span>{isZh ? "业务版图 · 全域法务" : "Dịch vụ 业务版图"}</span>
          </div>

          <h2 className="font-royal text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0b1d3f] leading-[1.12]">
            {isZh ? "全链条涉外法律服务体系" : "Dịch vụ pháp lý trọn gói"}
          </h2>

          <div className="w-14 h-[3px] bg-[#a3171e]" />

          <p className="text-sm sm:text-[15px] text-[#5b6174] leading-relaxed">
            {isZh
              ? "贯通中越两国市场准入、企业设立、日常合规、争议仲裁的全链条业务版图。"
              : "Dịch vụ pháp lý xuyên biên giới trọn gói cho các hoạt động liên quan đến Việt Nam."}{" "}
            <b className="text-[#0b1d3f] font-hanzi">全链条业务版图</b>
          </p>
        </div>

        {/* 4 Banners dịch vụ dạng lưới bất đối xứng */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-14">
          {/* Banner 1: Chiếm 5 cột bên trái */}
          <figure className="md:col-span-5 relative overflow-hidden bg-[#0b1d3f] group aspect-[4/3] md:aspect-auto md:h-[460px] border border-[#e7dcc3] shadow-xs">
            <img
              src={SERVICE_BANNERS[0].img}
              alt={SERVICE_BANNERS[0].vi}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06122b]/90 via-[#06122b]/30 to-transparent" />
            <span className="absolute right-4 top-3 font-royal font-bold text-3xl text-white/80">
              01
            </span>
            <figcaption className="absolute left-6 bottom-6 right-6 text-white">
              <small className="block font-hanzi font-bold text-xs text-[#f0d28a] tracking-[3px] mb-1">
                {SERVICE_BANNERS[0].zh}
              </small>
              <h3 className="font-royal font-bold text-2xl text-white">
                {isZh ? SERVICE_BANNERS[0].zh : SERVICE_BANNERS[0].vi}
              </h3>
            </figcaption>
          </figure>

          {/* Cụm 3 Banner còn lại bên phải */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Banner 2: Rộng 2 cột */}
            <figure className="sm:col-span-2 relative overflow-hidden bg-[#0b1d3f] group aspect-[16/9] sm:h-[220px] border border-[#e7dcc3] shadow-xs">
              <img
                src={SERVICE_BANNERS[1].img}
                alt={SERVICE_BANNERS[1].vi}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06122b]/90 via-[#06122b]/30 to-transparent" />
              <span className="absolute right-4 top-3 font-royal font-bold text-3xl text-white/80">
                02
              </span>
              <figcaption className="absolute left-6 bottom-5 right-6 text-white">
                <small className="block font-hanzi font-bold text-xs text-[#f0d28a] tracking-[3px] mb-1">
                  {SERVICE_BANNERS[1].zh}
                </small>
                <h3 className="font-royal font-bold text-xl sm:text-2xl text-white">
                  {isZh ? SERVICE_BANNERS[1].zh : SERVICE_BANNERS[1].vi}
                </h3>
              </figcaption>
            </figure>

            {/* Banner 3 */}
            <figure className="relative overflow-hidden bg-[#0b1d3f] group aspect-[4/3] sm:h-[224px] border border-[#e7dcc3] shadow-xs">
              <img
                src={SERVICE_BANNERS[2].img}
                alt={SERVICE_BANNERS[2].vi}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06122b]/90 via-[#06122b]/30 to-transparent" />
              <span className="absolute right-4 top-3 font-royal font-bold text-2xl text-white/80">
                03
              </span>
              <figcaption className="absolute left-5 bottom-4 right-5 text-white">
                <small className="block font-hanzi font-bold text-xs text-[#f0d28a] tracking-[2px] mb-1">
                  {SERVICE_BANNERS[2].zh}
                </small>
                <h3 className="font-royal font-bold text-lg text-white">
                  {isZh ? SERVICE_BANNERS[2].zh : SERVICE_BANNERS[2].vi}
                </h3>
              </figcaption>
            </figure>

            {/* Banner 4 */}
            <figure className="relative overflow-hidden bg-[#0b1d3f] group aspect-[4/3] sm:h-[224px] border border-[#e7dcc3] shadow-xs">
              <img
                src={SERVICE_BANNERS[3].img}
                alt={SERVICE_BANNERS[3].vi}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06122b]/90 via-[#06122b]/30 to-transparent" />
              <span className="absolute right-4 top-3 font-royal font-bold text-2xl text-white/80">
                04
              </span>
              <figcaption className="absolute left-5 bottom-4 right-5 text-white">
                <small className="block font-hanzi font-bold text-xs text-[#f0d28a] tracking-[2px] mb-1">
                  {SERVICE_BANNERS[3].zh}
                </small>
                <h3 className="font-royal font-bold text-lg text-white">
                  {isZh ? SERVICE_BANNERS[3].zh : SERVICE_BANNERS[3].vi}
                </h3>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 5 Lĩnh vực trọng điểm */}
        <div className="border border-[#e7dcc3] bg-[#fcfaf6] p-6 sm:p-8 mb-10">
          <div className="text-center sm:text-left mb-6">
            <h3 className="font-royal text-xl sm:text-2xl font-bold text-[#0b1d3f]">
              {isZh ? "五大实体重点服务赛道" : "Năm lĩnh vực trọng điểm"}
            </h3>
            <p className="text-xs sm:text-sm text-[#5b6174] mt-1">
              {isZh
                ? "聚焦中资出海核心行业赛道，具备深厚行业洞察与政策预判能力"
                : "Hạ tầng tính toán AI, xây dựng hạ tầng, bất động sản, tài nguyên khoáng sản và nông nghiệp hiện đại."}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {FIVE_SECTORS.map((sec) => (
              <div
                key={sec.num}
                className="bg-white border border-[#e7dcc3] p-4 text-center hover:border-[#a3171e] transition-colors"
              >
                <span className="block font-royal font-bold text-2xl text-[#a3171e] mb-1">
                  {sec.num}
                </span>
                <b className="block font-royal font-bold text-sm text-[#0b1d3f] leading-snug">
                  {isZh ? sec.zh : sec.vi}
                </b>
                <span className="block font-hanzi text-[11px] text-[#8c7853] mt-0.5">
                  {isZh ? sec.vi : sec.zh}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Mô tả chi tiết dịch vụ 2 cột */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-[#5b6174] leading-relaxed">
          <div className="space-y-3">
            <p className="font-royal text-xl sm:text-2xl font-bold text-[#0b1d3f] leading-snug text-justify">
              {isZh
                ? "万益为赴越中资企业提供“项目落地、合规运营、风险防范、争议化解”的全生命周期涉外法律支持。"
                : "Văn phòng cung cấp dịch vụ pháp lý xuyên biên giới trọn gói cho mọi hoạt động thương mại và đầu tư liên quan đến Việt Nam."}
            </p>
            <p className="text-justify">
              {isZh
                ? "从投资前期的产业尽职调查、合规风险评估，到跨国公司设立、工业用地取得及EPC工程总承包合同起草审查，全程由中越双语律师严谨把关。"
                : "Tư vấn đầu tư và mua bán, sáp nhập (M&A) xuyên biên giới, thẩm định pháp lý và đàm phán triển khai dự án, bảo vệ tối đa quyền lợi của nhà đầu tư."}
            </p>
          </div>
          <div className="space-y-3 border-t md:border-t-0 md:border-l border-[#e7dcc3] pt-4 md:pt-0 md:pl-8">
            <p className="text-justify">
              {isZh
                ? "深度服务企业日常运营，涵盖外籍用工及工作许可证办理、外汇与跨境资金进出合规、海关原产地与关税筹划，筑牢境外合规防火墙。"
                : "Hỗ trợ soạn thảo và rà soát hợp đồng song ngữ Việt – Trung, đảm bảo đối chiếu chuẩn xác từng điều khoản, tránh rủi ro lệch nghĩa hay tiềm ẩn tranh chấp."}
            </p>
            <p className="pt-2 border-t-2 border-[#a3171e] text-[#0b1d3f] font-medium text-justify">
              {isZh
                ? "代表客户参与越南国际仲裁中心（VIAC）及中国国际经济贸易仲裁委员会（CIETAC）仲裁，高效化解跨国经贸纠纷。"
                : "Đại diện giải quyết tranh chấp tại Trung tâm Trọng tài Quốc tế Việt Nam (VIAC), Tòa án các cấp và các cơ quan quản lý nhà nước."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
