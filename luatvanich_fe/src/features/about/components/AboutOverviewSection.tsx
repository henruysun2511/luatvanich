"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Eye,
  X,
  Phone,
  MapPin,
  Mail,
  Award,
  ShieldCheck,
  Building2,
  Users,
  BadgeCheck,
  FileText,
  GraduationCap,
  Landmark,
  Clock,
  ZoomIn,
  ArrowUpRight,
  Navigation,
} from "lucide-react";
import {
  LAWYER_ASSETS,
  LICENSE_ASSETS,
  PROJECT_ASSETS,
  AWARD_ASSETS,
  OFFICE_ASSETS,
} from "@/constants/assets.constants";

interface AboutOverviewSectionProps {
  lang: string;
}

/* ---------- Thành phần dùng lại cho các section từ "Đội ngũ pháp lý nòng cốt" trở xuống ---------- */

interface SectionHeadProps {
  zh: string;
  label: string;
  title: string;
  desc: string;
  dark?: boolean;
}

function SectionHead({ zh, label, title, desc, dark = false }: SectionHeadProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-end mb-12">
      <div>
        <div
          className={`text-[12px] font-sans font-medium tracking-[3px] uppercase flex items-center mb-3 ${dark ? "text-[#f0d28a]" : "text-[#a3171e]"
            }`}
        >
          <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">{zh}</b>
          {label}
        </div>
        <h2
          className={`font-royal font-bold text-[40px] sm:text-[48px] leading-[1.1] relative after:content-[''] after:block after:w-14 after:h-[3px] after:bg-[#a3171e] after:mt-4 ${dark ? "text-white" : "text-[#0b1d3f]"
            }`}
        >
          {title}
        </h2>
      </div>
      <p className={`m-0 text-[15px] leading-relaxed ${dark ? "text-[#b6c0d6]" : "text-[#5b6174]"}`}>{desc}</p>
    </div>
  );
}

function GroupTitle({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <h3 className="font-royal font-bold text-[24px] text-[#0b1d3f] mb-6 flex items-center gap-3">
      <span className="w-2.5 h-2.5 inline-block" style={{ backgroundColor: color }} />
      {children}
    </h3>
  );
}

function CertButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 text-[12px] text-[#5b6174] hover:text-[#a3171e] transition-colors cursor-pointer"
    >
      <Eye className="w-3.5 h-3.5" aria-hidden />
      {children}
    </button>
  );
}

/* Bốn góc vàng trang trí khung chứng thư */
function GoldCorners() {
  const c = "absolute w-5 h-5 border-[#f0d28a] pointer-events-none";
  return (
    <>
      <span aria-hidden className={`${c} -top-px -left-px border-t-2 border-l-2`} />
      <span aria-hidden className={`${c} -top-px -right-px border-t-2 border-r-2`} />
      <span aria-hidden className={`${c} -bottom-px -left-px border-b-2 border-l-2`} />
      <span aria-hidden className={`${c} -bottom-px -right-px border-b-2 border-r-2`} />
    </>
  );
}

const HANOI_ADDRESS =
  "Số 17, Đường 23, Khu biệt thự liền kề KĐT Thành phố Giao Lưu, Cổ Nhuế 1, Bắc Từ Liêm, Hà Nội (rẽ từ đường Phạm Văn Đồng vào, gần trụ sở Bộ Công An).";


