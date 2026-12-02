import { SITE_INFO, type BilingualText } from "./site.constants";

export interface HeaderDropdownItem {
  label: BilingualText;
  subLabel: BilingualText;
  hrefSuffix: string;
  anchorId?: string;
}

export interface HeaderServiceMenuItem {
  label: BilingualText;
  subLabel: BilingualText;
  tabIndex: number;
}

export const HEADER_NAV = {
  topLevel: {
    home: { vi: "Trang chủ", zh: "首页" },
    about: { vi: "Giới thiệu", zh: "关于我们" },
    services: { vi: "Dịch vụ pháp lý", zh: "法律服务" },
    handbook: { vi: "Cẩm nang", zh: "实务指南" },
    cta: { vi: "Đặt lịch tư vấn", zh: "预约咨询" },
    mobileMenuOpen: { vi: "Đóng", zh: "关闭" },
    mobileMenuClosed: { vi: "Menu", zh: "菜单" },
    mobileCta: { vi: "Đặt lịch tư vấn →", zh: "预约咨询 →" },
  },
  aria: {
    openAbout: { vi: "Mở menu Giới thiệu", zh: "展开关于我们菜单" },
    openServices: { vi: "Mở menu Dịch vụ pháp lý", zh: "展开法律服务菜单" },
    openHandbook: { vi: "Mở menu Cẩm nang", zh: "展开实务指南菜单" },
  },
  aboutDropdown: [
    {
      label: { vi: "Về Luật Vạn Ích", zh: "关于万益" },
      subLabel: { vi: "万益", zh: "About" },
      hrefSuffix: "/about",
    },
    {
      label: { vi: "Đội ngũ luật sư", zh: "律师团队" },
      subLabel: { vi: "团队", zh: "Team" },
      hrefSuffix: "/lawyers",
    },
    {
      label: { vi: "Mạng lưới văn phòng", zh: "办公网络" },
      subLabel: { vi: "网络", zh: "Offices" },
      hrefSuffix: "/offices",
    },
  ] as HeaderDropdownItem[],
  servicesMegaMenu: {
    columns: [
      {
        title: { vi: "Doanh nghiệp & đầu tư", zh: "企业与投资" },
        allLabel: { vi: "Tất cả →", zh: "查看全部 →" },
        items: [
          {
            label: { vi: "Đầu tư nước ngoài", zh: "外商投资" },
            subLabel: { vi: "外商投资", zh: "FDI" },
            tabIndex: 0,
          },
          {
            label: { vi: "Hợp đồng song ngữ", zh: "双语合同" },
            subLabel: { vi: "双语合同", zh: "Contracts" },
            tabIndex: 1,
          },
          {
            label: { vi: "Lao động & nhân sự", zh: "劳动用工" },
            subLabel: { vi: "劳动用工", zh: "Labor" },
            tabIndex: 4,
          },
        ] as HeaderServiceMenuItem[],
      },
      {
        title: { vi: "Tranh chấp & giao dịch", zh: "争议与交易" },
        allLabel: { vi: "Tất cả →", zh: "查看全部 →" },
        items: [
          {
            label: { vi: "Tranh tụng & trọng tài", zh: "诉讼仲裁" },
            subLabel: { vi: "诉讼仲裁", zh: "Disputes" },
            tabIndex: 2,
          },
          {
            label: { vi: "Thu hồi nợ", zh: "债务追收" },
            subLabel: { vi: "债务追收", zh: "Recovery" },
            tabIndex: 3,
          },
          {
            label: { vi: "Mua bán & sáp nhập", zh: "并购重组" },
            subLabel: { vi: "并购重组", zh: "M&A" },
            tabIndex: 5,
          },
        ] as HeaderServiceMenuItem[],
      },
    ],
    urgentBox: {
      title: { vi: "Cần tư vấn gấp?", zh: "需要紧急咨询？" },
      phone: SITE_INFO.contact.urgentHotline.display,
      description: {
        vi: "Luật sư phản hồi trong 24 giờ làm việc.",
        zh: "律师将在24个工作小时内回复。",
      },
      cta: { vi: "Đặt lịch", zh: "立即预约" },
    },
  },
  handbookDropdown: [
    {
      label: { vi: "Góc nhìn pháp lý", zh: "法律视角" },
      subLabel: { vi: "观点", zh: "Insights" },
      hrefSuffix: "/posts",
    },
    {
      label: { vi: "Từ điển Việt – Trung", zh: "越中词典" },
      subLabel: { vi: "词典", zh: "Glossary" },
      hrefSuffix: "#thuatngu",
      anchorId: "thuatngu",
    },
    {
      label: { vi: "Quy trình làm việc", zh: "工作流程" },
      subLabel: { vi: "流程", zh: "Workflow" },
      hrefSuffix: "#quytrinh",
      anchorId: "quytrinh",
    },
  ] as HeaderDropdownItem[],
  mobileItems: [
    { label: { vi: "Trang chủ", zh: "首页" }, hrefSuffix: "", matchKey: "home" },
    { label: { vi: "Về Luật Vạn Ích", zh: "关于万益" }, hrefSuffix: "/about", matchKey: "about" },
    { label: { vi: "Dịch vụ pháp lý", zh: "法律服务" }, hrefSuffix: "/legal-services", matchKey: "services" },
    { label: { vi: "Đội ngũ luật sư", zh: "律师团队" }, hrefSuffix: "/lawyers", matchKey: "lawyers" },
    { label: { vi: "Cẩm nang pháp lý", zh: "实务指南" }, hrefSuffix: "/posts", matchKey: "posts" },
    { label: { vi: "Mạng lưới văn phòng", zh: "办公网络" }, hrefSuffix: "/offices", matchKey: "offices" },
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
  { id: "nentang",   num: "02", label: { vi: "Danh hiệu",  zh: "资质" } },
  { id: "giayphep",  num: "03", label: { vi: "Giấy phép",  zh: "证照" } },
  { id: "doingu",    num: "04", label: { vi: "Đội ngũ",    zh: "团队" } },
  { id: "uuthe",     num: "05", label: { vi: "Lợi thế",    zh: "优势" } },
  { id: "dichvu",    num: "06", label: { vi: "Dịch vụ",    zh: "业务" } },
  { id: "mangluoi",  num: "07", label: { vi: "Mạng lưới",  zh: "网络" } },
  { id: "lienhe",    num: "08", label: { vi: "Liên hệ",    zh: "联系" } },
] as const;

export const SIDERAIL_ABOUT_SECTIONS = [
  { id: "ten-goi",    num: "01", label: { vi: "Tên gọi",   zh: "名称" } },
  { id: "su-menh",    num: "02", label: { vi: "Sứ mệnh",   zh: "使命" } },
  { id: "chang-duong", num: "03", label: { vi: "Lịch sử",  zh: "历程" } },
  { id: "co-cau",     num: "04", label: { vi: "Cơ cấu",    zh: "架构" } },
  { id: "cach-lam",   num: "05", label: { vi: "Quy trình", zh: "流程" } },
  { id: "nguyen-tac", num: "06", label: { vi: "Nguyên tắc", zh: "准则" } },
  { id: "lienhe-cta", num: "07", label: { vi: "Liên hệ",   zh: "联系" } },
] as const;

export const SIDERAIL_NHAT_HUY_SECTIONS = [
  { id: "gioithieu",  num: "01", label: { vi: "Giới thiệu",  zh: "简介" } },
  { id: "kynang",     num: "02", label: { vi: "Kỹ năng",     zh: "技术" } },
  { id: "kinhnghiem", num: "03", label: { vi: "Kinh nghiệm", zh: "经历" } },
  { id: "duan",       num: "04", label: { vi: "Dự án",       zh: "项目" } },
  { id: "hocvan",     num: "05", label: { vi: "Học vấn",     zh: "学历" } },
  { id: "lienhe",     num: "06", label: { vi: "Liên hệ",     zh: "联系" } },
] as const;

export const SIDERAIL_ANCHOR_IDS = [
  "top",
  "gioithieu",
  "nentang",
  "giayphep",
  "doingu",
  "uuthe",
  "dichvu",
  "mangluoi",
  "lienhe",
] as const;

export const SIDERAIL_PAGE_TITLES = {
  default: { vi: "Luật Vạn Ích", zh: "万益律所" },
  legalServices: { vi: "Dịch vụ pháp lý", zh: "法律服务" },
  posts: { vi: "Tiêu điểm luật", zh: "法治动态" },
  offices: { vi: "Văn phòng đại diện", zh: "代表处网络" },
  about: { vi: "Về Vạn Ích", zh: "关于万益" },
  lawyerDetail: { vi: "Hồ sơ luật sư", zh: "律师档案" },
  lawyers: { vi: "Danh sách luật sư", zh: "律师名录" },
} as const;

export const SIDERAIL_CONTROLS = {
  homeAria: { vi: "Về trang chủ", zh: "返回首页" },
  collapse: { vi: "Thu gọn thanh rail", zh: "收起侧边栏" },
  expand: { vi: "Mở rộng thanh rail", zh: "展开侧边栏" },
} as const;

export const FLOATING_CONTACT_CONFIG = {
  asideAria: { vi: "Kênh liên hệ nhanh", zh: "快速联系方式" },
  wechatTitle: { vi: "Liên hệ WeChat (微信)", zh: "微信咨询" },
  zaloTitle: { vi: "Chat qua Zalo", zh: "Zalo 咨询" },
  zaloHref: SITE_INFO.contact.zaloUrl,
  hotlineHref: SITE_INFO.contact.hanoiHotlines[0].href,
  hotlineTitle: {
    vi: `Gọi Hotline tư vấn ${SITE_INFO.contact.hanoiHotlines[0].label}`,
    zh: `拨打咨询热线 ${SITE_INFO.contact.hanoiHotlines[0].label}`,
  },
  hotlineAria: { vi: "Gọi điện thoại Hotline", zh: "拨打咨询热线" },
  scrollTopTitle: { vi: "Cuộn lên đầu trang", zh: "返回顶部" },
  wechatId: SITE_INFO.contact.branchDirector.wechat,
  wechatQrImage: SITE_INFO.contact.branchDirector.wechatQr,
  wechatModalTitle: { vi: "Quét mã WeChat (微信咨询)", zh: "微信扫码咨询" },
  wechatModalDesc: {
    vi: "Mở ứng dụng WeChat và quét mã QR dưới đây để kết nối trực tiếp với Luật sư thụ lý hồ sơ.",
    zh: "打开微信扫一扫下方二维码，即可直接联系主办律师。",
  },
  wechatModalClose: { vi: "Đã hiểu", zh: "我知道了" },
  closeAria: { vi: "Đóng", zh: "关闭" },
} as const;
