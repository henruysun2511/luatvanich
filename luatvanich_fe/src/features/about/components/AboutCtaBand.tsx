"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface Props {
  isZh: boolean;
}

export function AboutCtaBand({ isZh }: Props) {
  return (
    <section className="band" id="lienhe-cta">
      <ScrollReveal className="w">
        <div>
          <div className="ey" style={{ color: "var(--gold2)" }}>
            <b>委托</b>
            {isZh ? "法律委托" : "Liên hệ luật sư"}
          </div>
          <h2 style={{ marginTop: "12px" }}>
            {isZh ? (
              <>
                与<i>双语律师</i>直接沟通（中文 / Tiếng Việt）
              </>
            ) : (
              <>
                Nói chuyện với <i>luật sư</i> bằng tiếng Việt hoặc 中文
              </>
            )}
          </h2>
          <p>
            {isZh
              ? "24个工作小时内回复 · 受理前明确书面报价"
              : "Phản hồi trong 24 giờ làm việc · Báo phí trước khi nhận vụ việc"}
          </p>
        </div>

        <div className="cta">
          <a className="btn g" href="tel:0338875783">
            {isZh ? "致电 033 8875783" : "Gọi 033 8875783"}
          </a>
          <a className="btn ol" href="mailto:vanichglobal@gmail.com">
            {isZh ? "发送邮件" : "Gửi email"}
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}
