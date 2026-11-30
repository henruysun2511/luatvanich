"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface Props {
  isZh: boolean;
}

export function AboutWorkflowSection({ isZh }: Props) {
  return (
    <section className="sec" id="cach-lam">
      <div className="w">
        <ScrollReveal className="hd">
          <div>
            <div className="ey">
              <b>流程</b>
              {isZh ? "工作流程" : "Cách chúng tôi làm việc"}
            </div>
            <h2>
              {isZh
                ? "跨境项目的四个推进阶梯"
                : "Bốn bậc thang của một dự án"}
            </h2>
          </div>
          <p>
            {isZh
              ? "每一阶段均配备中越双方主办律师，正式法律文书以双语出具。"
              : "Mỗi giai đoạn có luật sư phụ trách ở cả hai phía, văn bản pháp lý được soạn bằng hai ngôn ngữ."}
          </p>
        </ScrollReveal>

        <div className="steps4">
          <article>
            <span className="n">01</span>
            <i>研</i>
            <h3>{isZh ? "尽职研判" : "Thẩm định"}</h3>
            <p>
              {isZh
                ? "对照中越两国法律，评估ODI备案与越南市场准入条件。"
                : "Đối chiếu pháp luật hai nước, đánh giá điều kiện đầu tư ra nước ngoài (ODI) và tiếp cận thị trường Việt Nam."}
            </p>
          </article>

          <article>
            <span className="n">02</span>
            <i>设</i>
            <h3>{isZh ? "主体设立" : "Thành lập"}</h3>
            <p>
              {isZh
                ? "公司注册、实体办公选址、股权架构设计与合规审批。"
                : "Đăng ký doanh nghiệp, thuê địa điểm hoạt động, cấu trúc vốn và các thủ tục phê duyệt."}
            </p>
          </article>

          <article>
            <span className="n">03</span>
            <i>行</i>
            <h3>{isZh ? "合规运营" : "Vận hành"}</h3>
            <p>
              {isZh
                ? "常年法律顾问、运营合规风控及政府主管机关对接。"
                : "Tư vấn thường xuyên, kiểm soát tuân thủ và rủi ro vận hành, làm việc với cơ quan có thẩm quyền."}
            </p>
          </article>

          <article>
            <span className="n">04</span>
            <i>决</i>
            <h3>{isZh ? "争议解决" : "Giải quyết tranh chấp"}</h3>
            <p>
              {isZh
                ? "处理跨境民商事谈判、商事仲裁或诉讼争议。"
                : "Thương lượng, trọng tài hoặc tố tụng khi phát sinh tranh chấp dân sự, thương mại xuyên biên giới."}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
