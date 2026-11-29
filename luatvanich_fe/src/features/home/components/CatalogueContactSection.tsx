"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { ConsultationBookingModal } from "./ConsultationBookingModal";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function CatalogueContactSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const params = useParams();
  const lang = (params?.lang as string) || "vi";

  return (
    <section className="sec dk ct" id="lienhe">
      <div className="w">
        <ScrollReveal className="poster" variant="scaleUp">
          <img
            src="/images/catalogue/contact/contact-poster.jpg"
            alt="Liên hệ Vạn Ích"
          />
          <div className="pt2">
            <span className="seal">万</span>
            <b>
              连接中越
              <br />
              助力中资出海
            </b>
            <p>
              KẾT NỐI VIỆT–TRUNG
              <br />
              HỖ TRỢ DOANH NGHIỆP TRUNG QUỐC
              <br />
              VƯƠN RA QUỐC TẾ
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="ey">
            <b>07</b>Liên hệ 联系我们
          </div>
          <h2>
            Kết nối Việt–Trung,{" "}
            <i>hỗ trợ doanh nghiệp Trung Quốc vươn ra quốc tế</i>
          </h2>
          <p className="zh">连接中越，助力中资出海</p>

          <div className="cg">
            <div>
              <b>Văn phòng Hà Nội · 河内</b>
              Số 17 đường số 23, KĐT Thành phố Giao Lưu, phường Đông Ngạc, Hà
              Nội.
              <br />
              <em>越南河内市 Đông Ngạc 坊，交流城都市区23号路17号</em>
            </div>
            <div>
              <span className="big2">
                033 8875783
                <br />
                0375042370
              </span>
              vanichglobal@gmail.com
              <br />
              Fanpage: Văn phòng Luật Vạn Ích Hà Nội
            </div>
          </div>

          <div className="cc">
            <div>
              <h3>Ling Chen · 凌晨</h3>
              <div style={{ color: "#b6c0d6" }}>Trưởng chi nhánh Hà Nội</div>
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
                +86 137 6865 5101
              </div>
              <div style={{ color: "#dbe3f5", fontSize: "14px" }}>
                WeChat ID Lc1376865101
                <br />
                lingchen@wanyimail.com
              </div>

              <div className="qr">
                <figure>
                  <img
                    src="/images/catalogue/contact/qr-main.jpg"
                    alt="QR WeChat trụ sở chính"
                  />
                  WeChat trụ sở chính
                </figure>
                <figure>
                  <img
                    src="/images/catalogue/contact/qr-lingchen.jpg"
                    alt="QR WeChat luật sư Ling Chen"
                  />
                  WeChat của luật sư Ling Chen
                </figure>
              </div>
            </div>

            <div>
              <ul>
                <li>
                  Hỗ trợ doanh nghiệp đầu tư và triển khai hoạt động tại nước
                  ngoài<em>企业出海落地</em>
                </li>
                <li>
                  Thành lập doanh nghiệp và thiết kế cấu trúc vốn chủ sở hữu
                  <em>公司设立与股权架构设计</em>
                </li>
                <li>
                  Mua bán, sáp nhập và tái cấu trúc doanh nghiệp (M&amp;A)
                  <em>企业并购重组</em>
                </li>
                <li>
                  Trí tuệ nhân tạo (AI), năng lượng mới<em>AI、新能源</em>
                </li>
                <li>
                  Bất động sản, cơ sở hạ tầng, vật liệu xây dựng, khai khoáng,
                  nông nghiệp<em>地产、基建、建材、矿业、农业</em>
                </li>
                <li>
                  Giải quyết các vụ việc dân sự, thương mại và hình sự xuyên biên
                  giới<em>跨境民商事、刑事案件处理</em>
                </li>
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
              Liên hệ tư vấn →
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
