"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface Props {
  isZh: boolean;
}

type OrgKey = "hq" | "st" | "hn" | "lt" | "lv" | "dn";

const ORG_DATA_VI: Record<OrgKey, [string, string, string, string[]]> = {
  hq: [
    "Trụ sở chính",
    "Trụ sở chính Nam Ninh",
    "Văn phòng Luật sư Vạn Ích Quảng Tây thành lập năm 1996, đặt tại Tầng 27, Tòa nhà Cửu Châu Quốc Tế, Nam Ninh, Quảng Tây. Khoảng 300 luật sư và nhân sự chuyên môn.",
    [
      "Ling Bin giữ vai trò Giám đốc trụ sở chính, Bí thư Đảng ủy.",
      "Nam Ninh là đầu mối chính của mạng lưới tại Trung Quốc.",
    ],
  ],
  st: [
    "Cửa khẩu",
    "Chi nhánh Sùng Tả",
    "Điểm kết nối khu vực cửa khẩu giữa Quảng Tây và Việt Nam.",
    [
      "Ling Chen đồng thời là Giám đốc điều hành Chi nhánh Sùng Tả.",
      "Phối hợp với văn phòng Hà Nội trong các dự án xuyên biên giới.",
    ],
  ],
  hn: [
    "Việt Nam",
    "Văn phòng Hà Nội",
    "Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội, đầu mối dịch vụ pháp lý xuyên biên giới của Vạn Ích tại ASEAN và là trung tâm phục vụ khách hàng tại Việt Nam.",
    [
      "Trưởng chi nhánh: Ling Chen (凌晨).",
      "Địa chỉ: Số 17 đường số 23, KĐT Thành phố Giao Lưu, phường Đông Ngạc, Hà Nội.",
    ],
  ],
  lt: [
    "Đội ngũ",
    "Luật sư phía Trung Quốc",
    "Nhóm luật sư và chuyên gia học thuật phụ trách hồ sơ Trung – Việt.",
    [
      "Ling Bin, Wu Guanghong",
      "Jiang Nvzhen, Liu Ai",
      "Qin Kaiyi, Huang Changjun",
    ],
  ],
  lv: [
    "Đội ngũ",
    "Luật sư phía Việt Nam",
    "Luật sư Việt Nam có giấy phép hành nghề, thành thạo tiếng Trung, phối hợp trực tiếp với luật sư phía Trung Quốc.",
    ["Lê Chí Trinh, Trần Anh Tú", "Trần Thị Hằng, Hoàng Thương Hà"],
  ],
  dn: [
    "Đội ngũ",
    "Bộ phận đối ngoại",
    "Đầu mối làm việc với các bộ, ngành và cơ quan quản lý nhà nước tại Việt Nam.",
    ["Dương Huyền, Trưởng bộ phận", "Trần Trà My, Phó trưởng bộ phận"],
  ],
};

const ORG_DATA_ZH: Record<OrgKey, [string, string, string, string[]]> = {
  hq: [
    "总所",
    "南宁总所",
    "广西万益律师事务所成立于1996年，位于广西南宁九洲国际大厦27层，现有约300名律师及专业人员。",
    [
      "凌斌担任总所主任、党委书记。",
      "南宁是万益在华服务网络的核心总枢纽。",
    ],
  ],
  st: [
    "口岸支点",
    "崇左分所",
    "连接广西沿边口岸与越南的跨境服务支点。",
    [
      "凌晨同时担任崇左分所执行主任。",
      "与河内办公室高效联动处理跨境项目。",
    ],
  ],
  hn: [
    "越南中心",
    "河内办公室",
    "广西万益（河内）律师事务所，万益布局东盟的核心跨境法律服务平台，服务越南全境客户。",
    [
      "河内分所主任：凌晨（Ling Chen）。",
      "地址：越南河内市 Đông Ngạc 坊交流城都市区23号路17号。",
    ],
  ],
  lt: [
    "团队",
    "中方律师团队",
    "负责中越跨境案件及合规审查的律师与专家团队。",
    ["凌斌、伍光红", "蒋女贞、柳爱", "覃恺逸、黄嫦君"],
  ],
  lv: [
    "团队",
    "越方合作律师",
    "精通中文的越南本土持证律师，与中方律师紧密协作。",
    ["黎志贞、陈英秀", "陈氏恒、黄商河"],
  ],
  dn: [
    "团队",
    "对外联络部",
    "负责对接越南各部委及各级主管机关。",
    ["杨玄（部长）", "陈茶媚（副部长）"],
  ],
};

