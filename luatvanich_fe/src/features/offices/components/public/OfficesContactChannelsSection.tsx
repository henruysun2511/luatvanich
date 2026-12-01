"use client";

import React from "react";

interface OfficesContactChannelsSectionProps {
  lang: string;
}

export function OfficesContactChannelsSection({
  lang,
}: OfficesContactChannelsSectionProps) {
  const isZh = lang === "zh-CN";

  const channels = [
    {
      char: "时",
      title: isZh ? "工作时间" : "Giờ làm việc",
      line1: isZh ? "周一至周五 08:30 – 17:30" : "Thứ Hai – Thứ Sáu",
      line2: isZh ? "周末支持跨境要案预约" : "08:30 – 17:30 (Hỗ trợ ngoài giờ)",
    },
    {
      char: "话",
      title: isZh ? "咨询热线" : "Điện thoại",
      line1: "033 887 5783 · 037 504 2370",
      line2: isZh ? "越南语 / 中文双语直通" : "Hỗ trợ tiếng Việt & 中文",
    },
    {
      char: "微",
      title: "WeChat",
      line1: "ID: Lc1376865101",
      line2: isZh ? "律师团队即时响应" : "Phản hồi trong 2 giờ làm việc",
    },
    {
      char: "邮",
      title: "Email",
      line1: "vanichglobal@gmail.com",
      line2: isZh ? "承接涉外案卷与尽调材料" : "Gửi tài liệu vụ việc trước buổi hẹn",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-[#e6decb] relative">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        {/* Tiêu đề nhóm */}
        <div className="max-w-2xl mb-12 sm:mb-14">
          <div className="text-[12px] font-sans font-semibold tracking-[3px] uppercase text-vanich-red-rust flex items-center mb-2">
            <b className="font-chinese font-bold text-base tracking-[3px] mr-2">联系</b>
            {isZh ? "多维联络中枢" : "Kênh trao đổi chính thức"}
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-vanich-navy">
            {isZh ? "工作时间与咨询通道" : "Giờ làm việc và kênh kết nối"}
          </h2>
          <p className="font-sans text-sm sm:text-base text-vanich-charcoal-muted mt-2 leading-relaxed">
            {isZh
              ? "您可以亲临各实体办公室、致电或通过微信联络。建议提前预约以便主办律师调配涉外案卷。"
              : "Bạn có thể đến trực tiếp, gọi điện hoặc trao đổi qua WeChat. Nên đặt lịch trước để luật sư chuẩn bị hồ sơ."}
          </p>
        </div>

        {/* Lưới 4 ô 時 話 微 郵 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {channels.map((ch, idx) => (
            <div
              key={idx}
              className="bg-[#faf7f0] border border-[#e6decb] border-t-[3px] border-t-[#c29a45] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group"
            >
              <div className="font-chinese font-bold text-4xl sm:text-5xl text-vanich-red-rust group-hover:scale-110 transition-transform origin-left mb-3">
                {ch.char}
              </div>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-vanich-navy mb-2">
                {ch.title}
              </h3>
              <p className="font-sans font-medium text-xs sm:text-[13.5px] text-vanich-charcoal leading-snug mb-1">
                {ch.line1}
              </p>
              <p className="font-sans text-xs text-vanich-charcoal-muted leading-relaxed">
                {ch.line2}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
