import { SITE_INFO, type BilingualText } from "./site.constants";

export interface HeaderDropdownItem {
  label: string;
  zhLabel: string;
  hrefSuffix: string;
  anchorId?: string;
}

export interface HeaderServiceMenuItem {
  label: string;
  zhLabel: string;
  tabIndex: number;
}

export const HEADER_NAV = {
  topLevel: {
    home: "Trang chủ",
    about: "Giới thiệu",
    services: "Dịch vụ pháp lý",
    handbook: "Cẩm nang",
    cta: "Đặt lịch tư vấn",
    mobileMenuOpen: "Đóng",
    mobileMenuClosed: "Menu",
    mobileCta: "Đặt lịch tư vấn →",
  },
  aboutDropdown: [
    { label: "Về Luật Vạn Ích", zhLabel: "万益", hrefSuffix: "/about" },
    { label: "Đội ngũ luật sư", zhLabel: "团队", hrefSuffix: "/lawyers" },
    { label: "Mạng lưới văn phòng", zhLabel: "网络", hrefSuffix: "/offices" },
  ] as HeaderDropdownItem[],
  servicesMegaMenu: {
    columns: [
      {
        title: "Doanh nghiệp & đầu tư",
        allLabel: "Tất cả →",
        items: [
          { label: "Đầu tư nước ngoài", zhLabel: "外商投资", tabIndex: 0 },
          { label: "Hợp đồng song ngữ", zhLabel: "双语合同", tabIndex: 1 },
          { label: "Lao động & nhân sự", zhLabel: "劳动用工", tabIndex: 4 },
        ] as HeaderServiceMenuItem[],
      },
      {
        title: "Tranh chấp & giao dịch",
        allLabel: "Tất cả →",
        items: [
          { label: "Tranh tụng & trọng tài", zhLabel: "诉讼仲裁", tabIndex: 2 },
          { label: "Thu hồi nợ", zhLabel: "债务追收", tabIndex: 3 },
          { label: "Mua bán & sáp nhập", zhLabel: "并购重组", tabIndex: 5 },
        ] as HeaderServiceMenuItem[],
      },
    ],
    urgentBox: {
      title: "Cần tư vấn gấp?",
      phone: SITE_INFO.contact.urgentHotline.display,
      description: "Luật sư phản hồi trong 24 giờ làm việc.",
      cta: "Đặt lịch",
    },
  },
  handbookDropdown: [
    { label: "Góc nhìn pháp lý", zhLabel: "观点", hrefSuffix: "/posts" },
    { label: "Từ điển Việt – Trung", zhLabel: "词典", hrefSuffix: "#thuatngu", anchorId: "thuatngu" },
    { label: "Quy trình làm việc", zhLabel: "流程", hrefSuffix: "#quytrinh", anchorId: "quytrinh" },
  ] as HeaderDropdownItem[],
  mobileItems: [
    { label: "Trang chủ", hrefSuffix: "", matchKey: "home" },
    { label: "Về Luật Vạn Ích", hrefSuffix: "/about", matchKey: "about" },
    { label: "Dịch vụ pháp lý", hrefSuffix: "/legal-services", matchKey: "services" },
    { label: "Đội ngũ luật sư", hrefSuffix: "/lawyers", matchKey: "lawyers" },
    { label: "Cẩm nang pháp lý", hrefSuffix: "/posts", matchKey: "posts" },
    { label: "Mạng lưới văn phòng", hrefSuffix: "/offices", matchKey: "offices" },
  ],
} as const;

export interface FooterLinkItem {
  label: BilingualText;
  hrefSuffix: string;
  anchorId?: string;
}

