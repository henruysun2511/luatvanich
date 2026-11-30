"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface Props {
  isZh: boolean;
}

export function AboutMissionSection({ isZh }: Props) {
  return (
    <section className="sec slant ms" id="su-menh">
      <img
        className="bgm"
        src="/images/network/network-exchange.jpg"
        alt=""
        aria-hidden="true"
      />
      <div className="w">
        <ScrollReveal className="ms-h">
          <div className="ey" style={{ color: "var(--gold2)" }}>
            <b>使命</b>
            {isZh ? "使命与愿景" : "Sứ mệnh và tầm nhìn"}
          </div>
          <h2>
            {isZh
              ? "打造中越跨境法治桥梁"
              : "Làm cầu nối pháp lý Việt–Trung"}
          </h2>
          <p>
            {isZh
              ? "决定我们如何遴选案件、指派律师及衡量服务成果的三项核心准则。"
              : "Ba điều định hướng cách văn phòng chọn vụ việc, chọn người phụ trách và đo kết quả."}
          </p>
        </ScrollReveal>

        <div className="stair">
          <ScrollReveal variant="fadeUp" delay={0}>
            <article>
              <i>使命</i>
              <h3>{isZh ? "使命" : "Sứ mệnh"}</h3>
              <p>
                {isZh
                  ? "为中越企业提供坚实的法律护航，助力中资企业合规、安全出海。"
                  : "Đồng hành pháp lý vững chắc cho doanh nghiệp Việt–Trung, giúp doanh nghiệp Trung Quốc vươn ra quốc tế một cách tuân thủ và an toàn."}
              </p>
            </article>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.1}>
            <article>
              <i>愿景</i>
              <h3>{isZh ? "愿景" : "Tầm nhìn"}</h3>
              <p>
                {isZh
                  ? "成为中国与东盟之间值得信赖的跨境法律服务枢纽，以河内为中心服务越南全境客户。"
                  : "Trở thành đầu mối dịch vụ pháp lý xuyên biên giới đáng tin cậy giữa Trung Quốc và ASEAN, lấy Hà Nội làm trung tâm phục vụ khách hàng tại Việt Nam."}
              </p>
            </article>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.2}>
            <article>
              <i>方法</i>
              <h3>{isZh ? "执业方式" : "Cách tiếp cận"}</h3>
              <p>
                {isZh
                  ? "双语双法：中越双语律师直接办案，双向研判两国法律并联合越南本土持证律师协同服务。"
                  : "Song ngữ, song pháp: luật sư làm việc bằng tiếng Việt và tiếng Trung, đối chiếu pháp luật hai nước và phối hợp luật sư có giấy phép hành nghề tại Việt Nam."}
              </p>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
