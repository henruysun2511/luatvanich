"use client";

import React from "react";
import { useSiteSetting, useSiteLang } from "@/features/site-settings";

interface AboutNameMeaningSectionProps {
  lang?: string;
}

export function AboutNameMeaningSection({ lang: propLang }: AboutNameMeaningSectionProps) {
  const { lang: ctxLang } = useSiteLang();
  const activeLang = propLang || ctxLang;
  const isZh = activeLang === "zh-CN" || activeLang === "zh";
  const ABOUT_NAME_MEANING = useSiteSetting("about_name_meaning");

  return (
    <div className="font-sans text-vanich-ink bg-vanich-paper-warm">
      {/* Ý nghĩa tên gọi và biểu trưng (.nm3) */}
      <section id="ten-goi" className="py-20 lg:py-24">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-end mb-11">
            <div>
              <div className="text-[12px] font-sans font-medium tracking-[3px] uppercase text-vanich-red flex items-center mb-3">
                <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">
                  {ABOUT_NAME_MEANING.eyebrow.hanzi}
                </b>
                {isZh
                  ? ABOUT_NAME_MEANING.eyebrow.zh
                  : ABOUT_NAME_MEANING.eyebrow.vi}
              </div>
              <h2 className="font-royal font-bold text-[40px] sm:text-[48px] text-vanich-navy leading-[1.1] relative after:content-[''] after:block after:w-14 after:h-[3px] after:bg-vanich-red after:mt-4">
                {isZh
                  ? ABOUT_NAME_MEANING.title.zh
                  : ABOUT_NAME_MEANING.title.vi}
              </h2>
            </div>
            <p className="m-0 text-vanich-mute text-[15.5px] leading-relaxed">
              {isZh
                ? ABOUT_NAME_MEANING.subtitle.zh
                : ABOUT_NAME_MEANING.subtitle.vi}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_40px_1fr_40px_1.1fr] gap-2.5 items-stretch">
            <div className="bg-white border border-vanich-line p-[34px_28px] text-center">
              <i className="block font-chinese font-bold text-[90px] leading-none not-italic bg-gradient-to-b from-vanich-navy to-[#3d5fae] bg-clip-text text-transparent select-none">
                {ABOUT_NAME_MEANING.characters[0].hanzi}
              </i>
              <b className="block font-royal font-bold text-[34px] text-vanich-navy my-2">
                {isZh
                  ? ABOUT_NAME_MEANING.characters[0].title.zh
                  : ABOUT_NAME_MEANING.characters[0].title.vi}
              </b>
              <p className="m-0 text-vanich-mute text-[14.5px] leading-relaxed">
                {isZh
                  ? ABOUT_NAME_MEANING.characters[0].desc.zh
                  : ABOUT_NAME_MEANING.characters[0].desc.vi}
              </p>
            </div>

            <div className="grid place-items-center font-royal font-bold text-[40px] text-vanich-red py-2">
              +
            </div>

            <div className="bg-white border border-vanich-line p-[34px_28px] text-center">
              <i className="block font-chinese font-bold text-[90px] leading-none not-italic bg-gradient-to-b from-vanich-navy to-[#3d5fae] bg-clip-text text-transparent select-none">
                {ABOUT_NAME_MEANING.characters[1].hanzi}
              </i>
              <b className="block font-royal font-bold text-[34px] text-vanich-navy my-2">
                {isZh
                  ? ABOUT_NAME_MEANING.characters[1].title.zh
                  : ABOUT_NAME_MEANING.characters[1].title.vi}
              </b>
              <p className="m-0 text-vanich-mute text-[14.5px] leading-relaxed">
                {isZh
                  ? ABOUT_NAME_MEANING.characters[1].desc.zh
                  : ABOUT_NAME_MEANING.characters[1].desc.vi}
              </p>
            </div>

            <div className="grid place-items-center font-royal font-bold text-[40px] text-vanich-red py-2">
              =
            </div>

            <div className="bg-gradient-to-br from-white to-vanich-paper-alt border border-vanich-line border-t-4 border-t-vanich-red p-[34px_28px] text-center flex flex-col justify-center">
              <img
                src={ABOUT_NAME_MEANING.logoCard.src}
                alt={ABOUT_NAME_MEANING.logoCard.alt}
                className="w-[200px] max-w-full mx-auto mt-1.5 mb-3 block"
              />
              <b className="block font-royal font-bold text-[34px] text-vanich-navy my-1.5">
                {isZh
                  ? ABOUT_NAME_MEANING.logoCard.title.zh
                  : ABOUT_NAME_MEANING.logoCard.title.vi}
              </b>
              <p className="m-0 text-vanich-mute text-[14.5px] leading-relaxed">
                {isZh
                  ? ABOUT_NAME_MEANING.logoCard.desc.zh
                  : ABOUT_NAME_MEANING.logoCard.desc.vi}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
