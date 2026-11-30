"use client";

import React, { useRef, useEffect } from "react";
import { TICKER_WORDS } from "@/constants";

export function MarqueeTicker() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("ticker-visible");
          } else {
            el.classList.remove("ticker-visible");
          }
        });
      },
      { rootMargin: "0px 0px -5% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const combined = [...TICKER_WORDS, ...TICKER_WORDS, ...TICKER_WORDS];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="ticker-reveal relative z-10 overflow-hidden whitespace-nowrap select-none border-y border-[#c29a45] py-3 bg-gradient-to-r from-[#7c1015] via-[#a3171e] to-[#7c1015] text-white"
    >
      <div className="inline-block animate-marquee font-sans font-semibold text-xs sm:text-sm tracking-[1.5px] uppercase">
        {combined.map((item, idx) => (
          <span key={idx} className="mx-6 sm:mx-8">
            {item.vi}
            <b className="font-bold ml-2 text-[#f0d28a]" style={{ fontFamily: "'Noto Serif SC', serif" }}>
              {item.zh}
            </b>
          </span>
        ))}
      </div>
    </div>
  );
}
