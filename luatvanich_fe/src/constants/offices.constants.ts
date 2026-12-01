import type { BilingualText } from "./site.constants";

export interface OfficeExtraConfigItem {
  country: "vn" | "cn";
  cityVi: string;
  cityZh: string;
  isHq: boolean;
  badgeVi: string;
  badgeZh: string;
  subZh: string;
  tagsVi: string[];
  tagsZh: string[];
  teamCount: number;
  gmapsUrl: string;
}

export const OFFICES_PAGE = {
  hero: {
    eyebrowHanzi: "办事处",
    eyebrowLabel: { vi: "Mạng lưới", zh: "办公网络" } as BilingualText,
    breadcrumbHome: { vi: "Trang chủ", zh: "首页" } as BilingualText,
    breadcrumbAbout: { vi: "Giới thiệu", zh: "关于我们" } as BilingualText,
    breadcrumbCurrent: { vi: "Văn phòng đại diện", zh: "办事处" } as BilingualText,
    titlePrefix: { vi: "Văn phòng & ", zh: "办公室与 " } as BilingualText,
    titleHighlight: { vi: "đại diện", zh: "跨境代表机构" } as BilingualText,
    description: {
      vi: "Năm điểm làm việc tại Việt Nam và Trung Quốc, để bạn gặp luật sư gần nơi giao dịch nhất.",
      zh: "在越南与中国设有实体执业点，让您在最靠近商业活动发生地直接会面专业律师。",
    } as BilingualText,
  },
  metrics: [
    { value: "5", label: { vi: "điểm làm việc", zh: "处实体办公室" } as BilingualText },
    { value: "2", label: { vi: "quốc gia: Việt Nam & Trung Quốc", zh: "中越两国" } as BilingualText },
    { value: "3", label: { vi: "ngôn ngữ: Việt, 中文, EN", zh: "工作语言: 越、中、英" } as BilingualText },
    { value: "1", label: { vi: "đầu mối đặt lịch chung", zh: "统一预约中枢" } as BilingualText },
  ],
  filter: {
    all: { vi: "Tất cả", zh: "全部" } as BilingualText,
    vn: { vi: "Việt Nam", zh: "越南" } as BilingualText,
    cn: { vi: "Trung Quốc", zh: "中国" } as BilingualText,
  },
  extraConfig: {
    hanoi_hq: {
      country: "vn",
      cityVi: "Hà Nội",
      cityZh: "河内",
      isHq: true,
      badgeVi: "Văn phòng chính",
      badgeZh: "核心总所",
      subZh: "河内",
      tagsVi: ["VI", "中文", "EN", "FDI", "Tranh tụng"],
      tagsZh: ["越文", "中文", "英文", "外商投资", "国际诉讼"],
      teamCount: 15,
      gmapsUrl: "https://www.google.com/maps/search/?api=1&query=Dong+Ngac+Bac+Tu+Liem+Ha+Noi",
    },
    chongzuo_branch: {
      country: "cn",
      cityVi: "Sùng Tả",
      cityZh: "崇左",
      isHq: false,
      badgeVi: "Đầu mối biên mậu",
      badgeZh: "边贸前哨",
      subZh: "崇左",
      tagsVi: ["中文", "VI", "Biên mậu", "Logistics", "Hữu Nghị Quan"],
      tagsZh: ["中文", "越文", "边境贸易", "口岸物流", "友谊关通道"],
      teamCount: 12,
      gmapsUrl: "https://www.google.com/maps/search/?api=1&query=Chongzuo+Guangxi+China",
    },
    nanning_hq: {
      country: "cn",
      cityVi: "Nam Ninh",
      cityZh: "南宁",
      isHq: true,
      badgeVi: "Tổng bộ Trung Quốc",
      badgeZh: "中国总部",
      subZh: "南宁",
      tagsVi: ["中文", "VI", "EN", "Đầu tư ASEAN", "Tài chính"],
      tagsZh: ["中文", "越文", "英文", "东盟投资", "涉外金融"],
      teamCount: 200,
      gmapsUrl: "https://www.google.com/maps/search/?api=1&query=Jiuzhou+International+Nanning+China",
    },
    bacninh_branch: {
      country: "vn",
      cityVi: "Bắc Ninh",
      cityZh: "北宁",
      isHq: false,
      badgeVi: "Chi nhánh KCN",
      badgeZh: "工业区办事处",
      subZh: "北宁",
      tagsVi: ["VI", "中文", "VSIP", "Nhà xưởng FDI", "Lao động"],
      tagsZh: ["越文", "中文", "VSIP桂武", "厂房落地", "用工合规"],
      teamCount: 8,
      gmapsUrl: "https://www.google.com/maps/search/?api=1&query=Bac+Ninh+Vietnam",
    },
    beijing_branch: {
      country: "cn",
      cityVi: "Bắc Kinh",
      cityZh: "北京",
      isHq: false,
      badgeVi: "Văn phòng chiến lược",
      badgeZh: "战略分所",
      subZh: "北京",
      tagsVi: ["中文", "EN", "Doanh nghiệp TW", "CIETAC", "M&A"],
      tagsZh: ["中文", "英文", "央企出海", "CIETAC仲裁", "跨国并购"],
      teamCount: 18,
      gmapsUrl: "https://www.google.com/maps/search/?api=1&query=Beijing+China",
    },
  } as Record<string, OfficeExtraConfigItem>,
  list: {
    eyebrowHanzi: "驻点",
    eyebrowLabel: { vi: "Từng điểm làm việc", zh: "各实体办公室与常驻机构" } as BilingualText,
    description: {
      vi: "Mỗi văn phòng có luật sư phụ trách, giờ làm việc và đầu mối liên hệ riêng. Bấm \"Đặt lịch\" để hẹn gặp trực tiếp.",
      zh: "每个办公室均配置主办律师、专属工作时间与直联通道。点击“预约会见”可安排现场或远程视频对接。",
    } as BilingualText,
    bookAction: { vi: "Đặt lịch tại văn phòng", zh: "预约现场会面" } as BilingualText,
    mapAction: { vi: "Mở bản đồ", zh: "打开地图" } as BilingualText,
    realPhotoBadge: { vi: "Ảnh thực tế", zh: "实景拍摄" } as BilingualText,
    teamSuffix: { vi: "luật sư và chuyên viên", zh: "位执业律师及专家" } as BilingualText,
    emptyTitle: { vi: "Không tìm thấy văn phòng", zh: "未找到该地区的办公室" } as BilingualText,
    emptyDesc: {
      vi: "Khu vực này hiện chưa có văn phòng chi nhánh. Quý khách vui lòng chọn khu vực khác hoặc liên hệ Trụ sở chính Hà Nội.",
      zh: "当前筛选国家或地区暂未设有常设办公室。请选择其他区域或直接联系河内总所。",
    } as BilingualText,
    contactHqBtn: { vi: "Liên hệ Trụ sở chính", zh: "联系河内总所" } as BilingualText,
  },
} as const;

