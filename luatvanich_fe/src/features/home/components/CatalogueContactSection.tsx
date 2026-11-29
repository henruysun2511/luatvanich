"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { ConsultationBookingModal } from "./ConsultationBookingModal";
import { Phone, Mail, MapPin, CalendarCheck, MessageSquare } from "lucide-react";

export function CatalogueContactSection() {
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section
        className="sec py-20 lg:py-28 relative overflow-hidden bg-[#06122b] text-white scroll-mt-20 border-t border-[#c29a45]/30"
        id="lienhe"
      >
        {/* Chữ Hán chìm trang trí mờ góc phải */}
        <span
          className="absolute -right-8 top-5 font-hanzi font-bold text-[300px] lg:text-[420px] text-white/[0.025] leading-none pointer-events-none select-none"
          aria-hidden="true"
        >
          联
        </span>

        <div className="max-w-[1160px] mx-auto px-6 sm:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Cột trái: Poster thương hiệu & nút mở Modal */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative overflow-hidden border border-[#c29a45]/50 bg-[#0b1d3f] shadow-2xl group">
                <img
                  src="/images/catalogue/contact/contact-poster.jpg"
                  alt="Poster kết nối Việt - Trung"
                  className="w-full aspect-[4/5] object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06122b] via-[#06122b]/50 to-transparent flex flex-col justify-end p-6 sm:p-8">
                  {/* Con dấu triện đỏ */}
                  <span className="w-11 h-11 border border-[#c29a45] bg-[#a3171e] text-[#f0d28a] font-hanzi font-bold text-xl flex items-center justify-center mb-4 shadow-md">
                    万
                  </span>

                  <b className="font-hanzi font-bold text-2xl sm:text-3xl text-white leading-tight block mb-2">
                    连接中越
                    <br />
                    助力中资出海
                  </b>

                  <p className="font-royal text-xs sm:text-sm text-[#f0d28a] tracking-wider uppercase font-semibold leading-relaxed">
                    KẾT NỐI VIỆT–TRUNG
                    <br />
                    HỖ TRỢ DOANH NGHIỆP TRUNG QUỐC
                    <br />
                    VƯƠN RA QUỐC TẾ
                  </p>
                </div>
              </div>

              {/* Nút Liên hệ tư vấn mở Modal */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#a3171e] via-[#c4252c] to-[#a3171e] text-white font-sans font-bold text-sm tracking-[1.5px] uppercase px-8 py-4 border border-[#f0d28a]/40 shadow-[0_8px_24px_rgba(163,23,30,0.45)] hover:shadow-[0_12px_28px_rgba(163,23,30,0.65)] hover:border-[#f0d28a] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <CalendarCheck className="size-5 text-[#f0d28a]" />
                  <span>{isZh ? "立即在线预约咨询 →" : "Liên hệ tư vấn ngay →"}</span>
                </button>
                <p className="text-center text-xs text-[#9bb0d1] mt-2">
                  {isZh
                    ? "中越双语资深涉外律师团队 · 24小时内响应"
                    : "Đội ngũ luật sư song ngữ phản hồi trong vòng 24 giờ"}
                </p>
              </div>
            </div>

            {/* Cột phải: Thông tin liên hệ văn phòng, lãnh đạo & QR */}
            <div className="lg:col-span-7 space-y-8">
              {/* Header */}
              <div className="space-y-3">
                <div className="ey font-sans text-xs font-semibold tracking-[3px] uppercase text-[#f0d28a] flex items-center gap-3">
                  <b className="font-hanzi font-bold text-base tracking-[4px]">07</b>
                  <span>{isZh ? "联系我们 · 全球响应" : "Liên hệ 联系我们"}</span>
                </div>

                <h2 className="font-royal text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                  {isZh ? (
                    <>
                      连接中越，
                      <i className="not-italic text-[#f0d28a]">助力中资出海</i>
                    </>
                  ) : (
                    <>
                      Kết nối Việt–Trung,{" "}
                      <i className="not-italic text-[#f0d28a]">
                        hỗ trợ doanh nghiệp vươn ra quốc tế
                      </i>
                    </>
                  )}
                </h2>

                <p className="font-hanzi text-xs text-[#8c7853] tracking-widest uppercase">
                  连接中越，助力中资出海
                </p>
              </div>

              {/* Thông tin Văn phòng Hà Nội */}
              <div className="bg-white/[0.05] border border-[#c29a45]/30 p-6 sm:p-7 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="size-5 text-[#f0d28a] shrink-0 mt-0.5" />
                  <div>
                    <b className="block font-royal font-bold text-lg text-white">
                      {isZh
                        ? "河内分所 · 越南总部"
                        : "Văn phòng Hà Nội · 河内办事处"}
                    </b>
                    <p className="text-xs sm:text-sm text-[#c9d3e8] mt-1 leading-relaxed">
                      Số 17 đường số 23, KĐT Thành phố Giao Lưu, phường Cổ Nhuế 2, quận Bắc Từ Liêm, Hà Nội.
                    </p>
                    <p className="text-xs text-[#8c7853] font-hanzi mt-0.5">
                      越南河内市 Bắc Từ Liêm 郡，交流城都市区23号路17号
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/10 text-xs sm:text-sm">
                  <div className="flex items-center gap-2.5">
                    <Phone className="size-4 text-[#f0d28a] shrink-0" />
                    <div>
                      <span className="text-[#9bb0d1] block text-xs">Hotline VN:</span>
                      <a
                        href="tel:0338875783"
                        className="font-royal font-bold text-lg text-[#f0d28a] hover:underline"
                      >
                        033 8875783
                      </a>{" "}
                      <span className="text-stone-400">/ 037 504 2370</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Mail className="size-4 text-[#f0d28a] shrink-0" />
                    <div>
                      <span className="text-[#9bb0d1] block text-xs">Email:</span>
                      <span className="font-medium text-[#c9d3e8]">vanichglobal@gmail.com</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Thông tin Trưởng chi nhánh Lăng Thần & 2 Mã QR WeChat */}
              <div className="bg-white/[0.05] border border-[#c29a45]/30 p-6 sm:p-7 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-royal font-bold text-2xl text-white">
                      Ling Chen · <span className="font-hanzi text-[#f0d28a]">凌晨</span>
                    </h3>
                    <span className="text-xs text-[#9bb0d1]">
                      {isZh ? "河内分所执行主任" : "Trưởng chi nhánh Hà Nội"}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs text-[#9bb0d1] block">Tel / WeChat:</span>
                    <a
                      href="tel:+8613768655101"
                      className="font-royal font-bold text-xl sm:text-2xl text-[#f0d28a] hover:underline"
                    >
                      +86 137 6865 5101
                    </a>
                  </div>
                </div>

                <div className="text-xs text-[#c9d3e8] space-y-1">
                  <div>
                    <span className="text-[#8c7853]">WeChat ID:</span>{" "}
                    <span className="font-mono text-white">Lc1376865101</span>
                  </div>
                  <div>
                    <span className="text-[#8c7853]">Email:</span>{" "}
                    <span className="font-mono text-white">lingchen@wanyimail.com</span>
                  </div>
                </div>

                {/* 2 Mã QR WeChat */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="text-center bg-white/5 border border-white/10 p-3">
                    <img
                      src="/images/catalogue/contact/qr-main.jpg"
                      alt="QR WeChat trụ sở chính"
                      className="w-24 h-24 sm:w-28 sm:h-28 mx-auto bg-white p-1 mb-2"
                    />
                    <span className="block text-[11px] text-[#c9d3e8] font-medium leading-tight">
                      {isZh ? "广西万益总所公众号" : "WeChat Trụ sở chính"}
                    </span>
                  </div>

                  <div className="text-center bg-white/5 border border-white/10 p-3">
                    <img
                      src="/images/catalogue/contact/qr-lingchen.jpg"
                      alt="QR WeChat luật sư Ling Chen"
                      className="w-24 h-24 sm:w-28 sm:h-28 mx-auto bg-white p-1 mb-2"
                    />
                    <span className="block text-[11px] text-[#c9d3e8] font-medium leading-tight">
                      {isZh ? "凌晨主任个人微信" : "WeChat LS. Lăng Thần"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Danh sách nghiệp vụ chính */}
              <div className="pt-2">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#b6c0d6]">
                  <li className="flex items-center gap-2">
                    <span className="text-[#f0d28a] font-bold">✓</span>
                    <span>
                      {isZh ? "中资企业出海落地合规" : "Hỗ trợ doanh nghiệp FDI đầu tư"}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#f0d28a] font-bold">✓</span>
                    <span>
                      {isZh ? "公司设立与股权架构设计" : "Thành lập & cấu trúc vốn chủ sở hữu"}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#f0d28a] font-bold">✓</span>
                    <span>
                      {isZh ? "跨境并购与资产重组 (M&A)" : "Mua bán, sáp nhập & tái cấu trúc M&A"}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#f0d28a] font-bold">✓</span>
                    <span>
                      {isZh ? "中越双语法务常年顾问" : "Cố vấn pháp lý song ngữ trọn gói"}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal Dialog Form đặt lịch tư vấn song ngữ */}
      <ConsultationBookingModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        lang={lang}
      />
    </>
  );
}