export function AboutOrgSection({ isZh }: Props) {
  const [selected, setSelected] = useState<OrgKey>("hn");
  const current = (isZh ? ORG_DATA_ZH : ORG_DATA_VI)[selected];

  return (
    <section className="sec g" id="co-cau">
      <div className="w">
        <ScrollReveal className="hd">
          <div>
            <div className="ey">
              <b>架构</b>
              {isZh ? "组织架构" : "Cơ cấu tổ chức"}
            </div>
            <h2>
              {isZh ? "三大枢纽，一支团队" : "Ba đầu mối, một đội ngũ"}
            </h2>
          </div>
          <p>
            {isZh
              ? "南宁为中国总枢纽，崇左联动沿边口岸，河内服务越南客户。点击各节点查看详情。"
              : "Nam Ninh là đầu mối chính tại Trung Quốc, Sùng Tả kết nối khu vực cửa khẩu, Hà Nội phục vụ khách hàng tại Việt Nam. Bấm vào từng điểm để xem chi tiết."}
          </p>
        </ScrollReveal>

        <div className="orgv">
          <div className="mapc">
            <svg viewBox="0 0 600 430" aria-hidden="true">
              <defs>
                <pattern
                  id="about-dtm"
                  width="18"
                  height="18"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1.2" fill="#2d4278" />
                </pattern>
              </defs>
              <rect width="600" height="430" fill="url(#about-dtm)" />
              <circle
                cx="300"
                cy="215"
                r="190"
                fill="none"
                stroke="#c29a45"
                strokeOpacity="0.2"
                strokeDasharray="2 9"
              />
              <path
                className="rp"
                d="M432 95Q380 170 300 198Q210 230 162 335"
                fill="none"
                stroke="#f0d28a"
                strokeWidth="2.2"
                strokeDasharray="6 8"
              />
            </svg>

            <button
              type="button"
              className="mk"
              aria-pressed={selected === "hq"}
              onClick={() => setSelected("hq")}
              style={{ left: "72%", top: "22%" }}
            >
              <i />
              <span>
                <small>总所</small>
                {isZh ? "南宁" : "Nam Ninh"}
              </span>
            </button>

            <button
              type="button"
              className="mk"
              aria-pressed={selected === "st"}
              onClick={() => setSelected("st")}
              style={{ left: "50%", top: "46%" }}
            >
              <i />
              <span>
                <small>崇左</small>
                {isZh ? "崇左" : "Sùng Tả"}
              </span>
            </button>

            <button
              type="button"
              className="mk"
              aria-pressed={selected === "hn"}
              onClick={() => setSelected("hn")}
              style={{ left: "27%", top: "78%" }}
            >
              <i />
              <span>
                <small>河内</small>
                {isZh ? "河内" : "Hà Nội"}
              </span>
            </button>

            <div className="tcs">
              <button
                type="button"
                className="tc"
                aria-pressed={selected === "lt"}
                onClick={() => setSelected("lt")}
              >
                {isZh ? "中方律师" : "Luật sư phía Trung Quốc"} <b>6</b>
              </button>
              <button
                type="button"
                className="tc"
                aria-pressed={selected === "lv"}
                onClick={() => setSelected("lv")}
              >
                {isZh ? "越方律师" : "Luật sư phía Việt Nam"} <b>4</b>
              </button>
              <button
                type="button"
                className="tc"
                aria-pressed={selected === "dn"}
                onClick={() => setSelected("dn")}
              >
                {isZh ? "对外联络部" : "Bộ phận đối ngoại"} <b>2</b>
              </button>
            </div>
          </div>

          <aside className="op" aria-live="polite">
            <small>{current[0]}</small>
            <h3>{current[1]}</h3>
            <p>{current[2]}</p>
            <ul>
              {current[3].map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="ofn">
          <h3>
            {isZh ? "关联办公网络" : "Mạng lưới văn phòng liên kết"}
          </h3>
          <div className="chp">
            <span>
              {isZh ? "北京" : "Bắc Kinh"} <i>北京</i>
            </span>
            <span>
              {isZh ? "上海" : "Thượng Hải"} <i>上海</i>
            </span>
            <span>
              {isZh ? "深圳" : "Thâm Quyến"} <i>深圳</i>
            </span>
            <span>
              {isZh ? "崇左" : "Sùng Tả"} <i>崇左</i>
            </span>
            <span>
              {isZh ? "东兴" : "Đông Hưng"} <i>东兴</i>
            </span>
            <span>
              {isZh ? "百色" : "Bách Sắc"} <i>百色</i>
            </span>
            <span>
              {isZh ? "防城港" : "Phòng Thành Cảng"} <i>防城港</i>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
