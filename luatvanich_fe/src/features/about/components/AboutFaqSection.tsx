"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface Props {
  isZh: boolean;
}

const FAQS_VI = [
  {
    q: "Chi nhánh Hà Nội có hoạt động hợp pháp tại Việt Nam không?",
    a: "Chi nhánh được Bộ Tư pháp Việt Nam chấp thuận thành lập, đã hoàn tất thủ tục lưu hồ sơ tại Bộ Tư pháp Trung Quốc, tuân thủ pháp luật Việt Nam và phối hợp với luật sư có giấy phép hành nghề tại Việt Nam. Bản scan giấy tờ có ở mục Danh hiệu và giấy phép trên trang chủ.",
    defaultOpen: true,
  },
  {
    q: "Văn phòng làm việc bằng ngôn ngữ nào?",
    a: "Tiếng Việt và tiếng Trung. Văn bản pháp lý chính thức được soạn bằng cả hai ngôn ngữ.",
  },
  {
    q: "Nam Ninh, Sùng Tả và Hà Nội phối hợp với nhau thế nào?",
    a: "Nam Ninh là đầu mối chính tại Trung Quốc, Sùng Tả kết nối khu vực cửa khẩu, Hà Nội là trung tâm phục vụ khách hàng tại Việt Nam. Ba nơi phối hợp để vừa rà soát tuân thủ ở Trung Quốc vừa làm thủ tục và làm việc với cơ quan nhà nước ở Việt Nam.",
  },
  {
    q: "Văn phòng phục vụ khách hàng ở những khu vực nào?",
    a: "Cả ba miền Việt Nam. Miền Bắc gồm Hà Nội, Bắc Ninh, Cao Bằng, Lạng Sơn, Quảng Ninh, Hải Phòng. Miền Trung gồm Thanh Hóa, Nghệ An, Đà Nẵng. Miền Nam gồm TP. Hồ Chí Minh, Bình Dương, Đồng Nai, Long An.",
  },
  {
    q: "Khách hàng của văn phòng chủ yếu là ai?",
    a: "Chủ yếu là doanh nghiệp Trung Quốc đầu tư, giao thương tại Việt Nam. Văn phòng cũng hỗ trợ tổ chức, doanh nghiệp Việt Nam tại Trung Quốc và các dự án đầu tư hai chiều.",
  },
];

const FAQS_ZH = [
  {
    q: "河内分所在越南的执业是否合法合规？",
    a: "河内分所经越南司法部正式批准设立，并已完成中国司法部备案，严格遵循越南当地法律，联合越南本土持证律师协同提供中越双语法律服务。",
    defaultOpen: true,
  },
  {
    q: "律所的工作语言是什么？",
    a: "中文和越南语。所有正式法律文书均可直接以中越双语出具。",
  },
  {
    q: "南宁、崇左与河内三地如何协同配合？",
    a: "南宁为国内总枢纽，崇左对接沿边口岸，河内为越南服务中心。三地联动实现中国境内合规审查与越南本土审批对接高效同步。",
  },
  {
    q: "律所的服务覆盖越南哪些地区？",
    a: "覆盖越南北、中、南全境：北部含河内、北宁、高平、谅山、广宁、海防；中部含清化、乂安、岘港；南部含胡志明市、平阳、同奈、隆安。",
  },
  {
    q: "律所主要服务哪些客户群体？",
    a: "主要服务赴越投资贸易的中资企业，同时也承接越南企业及机构在华法律业务及双向投资项目。",
  },
];

export function AboutFaqSection({ isZh }: Props) {
  const list = isZh ? FAQS_ZH : FAQS_VI;

  return (
    <section className="sec g" id="hoi-dap">
      <div className="w fqw">
        <ScrollReveal className="fql">
          <div className="ey">
            <b>问答</b>
            {isZh ? "常见问题" : "Hỏi đáp về văn phòng"}
          </div>
          <h2>
            {isZh ? "客户常问的问题" : "Những điều khách hàng hay hỏi"}
          </h2>
          <p>
            {isZh
              ? "未找到您需要的信息？欢迎致电或留言咨询。"
              : "Chưa thấy câu trả lời bạn cần? Gọi hoặc nhắn cho văn phòng để được giải đáp."}
          </p>
          <a className="btn" href="#lienhe-cta">
            {isZh ? "联系办公室" : "Liên hệ văn phòng"}
          </a>
          <span className="qm" aria-hidden="true">
            问
          </span>
        </ScrollReveal>

        <div className="fq">
          {list.map((item, idx) => (
            <details key={idx} open={Boolean(item.defaultOpen)}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