export function AboutOverviewSection({ lang }: AboutOverviewSectionProps) {
  const isZh = lang === "zh-CN" || lang === "zh";

  // Lightbox xem ảnh scan
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(null);

  const open = (src: string, title: string) => setLightboxImg({ src, title });

  // Đóng lightbox bằng phím Esc và khóa cuộn trang khi đang mở
  useEffect(() => {
    if (!lightboxImg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImg(null);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxImg]);

  const hanoiAddress = HANOI_ADDRESS;

  // Luật sư thường trú (phần tử đầu là gương mặt dẫn đầu)
  const residentLawyers = [
    {
      name: "Lăng Thần",
      zh: "凌晨",
      role: isZh ? "河内与崇左办公室主任" : "Giám đốc VP Hà Nội & Sùng Tả",
      bio: isZh
        ? "中国律师、获准在越执业。崇左市政协委员，深耕跨境诉讼与FDI并购。"
        : "Luật sư Trung Quốc được cấp phép tại VN, Ủy viên UB MTTQ TP. Sùng Tả, chuyên gia M&A và tranh tụng.",
      tag: isZh ? "中越执业许可" : "Giấy phép VN & TQ",
      img: LAWYER_ASSETS.langThan.portrait,
      contain: false,
      cert: LAWYER_ASSETS.langThan.licenses[0],
      certTitle: "Giấy phép hành nghề tại Việt Nam - LS. Lăng Thần",
      certLabel: isZh ? "查看证书" : "Xem chứng chỉ",
    },
    {
      name: "Liễu Ái",
      zh: "柳爱",
      role: isZh ? "河内办公室专职律师" : "Luật sư chuyên trách VP Hà Nội",
      bio: isZh
        ? "持越南司法部颁发执业许可，专长跨国民商事仲裁、外商投资全流程合规。"
        : "Có giấy phép hành nghề tại VN, chuyên trách tranh chấp hợp đồng, lao động FDI và thủ tục đầu tư.",
      tag: isZh ? "司法部执业许可" : "Giấy phép Bộ Tư pháp",
      img: LAWYER_ASSETS.lieuAi.portrait,
      contain: false,
      cert: LAWYER_ASSETS.lieuAi.licenses[0],
      certTitle: "Giấy phép hành nghề tại Việt Nam - LS. Liễu Ái",
      certLabel: isZh ? "查看证书" : "Xem chứng chỉ",
    },
    {
      name: "Tưởng Nữ Trinh",
      zh: "蒋女贞",
      role: isZh ? "法学硕士 · 中越双语涉外律师" : "Thạc sĩ · Luật sư song ngữ",
      bio: isZh
        ? "常驻北京及河内联络处，精通中越双语合同审查与跨境投融资架构设计。"
        : "Đầu mối điều phối khách hàng Việt - Trung, chuyên sâu thẩm tra hợp đồng và cơ cấu đầu tư.",
      tag: "Hotline: 15277020681",
      img: LAWYER_ASSETS.tuongNuTrinh.portrait,
      contain: false,
      cert: LAWYER_ASSETS.tuongNuTrinh.licenses[0],
      certTitle: "Giấy phép hành nghề - LS. Tưởng Nữ Trinh",
      certLabel: isZh ? "查看律师证" : "Xem thẻ LS",
    },
    {
      name: "Lê Chí Chinh",
      zh: "黎志征",
      role: isZh ? "远洋律所主任 · 仲裁员" : "Giám đốc Viễn Dương · Trọng tài viên",
      bio: isZh
        ? "资深越南执业律师、越中商事仲裁中心仲裁员，深度协力重大跨境诉讼案件。"
        : "Luật sư Việt Nam kỳ cựu, Trọng tài viên Trọng tài Thương mại Việt - Trung, đối tác pháp lý chiến lược.",
      tag: isZh ? "越中商事仲裁员" : "Trọng tài viên Việt - Trung",
      img: LAWYER_ASSETS.leChiChinh.card,
      contain: true,
      cert: LAWYER_ASSETS.leChiChinh.license,
      certTitle: "Thẻ Luật sư - LS. Lê Chí Chinh",
      certLabel: isZh ? "查看律师证" : "Xem thẻ LS",
    },
  ];

  // Hội đồng cố vấn
  const advisers = [
    {
      char: "凌",
      name: "TS. Lăng Bân",
      zh: "凌斌",
      role: isZh ? "万益总所主任 · 全国优秀律师" : "Chủ nhiệm Tổng sở Vạn Ích",
      bio: isZh
        ? "法学博士，由中国司法部与中华全国律师协会表彰的“全国优秀律师”，全面督导跨境涉外法务准则与质控体系。"
        : "Tiến sĩ Luật, Luật sư xuất sắc toàn quốc do Bộ Tư pháp Trung Quốc vinh danh. Phụ trách định hướng chiến lược và kiểm soát chất lượng vụ việc xuyên biên giới.",
      Icon: Award,
    },
    {
      char: "伍",
      name: "GS. TS. Ngũ Quang Hồng",
      zh: "伍光红",
      role: isZh ? "法学教授 · 博士生导师" : "Cố vấn học thuật & Luật so sánh",
      bio: isZh
        ? "越南河内国家大学法学博士、广西民族大学教授，主持翻译《越南民法典》及多部越南商事实定法典籍。"
        : "Tiến sĩ Luật Đại học Quốc gia Hà Nội, Giáo sư ĐH Dân tộc Quảng Tây, chuyên gia dịch thuật Bộ luật Dân sự Việt Nam sang tiếng Trung.",
      Icon: GraduationCap,
    },
    {
      char: "陈",
      name: "TS. Trần Trà My",
      zh: "Tran Tra My",
      role: isZh ? "对外经贸顾问 · 经济学博士" : "Cố vấn Ngoại giao & Thương mại",
      bio: isZh
        ? "对外经济贸易大学（北京UIBE）经济学博士，专注中越跨境产业园选址、跨国供应链政策合规与双边经贸政策研判。"
        : "Tiến sĩ Kinh tế Đại học Kinh tế & Thương mại Đối ngoại Bắc Kinh (UIBE), cố vấn kết nối quan hệ kinh tế - thương mại và xúc tiến đầu tư.",
      Icon: Landmark,
    },
  ];

  // Giấy tờ pháp lý (phần tử đầu là giấy phép chính)
  const licenseDocs = [
    {
      src: LICENSE_ASSETS.boTuPhapHanoi.main,
      title: "Giấy phép thành lập Chi nhánh Hà Nội do Bộ Tư pháp Việt Nam cấp",
      label: isZh ? "司法部设立许可证" : "Giấy phép Bộ Tư pháp",
      sub: isZh ? "河内分所设立许可" : "Cấp phép chi nhánh tại Hà Nội",
    },
    {
      src: LICENSE_ASSETS.boTuPhapHanoi.tax,
      title: "Giấy chứng nhận đăng ký thuế tại Việt Nam",
      label: isZh ? "越南税务登记证" : "Đăng ký thuế tại VN",
      sub: isZh ? "企业税号" : "Mã số thuế doanh nghiệp",
    },
    {
      src: "/images/licenses/giay-phep-vietnam-lieu-ai-1.png",
      title: "Giấy phép hành nghề tại Việt Nam của LS. Liễu Ái",
      label: isZh ? "柳爱律师执业许可" : "Giấy phép LS. Liễu Ái",
      sub: isZh ? "司法部颁发越南执业许可" : "Bộ Tư pháp cấp phép hành nghề tại VN",
    },
    {
      src: "/images/licenses/giay-phep-hanh-nghe-lang-than-1.png",
      title: "Giấy phép hành nghề LS. Lăng Thần",
      label: isZh ? "凌晨主任执业证" : "Giấy phép LS. Lăng Thần",
      sub: isZh ? "河内分所首席代表" : "Trưởng đại diện chi nhánh Hà Nội",
    },
  ];

  const trustItems = [
    { Icon: ShieldCheck, text: isZh ? "越南司法部正式批准设立" : "Bộ Tư pháp Việt Nam cấp phép chính thức" },
    { Icon: BadgeCheck, text: isZh ? "已在越南完成税务登记" : "Đã đăng ký thuế đầy đủ tại Việt Nam" },
    { Icon: Award, text: isZh ? "主办律师均持执业许可" : "Luật sư phụ trách đều có giấy phép hành nghề" },
  ];

  // Ảnh văn phòng: bố cục bento (ô đầu là ảnh lớn)
  const officePhotos = [
    {
      src: OFFICE_ASSETS.headquarter,
      title: "Trụ sở Tòa nhà Cửu Châu Quốc Tế",
      cap: isZh ? "九洲国际大厦" : "Tòa Cửu Châu Quốc Tế",
      span: "col-span-2 lg:row-span-2",
    },
    {
      src: OFFICE_ASSETS.conference,
      title: "Phòng hội nghị Vạn Ích",
      cap: isZh ? "会议室" : "Phòng họp & Hội nghị",
      span: "col-span-2 lg:col-span-2",
    },
    {
      src: OFFICE_ASSETS.workspace,
      title: "Không gian làm việc Vạn Ích",
      cap: isZh ? "专业办公区" : "Khu vực chuyên môn",
      span: "col-span-1",
    },
    {
      src: OFFICE_ASSETS.reception,
      title: "Khu vực tiếp khách Vạn Ích",
      cap: isZh ? "接待大厅" : "Sảnh tiếp khách",
      span: "col-span-1",
    },
  ];

  const networkCities = [
    { vi: "Bắc Kinh", zh: "北京" },
    { vi: "Thượng Hải", zh: "上海" },
    { vi: "Thâm Quyến", zh: "深圳" },
    { vi: "Sùng Tả", zh: "崇左" },
    { vi: "Đông Hưng", zh: "东兴" },
    { vi: "Bách Sắc", zh: "百色" },
    { vi: "Phòng Thành Cảng", zh: "防城港" },
  ];

  return (
    <div className="font-sans text-[#0f1b33] bg-[#fffdf8]">

      {/* 1. Slogan chính thức & Nhận diện cốt lõi */}
      <section className="pt-16 pb-12 bg-gradient-to-b from-[#fbf7ee] to-[#fffdf8] border-b border-[#e7dcc3]">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#a3171e]/10 border border-[#a3171e]/30 text-[#a3171e] text-xs font-semibold uppercase tracking-[3px] mb-4">
            <span className="font-chinese font-bold text-sm tracking-[4px]">使命</span>
            <span>{isZh ? "官方执业口号" : "Khẩu hiệu hành nghề chính thức"}</span>
          </div>

          <h2 className="font-royal font-bold text-[34px] sm:text-[46px] lg:text-[52px] text-[#0b1d3f] leading-[1.2] mb-3">
            {isZh ? "链接中越 · 法律护航" : "Kết nối Việt‑Trung, đồng hành pháp lý vững chắc"}
          </h2>
          <p className="font-chinese text-[18px] sm:text-[22px] text-[#c29a45] font-medium tracking-[3px]">
            {isZh ? "为跨境经贸投资构筑坚不可摧的合规防线" : "链接中越 · 法律护航"}
          </p>
        </div>
      </section>

      {/* 2. Ý nghĩa tên gọi Vạn Ích (.nm3) */}
      <section className="py-20 lg:py-24">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-end mb-11">
            <div>
              <div className="text-[12px] font-sans font-medium tracking-[3px] uppercase text-[#a3171e] flex items-center mb-3">
                <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">名称</b>
                {isZh ? "字号释义" : "Ý nghĩa tên gọi"}
              </div>
              <h2 className="font-royal font-bold text-[40px] sm:text-[48px] text-[#0b1d3f] leading-[1.1] relative after:content-[''] after:block after:w-14 after:h-[3px] after:bg-[#a3171e] after:mt-4">
                {isZh ? "万益，万事皆有益" : "Vạn Ích, muôn điều có lợi"}
              </h2>
            </div>
            <p className="m-0 text-[#5b6174] text-[15.5px] leading-relaxed">
              {isZh
                ? "“万益”不仅是我们的名字，更是执业底线与行动宣言：每一项涉外法务委托，都必须为双边合作创造真实、合规、长远的合法利益。"
                : "Tên gọi là lời nhắc về mục tiêu của chúng tôi: mỗi vụ việc phải mang lại lợi ích thực và bền vững cho cả hai bên hợp tác."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_40px_1fr_40px_1.1fr] gap-2.5 items-stretch">
            <div className="bg-white border border-[#e7dcc3] p-8 sm:p-9 text-center">
              <i className="block font-chinese font-bold text-[90px] leading-none not-italic bg-gradient-to-b from-[#0b1d3f] to-[#3d5fae] bg-clip-text text-transparent select-none">
                万
              </i>
              <b className="block font-royal font-bold text-[34px] text-[#0b1d3f] my-2">
                {isZh ? "万" : "Vạn"}
              </b>
              <p className="m-0 text-[#5b6174] text-[14.5px] leading-relaxed">
                {isZh
                  ? "万物、包罗万象。我们深耕实体制造、矿业、基建、现代农业与跨境数字贸易等多领域赛道。"
                  : "Mười nghìn, nghĩa là rất nhiều. Chúng tôi làm việc với nhiều ngành, nhiều dạng giao dịch và nhiều đối tác."}
              </p>
            </div>

            <div className="grid place-items-center font-royal font-bold text-[40px] text-[#a3171e] py-2">
              +
            </div>

            <div className="bg-white border border-[#e7dcc3] p-8 sm:p-9 text-center">
              <i className="block font-chinese font-bold text-[90px] leading-none not-italic bg-gradient-to-b from-[#0b1d3f] to-[#3d5fae] bg-clip-text text-transparent select-none">
                益
              </i>
              <b className="block font-royal font-bold text-[34px] text-[#0b1d3f] my-2">
                {isZh ? "益" : "Ích"}
              </b>
              <p className="m-0 text-[#5b6174] text-[14.5px] leading-relaxed">
                {isZh
                  ? "利益、合规增益。我们所做的一切法律尽调与风控，终极目标都是捍卫客户的合法权益与长远收益。"
                  : "Lợi ích. Mục tiêu cuối cùng của mọi tư vấn là lợi ích hợp pháp và an toàn bền vững cho doanh nghiệp."}
              </p>
            </div>

            <div className="grid place-items-center font-royal font-bold text-[40px] text-[#a3171e] py-2">
              =
            </div>

            <div className="bg-gradient-to-br from-[#0b1d3f] to-[#16336a] text-white border-t-4 border-t-[#a3171e] p-8 sm:p-9 text-center shadow-xl">
              <i className="block font-chinese font-bold text-[80px] leading-none not-italic text-[#f0d28a] select-none">
                万益
              </i>
              <b className="block font-royal font-bold text-[34px] text-white my-2">
                {isZh ? "万益" : "Vạn Ích"}
              </b>
              <p className="m-0 text-[#b6c0d6] text-[14.5px] leading-relaxed">
                {isZh
                  ? "链接中越，法律护航。致力于成为中越跨境经贸与投资最值得托付的法治金桥。"
                  : "Cầu nối pháp lý đem lại lợi ích thiết thực cho hợp tác Việt – Trung."}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Câu chuyện khởi sự (.two & .pq) */}
      <section className="py-20 lg:py-24 bg-[#fbf7ee] border-t border-[#e7dcc3]">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
            <div>
              <div className="text-[12px] font-sans font-medium tracking-[3px] uppercase text-[#a3171e] flex items-center mb-3">
                <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">缘起</b>
                {isZh ? "执业初心" : "Câu chuyện"}
              </div>
              <h2 className="font-royal font-bold text-[36px] sm:text-[44px] text-[#0b1d3f] leading-[1.15] mb-5">
                {isZh ? "始于一份两版含义迥异的中越双语合同" : "Bắt đầu từ một hợp đồng hai bản nói hai điều khác nhau"}
              </h2>
              <p className="text-[16.5px] leading-relaxed text-[#27324a] mb-4">
                {isZh
                  ? "多年前，创始团队处理过一起跨国商事纠纷，其起因既非恶意欺诈，仅仅是因为中越双语合同在违约金和管辖条款翻译上出现语义偏差。自那时起，我们便立下规矩：必须具备直接研判两国文字的专业能力。"
                  : "Năm 2014, đội ngũ sáng lập gặp một vụ tranh chấp mà nguyên nhân không phải ác ý, chỉ là hai bản hợp đồng Việt – Trung lệch nhau một điều khoản về thẩm quyền và bồi thường. Từ đó chúng tôi xây dựng cách làm việc đọc trực tiếp cả hai ngôn ngữ."}
              </p>
              <p className="text-[16.5px] leading-relaxed text-[#27324a] m-0">
                {isZh
                  ? "十余年深耕至今，我们的每一项法务工作依然始于一句追问：“当双方落笔签约时，彼此的真正理解是否百分之百一致？”"
                  : "Hơn mười năm sau, mỗi vụ việc vẫn bắt đầu bằng một câu hỏi: đối tác của bạn thực sự hiểu điều gì khi ký?"}
              </p>
            </div>

            <div className="relative bg-[#0b1d3f] text-white p-8 sm:p-12 lg:p-14 font-royal italic font-medium text-[24px] sm:text-[28px] leading-[1.4] shadow-xl before:content-['“'] before:absolute before:left-4 before:-top-3 before:font-royal before:font-bold before:text-[90px] before:text-[#c29a45] before:leading-none">
              {isZh
                ? "一份真正优秀的跨国合同，不在于条款有多冗长，而在于签约双方对其权利义务的理解毫无歧义。"
                : "Hợp đồng tốt không phải hợp đồng dài, mà là hợp đồng mà cả hai bên đều hiểu giống nhau."}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Giá trị cốt lõi (.cdb & .cd5) */}
      <section className="py-20 lg:py-24 bg-[radial-gradient(700px_400px_at_90%_0,rgba(194,154,69,0.2),transparent_60%),linear-gradient(135deg,#071530,#102a58)] text-white border-t border-[#e7dcc3]">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-end mb-12">
            <div>
              <div className="text-[12px] font-sans font-medium tracking-[3px] uppercase text-[#f0d28a] flex items-center mb-3">
                <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">准则</b>
                {isZh ? "核心价值" : "Giá trị cốt lõi"}
              </div>
              <h2 className="font-royal font-bold text-[40px] sm:text-[48px] text-white leading-[1.1] relative after:content-[''] after:block after:w-14 after:h-[3px] after:bg-[#a3171e] after:mt-4">
                {isZh ? "我们恪守的五项执业准则" : "Năm điều chúng tôi giữ"}
              </h2>
            </div>
            <p className="m-0 text-[#b6c0d6] text-[15px] leading-relaxed">
              {isZh
                ? "不论案件标的大或小，皆以最高专业准则贯穿始终。"
                : "Các nguyên tắc áp dụng cho mọi vụ việc, dù lớn hay nhỏ."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[rgba(194,154,69,0.5)] divide-y sm:divide-y-0 sm:divide-x divide-[rgba(194,154,69,0.35)]">
            <div className="p-8 sm:p-6">
              <i className="block font-chinese font-bold text-[46px] leading-none text-[#f0d28a] not-italic mb-3.5">信</i>
              <small className="font-sans font-semibold text-[11px] tracking-[2px] text-[#c29a45] uppercase">{isZh ? "准则一" : "Điều 1"}</small>
              <h3 className="font-royal font-bold text-[26px] text-white my-1">{isZh ? "诚信立业" : "Chữ tín"}</h3>
              <p className="text-[#b6c0d6] text-[14px] leading-relaxed m-0">{isZh ? "始终以客户合法权益为依归。" : "Đặt lợi ích hợp pháp của khách hàng lên trước."}</p>
            </div>
            <div className="p-8 sm:p-6">
              <i className="block font-chinese font-bold text-[46px] leading-none text-[#f0d28a] not-italic mb-3.5">密</i>
              <small className="font-sans font-semibold text-[11px] tracking-[2px] text-[#c29a45] uppercase">{isZh ? "准则二" : "Điều 2"}</small>
              <h3 className="font-royal font-bold text-[26px] text-white my-1">{isZh ? "严守秘密" : "Bảo mật"}</h3>
              <p className="text-[#b6c0d6] text-[14px] leading-relaxed m-0">{isZh ? "对所有受托商业机密绝不外泄。" : "Giữ kín mọi thông tin được ủy thác."}</p>
            </div>
            <div className="p-8 sm:p-6">
              <i className="block font-chinese font-bold text-[46px] leading-none text-[#f0d28a] not-italic mb-3.5">专</i>
              <small className="font-sans font-semibold text-[11px] tracking-[2px] text-[#c29a45] uppercase">{isZh ? "准则三" : "Điều 3"}</small>
              <h3 className="font-royal font-bold text-[26px] text-white my-1">{isZh ? "专注实操" : "Chuyên môn"}</h3>
              <p className="text-[#b6c0d6] text-[14px] leading-relaxed m-0">{isZh ? "基于中越双法域实定法精准研判。" : "Tư vấn dựa trên pháp luật thực định hai nước."}</p>
            </div>
            <div className="p-8 sm:p-6">
              <i className="block font-chinese font-bold text-[46px] leading-none text-[#f0d28a] not-italic mb-3.5">明</i>
              <small className="font-sans font-semibold text-[11px] tracking-[2px] text-[#c29a45] uppercase">{isZh ? "准则四" : "Điều 4"}</small>
              <h3 className="font-royal font-bold text-[26px] text-white my-1">{isZh ? "公开透明" : "Minh bạch"}</h3>
              <p className="text-[#b6c0d6] text-[14px] leading-relaxed m-0">{isZh ? "方案与律师费用书面先行确认。" : "Báo phí và phương án bằng văn bản rõ ràng."}</p>
            </div>
            <div className="p-8 sm:p-6">
              <i className="block font-chinese font-bold text-[46px] leading-none text-[#f0d28a] not-italic mb-3.5">伴</i>
              <small className="font-sans font-semibold text-[11px] tracking-[2px] text-[#c29a45] uppercase">{isZh ? "准则五" : "Điều 5"}</small>
              <h3 className="font-royal font-bold text-[26px] text-white my-1">{isZh ? "全程相伴" : "Đồng hành"}</h3>
              <p className="text-[#b6c0d6] text-[14px] leading-relaxed m-0">{isZh ? "紧跟落地闭环直至项目平稳运行。" : "Theo sát vụ việc đến khi hoàn tất trọn vẹn."}</p>
            </div>
          </div>

        </div>
      </section>

      {/* 5. Chặng đường phát triển (.tl5) */}
      <section className="py-20 lg:py-24">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-end mb-14">
            <div>
              <div className="text-[12px] font-sans font-medium tracking-[3px] uppercase text-[#a3171e] flex items-center mb-3">
                <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">历程</b>
                {isZh ? "发展足迹" : "Chặng đường"}
              </div>
              <h2 className="font-royal font-bold text-[40px] sm:text-[48px] text-[#0b1d3f] leading-[1.1] relative after:content-[''] after:block after:w-14 after:h-[3px] after:bg-[#a3171e] after:mt-4">
                {isZh ? "三十载总所底蕴，十二年跨境深耕" : "Mười hai năm, năm mốc chính"}
              </h2>
            </div>
            <p className="m-0 text-[#5b6174] text-[15px] leading-relaxed">
              {isZh
                ? "从初期专注于涉外合同审理，到如今形成覆盖东盟、中越双支点联动的全方位法律服务网络。"
                : "Từ một nhóm nhỏ làm hợp đồng song ngữ đến văn phòng luật có mạng lưới thực thụ tại cả hai quốc gia."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 relative before:hidden lg:before:block lg:before:content-[''] lg:before:absolute lg:before:left-0 lg:before:right-0 lg:before:top-[19px] lg:before:h-[1px] lg:before:bg-[#c29a45]">
            <div>
              <b className="inline-block bg-[#0b1d3f] text-[#f0d28a] font-royal font-bold text-[22px] px-3.5 py-1.5 border border-[#c29a45] relative z-10">
                2014
              </b>
              <h3 className="font-royal font-bold text-[25px] text-[#0b1d3f] mt-4 mb-1.5">{isZh ? "实务启航" : "Khởi đầu"}</h3>
              <p className="text-[#5b6174] text-[14px] leading-relaxed m-0">{isZh ? "团队赴越留学实践，专注两国双语合同精准对接。" : "Nhóm sáng lập bắt đầu hành nghề, tập trung hợp đồng song ngữ."}</p>
            </div>
            <div>
              <b className="inline-block bg-[#0b1d3f] text-[#f0d28a] font-royal font-bold text-[22px] px-3.5 py-1.5 border border-[#c29a45] relative z-10">
                2017
              </b>
              <h3 className="font-royal font-bold text-[25px] text-[#0b1d3f] mt-4 mb-1.5">{isZh ? "外资准入" : "Đầu tư FDI"}</h3>
              <p className="text-[#5b6174] text-[14px] leading-relaxed m-0">{isZh ? "开拓赴越制造实体投资、园区选址与工厂设立全案。" : "Mở mảng tư vấn đầu tư sản xuất cho doanh nghiệp Trung Quốc."}</p>
            </div>
            <div>
              <b className="inline-block bg-[#0b1d3f] text-[#f0d28a] font-royal font-bold text-[22px] px-3.5 py-1.5 border border-[#c29a45] relative z-10">
                2020
              </b>
              <h3 className="font-royal font-bold text-[25px] text-[#0b1d3f] mt-4 mb-1.5">{isZh ? "争议解决" : "Tranh tụng & Trọng tài"}</h3>
              <p className="text-[#5b6174] text-[14px] leading-relaxed m-0">{isZh ? "成立跨国民商事诉讼、越中仲裁与商账追收团队。" : "Thành lập nhóm tranh tụng, trọng tài thương mại và xử lý nợ."}</p>
            </div>
            <div>
              <b className="inline-block bg-[#0b1d3f] text-[#f0d28a] font-royal font-bold text-[22px] px-3.5 py-1.5 border border-[#c29a45] relative z-10">
                2022
              </b>
              <h3 className="font-royal font-bold text-[25px] text-[#0b1d3f] mt-4 mb-1.5">{isZh ? "北宁驻点" : "Chi nhánh Bắc Ninh"}</h3>
              <p className="text-[#5b6174] text-[14px] leading-relaxed m-0">{isZh ? "设立北宁办事处，紧密贴身服务越北工业园区中资制造业。" : "Thiết lập cứ điểm phục vụ các KCN trọng điểm tại miền Bắc VN."}</p>
            </div>
            <div>
              <b className="inline-block bg-[#a3171e] text-[#f0d28a] font-royal font-bold text-[22px] px-3.5 py-1.5 border border-[#f0d28a] relative z-10 shadow-md">
                2026
              </b>
              <h3 className="font-royal font-bold text-[25px] text-[#a3171e] mt-4 mb-1.5">{isZh ? "万益（河内）" : "Vạn Ích (Hà Nội)"}</h3>
              <p className="text-[#5b6174] text-[14px] leading-relaxed m-0">{isZh ? "越南司法部正式批准更名万益（河内）并迁址首都政务核心区。" : "Bộ Tư pháp VN chính thức cấp phép đổi tên và dời trụ sở về Hà Nội."}</p>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Đội ngũ pháp lý nòng cốt Việt - Trung */}
      <section id="chuyen-gia" className="relative overflow-hidden py-20 lg:py-28 bg-[#fbf7ee] border-t border-[#e7dcc3]">
        <div
          aria-hidden
          className="pointer-events-none select-none absolute -right-10 top-6 font-chinese font-bold text-[420px] leading-none text-transparent"
          style={{ WebkitTextStroke: "1px rgba(194,154,69,0.22)" }}
        >
          团
        </div>

        <div className="relative max-w-[1180px] mx-auto px-6 sm:px-10">
          <SectionHead
            zh="精英"
            label={isZh ? "主办律师及智库" : "Đội ngũ chuyên gia"}
            title={isZh ? "涉外实务主办律师与高级顾问" : "Đội ngũ pháp lý nòng cốt Việt - Trung"}
            desc={
              isZh
                ? "中越双持证律师领衔，深谙两国实定法、经贸惯例与司法实践，直接以双语参与商业谈判与诉讼仲裁。"
                : "Được dẫn dắt bởi các luật sư có giấy phép hành nghề tại Việt Nam và Trung Quốc, kết hợp cùng đội ngũ giáo sư, tiến sĩ và trọng tài viên thương mại quốc tế."
            }
          />

          {/* Nhóm 1: luật sư thường trú — 1 gương mặt dẫn đầu + 3 luật sư */}
          <GroupTitle color="#a3171e">
            {isZh ? "常驻主办律师及合伙人" : "Ban điều hành & Luật sư thực chiến thường trú"}
          </GroupTitle>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
            {/* Gương mặt dẫn đầu */}
            <article className="lg:col-span-5 group bg-white border border-[#e7dcc3] flex flex-col shadow-[0_8px_24px_rgba(11,29,63,0.06)] hover:border-[#c29a45] transition-colors">
              <div className="relative aspect-[4/4.4] overflow-hidden bg-[#0b1d3f] border-b-[3px] border-b-[#c29a45]">
                <Image
                  src={residentLawyers[0].img}
                  alt={`LS. ${residentLawyers[0].name}`}
                  fill
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06122b]/90 via-[#06122b]/15 to-transparent" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-[#a3171e] text-white text-[11px] font-semibold uppercase tracking-[2px] px-3 py-1">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  {isZh ? "首席代表" : "Trưởng đại diện"}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h4 className="font-royal font-bold text-[34px] text-white leading-tight">
                    {residentLawyers[0].name}
                    <span className="font-chinese font-semibold text-[16px] text-[#f0d28a] tracking-[3px] ml-3">
                      {residentLawyers[0].zh}
                    </span>
                  </h4>
                  <p className="text-[12px] font-semibold text-[#f0d28a] uppercase tracking-[2px] mt-1 mb-0">
                    {residentLawyers[0].role}
                  </p>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <p className="text-[14.5px] text-[#5b6174] leading-relaxed m-0">{residentLawyers[0].bio}</p>
                <div className="pt-4 border-t border-[#f0ebd9] flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[12px] text-[#a3171e] font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    {residentLawyers[0].tag}
                  </span>
                  <CertButton onClick={() => open(residentLawyers[0].cert, residentLawyers[0].certTitle)}>
                    {residentLawyers[0].certLabel}
                  </CertButton>
                </div>
              </div>
            </article>

            {/* Ba luật sư còn lại: thẻ ngang */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-6">
              {residentLawyers.slice(1).map((l, i) => (
                <article
                  key={l.name}
                  className="group bg-white border border-[#e7dcc3] grid grid-cols-[116px_1fr] sm:grid-cols-[168px_1fr] shadow-[0_8px_24px_rgba(11,29,63,0.06)] hover:border-[#c29a45] hover:-translate-y-0.5 transition-all"
                >
                  <div
                    className={`relative border-r-[3px] border-r-[#c29a45] overflow-hidden ${l.contain ? "bg-[#fbf7ee]" : "bg-[#0b1d3f]"
                      }`}
                  >
                    <Image
                      src={l.img}
                      alt={`LS. ${l.name}`}
                      fill
                      sizes="168px"
                      className={
                        l.contain
                          ? "object-contain p-2"
                          : "object-cover transition-transform duration-500 group-hover:scale-105"
                      }
                    />
                  </div>
                  <div className="p-5 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="font-royal font-bold text-[24px] text-[#0b1d3f] group-hover:text-[#a3171e] transition-colors m-0 leading-tight">
                          {l.name}
                          <span className="font-chinese font-semibold text-[13px] text-[#a3171e] tracking-[2px] ml-2">
                            {l.zh}
                          </span>
                        </h4>
                        <span className="font-royal font-bold text-[20px] text-[#c29a45]/70 shrink-0">0{i + 2}</span>
                      </div>
                      <p className="text-[11.5px] font-semibold text-[#c29a45] uppercase tracking-[1.5px] mt-1 mb-2">
                        {l.role}
                      </p>
                      <p className="text-[13.5px] text-[#5b6174] leading-relaxed m-0">{l.bio}</p>
                    </div>
                    <div className="pt-3 border-t border-[#f0ebd9] flex items-center justify-between gap-3 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 text-[12px] text-[#a3171e] font-semibold">
                        <ShieldCheck className="w-4 h-4" />
                        {l.tag}
                      </span>
                      <CertButton onClick={() => open(l.cert, l.certTitle)}>{l.certLabel}</CertButton>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Nhóm 2: Hội đồng cố vấn — khối nền navy để ngắt nhịp */}
          <div className="relative overflow-hidden bg-[radial-gradient(700px_400px_at_90%_0,rgba(194,154,69,0.2),transparent_60%),linear-gradient(135deg,#071530,#102a58)] border-t-4 border-t-[#a3171e] p-6 sm:p-10 shadow-xl">
            <h3 className="font-royal font-bold text-[26px] text-white mb-8 flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-[#c29a45] inline-block" />
              {isZh ? "总所领导与专家顾问智库" : "Hội đồng cố vấn & Lãnh đạo cấp cao"}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[rgba(194,154,69,0.35)] border border-[rgba(194,154,69,0.35)]">
              {advisers.map((a) => (
                <article key={a.name} className="relative overflow-hidden bg-[#0b1d3f] p-7 group hover:bg-[#10285a] transition-colors">
                  <span
                    aria-hidden
                    className="pointer-events-none select-none absolute -right-3 -bottom-8 font-chinese font-bold text-[150px] leading-none text-transparent"
                    style={{ WebkitTextStroke: "1px rgba(240,210,138,0.18)" }}
                  >
                    {a.char}
                  </span>
                  <div className="relative">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 border border-[#c29a45] text-[#f0d28a] grid place-items-center font-chinese font-bold text-2xl shrink-0">
                        {a.char}
                      </div>
                      <a.Icon className="w-5 h-5 text-[#c29a45] ml-auto shrink-0" aria-hidden />
                    </div>
                    <h4 className="font-royal font-bold text-[24px] text-white leading-tight mb-1">
                      {a.name}
                      <span className="font-chinese text-[13px] text-[#f0d28a] tracking-[2px] ml-2">{a.zh}</span>
                    </h4>
                    <span className="block text-[11.5px] font-semibold text-[#c29a45] uppercase tracking-[1.5px] mb-3">
                      {a.role}
                    </span>
                    <p className="text-[13.5px] text-[#b6c0d6] leading-relaxed m-0">{a.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Tư cách pháp lý chính thức tại Việt Nam */}
      <section id="phap-ly" className="py-20 lg:py-28 border-t border-[#e7dcc3]">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
          <SectionHead
            zh="资质"
            label={isZh ? "法定资质" : "Tư cách pháp lý"}
            title={isZh ? "越南司法部正式批准备案" : "Hợp pháp hóa & Giấy phép chính thức"}
            desc={
              isZh
                ? "万益（河内）为在中国司法部合法备案、经越南司法部全套执照批准设立的外国律师事务所分支机构，依法在越南境内开展法律服务。"
                : "Chi nhánh hãng luật nước ngoài được Bộ Tư pháp Việt Nam cấp phép chính thức, tiền thân là Chi nhánh Bắc Ninh dời về Thủ đô Hà Nội theo Giấy phép điều chỉnh mới nhất."
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Giấy phép chính: khung lớn có dấu ấn */}
            <button
              type="button"
              onClick={() => open(licenseDocs[0].src, licenseDocs[0].title)}
              className="lg:col-span-5 text-left group relative bg-white border-2 border-[#a3171e] p-6 shadow-md hover:shadow-xl transition-shadow cursor-zoom-in"
              aria-label={licenseDocs[0].title}
            >
              <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 bg-[#a3171e] text-white text-[11px] font-semibold uppercase tracking-[2px] px-3 py-1 z-10">
                <BadgeCheck className="w-3.5 h-3.5" />
                {isZh ? "核心许可" : "Giấy phép chính"}
              </span>
              <div className="relative aspect-[3/4] bg-[#fbf7ee] border border-[#e7dcc3] overflow-hidden">
                <Image
                  src={licenseDocs[0].src}
                  alt={licenseDocs[0].label}
                  fill
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden
                  className="absolute right-4 bottom-4 w-16 h-16 border-[3px] border-[#a3171e] text-[#a3171e] grid place-items-center font-chinese font-bold text-lg -rotate-12 opacity-80 bg-white/60"
                >
                  备案
                </span>
              </div>
              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <b className="font-royal text-[24px] text-[#0b1d3f] block leading-tight group-hover:text-[#a3171e] transition-colors">
                    {licenseDocs[0].label}
                  </b>
                  <small className="text-[#5b6174] text-[12.5px]">{licenseDocs[0].sub}</small>
                </div>
                <ZoomIn className="w-5 h-5 text-[#a3171e] shrink-0" aria-hidden />
              </div>
            </button>

            {/* Ba giấy tờ còn lại */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
                {licenseDocs.slice(1).map((d) => (
                  <button
                    key={d.src}
                    type="button"
                    onClick={() => open(d.src, d.title)}
                    className="text-left group bg-white border border-[#e7dcc3] p-4 hover:border-[#c29a45] hover:shadow-lg transition-all flex flex-col cursor-zoom-in"
                    aria-label={d.title}
                  >
                    <div className="relative aspect-[3/4] bg-[#fbf7ee] border border-[#e7dcc3] overflow-hidden mb-3">
                      <Image
                        src={d.src}
                        alt={d.label}
                        fill
                        sizes="(min-width: 1024px) 220px, 50vw"
                        className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-[#0b1d3f]/0 group-hover:bg-[#0b1d3f]/40 transition-colors grid place-items-center">
                        <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden />
                      </span>
                    </div>
                    <b className="font-royal text-[17px] text-[#0b1d3f] leading-snug block group-hover:text-[#a3171e] transition-colors">
                      {d.label}
                    </b>
                    <small className="text-[#5b6174] text-[12px] mt-0.5">{d.sub}</small>
                  </button>
                ))}
              </div>

              {/* Dải xác nhận tính hợp pháp */}
              <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#e7dcc3] bg-[#fbf7ee] divide-y sm:divide-y-0 sm:divide-x divide-[#e7dcc3]">
                {trustItems.map((t) => (
                  <div key={t.text} className="p-4 flex items-start gap-3">
                    <t.Icon className="w-5 h-5 text-[#a3171e] shrink-0 mt-0.5" aria-hidden />
                    <span className="text-[13px] text-[#27324a] leading-snug">{t.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Hồ sơ năng lực: dự án thực tế (kèm ảnh scan hợp đồng) */}
      <section className="py-20 lg:py-28 bg-[#fbf7ee] border-t border-[#e7dcc3]">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
          <SectionHead
            zh="实绩"
            label={isZh ? "实战案例" : "Hồ sơ năng lực"}
            title={isZh ? "五大跨境重点投资与并购实战项目" : "5 dự án trọng điểm đã thực hiện tại Việt Nam"}
            desc={
              isZh
                ? "合同与实务证据闭环，见证我们协助中资企业在越南实现合规落地与商业成功。"
                : "Hồ sơ hợp đồng và thẩm định thực tế, minh chứng cho năng lực thực thi các giao dịch FDI và M&A quy mô lớn."
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECT_ASSETS.map((p, idx) => {
              const thumb = p.contracts?.[0];
              const count = p.contracts?.length ?? 0;
              return (
                <article
                  key={idx}
                  className="group bg-white border border-[#e7dcc3] flex flex-col shadow-[0_8px_24px_rgba(11,29,63,0.06)] hover:border-[#c29a45] hover:-translate-y-1 transition-all"
                >
                  <button
                    type="button"
                    onClick={() => thumb && open(thumb, p.name)}
                    disabled={!thumb}
                    className="relative aspect-[4/3] bg-[#fbf7ee] border-b border-[#e7dcc3] overflow-hidden cursor-zoom-in disabled:cursor-default"
                    aria-label={p.name}
                  >
                    {thumb ? (
                      <Image
                        src={thumb}
                        alt={p.name}
                        fill
                        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span className="absolute inset-0 grid place-items-center text-[#c29a45]">
                        <FileText className="w-10 h-10" aria-hidden />
                      </span>
                    )}
                    <span className="absolute top-3 left-3 bg-[#0b1d3f] text-[#f0d28a] font-royal font-bold text-[18px] px-3 py-0.5 border border-[#c29a45]">
                      0{idx + 1}
                    </span>
                    {count > 1 && (
                      <span className="absolute top-3 right-3 bg-white/90 text-[#0b1d3f] text-[11px] font-semibold px-2 py-0.5">
                        {count} {isZh ? "份材料" : "tài liệu"}
                      </span>
                    )}
                    <span className="absolute inset-0 bg-[#0b1d3f]/0 group-hover:bg-[#0b1d3f]/35 transition-colors grid place-items-center">
                      <ZoomIn className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden />
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-semibold text-[#c29a45] uppercase tracking-[1.5px] block mb-1">
                        {p.clientZh}
                      </span>
                      <b className="font-royal text-[20px] leading-snug text-[#0b1d3f] group-hover:text-[#a3171e] transition-colors block">
                        {p.name}
                      </b>
                      <p className="text-[12.5px] text-[#5b6174] m-0 mt-1.5 flex items-start gap-1.5">
                        <Building2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#a3171e]" aria-hidden />
                        <span>
                          {isZh ? "客户：" : "Khách hàng: "}
                          {p.client}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => thumb && open(thumb, p.name)}
                      disabled={!thumb}
                      className="inline-flex items-center justify-center gap-1.5 text-[12px] text-[#a3171e] font-semibold border border-[#a3171e] px-4 py-2 hover:bg-[#a3171e] hover:text-white transition-all cursor-pointer disabled:opacity-40 disabled:cursor-default"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden />
                      <span>{isZh ? "查看合同材料" : "Xem hồ sơ hợp đồng"}</span>
                    </button>
                  </div>
                </article>
              );
            })}

            {/* Ô kêu gọi hành động lấp chỗ trống cuối lưới */}
            <a
              href="#lienhe-cta"
              className="group relative overflow-hidden bg-gradient-to-br from-[#0b1d3f] to-[#16336a] text-white border-t-4 border-t-[#a3171e] p-8 flex flex-col justify-between min-h-[260px] hover:shadow-xl transition-shadow"
            >
              <span
                aria-hidden
                className="pointer-events-none select-none absolute -right-4 -bottom-10 font-chinese font-bold text-[170px] leading-none text-transparent"
                style={{ WebkitTextStroke: "1px rgba(240,210,138,0.2)" }}
              >
                案
              </span>
              <div className="relative">
                <span className="text-[12px] tracking-[3px] uppercase text-[#f0d28a] font-medium">
                  {isZh ? "更多案例" : "Hồ sơ khác"}
                </span>
                <h3 className="font-royal font-bold text-[28px] leading-snug mt-2 mb-0">
                  {isZh ? "需要查看更多同类案件的资料？" : "Cần xem thêm hồ sơ cùng lĩnh vực với dự án của bạn?"}
                </h3>
              </div>
              <span className="relative inline-flex items-center gap-2 text-[#f0d28a] font-semibold text-[13px] uppercase tracking-[1.5px] group-hover:gap-3 transition-all">
                {isZh ? "联系律师" : "Liên hệ luật sư"} <ArrowUpRight className="w-4 h-4" aria-hidden />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 9. Bằng khen & Huân chương cấp Quốc gia (nền tối, như phòng trưng bày) */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-[radial-gradient(700px_400px_at_10%_0,rgba(194,154,69,0.2),transparent_60%),linear-gradient(135deg,#071530,#102a58)] text-white border-t border-[#e7dcc3]">
        <div className="relative max-w-[1180px] mx-auto px-6 sm:px-10">
          <SectionHead
            dark
            zh="荣誉"
            label={isZh ? "殊荣表彰" : "Vinh danh & Khen thưởng"}
            title={isZh ? "国家级与行业权威荣誉" : "Bằng khen & Huân chương cấp Quốc gia"}
            desc={
              isZh
                ? "近三十年稳健合规执业，万益屡获中央文明办、司法部及律师协会国家级最高荣誉表彰。"
                : "Gần 30 năm phát triển, hệ thống Vạn Ích nhiều lần được Ủy ban Văn minh Trung ương, Bộ Tư pháp và Hiệp hội Luật sư toàn quốc khen tặng."
            }
          />

          {AWARD_ASSETS.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Chứng thư nổi bật */}
              <button
                type="button"
                onClick={() => open(AWARD_ASSETS[0].src, AWARD_ASSETS[0].title)}
                className="lg:col-span-5 text-left group relative p-4 border border-[#c29a45]/60 bg-white/[0.04] hover:bg-white/[0.08] transition-colors cursor-zoom-in"
                aria-label={AWARD_ASSETS[0].title}
              >
                <GoldCorners />
                <div className="relative aspect-[4/5] bg-[#fbf7ee] overflow-hidden">
                  <Image
                    src={AWARD_ASSETS[0].src}
                    alt={AWARD_ASSETS[0].title}
                    fill
                    sizes="(min-width: 1024px) 460px, 100vw"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-4 flex items-end justify-between gap-4">
                  <div>
                    <span className="font-chinese text-[13px] text-[#f0d28a] font-semibold block mb-1">
                      {AWARD_ASSETS[0].titleZh}
                    </span>
                    <h3 className="font-royal font-bold text-[24px] leading-snug text-white m-0">
                      {AWARD_ASSETS[0].title}
                    </h3>
                  </div>
                  <Award className="w-6 h-6 text-[#c29a45] shrink-0" aria-hidden />
                </div>
              </button>

              {/* Các chứng thư còn lại */}
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4 content-start">
                {AWARD_ASSETS.slice(1).map((aw, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => open(aw.src, aw.title)}
                    className="text-left group relative p-3 border border-[#c29a45]/40 bg-white/[0.04] hover:border-[#c29a45] hover:bg-white/[0.08] transition-all cursor-zoom-in"
                    aria-label={aw.title}
                  >
                    <div className="relative aspect-[3/4] bg-[#fbf7ee] overflow-hidden mb-3">
                      <Image
                        src={aw.src}
                        alt={aw.title}
                        fill
                        sizes="(min-width: 1024px) 220px, 50vw"
                        className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-[#0b1d3f]/0 group-hover:bg-[#0b1d3f]/40 transition-colors grid place-items-center">
                        <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden />
                      </span>
                    </div>
                    <span className="font-chinese text-[11.5px] text-[#f0d28a] font-semibold block mb-0.5">
                      {aw.titleZh}
                    </span>
                    <h4 className="font-royal font-bold text-[15.5px] leading-snug text-white m-0">{aw.title}</h4>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 10. Trụ sở thực tế tại Hà Nội, Nam Ninh */}
      <section id="dia-chi" className="py-20 lg:py-28 bg-[#fbf7ee] border-t border-[#e7dcc3]">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
          <SectionHead
            zh="驻所"
            label={isZh ? "办公实体" : "Trụ sở hoạt động"}
            title={isZh ? "河内与南宁实体办公机构" : "Trụ sở Hà Nội & Tổng sở Nam Ninh"}
            desc={
              isZh
                ? "两地实体律所无缝协作，为客户提供中越跨境法务面对面当面研判与闭环支持。"
                : "Văn phòng thực tế sẵn sàng tiếp đón và làm việc trực tiếp cùng quý khách hàng tại Thủ đô Hà Nội và Nam Ninh."
            }
          />

          {/* Bento ảnh văn phòng */}
          <div className="grid grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3 lg:h-[480px] mb-10">
            {officePhotos.map((ph) => (
              <button
                key={ph.src}
                type="button"
                onClick={() => open(ph.src, ph.title)}
                className={`relative overflow-hidden border border-[#e7dcc3] group cursor-zoom-in aspect-[4/3] lg:aspect-auto ${ph.span}`}
                aria-label={ph.title}
              >
                <Image
                  src={ph.src}
                  alt={ph.cap}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06122b]/85 to-transparent p-4 pt-10 flex items-center justify-between text-white">
                  <span className="text-[12.5px] font-semibold tracking-wide">{ph.cap}</span>
                  <ZoomIn className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden />
                </span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Trụ sở Hà Nội */}
            <article className="relative bg-white border-2 border-[#a3171e] p-7 sm:p-8 shadow-md flex flex-col">
              <span className="absolute top-0 right-0 bg-[#a3171e] text-white px-4 py-1 text-[11px] font-semibold uppercase tracking-[2px]">
                Việt Nam
              </span>
              <span className="font-chinese font-bold text-[#a3171e] text-sm tracking-[2px] block mb-1">
                越南办事处 · 首都河内
              </span>
              <h3 className="font-royal font-bold text-[30px] text-[#0b1d3f] mb-5 leading-tight">
                Văn phòng Vạn Ích (Hà Nội)
              </h3>

              <ul className="list-none p-0 m-0 space-y-4 text-[14.5px] text-[#27324a] flex-1">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#a3171e] shrink-0 mt-0.5" aria-hidden />
                  <div>
                    <b>{isZh ? "办公地址：" : "Địa chỉ trụ sở thực tế:"}</b>
                    <p className="text-[#5b6174] m-0 mt-0.5">{hanoiAddress}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-[#a3171e] shrink-0 mt-0.5" aria-hidden />
                  <div>
                    <b>{isZh ? "案件对接人：" : "Đầu mối tiếp nhận hồ sơ:"}</b>
                    <p className="text-[#5b6174] m-0 mt-0.5">
                      {isZh ? "蒋女贞律师（河内及北京分所）" : "Luật sư Tưởng Nữ Trinh (Chi nhánh Hà Nội & Bắc Kinh)"}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#a3171e] shrink-0 mt-0.5" aria-hidden />
                  <div>
                    <b>Hotline / Zalo / WeChat:</b>
                    <p className="text-[#a3171e] font-bold m-0 mt-0.5 text-lg">15277020681</p>
                  </div>
                </li>
              </ul>

              <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t border-[#f0ebd9]">
                <a
                  href="tel:15277020681"
                  className="inline-flex items-center gap-2 bg-[#a3171e] text-white text-[12px] font-semibold uppercase tracking-[1.3px] px-5 py-3 hover:brightness-110 transition-all"
                >
                  <Phone className="w-4 h-4" aria-hidden /> {isZh ? "拨打电话" : "Gọi ngay"}
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hanoiAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#a3171e] text-[#a3171e] text-[12px] font-semibold uppercase tracking-[1.3px] px-5 py-3 hover:bg-[#a3171e] hover:text-white transition-all"
                >
                  <Navigation className="w-4 h-4" aria-hidden /> {isZh ? "查看地图" : "Chỉ đường"}
                </a>
              </div>
            </article>

            {/* Tổng sở Nam Ninh */}
            <article className="relative bg-white border border-[#c29a45] p-7 sm:p-8 shadow-sm flex flex-col">
              <span className="absolute top-0 right-0 bg-[#0b1d3f] text-[#f0d28a] px-4 py-1 text-[11px] font-semibold uppercase tracking-[2px]">
                China HQ
              </span>
              <span className="font-chinese font-bold text-[#c29a45] text-sm tracking-[2px] block mb-1">
                中国总所 · 广西南宁
              </span>
              <h3 className="font-royal font-bold text-[30px] text-[#0b1d3f] mb-5 leading-tight">
                Tổng sở Vạn Ích (Nam Ninh)
              </h3>

              <ul className="list-none p-0 m-0 space-y-4 text-[14.5px] text-[#27324a] flex-1">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#c29a45] shrink-0 mt-0.5" aria-hidden />
                  <div>
                    <b>{isZh ? "总所地址：" : "Địa chỉ trụ sở chính:"}</b>
                    <p className="text-[#5b6174] m-0 mt-0.5">
                      {isZh
                        ? "中国广西壮族自治区南宁市九洲国际大厦27层。"
                        : "Tầng 27, Tòa nhà Cửu Châu Quốc Tế, TP. Nam Ninh, Khu tự trị dân tộc Choang Quảng Tây, Trung Quốc."}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-[#c29a45] shrink-0 mt-0.5" aria-hidden />
                  <div>
                    <b>{isZh ? "联动办公网络：" : "Mạng lưới văn phòng liên kết:"}</b>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {networkCities.map((c) => (
                        <span
                          key={c.vi}
                          className="text-[12px] border border-[#e7dcc3] bg-[#fbf7ee] text-[#27324a] px-2.5 py-0.5"
                        >
                          {isZh ? c.zh : c.vi}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#c29a45] shrink-0 mt-0.5" aria-hidden />
                  <div>
                    <b>{isZh ? "合作邮箱：" : "Email tiếp nhận hợp tác:"}</b>
                    <p className="text-[#0b1d3f] font-semibold m-0 mt-0.5">lienhe@vanichlaw.vn</p>
                  </div>
                </li>
              </ul>

              <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t border-[#f0ebd9]">
                <a
                  href="mailto:lienhe@vanichlaw.vn"
                  className="inline-flex items-center gap-2 bg-[#0b1d3f] text-[#f0d28a] text-[12px] font-semibold uppercase tracking-[1.3px] px-5 py-3 hover:bg-[#16336a] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden /> {isZh ? "发送邮件" : "Gửi email"}
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 11. CTA cuối trang */}
      <section
        id="lienhe-cta"
        className="relative overflow-hidden bg-[radial-gradient(700px_400px_at_90%_0,rgba(194,154,69,0.2),transparent_60%),linear-gradient(135deg,#071530,#102a58)] text-white border-t-4 border-t-[#a3171e] py-[72px]"
      >
        <div
          aria-hidden
          className="absolute -left-8 -bottom-[150px] font-chinese font-bold text-[520px] leading-none text-transparent select-none pointer-events-none"
          style={{ WebkitTextStroke: "1px rgba(194,154,69,0.18)" }}
        >
          律
        </div>

        <div className="relative max-w-[1180px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10 items-center">
          <div>
            <div className="text-[12px] font-medium tracking-[3px] uppercase text-[#f0d28a] flex items-center mb-3">
              <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">委托</b>
              {isZh ? "法律咨询" : "Liên hệ luật sư"}
            </div>
            <h2 className="font-royal font-bold text-[36px] sm:text-[46px] text-white leading-tight mt-3 mb-0">
              {isZh ? (
                <>
                  直接与 <i className="text-[#f0d28a] font-normal not-italic">主办涉外律师</i> 沟通业务（越文或中文）
                </>
              ) : (
                <>
                  Nói chuyện trực tiếp với <i className="text-[#f0d28a] font-normal not-italic">luật sư</i> bằng tiếng Việt hoặc 中文
                </>
              )}
            </h2>
            <p className="text-[#b6c0d6] text-[15px] mt-3 mb-0">
              {isZh
                ? "24个工作小时内迅速答复 · 正式立案前出具书面工作方案与费用报价"
                : "Phản hồi trong 24 giờ làm việc · Báo phí và giải pháp bằng văn bản trước khi ký kết"}
            </p>
          </div>

          <div className="bg-white/[0.06] backdrop-blur-sm border border-[#c29a45]/50 p-6 sm:p-7">
            <ul className="list-none p-0 m-0 space-y-4 mb-6">
              <li className="flex items-center gap-3 text-[14.5px]">
                <Phone className="w-5 h-5 text-[#f0d28a] shrink-0" aria-hidden />
                <span>15277020681 <span className="text-[#b6c0d6]">(Hotline / Zalo / WeChat)</span></span>
              </li>
              <li className="flex items-center gap-3 text-[14.5px]">
                <Mail className="w-5 h-5 text-[#f0d28a] shrink-0" aria-hidden />
                <span>lienhe@vanichlaw.vn</span>
              </li>
              <li className="flex items-center gap-3 text-[14.5px]">
                <Clock className="w-5 h-5 text-[#f0d28a] shrink-0" aria-hidden />
                <span>{isZh ? "24个工作小时内答复" : "Phản hồi trong 24 giờ làm việc"}</span>
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:15277020681"
                className="flex-1 inline-flex items-center justify-center gap-2.5 bg-gradient-to-b from-[#f0d28a] to-[#c29a45] text-[#06122b] font-semibold text-[13px] tracking-[1.3px] uppercase px-6 py-4 shadow-md hover:brightness-105 transition-all"
              >
                <Phone className="w-4 h-4" aria-hidden />
                <span>{isZh ? "致电咨询" : "Gọi 15277020681"}</span>
              </a>
              <a
                href="mailto:lienhe@vanichlaw.vn"
                className="flex-1 inline-flex items-center justify-center gap-2.5 text-white font-semibold text-[13px] tracking-[1.3px] uppercase px-6 py-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10 transition-all"
              >
                <Mail className="w-4 h-4" aria-hidden />
                <span>{isZh ? "邮件咨询" : "Gửi email tư vấn"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox xem ảnh scan */}
      {lightboxImg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImg.title}
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-[#030a1a]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-5xl max-h-[92vh] border-2 border-[#c29a45] shadow-2xl flex flex-col cursor-default"
          >
            <div className="flex justify-between items-center gap-4 px-5 py-3 border-b border-[#e7dcc3] bg-[#fbf7ee]">
              <h3 className="font-royal font-bold text-lg text-[#0b1d3f] truncate m-0">{lightboxImg.title}</h3>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="shrink-0 w-9 h-9 grid place-items-center text-[#5b6174] hover:text-white hover:bg-[#a3171e] transition-colors cursor-pointer"
                aria-label={isZh ? "关闭" : "Đóng"}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative flex-1 min-h-[60vh] bg-[#f4f1e8]">
              <Image
                src={lightboxImg.src}
                alt={lightboxImg.title}
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-contain"
              />
            </div>
            <div className="px-5 py-2 text-[11.5px] text-[#5b6174] border-t border-[#e7dcc3] flex justify-between">
              <span>{isZh ? "点击空白处或按 Esc 关闭" : "Bấm ra ngoài hoặc nhấn Esc để đóng"}</span>
              <span className="text-[#a3171e] font-semibold">{isZh ? "原件扫描" : "Bản scan gốc"}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}