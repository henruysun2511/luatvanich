"use client";

import React, { useState } from "react";
import { OfficeBookingDialog } from "./OfficeBookingDialog";
import { usePublicOffices } from "../../queries/useOfficesQuery";

interface OfficesCtaSectionProps {
  lang: string;
}

export function OfficesCtaSection({ lang }: OfficesCtaSectionProps) {
  const isZh = lang === "zh-CN";
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const { data: offices = [] } = usePublicOffices(lang);

  return (
    <>
      <section className="of-band" id="lienhe-cta">
        <div className="w">
          <div>
            <div className="ey" style={{ color: "var(--gold2)" }}>
              <b>委托</b>
              {isZh ? "法律团队对接" : "Liên hệ luật sư"}
            </div>
            <h2 style={{ marginTop: "12px" }}>
              {isZh ? (
                <>
                  使用中文或越南语与 <i>涉外律师</i> 直接沟通
                </>
              ) : (
                <>
                  Nói chuyện với <i>luật sư</i> bằng tiếng Việt hoặc 中文
                </>
              )}
            </h2>
            <p>
              {isZh
                ? "24个工作小时内快速响应 · 先行评估跨境法律方案 · 明确透明报价"
                : "Phản hồi trong 24 giờ làm việc · Báo phí trước khi nhận vụ việc"}
            </p>
          </div>

          <div className="cta">
            <button
              type="button"
              className="of-btn g"
              onClick={() => setIsBookingOpen(true)}
            >
              {isZh ? "在线预约会面" : "Đặt lịch tư vấn"}
            </button>
            <a className="of-btn ol" href="tel:0338875783">
              {isZh ? "致电 033 887 5783" : "Gọi 033 887 5783"}
            </a>
            <a className="of-btn ol" href="mailto:vanichglobal@gmail.com">
              {isZh ? "发送邮件" : "Gửi email"}
            </a>
          </div>
        </div>
      </section>

      {/* Modal Đặt lịch làm việc tại văn phòng */}
      <OfficeBookingDialog
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        lang={lang}
        availableOffices={offices}
      />
    </>
  );
}
