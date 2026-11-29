"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function CatalogueServicesSection() {
  return (
    <section className="sec" id="dichvu">
      <div className="w">
        <ScrollReveal className="hd">
          <div className="ey">
            <b>05</b>Dịch vụ 业务版图
          </div>
          <h2>Dịch vụ pháp lý trọn gói</h2>
          <p>
            Dịch vụ pháp lý xuyên biên giới trọn gói cho các hoạt động liên quan
            đến Việt Nam. <b>全链条业务版图</b>
          </p>
        </ScrollReveal>

        <ScrollReveal className="bn" delay={0.08}>
          <figure>
            <span className="k">01</span>
            <img
              src="/images/catalogue/services/service-1.jpg"
              alt="Đầu tư và M&A"
            />
            <figcaption>
              <small>投资并购</small>Đầu tư và M&amp;A
            </figcaption>
          </figure>
          <figure>
            <span className="k">02</span>
            <img
              src="/images/catalogue/services/service-2.jpg"
              alt="Cố vấn và tuân thủ"
            />
            <figcaption>
              <small>法律顾问与合规</small>Cố vấn và tuân thủ
            </figcaption>
          </figure>
          <figure>
            <span className="k">03</span>
            <img
              src="/images/catalogue/services/service-3.jpg"
              alt="Hỗ trợ doanh nghiệp"
            />
            <figcaption>
              <small>商事配套</small>Hỗ trợ doanh nghiệp
            </figcaption>
          </figure>
          <figure>
            <span className="k">04</span>
            <img
              src="/images/catalogue/services/service-4.jpg"
              alt="Giải quyết tranh chấp"
            />
            <figcaption>
              <small>争议解决</small>Giải quyết tranh chấp
            </figcaption>
          </figure>
        </ScrollReveal>

        <ScrollReveal className="sc" delay={0.12}>
          <div>
            <div className="ld">
              Văn phòng cung cấp dịch vụ pháp lý xuyên biên giới trọn gói cho
              các hoạt động liên quan đến Việt Nam.
            </div>
            <div className="five">
              <div>
                <b>01</b>Hạ tầng tính toán AI
              </div>
              <div>
                <b>02</b>Xây dựng hạ tầng
              </div>
              <div>
                <b>03</b>Phát triển bất động sản
              </div>
              <div>
                <b>04</b>Tài nguyên khoáng sản
              </div>
              <div>
                <b>05</b>Nông nghiệp hiện đại
              </div>
            </div>
            <p style={{ marginTop: "22px" }}>
              Năm lĩnh vực trọng điểm: hạ tầng tính toán AI, xây dựng hạ tầng,
              phát triển bất động sản, tài nguyên khoáng sản và nông nghiệp
              hiện đại.
            </p>
          </div>

          <div>
            <p>
              Văn phòng tư vấn đầu tư và mua bán, sáp nhập (M&amp;A) xuyên biên
              giới, thẩm định pháp lý và đàm phán triển khai dự án, tư vấn pháp
              lý thường xuyên, xử lý tranh chấp dân sự, thương mại và các vụ
              việc hình sự xuyên biên giới. Văn phòng còn hỗ trợ thủ tục đầu tư
              ra nước ngoài (ODI), đăng ký doanh nghiệp tại Việt Nam, thuê địa
              điểm hoạt động, thực hiện thủ tục đăng ký kinh doanh, đăng ký và
              chuyển nhượng nhãn hiệu, rà soát hồ sơ hằng năm và kiểm toán doanh
              nghiệp ở nước ngoài, mở tài khoản ngân hàng và tài khoản điện tử.
            </p>
            <p>
              Với mạng lưới Vạn Ích và đội ngũ sử dụng tiếng Việt, tiếng Trung,
              có hai giấy phép hành nghề, văn phòng xây dựng giải pháp phù hợp
              với nhu cầu của từng khách hàng và thực tiễn tại Việt Nam, góp
              phần hỗ trợ hoạt động đầu tư hai chiều Việt–Trung lâu dài và ổn
              định.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
