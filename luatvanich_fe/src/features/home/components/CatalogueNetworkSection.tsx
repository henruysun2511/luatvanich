"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function CatalogueNetworkSection() {
  return (
    <section className="sec g" id="mangluoi">
      <div className="w">
        <ScrollReveal className="hd">
          <div className="ey">
            <b>06</b>Mạng lưới 跨境服务网络
          </div>
          <h2>Mạng lưới dịch vụ từ Quảng Tây đến ba miền Việt Nam</h2>
          <p>全域跨境服务网络｜国内枢纽联动越南全境重点省市</p>
        </ScrollReveal>

        <div className="nw">
          <ScrollReveal variant="fadeLeft">
            <svg
              className="map"
              viewBox="0 0 640 400"
              role="img"
              aria-label="Sơ đồ Nam Ninh, Sùng Tả, Hà Nội và ba miền Việt Nam"
            >
            <g fill="none" stroke="#c29a45" strokeWidth="1.8" className="dash">
              <path d="M70 200H230" />
              <path d="M230 200H390" />
              <path d="M390 200Q470 200 520 70" />
              <path d="M390 200H520" />
              <path d="M390 200Q470 200 520 330" />
            </g>
            <g fill="#c29a45">
              <circle className="pu" cx="390" cy="200" r="6" />
              <circle className="pu" cx="230" cy="200" r="6" />
            </g>
            <g fill="#f0d28a" stroke="#06122b" strokeWidth="3">
              <circle cx="70" cy="200" r="9" />
              <circle cx="230" cy="200" r="9" />
              <circle cx="390" cy="200" r="11" />
              <circle cx="520" cy="70" r="8" />
              <circle cx="520" cy="200" r="8" />
              <circle cx="520" cy="330" r="8" />
            </g>
            <text x="40" y="170">
              Nam Ninh
            </text>
            <text className="z" x="40" y="236">
              南宁
            </text>
            <text className="s" x="40" y="254">
              Đầu mối chính
            </text>
            <text x="190" y="170">
              Sùng Tả
            </text>
            <text className="z" x="190" y="236">
              崇左
            </text>
            <text className="s" x="190" y="254">
              Cửa khẩu
            </text>
            <text x="346" y="166">
              Hà Nội
            </text>
            <text className="z" x="350" y="240">
              河内
            </text>
            <text className="s" x="350" y="258">
              Trung tâm Việt Nam
            </text>
            <text x="540" y="62">
              Miền Bắc
            </text>
            <text className="z" x="540" y="82">
              越南北部
            </text>
            <text x="540" y="192">
              Miền Trung
            </text>
            <text className="z" x="540" y="212">
              越南中部
            </text>
            <text x="540" y="322">
              Miền Nam
            </text>
            <text className="z" x="540" y="342">
              越南南部
            </text>
            </svg>
          </ScrollReveal>

          <ScrollReveal className="evt" variant="fadeRight" delay={0.1}>
            <img
              src="/images/catalogue/network/network-exchange.jpg"
              alt="Hoạt động giao lưu Việt–Trung"
            />
            <div className="cap">
              <small>中越交流活动</small>
              Hoạt động giao lưu Việt–Trung
            </div>
          </ScrollReveal>
        </div>

        <p className="note" style={{ marginTop: "50px" }}>
          Nam Ninh là đầu mối chính tại Trung Quốc, Sùng Tả kết nối khu vực cửa
          khẩu, còn Hà Nội là trung tâm phục vụ khách hàng tại Việt Nam.
        </p>

        <ScrollReveal className="rgn" style={{ marginTop: "36px" }}>
          <div>
            <em>越南北部</em>
            <b>Miền Bắc</b>
            <div className="c">
              <span>Hà Nội</span>
              <span>Bắc Ninh</span>
              <span>Cao Bằng</span>
              <span>Lạng Sơn</span>
              <span>Quảng Ninh</span>
              <span>Hải Phòng</span>
            </div>
          </div>
          <div>
            <em>越南中部</em>
            <b>Miền Trung</b>
            <div className="c">
              <span>Thanh Hóa</span>
              <span>Nghệ An</span>
              <span>Đà Nẵng</span>
            </div>
          </div>
          <div>
            <em>越南南部</em>
            <b>Miền Nam</b>
            <div className="c">
              <span>TP. Hồ Chí Minh</span>
              <span>Bình Dương</span>
              <span>Đồng Nai</span>
              <span>Long An</span>
            </div>
          </div>
        </ScrollReveal>

        <p className="note">
          Đội ngũ Việt–Trung phối hợp hỗ trợ các dự án thuộc nhiều ngành, từ
          Trung Quốc đến các vùng công nghiệp trọng điểm ở cả ba miền Việt Nam.
        </p>
      </div>
    </section>
  );
}
