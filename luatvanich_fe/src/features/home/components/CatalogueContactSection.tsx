"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { ConsultationBookingModal } from "./ConsultationBookingModal";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { CONTACT_SECTION_DATA } from "@/constants";

export function CatalogueContactSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const params = useParams();
  const lang = (params?.lang as string) || "vi";

  return (
    <section className="sec dk ct" id="lienhe">
      <div className="w">
        <ScrollReveal className="poster" variant="scaleUp">
          <img
            src={CONTACT_SECTION_DATA.poster.src}
            alt={CONTACT_SECTION_DATA.poster.alt}
          />
          <div className="pt2">
            <span className="seal">{CONTACT_SECTION_DATA.poster.seal}</span>
            <b>
              {CONTACT_SECTION_DATA.poster.zhLines[0]}
              <br />
              {CONTACT_SECTION_DATA.poster.zhLines[1]}
            </b>
            <p>
              {CONTACT_SECTION_DATA.poster.viLines.map((line, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <br />}
                  {line}
                </React.Fragment>
              ))}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="ey">
            <b>{CONTACT_SECTION_DATA.eyebrowNum}</b>
            {CONTACT_SECTION_DATA.eyebrowText}
          </div>
          <h2>
            {CONTACT_SECTION_DATA.headingPrefix}
            <i>{CONTACT_SECTION_DATA.headingItalic}</i>
          </h2>
          <p className="zh">{CONTACT_SECTION_DATA.headingZh}</p>

          <div className="cg">
            <div>
              <b>{CONTACT_SECTION_DATA.hanoiOfficeTitle}</b>
              {CONTACT_SECTION_DATA.hanoiAddressVi}
              <br />
              <em>{CONTACT_SECTION_DATA.hanoiAddressZh}</em>
            </div>
            <div>
              <span className="big2">
                {CONTACT_SECTION_DATA.phones.map((phone, idx) => (
                  <React.Fragment key={phone}>
                    {idx > 0 && <br />}
                    {phone}
                  </React.Fragment>
                ))}
              </span>
              {CONTACT_SECTION_DATA.email}
              <br />
              {CONTACT_SECTION_DATA.fanpage}
            </div>
          </div>

          <div className="cc">
            <div>
              <h3>{CONTACT_SECTION_DATA.director.nameTitle}</h3>
              <div style={{ color: "#b6c0d6" }}>
                {CONTACT_SECTION_DATA.director.role}
              </div>
              <div
                className="big2"
                style={{
                  fontSize: "26px",
                  marginTop: "10px",
                  color: "var(--gold2)",
                  fontFamily: "var(--d)",
                  fontWeight: 700,
                }}
              >
                {CONTACT_SECTION_DATA.director.phone}
              </div>
              <div style={{ color: "#dbe3f5", fontSize: "14px" }}>
                {CONTACT_SECTION_DATA.director.wechatLine}
                <br />
                {CONTACT_SECTION_DATA.director.email}
              </div>

              <div className="qr">
                {CONTACT_SECTION_DATA.qrCodes.map((qr) => (
                  <figure key={qr.src}>
                    <img src={qr.src} alt={qr.alt} />
                    {qr.caption}
                  </figure>
                ))}
              </div>
            </div>

            <div>
              <ul>
                {CONTACT_SECTION_DATA.serviceBullets.map((item, idx) => (
                  <li key={idx}>
                    {item.vi}
                    <em>{item.zh}</em>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Nút Liên hệ tư vấn mở form */}
          <div style={{ marginTop: "32px" }}>
            <button
              type="button"
              className="btn"
              onClick={() => setIsModalOpen(true)}
              style={{ cursor: "pointer", border: 0 }}
            >
              {CONTACT_SECTION_DATA.ctaButton.vi} →
            </button>
          </div>
        </ScrollReveal>
      </div>

      <ConsultationBookingModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        lang={lang}
      />
    </section>
  );
}
