"use client";

import React from "react";
import { useSiteSetting } from "@/features/site-settings";

interface LawyersCtaSectionProps {
  lang: string;
}

export function LawyersCtaSection({ lang }: LawyersCtaSectionProps) {
  const isZh = lang === "zh-CN";
  const SITE_INFO = useSiteSetting("site_info");

  const hotline = SITE_INFO.contact.hanoiHotlines[0];
  const email = SITE_INFO.contact.email;
  const address = SITE_INFO.contact.addressHanoi;

  return (
    <section
      className="bg-[radial-gradient(700px_400px_at_90%_0,rgba(194,154,69,0.2),transparent_60%),linear-gradient(135deg,#071530,#102a58)] text-white border-t-4 border-vanich-red py-16 relative overflow-hidden scroll-mt-24"
      id="lienhe-cta"
    >
      <div
        className="absolute -left-[30px] -bottom-[150px] font-chinese font-bold text-[360px] sm:text-[520px] leading-none text-transparent select-none pointer-events-none"
        style={{ WebkitTextStroke: "1px rgba(194,154,69,0.18)" }}
        aria-hidden="true"
      >
        律
      </div>

      <div className="max-w-[1180px] mx-auto px-6 sm:px-10 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div>
          <div className="text-[12px] font-sans font-medium tracking-[3px] uppercase text-vanich-gold-light flex items-center mb-3">
            <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">委托</b>
            {isZh ? "法律咨询委托" : "Liên hệ luật sư"}
          </div>
          <h2 className="font-royal font-bold text-3xl sm:text-[46px] text-white leading-tight">
            {isZh ? (
              <>使用越南语或中文与 <i className="text-vanich-gold-light not-italic font-normal">专业律师</i> 直接对话</>
            ) : (
              <>Nói chuyện với <i className="text-vanich-gold-light not-italic font-normal">luật sư</i> bằng tiếng Việt hoặc 中文</>
            )}
          </h2>
          <p className="text-vanich-mute-ice text-sm sm:text-base font-sans mt-2 m-0">
            {isZh
              ? "24个工作小时内迅速答复 · 正式接受委托前以书面形式核算报价"
              : "Phản hồi trong 24 giờ làm việc · Báo phí trước khi nhận vụ việc"}
          </p>
          <p className="text-vanich-mute-ice-soft text-xs sm:text-sm font-sans mt-2 m-0">
            <span className="text-vanich-gold-light font-semibold">
              {isZh ? "地址：" : "Địa chỉ: "}
            </span>
            {isZh ? address.zh : address.vi}
          </p>
        </div>

        <div className="flex gap-3.5 flex-wrap shrink-0">
          <a
            href={hotline.href}
            className="inline-flex items-center gap-2.5 bg-gradient-to-b from-vanich-gold-light to-vanich-gold text-vanich-navy-deep font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-none hover:brightness-110 transition-all"
          >
            {isZh ? `致电 ${hotline.label}` : `Gọi ${hotline.label}`}
          </a>
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2.5 bg-transparent text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10 transition-all"
          >
            {isZh ? "发送邮件" : "Gửi email"}
          </a>
        </div>
      </div>
    </section>
  );
}
