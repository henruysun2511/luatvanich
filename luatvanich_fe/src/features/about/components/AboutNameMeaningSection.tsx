"use client";

import React from "react";

interface AboutNameMeaningSectionProps {
  lang: string;
}

export function AboutNameMeaningSection({ lang }: AboutNameMeaningSectionProps) {
  const isZh = lang === "zh-CN";

  return (
    <div className="font-sans text-[#0f1b33] bg-[#fffdf8]">
      {/* Ý nghĩa tên gọi và biểu trưng (.nm3) */}
      <section id="ten-goi" className="py-20 lg:py-24">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-end mb-11">
            <div>
              <div className="text-[12px] font-sans font-medium tracking-[3px] uppercase text-[#a3171e] flex items-center mb-3">
                <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">
                  名称
                </b>
                {isZh ? "名称与标识" : "Tên gọi và biểu trưng"}
              </div>
              <h2 className="font-royal font-bold text-[40px] sm:text-[48px] text-[#0b1d3f] leading-[1.1] relative after:content-[''] after:block after:w-14 after:h-[3px] after:bg-[#a3171e] after:mt-4">
                {isZh ? "万益，万事皆有益" : "Vạn Ích, muôn điều có lợi"}
              </h2>
            </div>
            <p className="m-0 text-[#5b6174] text-[15.5px] leading-relaxed">
              {isZh
                ? "“万益”也是对执业目标的提醒：每一宗案件都必须为合作各方带来切实利益。"
                : "Tên gọi cũng là lời nhắc về mục tiêu: mỗi vụ việc phải mang lại lợi ích thực cho các bên hợp tác."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_40px_1fr_40px_1.1fr] gap-2.5 items-stretch">
            <div className="bg-white border border-[#e7dcc3] p-[34px_28px] text-center">
              <i className="block font-chinese font-bold text-[90px] leading-none not-italic bg-gradient-to-b from-[#0b1d3f] to-[#3d5fae] bg-clip-text text-transparent select-none">
                万
              </i>
              <b className="block font-royal font-bold text-[34px] text-[#0b1d3f] my-2">
                {isZh ? "万" : "Vạn"}
              </b>
              <p className="m-0 text-[#5b6174] text-[14.5px] leading-relaxed">
                {isZh
                  ? "一万，即包罗万象：众多行业、多种交易形态、众多合作伙伴。"
                  : "Mười nghìn, nghĩa là rất nhiều: nhiều ngành, nhiều dạng giao dịch, nhiều đối tác."}
              </p>
            </div>

            <div className="grid place-items-center font-royal font-bold text-[40px] text-[#a3171e] py-2">
              +
            </div>

            <div className="bg-white border border-[#e7dcc3] p-[34px_28px] text-center">
              <i className="block font-chinese font-bold text-[90px] leading-none not-italic bg-gradient-to-b from-[#0b1d3f] to-[#3d5fae] bg-clip-text text-transparent select-none">
                益
              </i>
              <b className="block font-royal font-bold text-[34px] text-[#0b1d3f] my-2">
                {isZh ? "益" : "Ích"}
              </b>
              <p className="m-0 text-[#5b6174] text-[14.5px] leading-relaxed">
                {isZh
                  ? "利益。一切法律咨询的目标都是为客户创造合法且可持续的利益。"
                  : "Lợi ích. Mục tiêu của mọi tư vấn là lợi ích hợp pháp và bền vững cho khách hàng."}
              </p>
            </div>

            <div className="grid place-items-center font-royal font-bold text-[40px] text-[#a3171e] py-2">
              =
            </div>

            <div className="bg-gradient-to-br from-white to-[#fffaf0] border border-[#e7dcc3] border-t-4 border-t-[#a3171e] p-[34px_28px] text-center flex flex-col justify-center">
              <img
                src="/images/brand/logo-wanyi-full.png"
                alt="Biểu trưng Guangxi Wan Yi Law Firm"
                className="w-[200px] max-w-full mx-auto mt-1.5 mb-3 block"
              />
              <b className="block font-royal font-bold text-[34px] text-[#0b1d3f] my-1.5">
                {isZh ? "标识" : "Biểu trưng"}
              </b>
              <p className="m-0 text-[#5b6174] text-[14.5px] leading-relaxed">
                {isZh
                  ? "标识中的字母 W 即“万益（Wan Yi）”的首字母。"
                  : "Chữ W trong biểu trưng là chữ cái đầu của Wan Yi (万益)."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