export const FOOTER_LINKS = {
  servicesColumnTitle: {
    vi: "Dịch vụ trọng tâm",
    zh: "核心业务领域",
  },
  servicesLinks: [
    {
      label: { vi: "Tư vấn Đầu tư FDI & Cấp phép dự án", zh: "外商直接投资 (FDI) 与项目准入" },
      hrefSuffix: "/legal-services",
    },
    {
      label: { vi: "M&A Doanh nghiệp & Thẩm định pháp lý", zh: "企业并购 (M&A) 与法律尽调" },
      hrefSuffix: "/legal-services",
    },
    {
      label: { vi: "Hợp đồng song ngữ Việt – Trung", zh: "中越双语商事合同起草与审查" },
      hrefSuffix: "/legal-services",
    },
    {
      label: { vi: "Trọng tài quốc tế (VIAC/CIETAC) & Tố tụng", zh: "商事仲裁 (VIAC/CIETAC) 与诉讼" },
      hrefSuffix: "/legal-services",
    },
    {
      label: { vi: "Tuân thủ Thuế, Lao động & Chuyển vốn", zh: "跨境税务筹划、合规与资金出境" },
      hrefSuffix: "/legal-services",
    },
  ] as FooterLinkItem[],
  exploreColumnTitle: {
    vi: "Khám phá",
    zh: "了解万益",
  },
  exploreLinks: [
    { label: { vi: "Về Luật Vạn Ích", zh: "关于万益律所" }, hrefSuffix: "/about" },
    { label: { vi: "Đội ngũ Luật sư", zh: "双语律师团队" }, hrefSuffix: "/lawyers" },
    { label: { vi: "Mạng lưới văn phòng", zh: "全球办公网络" }, hrefSuffix: "/offices" },
    { label: { vi: "Năm lợi thế cốt lõi", zh: "五大核心优势" }, hrefSuffix: "#uuthe", anchorId: "uuthe" },
    { label: { vi: "Tiêu điểm & Án lệ", zh: "涉外法治动态" }, hrefSuffix: "/posts" },
  ] as FooterLinkItem[],
  officesColumnTitle: {
    vi: "Trụ sở & Liên hệ",
    zh: "办公地址 & 咨询",
  },
} as const;

export const SIDERAIL_SECTIONS = [
  { id: "gioithieu", num: "01", label: { vi: "Giới thiệu", zh: "简介" } },
  { id: "nentang", num: "02", label: { vi: "Danh hiệu", zh: "资质" } },
  { id: "doingu", num: "03", label: { vi: "Đội ngũ", zh: "团队" } },
  { id: "uuthe", num: "04", label: { vi: "Lợi thế", zh: "优势" } },
  { id: "dichvu", num: "05", label: { vi: "Dịch vụ", zh: "业务" } },
  { id: "mangluoi", num: "06", label: { vi: "Mạng lưới", zh: "网络" } },
  { id: "lienhe", num: "07", label: { vi: "Liên hệ", zh: "联系" } },
] as const;

export const SIDERAIL_ANCHOR_IDS = [
  "top",
  "gioithieu",
  "nentang",
  "doingu",
  "uuthe",
  "dichvu",
  "mangluoi",
  "lienhe",
] as const;

export const SIDERAIL_PAGE_TITLES = {
  default: "Luật Vạn Ích",
  legalServices: "Dịch vụ pháp lý",
  posts: "Tiêu điểm luật",
  offices: "Văn phòng đại diện",
  about: "Về Vạn Ích",
  lawyerDetail: "Hồ sơ luật sư",
  lawyers: "Danh sách luật sư",
} as const;

export const FLOATING_CONTACT_CONFIG = {
  zaloHref: SITE_INFO.contact.zaloUrl,
  hotlineHref: SITE_INFO.contact.hanoiHotlines[0].href,
  hotlineTitle: `Gọi Hotline tư vấn ${SITE_INFO.contact.hanoiHotlines[0].label}`,
  wechatId: SITE_INFO.contact.branchDirector.wechat,
  wechatQrImage: SITE_INFO.images.qrLingChen,
  wechatModalTitle: "Quét mã WeChat (微信咨询)",
  wechatModalDesc:
    "Mở ứng dụng WeChat và quét mã QR dưới đây để kết nối trực tiếp với Luật sư thụ lý hồ sơ.",
  wechatModalClose: "Đã hiểu",
} as const;
