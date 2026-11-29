"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const ADVANTAGES_LIST = [
  {
    zh: "双支点联动优势",
    vi: "Phối hợp giữa các đầu mối",
    desc: "Nam Ninh, nơi tổ chức thường trực Hội chợ Trung Quốc–ASEAN, phối hợp với chi nhánh Sùng Tả tại cửa khẩu và văn phòng Hà Nội để đồng thời rà soát tuân thủ tại Trung Quốc, thực hiện thủ tục phê duyệt và làm việc với cơ quan nhà nước tại Việt Nam.",
  },
  {
    zh: "双法域闭环研判",
    vi: "Tư vấn theo pháp luật hai nước",
    desc: "Đối chiếu quy định của Trung Quốc và Việt Nam để tư vấn thủ tục đầu tư ra nước ngoài (ODI), điều kiện tiếp cận thị trường, chuyển vốn góp qua biên giới và quy tắc xuất xứ RCEP.",
  },
  {
    zh: "实体赛道深度深耕",
    vi: "Am hiểu các ngành trọng điểm",
    desc: "Tập trung vào công trình hạ tầng, phát triển đất đai, khai khoáng, sản xuất vật liệu xây dựng, thương mại nông sản và khu hạ tầng tính toán AI. Đội ngũ am hiểu tập quán kinh doanh và chính sách ngành tại Việt Nam.",
  },
  {
    zh: "中越双语全周期服务",
    vi: "Hỗ trợ song ngữ trong suốt quá trình",
    desc: "Luật sư sử dụng tiếng Việt và tiếng Trung hỗ trợ từ đàm phán, thành lập và triển khai hoạt động đến kiểm soát rủi ro hằng ngày, xử lý tranh chấp và soạn văn bản pháp lý chính thức bằng hai ngôn ngữ.",
  },
  {
    zh: "前置式风险防控",
    vi: "Nhận diện rủi ro từ sớm",
    desc: "Phối hợp với cơ quan có thẩm quyền, khu công nghiệp và tổ chức trọng tài tại Việt Nam để sớm nhận diện rủi ro về đầu tư, thuế và xuất xứ, giúp doanh nghiệp tránh sai sót và hạn chế chi phí phát sinh.",
  },
];

export function CatalogueAdvantagesSection() {
  return (
    <section className="sec dk" id="uuthe">
      <div className="w">
        <ScrollReveal className="hd">
          <div className="ey">
            <b>04</b>Lợi thế 核心优势
          </div>
          <h2>
            Năm lợi thế giúp doanh nghiệp giảm rủi ro và chi phí khi đầu tư vào
            Việt Nam
          </h2>
          <p>五大核心优势，降低出海试错成本</p>
        </ScrollReveal>

        <div className="adv" id="adv">
          {ADVANTAGES_LIST.map((item, idx) => (
            <ScrollReveal
              key={idx}
              className="av"
              variant={idx % 2 === 0 ? "fadeLeft" : "fadeRight"}
              amount={0.2}
              duration={0.65}
            >
              <div className="no" aria-hidden="true">
                0{idx + 1}
              </div>
              <div className="tx">
                <em>{item.zh}</em>
                <h3>{item.vi}</h3>
                <p>{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