export interface FooterOfficeItem {
  id: string;
  title: BilingualText;
  address: BilingualText;
  phones?: { label: string; href: string }[];
  email?: string;
  fanpage?: string;
}

export const FOOTER_OFFICES: FooterOfficeItem[] = [
  {
    id: "hanoi",
    title: {
      vi: "Văn phòng Hà Nội (Chi nhánh VN)",
      zh: "河内办公室（越南分支机构）",
    },
    address: {
      vi: "Số 17 đường số 23, KĐT Thành phố Giao Lưu, phường Đông Ngạc, Hà Nội",
      zh: "越南河内市 Đông Ngạc 坊，交流城都市区23号路17号",
    },
    phones: [
      { label: "033 8875783", href: "tel:0338875783" },
      { label: "0375042370", href: "tel:0375042370" },
    ],
    email: "vanichglobal@gmail.com",
    fanpage: "Văn phòng Luật Vạn Ích Hà Nội",
  },
  {
    id: "sungta",
    title: {
      vi: "Chi nhánh Sùng Tả (Cửa khẩu TQ)",
      zh: "崇左分所（边境口岸前沿）",
    },
    address: {
      vi: "Khu hợp tác kinh tế biên giới Hữu Nghị Quan, TP. Bằng Tường / Sùng Tả",
      zh: "广西崇左市友谊关口岸联检大楼 / 凭祥综合保税区",
    },
  },
  {
    id: "namninh",
    title: {
      vi: "Tổng sở Nam Ninh (Trung Quốc)",
      zh: "广西南宁总所（中国总部）",
    },
    address: {
      vi: "Tầng 27, Tòa nhà Cửu Châu Quốc Tế, số 9 đường Trung Tân, TP. Nam Ninh",
      zh: "南宁市青秀区中新路9号九洲国际大厦27层",
    },
  },
];
