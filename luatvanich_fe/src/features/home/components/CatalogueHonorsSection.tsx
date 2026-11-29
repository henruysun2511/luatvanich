"use client";

import React, { useRef } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const HONORS_LIST = [
  { id: "h1", year: "2005", zh: "全国优秀律师事务所", vi: "Xuất sắc toàn quốc", src: "/images/awards/bang-khen-pho-bien-phap-luat-toan-khu.jpeg" },
  { id: "h2", year: "2011", zh: "全国优秀律师事务所", vi: "Xuất sắc toàn quốc", src: "/images/awards/chung-nhan-dang-vien-xuat-sac.jpeg" },
  { id: "h3", year: "2008–10", zh: "广西优秀律师事务所", vi: "Xuất sắc tại Quảng Tây", src: "/images/awards/danh-hieu-luat-su-xuat-sac-sung-ta.jpeg" },
  { id: "h4", year: "2020", zh: "全国文明单位", vi: "Văn minh", src: "/images/awards/bang-khen-bo-tu-phap-trung-quoc.jpeg" },
  { id: "h5", year: "2019", zh: "先进集体", vi: "Dịch vụ pháp luật công", src: "/images/awards/bang-khen-doan-luat-su-quang-tay.jpeg" },
  { id: "h6", year: "2023", zh: "先进集体", vi: "Dịch vụ pháp luật công", src: "/images/awards/bang-khen-dang-bo-quang-tay.jpeg" },
];

export function CatalogueHonorsSection() {
  const wallRef = useRef<HTMLDivElement>(null);

  const handleScroll = (dir: number) => {
    if (wallRef.current) {
      wallRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
    }
  };

  return (
    <section className="sec g" id="nentang">
      <div className="fw">
        <div className="w">
          <ScrollReveal className="hd">
            <div className="ey">
              <b>02</b>Danh hiệu &amp; chứng chỉ 荣誉资质
            </div>
            <h2>Kết nối ASEAN, hỗ trợ đầu tư hai chiều Việt–Trung</h2>
            <p>
              Dịch vụ pháp lý xuyên biên giới hai chiều, dựa trên nền tảng trụ
              sở chính và hệ thống giấy phép đầy đủ.{" "}
              <b>立足东盟前沿 · 赋能中越双向投资</b>
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal className="gp" variant="scaleUp">
          <img
            src="/images/office/tap-the-van-ich.png"
            alt="Tập thể luật sư Vạn Ích Quảng Tây"
          />
          <div className="in">
            <div>
              <small>广西万益律师事务所律师团队</small>
              <h3>Tập thể luật sư Vạn Ích Quảng Tây</h3>
            </div>
            <div className="st">
              <div>
                <b>1996</b>
                <span>Năm thành lập trụ sở chính</span>
              </div>
              <div>
                <b>≈ 300</b>
                <span>Luật sư và nhân sự chuyên môn</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="w">
          <ScrollReveal className="sub">
            <div>
              <h3>Một số danh hiệu của trụ sở chính</h3>
              <small>总所部分荣誉</small>
            </div>
            <div className="ctl">
              <button
                className="ar2"
                onClick={() => handleScroll(-1)}
                aria-label="Trước"
              >
                ←
              </button>
              <button
                className="ar2"
                onClick={() => handleScroll(1)}
                aria-label="Sau"
              >
                →
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="wall" ref={wallRef}>
              {HONORS_LIST.map((item, idx) => (
                <figure key={idx} className="pl" style={{ margin: 0 }}>
                  <span className="y">{item.year}</span>
                  <img
                    src={item.src}
                    alt={`${item.vi} ${item.year}`}
                  />
                  <p>
                    <em>{item.zh}</em>
                    {item.vi} · {item.year}
                  </p>
                </figure>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal
            className="sub"
            style={{ marginTop: "70px", marginBottom: 0 }}
          >
            <div>
              <h3>Đăng ký hoạt động và giấy phép hành nghề</h3>
              <small>执业许可与登记</small>
            </div>
          </ScrollReveal>

          <ScrollReveal className="lic" delay={0.1} style={{ marginTop: "22px" }}>
            <div>
              <i>登</i>
              <span>
                <em>河内分支机构活动登记证</em>
                <b>Giấy đăng ký hoạt động Hà Nội</b>
              </span>
            </div>
            <div>
              <i>证</i>
              <span>
                <em>凌晨律师执业许可证</em>
                <b>Giấy phép hành nghề của luật sư nước ngoài</b>
              </span>
            </div>
            <div>
              <i>许</i>
              <span>
                <em>越南执业许可证（越中双语）</em>
                <b>Giấy phép hành nghề luật sư nước ngoài tại Việt Nam</b>
              </span>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
