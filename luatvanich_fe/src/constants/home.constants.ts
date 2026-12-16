import { SITE_INFO, type BilingualText } from "./site.constants";
import type { StatItem } from "@/features/home/types/home.types";

export const HERO_CONTENT = {
  image: SITE_INFO.images.officeMain,
  imageAlt: {
    vi: "Sảnh Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội",
    zh: "广西万益律师事务所总部大楼及河内分所",
  },
  watermarkHanzi: "万益",
  tag: "广西万益（河内）律师事务所",
  title: {
    vi: {
      prefix: "Văn phòng Luật sư ",
      highlight: "Vạn Ích",
      suffix: " Quảng Tây tại Hà Nội",
    },
    zh: {
      prefix: "广西万益律师事务所 ",
      highlight: "河内分所",
    },
  },
  description: {
    vi: "Kết nối Việt–Trung, đồng hành pháp lý vững chắc.",
    zh: "立足东盟前沿 · 赋能中越双向投资 · 护航跨境法治走廊。",
  },
  ctas: {
    primary: {
      vi: "Liên hệ tư vấn →",
      zh: "联系咨询 →",
      anchorId: "lienhe",
    },
    secondary: {
      vi: "Xem giới thiệu",
      zh: "查看介绍",
      anchorId: "gioithieu",
    },
  },
  verticalCalligraphy: "连接中越 · 法律护航",
} as const;

export const TICKER_WORDS = [
  { vi: "Đầu tư", zh: "投资" },
  { vi: "M&A", zh: "并购" },
  { vi: "Tuân thủ", zh: "合规" },
  { vi: "Trọng tài", zh: "仲裁" },
  { vi: "ODI", zh: "备案" },
  { vi: "RCEP", zh: "原产地" },
  { vi: "Hạ tầng", zh: "基建" },
  { vi: "Khoáng sản", zh: "矿产" },
] as const;

export const HOME_STATS: StatItem[] = [
  { num: "1996", hz: "年", label: "Năm thành lập trụ sở chính", labelZh: "总所成立年份" },
  { num: "≈ 300", hz: "团", label: "Luật sư và nhân sự chuyên môn", labelZh: "律师及专业人员" },
  { num: "3", hz: "点", label: "Đầu mối: Nam Ninh, Sùng Tả, Hà Nội", labelZh: "核心枢纽：南宁、崇左、河内" },
  { num: "5", hz: "业", label: "Lĩnh vực trọng điểm", labelZh: "深耕业务赛道" },
];

export const INTRO_SECTION = {
  eyebrowNum: "01",
  eyebrowText: {
    vi: "Giới thiệu 简介",
    zh: "河内分所简介",
  },
  title: {
    vi: "Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội",
    zh: "广西万益（河内）律师事务所简介",
  },
  subtitle: {
    vi: "Chi nhánh nước ngoài của văn phòng luật sư xuất sắc toàn quốc, phục vụ đầu tư và giao thương Việt–Trung bằng hai ngôn ngữ.",
    zh: "全国优秀律师事务所境外分支机构，提供专业中越双语投资与商事法律服务。",
  },
  tabs: [
    {
      zh: "品牌定位",
      vi: "Vai trò tại ASEAN",
      paragraphsVi: [
        "Được Bộ Tư pháp Việt Nam chấp thuận thành lập, chi nhánh Hà Nội là đầu mối dịch vụ pháp lý xuyên biên giới của Vạn Ích tại ASEAN.",
        "Văn phòng hỗ trợ hoạt động đầu tư và thương mại Việt–Trung trong các lĩnh vực hạ tầng, vật liệu xây dựng, bất động sản, khoáng sản, y tế, hạ tầng tính toán AI và nông nghiệp hiện đại.",
        "Kết hợp kinh nghiệm thực tiễn tại hai nước với mạng lưới ASEAN, văn phòng xây dựng giải pháp phù hợp cho từng dự án, từ triển khai đầu tư, quản lý rủi ro vận hành đến xử lý rủi ro và giải quyết tranh chấp.",
      ],
      paragraphsZh: [
        "广西万益（河内）律师事务所是经越南司法部正式批准设立的中国律所境外分支机构，作为万益布局东盟的核心跨境法律服务平台。",
        "深耕中越投资贸易、基建工程、建材地产、矿产资源、医疗健康、AI算力、现代农业重点赛道。",
        "融合中越双法域实战经验与东盟协同服务网络，为客户提供项目投资落地、经营运营风控、风险处置、争议解决全周期定制化法律解决方案。",
      ],
    },
    {
      zh: "机构背景与业务范围",
      vi: "Nền tảng và phạm vi hoạt động",
      paragraphsVi: [
        "Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội là chi nhánh ở nước ngoài của Văn phòng Luật sư Vạn Ích Quảng Tây, đơn vị được vinh danh là văn phòng luật sư xuất sắc toàn quốc.",
        "Chi nhánh đã hoàn tất thủ tục lưu hồ sơ tại Bộ Tư pháp Trung Quốc, tuân thủ pháp luật Việt Nam và phối hợp với luật sư được cấp phép hành nghề tại Việt Nam để cung cấp dịch vụ pháp lý bằng tiếng Việt và tiếng Trung.",
      ],
      paragraphsZh: [
        "广西万益（河内）律师事务所，由全国优秀律师事务所——广西万益律师事务所设立的境外涉外法律服务分支机构。",
        "已在中国司法部完成备案，严格按照越南当地法律合规运营；联合越南本土持证律师，提供专业中、越双语法律服务。",
      ],
    },
    {
      zh: "跨境法律服务",
      vi: "Dịch vụ pháp lý xuyên biên giới",
      paragraphsVi: [
        "Dựa trên mạng lưới dịch vụ pháp lý tại ASEAN của trụ sở chính và lợi thế cửa khẩu của chi nhánh Sùng Tả, văn phòng hỗ trợ doanh nghiệp Trung Quốc đầu tư, giao thương, triển khai dự án hạ tầng, khoáng sản và phát triển chuỗi cung ứng tại Việt Nam.",
        "Đội ngũ am hiểu pháp luật hai nước, từ thủ tục đầu tư ra nước ngoài của Trung Quốc (ODI), điều kiện tiếp cận thị trường Việt Nam, quy tắc xuất xứ theo các FTA và RCEP đến trọng tài thương mại.",
        "Dịch vụ bao quát thẩm định dự án, thành lập và triển khai hoạt động, quản lý tuân thủ và rủi ro vận hành, giải quyết tranh chấp, đồng thời kết nối với cơ quan có thẩm quyền và các doanh nghiệp hàng đầu tại Việt Nam.",
      ],
      paragraphsZh: [
        "依托万益总所成熟的东盟法律服务体系，联动万益（崇左）分所沿边口岸区位优势，重点服务中资企业赴越投资贸易、基建矿产、跨境供应链等业务。",
        "熟稔中越两国法律体系，精通ODI备案、越南外资准入、自贸协定及RCEP原产地规则、商事仲裁等实务。",
        "业务贯穿项目尽职调查、主体设立落地、运营合规风控、纠纷争议解决全流程；深度对接越南政府主管部门、本土头部企业资源。",
      ],
    },
    {
      zh: "区位布局",
      vi: "Vị trí và mạng lưới",
      paragraphsVi: [
        "Văn phòng đặt tại khu vực hành chính trọng điểm của Hà Nội, gần cơ quan quản lý đầu tư nước ngoài, tổ chức trọng tài và công chứng.",
        "Mạng lưới Nam Ninh, Sùng Tả và Hà Nội lấy Hà Nội làm đầu mối tại Việt Nam, kết nối với Nam Ninh và các cửa khẩu tại Sùng Tả.",
        "Mạng lưới phục vụ các vùng công nghiệp trọng điểm ở cả ba miền, bao gồm Hà Nội, Bắc Ninh, Hải Phòng, Lạng Sơn và Cao Bằng, giúp đáp ứng kịp thời nhu cầu pháp lý của các dự án Việt–Trung.",
      ],
      paragraphsZh: [
        "办公场地设立于越南首都河内核心政务片区，毗邻外资主管机关、仲裁机构、公证机构。",
        "构建南宁-崇左-河内双支点服务体系：以河内为越南区域枢纽，联动国内南宁、崇左口岸。",
        "辐射越南北部、中部、南部重点产业带；覆盖河内、北宁、海防、谅山、高平核心沿边及产业城市，快速响应各类中越跨境项目法律需求。",
      ],
    },
  ],
} as const;

export const HONORS_SECTION = {
  eyebrowNum: "02",
  eyebrowText: {
    vi: "Danh hiệu & chứng chỉ 荣誉资质",
    zh: "总所荣誉与执业资质",
  },
  title: {
    vi: "Kết nối ASEAN, hỗ trợ đầu tư hai chiều Việt–Trung",
    zh: "立足东盟前沿 · 赋能中越双向投资",
  },
  subtitlePrefix: {
    vi: "Dịch vụ pháp lý xuyên biên giới hai chiều, dựa trên nền tảng trụ sở chính và hệ thống giấy phép đầy đủ. ",
    zh: "资质完备的沿边跨境涉外法律服务机构，依托总所实力与完备执业许可，提供中越双向法律服务。",
  },
  subtitleHighlightZh: "立足东盟前沿 · 赋能中越双向投资",
  groupPhoto: {
    src: SITE_INFO.images.teamGroup,
    alt: {
      vi: "Tập thể luật sư Vạn Ích Quảng Tây",
      zh: "广西万益律师事务所律师团队",
    },
    zhLabel: "广西万益律师事务所律师团队",
    title: {
      vi: "Tập thể luật sư Vạn Ích Quảng Tây",
      zh: "广西万益律师事务所律师团队",
    },
    stats: [
      {
        num: "1996",
        label: { vi: "Năm thành lập trụ sở chính", zh: "总所成立年份" },
      },
      {
        num: "≈ 300",
        label: { vi: "Luật sư và nhân sự chuyên môn", zh: "律师及专业人员" },
      },
    ],
  },
  honorsHeading: {
    title: {
      vi: "Một số danh hiệu của trụ sở chính",
      zh: "总所部分荣誉",
    },
    zh: "总所部分荣誉",
  },
  honorsList: [
    {
      id: "h1",
      year: "2005",
      zh: "全国优秀律师事务所",
      vi: "Xuất sắc toàn quốc",
      src: "/images/awards/bang-khen-pho-bien-phap-luat-toan-khu.jpeg",
    },
    {
      id: "h2",
      year: "2011",
      zh: "全国优秀律师事务所",
      vi: "Xuất sắc toàn quốc",
      src: "/images/awards/chung-nhan-dang-vien-xuat-sac.jpeg",
    },
    {
      id: "h3",
      year: "2008–10",
      zh: "广西优秀律师事务所",
      vi: "Xuất sắc tại Quảng Tây",
      src: "/images/awards/danh-hieu-luat-su-xuat-sac-sung-ta.jpeg",
    },
    {
      id: "h4",
      year: "2020",
      zh: "全国文明单位",
      vi: "Văn minh",
      src: "/images/awards/bang-khen-bo-tu-phap-trung-quoc.jpeg",
    },
    {
      id: "h5",
      year: "2019",
      zh: "全国公共法律服务工作先进集体",
      vi: "Dịch vụ pháp luật công",
      src: "/images/awards/bang-khen-doan-luat-su-quang-tay.jpeg",
    },
    {
      id: "h6",
      year: "2023",
      zh: "全国公共法律服务工作先进集体",
      vi: "Dịch vụ pháp luật công",
      src: "/images/awards/bang-khen-dang-bo-quang-tay.jpeg",
    },
  ],
  licensesHeading: {
    title: {
      vi: "Đăng ký hoạt động và giấy phép hành nghề",
      zh: "执业许可与登记",
    },
    zh: "执业许可与登记",
  },
  licensesList: [
    {
      char: "登",
      zh: "河内分支机构活动登记证",
      vi: "Giấy đăng ký hoạt động Hà Nội",
    },
    {
      char: "证",
      zh: "凌晨律师执业许可证",
      vi: "Giấy phép hành nghề của luật sư nước ngoài",
    },
    {
      char: "许",
      zh: "越南执业许可证（越中双语）",
      vi: "Giấy phép hành nghề luật sư nước ngoài tại Việt Nam",
    },
  ],
} as const;

export interface HomeTeamMember {
  id: string;
  lawyerId?: string;
  slug?: string;
  name: string;
  zhName: string;
  role: BilingualText;
  bio: BilingualText;
  portrait: string;
}

export interface HomeTeamGroup {
  labelVi: string;
  labelZh: string;
  gridClass: string;
  members: HomeTeamMember[];
}

export const TEAM_SECTION = {
  eyebrowNum: "03",
  eyebrowText: {
    vi: "Đội ngũ 核心团队",
    zh: "核心负责人及中越团队",
  },
  title: {
    vi: "Thành viên nòng cốt của đội ngũ luật sư Trung – Việt",
    zh: "中越律师团队核心成员",
  },
  leader: {
    portrait: "/images/lawyers/ling-chen.jpeg",
    profileSlug: "ling-chen",
    badge: { vi: "Người sáng lập", zh: "创始人" },
    zhTitle: "凌晨主任",
    name: "Ling Chen",
    role: {
      vi: "Người sáng lập & Trưởng chi nhánh Hà Nội · Giám đốc điều hành Chi nhánh Sùng Tả | Luật sư thành viên",
      zh: "广西万益（河内）律师事务所创始人、主任｜崇左办公室执行主任 · 合伙人",
    },
    chips: [
      { vi: "Giám đốc điều hành Chi nhánh Sùng Tả", zh: "崇左办公室执行主任" },
      { vi: "Hai giấy phép hành nghề", zh: "中越双证执业" },
      { vi: "Song ngữ Việt – Trung", zh: "中越双语实战" },
      { vi: "Hơn 10 năm kinh nghiệm", zh: "十余年跨境经验" },
    ],
    paragraphsVi: [
      "Với hơn 10 năm kinh nghiệm pháp lý xuyên biên giới Việt–Trung, ông trực tiếp tư vấn đầu tư, M&A, đàm phán dự án, thẩm định pháp lý và xử lý các vụ việc dân sự, thương mại, hình sự có yếu tố nước ngoài; am hiểu RCEP cùng thực tiễn pháp luật bản địa trong các lĩnh vực AI, hạ tầng, khai khoáng, bất động sản và nông nghiệp hiện đại.",
      "Cử nhân Đại học Quảng Tây, từng học tập tại Trường Đại học Hà Nội năm 2010. Ông thông thạo tiếng Việt và tiếng Trung, sở hữu chứng chỉ hành nghề luật sư tại cả Trung Quốc và Việt Nam.",
    ],
    paragraphsZh: [
      "拥有十余年中越跨境法律实务经验，专注企业赴越投资并购、跨境项目谈判、法律尽职调查及跨境民商事、刑事案件处理；熟练运用RCEP及越南本土法律，业务涵盖人工智能、基建工程、矿业、地产及现代农业等领域，同时承接越南机构及企业在华双向法律业务。",
      "广西大学法学学士，2010年留学河内大学，熟练掌握中文与越南语，具备中越双证执业资格。",
    ],
    professionalIntro: {
      vi: "Với hơn một thập kỷ kinh nghiệm hành nghề tại Việt Nam và Trung Quốc, Luật sư Ling Chen đã đồng hành cùng nhiều doanh nghiệp trong suốt quá trình thẩm định pháp lý, đàm phán và triển khai các dự án đầu tư, mua bán và sáp nhập doanh nghiệp (M&A), đồng thời tham gia giải quyết các vụ việc dân sự, thương mại và hình sự có yếu tố xuyên biên giới. Am hiểu Hiệp định Đối tác Kinh tế Toàn diện Khu vực (RCEP) và hệ thống pháp luật Việt Nam, ông có kinh nghiệm tư vấn pháp lý trong các lĩnh vực thương mại quốc tế, trí tuệ nhân tạo, cơ sở hạ tầng, khai khoáng, bất động sản và nông nghiệp hiện đại. Bên cạnh đó, ông còn hỗ trợ các tổ chức, doanh nghiệp Việt Nam giải quyết các vấn đề pháp lý tại Trung Quốc, góp phần thúc đẩy hoạt động đầu tư và hợp tác kinh doanh song phương.\n\n" +
        "Luật sư Ling Chen là Ủy viên Chính hiệp thành phố Sùng Tả các khóa IV, V và VI, đồng thời đảm nhiệm vai trò Cố vấn lập pháp cho Đại hội Đại biểu Nhân dân thành phố Sùng Tả và là thành viên Ủy ban Pháp luật ASEAN thuộc Hiệp hội Luật sư Quảng Tây. Những đóng góp của ông trong hoạt động hành nghề và công tác pháp luật đã được ghi nhận qua nhiều danh hiệu: Cá nhân tiên tiến trong công tác phổ biến pháp luật toàn khu, Luật sư xuất sắc thành phố Sùng Tả và Đảng viên xuất sắc ngành luật sư Quảng Tây.",
      zh: "凌律师拥有十余年中越跨境法律实务经验，为企业投资并购提供从法律尽职调查、项目谈判到落地实施的法律支持，并处理跨境民商事及刑事案件。他熟悉RCEP及越南法律，服务领域涵盖国际贸易、人工智能、基础设施、矿业、房地产和现代农业，同时协助越南机构和企业处理在华法律事务，为中越双向项目提供法律支持。\n\n" +
        "凌律师担任崇左市第四、第五、第六届政协委员，兼任崇左市人大立法专家顾问、广西律师协会东盟法律专业委员会委员。他曾获全区普法先进个人、崇左市优秀律师和广西律师行业优秀共产党员等荣誉。",
    },
    quickInfo: [
      {
        label: { vi: "Văn phòng", zh: "办公地点" },
        value: {
          vi: "Chi nhánh Sùng Tả · Tầng 5 Wanlong Shangwu Lingyu, đường Hoa Sơn, P. Thạch Cảnh Lâm, Q. Giang Châu, TP. Sùng Tả",
          zh: "崇左办公室 · 崇左市江州区花山路石景林街道万隆商务领寓5楼",
        },
      },
      {
        label: { vi: "Email", zh: "电子邮箱" },
        value: { vi: "lingchen@wanyimail.com", zh: "lingchen@wanyimail.com" },
      },
      {
        label: { vi: "Di động / Máy bàn", zh: "手机 / 办公电话" },
        value: { vi: "13768655101 · 0771-7823330", zh: "13768655101 · 0771-7823330" },
      },
      {
        label: { vi: "Học vấn & Tư cách", zh: "学历与资质" },
        value: {
          vi: "Cử nhân ĐH Quảng Tây · Chứng chỉ hành nghề luật sư",
          zh: "广西大学学士 · 律师执业资格",
        },
      },
    ],
    fields: [
      { vi: "Tố tụng dân sự – thương mại", zh: "民商事诉讼" },
      { vi: "Pháp lý hành chính", zh: "行政法律事务" },
      { vi: "Cố vấn cơ quan nhà nước", zh: "政府法律顾问" },
      { vi: "Pháp lý xuyên biên giới Việt–Trung", zh: "中越边境跨境法律业务" },
    ],
    honors: [
      {
        year: "2017",
        text: {
          vi: "Danh hiệu “Luật sư xuất sắc thành phố Sùng Tả giai đoạn 2012–2016”",
          zh: "获崇左市律师行业“2012年—2016年崇左市优秀律师”称号",
        },
      },
      {
        year: "2021",
        text: {
          vi: "Danh hiệu “Cá nhân tiên tiến phổ biến pháp luật toàn khu giai đoạn 2016–2020” (Ban Tuyên giáo Khu ủy & Sở Tư pháp Quảng Tây)",
          zh: "获自治区党委宣传部、司法厅联合表彰“2016年—2020年全区普法先进个人”称号",
        },
      },
      {
        year: "★",
        text: {
          vi: "Đảng viên xuất sắc ngành Luật sư Quảng Tây",
          zh: "广西律师行业优秀共产党员",
        },
      },
    ],
    socialFunctions: [
      {
        vi: "Ủy viên Chính hiệp thành phố Sùng Tả khóa IV, V, VI",
        zh: "崇左市第四、五、六届政协委员",
      },
      {
        vi: "Cố vấn lập pháp Đại hội Đại biểu Nhân dân thành phố Sùng Tả",
        zh: "崇左市人大立法专家顾问",
      },
      {
        vi: "Thành viên Ủy ban Pháp luật ASEAN – Hiệp hội Luật sư Quảng Tây",
        zh: "广西律协东盟法律专业委员会委员",
      },
      {
        vi: "Luật sư trợ giúp pháp lý công ích thành phố Sùng Tả",
        zh: "崇左市法律援助公益律师",
      },
    ],
    experiencePillars: [
      {
        num: "01",
        tag: { vi: "15+ cơ quan nhà nước", zh: "15+ 机关单位" },
        title: {
          vi: "Pháp lý hành chính & Cố vấn chính quyền",
          zh: "行政法律服务与政府顾问",
        },
        summary: {
          vi: "Đóng góp tích cực cho công tác lập pháp địa phương, xây dựng dự án trọng điểm, hành chính theo pháp luật và hóa giải mâu thuẫn xã hội.",
          zh: "为政府立法、重大项目建设、依法行政、行政执法规范和化解社会矛盾做出积极贡献。",
        },
        items: [
          { vi: "Ban Tuyên giáo, Cục Dân chính, Cục Tài nguyên Thiên nhiên TP. Sùng Tả", zh: "崇左市宣传部、民政局、自然资源局" },
          { vi: "Ban Chỉ huy Giải phóng mặt bằng & Thu hồi đất, Cục Lâm nghiệp, Cục GTVT, Cục Thủy lợi, Cục Môi trường Sinh thái", zh: "征地拆迁办指挥部、林业局、交通运输局、水利局、生态环境局" },
          { vi: "Trung tâm Quản lý Công trình Chống hạn Tả Giang, Trung tâm Quỹ Nhà ở Công tích, Trung tâm Sự vụ Cơ quan, Hội NKT", zh: "左江治旱工程管理中心、住房公积金管理中心、机关事务管理中心、市残联" },
          { vi: "Chi đội Cảnh sát Vũ trang, Chi đội PCCC & CNCH TP. Sùng Tả; Cục Tư pháp TP. Bằng Tường", zh: "崇左市武警支队、消防救援支队、凭祥市司法局等" },
        ],
      },
      {
        num: "02",
        tag: { vi: "Doanh nghiệp & Biên mậu", zh: "国企与边贸企业" },
        title: {
          vi: "Cố vấn pháp lý doanh nghiệp",
          zh: "公司常年法律顾问",
        },
        summary: {
          vi: "Bảo đảm hành lang pháp lý cho đầu tư kinh doanh, quản trị tuân thủ, phòng ngừa rủi ro và giải quyết tranh chấp thương mại.",
          zh: "为企业投资经营、合规管理、风险防范、商事纠纷化解提供专业法律保障，助力优化营商环境。",
        },
        items: [
          { vi: "Công ty TNHH Tập đoàn Đầu tư Xây dựng Đô thị Sùng Tả Quảng Tây", zh: "广西崇左市城市建设投资集团有限公司" },
          { vi: "Công ty TNHH Bất động sản Kim Đỉnh Sùng Tả & Công ty TNHH Đầu tư Địa ốc Dịch Đại Quảng Tây", zh: "崇左市金鼎房地产有限责任公司、广西易大置业投资有限责任公司" },
          { vi: "Công ty TNHH Đầu tư Lương Tân Quảng Tây & Công ty TNHH Kiểm định Ô tô Vận Thông Sùng Tả", zh: "广西良滨投资有限责任公司、崇左市运通汽车检测有限公司" },
          { vi: "Công ty TNHH Khách sạn Nghi Thượng Sùng Tả cùng nhiều doanh nghiệp biên mậu, XNK & xây dựng", zh: "崇左市宜尚酒店有限公司及崇左多家边贸、进出口、工程建设企业" },
        ],
      },
      {
        num: "03",
        tag: { vi: "7 dự án tại Việt Nam", zh: "7项涉越重点项目" },
        title: {
          vi: "Pháp vụ đối ngoại & Dự án FDI / M&A Việt Nam",
          zh: "涉外法务与越南投资并购",
        },
        summary: {
          vi: "Trực tiếp tư vấn thành lập chi nhánh, đầu tư khu công nghiệp, thâu tóm (M&A) và làm tổng cố vấn cho nhiều tập đoàn tại Việt Nam.",
          zh: "主导多项中资企业在越工业园投资、股权并购及分支机构设立，并担任大型在越企业总法律顾问。",
        },
        items: [
          { vi: "Ninh Ba Mox: Dự án đầu tư tại KCN Đại Đồng – Bắc Ninh; Công ty Hào Thái (Hồng Kông): Dự án dệt may tại Việt Nam", zh: "宁波摩克斯越南北宁大同工业园投资项目；香港豪泰纺织品越南投资项目" },
          { vi: "Khoáng sản Tụ Bảo Nguyên (Hồng Kông) mua lại Công ty Gia Long; Công ty Lực Tuấn (Hồng Kông) mua lại Công ty Hán Ba", zh: "香港聚宝源矿业收购越南嘉龙公司；香港力俊公司收购越南汉波公司" },
          { vi: "Công ty Rượu Mao Thị Trường Sa (Hồ Nam) M&A Công ty Rượu Mẫu Sơn Lạng Sơn", zh: "湖南长沙毛氏酒业收购越南谅山母山酒业并购项目" },
          { vi: "May mặc Trung Miên Mới (Hồng Kông) lập Chi nhánh Trung Miên VN; Tổng cố vấn Tập đoàn Hưng Phát Việt Nam", zh: "香港中棉新服装新设越南中棉分公司；越南兴发集团总顾问等" },
        ],
      },
    ],
  },
  groups: [
    {
      labelVi: "Đội ngũ luật sư phía Trung Quốc",
      labelZh: "中方律师团队",
      gridClass: "tg",
      members: [
        {
          id: "lb",
          name: "Ling Bin",
          zhName: "凌斌",
          role: {
            vi: "Giám đốc trụ sở chính · 广西万益总所主任",
            zh: "广西万益总所主任 · 党委书记",
          },
          bio: {
            vi: "Giám đốc trụ sở chính Vạn Ích Quảng Tây, Bí thư Đảng ủy. Luật sư hạng nhất, tiến sĩ, nghiên cứu sau tiến sĩ về luật tại Đại học Chính pháp Tây Nam. Luật sư xuất sắc toàn quốc do Bộ Tư pháp Trung Quốc công nhận.",
            zh: "广西万益总所主任、党委书记；一级律师、博士、西南政法大学法学博士后；司法部全国优秀律师。",
          },
          portrait: "/images/lawyers/ling-bin.png",
        },
        {
          id: "wu",
          name: "Wu Guanghong",
          zhName: "伍光红",
          role: {
            vi: "Giáo sư, luật sư",
            zh: "教授、律师",
          },
          bio: {
            vi: "Giáo sư, luật sư, Tiến sĩ Luật tại Đại học Quốc gia Hà Nội. Hướng dẫn nghiên cứu sinh tại Học viện Luật, Đại học Dân tộc Quảng Tây, đồng thời hướng dẫn nghiên cứu sinh tại Trường Đại học Luật, Đại học Quốc gia Hà Nội.",
            zh: "教授、律师，越南河内国家大学法学博士；广西民族大学法学院博导，兼任越南河内国家大学法律大学博导。",
          },
          portrait: "/images/lawyers/wu-guanghong.jpg",
        },
        {
          id: "jz",
          name: "Jiang Nvzhen",
          zhName: "蒋女贞",
          role: {
            vi: "Luật sư tại Văn phòng Nam Ninh · Cử nhân ĐH Quảng Tây",
            zh: "南宁办公室律师 · 广西大学学士",
          },
          bio: {
            vi: "Luật sư tư vấn đầu tư nước ngoài, cố vấn pháp lý doanh nghiệp và giải quyết tranh chấp dân sự, thương mại. Ngôn ngữ: Tiếng Trung, tiếng Anh và tiếng Việt.",
            zh: "外商投资法律顾问，专注企业常年法律顾问及民商事争议解决。工作语言：中文、英文及越南语。",
          },
          portrait: "/images/lawyers/jiang-nvzhen.png",
        },
        {
          id: "la",
          name: "Liu Ai",
          zhName: "柳爱",
          role: {
            vi: "Luật sư tại Văn phòng Sùng Tả · Cử nhân ĐH Sư phạm Nam Kinh",
            zh: "崇左办公室律师 · 南京师范大学学士",
          },
          bio: {
            vi: "Chuyên về giải quyết tranh chấp dân sự, thương mại và tư vấn đầu tư, mua bán và sáp nhập doanh nghiệp (M&A) tại Việt Nam. Có kinh nghiệm tư vấn pháp lý thường xuyên và đại diện khách hàng trong các vụ kiện.",
            zh: "专注民商事争议解决及在越投资与企业并购（M&A）法律咨询，具备常年法律顾问及诉讼代理经验。",
          },
          portrait: "/images/lawyers/liu-ai.png",
        },
        {
          id: "qk",
          name: "Qin Kaiyi",
          zhName: "覃恺逸",
          role: {
            vi: "Luật sư tại Văn phòng Nam Ninh · ĐH Sơn Đông & ĐH Sheffield (Anh)",
            zh: "南宁办公室律师 · 山东大学学士、谢菲尔德大学研究生",
          },
          bio: {
            vi: "Cử nhân Đại học Sơn Đông, đào tạo sau đại học tại Đại học Sheffield (Anh). Chuyên về thương mại quốc tế và đầu tư xuyên biên giới, có kinh nghiệm tư vấn thành lập doanh nghiệp và hỗ trợ xử lý các vụ việc chống bán phá giá, chống trợ cấp. Ngôn ngữ: Tiếng Trung và tiếng Anh.",
            zh: "山东大学法学学士，英国谢菲尔德大学研究生学历。专注国际贸易与跨境投资，具备企业设立咨询及反倾销、反补贴案件协办经验。工作语言：中文及英文。",
          },
          portrait: "/images/lawyers/qin-kaiyi.png",
        },
        {
          id: "hc",
          name: "Huang Changjun",
          zhName: "黄嫦君",
          role: {
            vi: "Luật sư · Thạc sĩ Luật ĐH Trung Văn Hồng Kông",
            zh: "律师 · 香港中文大学法学硕士",
          },
          bio: {
            vi: "Có hai bằng cử nhân ngành Luật và Kinh tế tại Đại học Công nghệ Hoa Nam, cùng bằng Thạc sĩ Luật tại Đại học Trung Văn Hồng Kông. Chuyên tư vấn pháp lý thường xuyên cho doanh nghiệp, hỗ trợ các giao dịch đầu tư, huy động vốn, mua bán và sáp nhập (M&A), đồng thời có kinh nghiệm giải quyết tranh chấp dân sự, thương mại.",
            zh: "华南理工大学法学与经济学双学士，香港中文大学法学硕士。专注企业常年法律顾问，协助投融资及并购（M&A）交易，并具备民商事争议解决经验。",
          },
          portrait: "/images/lawyers/huang-changjun.png",
        },
      ],
    },
    {
      labelVi: "Đội ngũ luật sư phía Việt Nam",
      labelZh: "越方律师团队",
      gridClass: "tg f4",
      members: [
        {
          id: "lt",
          name: "Lê Chí Chinh",
          zhName: "黎志征",
          role: {
            vi: "Luật sư Việt Nam · CCHN số 22212/TP/LS-CCHN",
            zh: "越南律师 · 执业证号 22212/TP/LS-CCHN",
          },
          bio: {
            vi: "Tiến sĩ chuyên ngành tiếng Trung, có hơn 10 năm kinh nghiệm trong lĩnh vực pháp lý doanh nghiệp, đầu tư và thương mại Việt–Trung; chuyên tư vấn hợp tác và hoạt động xuyên biên giới. Thành thạo tiếng Việt và tiếng Trung.",
            zh: "中文专业博士，拥有十余年越中企业法务、投资及商事贸易法律实务经验，专注跨境合作与涉外业务咨询。精通越南语与中文。",
          },
          portrait: "/images/lawyers/le-chi-trinh.png",
        },
        {
          id: "at",
          name: "Trần Anh Tú",
          zhName: "陈英秀",
          role: {
            vi: "Luật sư Việt Nam · CCHN số 9021/TP/LS-CCHN",
            zh: "越南律师 · 执业证号 9021/TP/LS-CCHN",
          },
          bio: {
            vi: "Tốt nghiệp Đại học Luật Hà Nội, Thạc sĩ Luật tại Đại học Trung Sơn và Tiến sĩ Luật tại Đại học Chính pháp Tây Nam. Chuyên về đầu tư xuyên biên giới Việt–Trung, M&A, tuân thủ doanh nghiệp và giải quyết tranh chấp thương mại.",
            zh: "毕业于河内法律大学，中山大学法学硕士、西南政法大学法学博士。专注越中跨境投资、并购（M&A）、企业合规及商事争议解决。",
          },
          portrait: "/images/lawyers/tran-anh-tu.jpg",
        },
        {
          id: "th",
          name: "Trần Thị Thu Hằng",
          zhName: "陈氏恒",
          role: {
            vi: "Luật sư Việt Nam · CCHN số 23921/TP/LS-CCHN",
            zh: "越南律师 · 执业证号 23921/TP/LS-CCHN",
          },
          bio: {
            vi: "Cử nhân Luật, Đại học Luật Hà Nội; Thạc sĩ Luật học, Học viện Khoa học xã hội. Có 15 năm kinh nghiệm tư vấn doanh nghiệp, đầu tư, đất đai và đại diện khách hàng trong các vụ việc tranh chấp trong và ngoài tố tụng.",
            zh: "河内法律大学法学学士，越南社会科学学院法学硕士。拥有15年企业法务、投资及土地领域咨询经验，擅长代理客户处理诉讼及非诉讼争议案件。",
          },
          portrait: "/images/lawyers/tran-thi-hang.jpg",
        },
        {
          id: "ht",
          name: "Hoàng Thương Hà",
          zhName: "黄恩河",
          role: {
            vi: "Luật sư Việt Nam · CCHN số 19011/TP/LS-CCHN",
            zh: "越南律师 · 执业证号 19011/TP/LS-CCHN",
          },
          bio: {
            vi: "Cử nhân Luật, Đại học Luật Hà Nội; Thạc sĩ Luật học, Học viện Khoa học xã hội. Có 15 năm kinh nghiệm trong lĩnh vực pháp lý doanh nghiệp, đầu tư, đất đai và giải quyết tranh chấp có yếu tố nước ngoài.",
            zh: "河内法律大学法学学士，越南社会科学学院法学硕士。拥有15年企业法务、投资、土地及涉外争议解决实务经验。",
          },
          portrait: "/images/lawyers/hoang-thuong-ha.jpeg",
        },
      ],
    },
    {
      labelVi: "Bộ phận đối ngoại",
      labelZh: "对外联络部",
      gridClass: "tg f2",
      members: [
        {
          id: "dh",
          name: "Dương Huyền",
          zhName: "杨玄 · 部长",
          role: {
            vi: "Trưởng bộ phận",
            zh: "部长",
          },
          bio: {
            vi: "Cử nhân Đại học Dược Hà Nội. Phụ trách liên hệ với Bộ Công an, Bộ Nội vụ, Bộ Tài chính, Bộ Khoa học và Công nghệ, Bộ Nông nghiệp và Môi trường, Bộ Giáo dục và Đào tạo, và Bộ Y tế.",
            zh: "河内药科大学学士。负责主要部委：公安部、内务部、财政部、科学技术部、农业与环境部、教育部、卫生部。",
          },
          portrait: "/images/lawyers/duong-huyen.jpg",
        },
        {
          id: "tm",
          name: "Trần Trà My",
          zhName: "陈茶媚 · 副部长",
          role: {
            vi: "Phó trưởng bộ phận",
            zh: "副部长",
          },
          bio: {
            vi: "Tiến sĩ Kinh tế tại Đại học Kinh tế và Thương mại Đối ngoại ở Bắc Kinh. Thành thạo tiếng Việt, tiếng Trung và tiếng Anh. Phụ trách liên hệ với Bộ Công Thương, Bộ Xây dựng và Ngân hàng Nhà nước Việt Nam.",
            zh: "经济学博士；精通中、越、英三国语言，北京对外经济贸易大学博士。负责主要部委：工贸部、建设部、越南国家银行。",
          },
          portrait: "/images/lawyers/tran-tra-my.jpg",
        },
      ],
    },
  ] as HomeTeamGroup[],
} as const;

export const ADVANTAGES_SECTION = {
  eyebrowNum: "04",
  eyebrowText: {
    vi: "Lợi thế 核心优势",
    zh: "五大核心优势",
  },
  title: {
    vi: "Năm lợi thế giúp doanh nghiệp giảm rủi ro và chi phí khi đầu tư vào Việt Nam",
    zh: "五大核心优势，降低出海试错成本",
  },
  subtitleZh: "五大核心优势，降低出海试错成本",
  items: [
    {
      zh: "双支点联动优势",
      vi: "Phối hợp giữa các đầu mối",
      descVi:
        "Nam Ninh, nơi tổ chức thường trực Hội chợ Trung Quốc–ASEAN, phối hợp với chi nhánh Sùng Tả tại cửa khẩu và văn phòng Hà Nội để đồng thời rà soát tuân thủ tại Trung Quốc, thực hiện thủ tục phê duyệt và làm việc với cơ quan nhà nước tại Việt Nam.",
      descZh:
        "以南宁（东博会永久举办地）、万益（崇左）分所（口岸前沿）+河内办公室（越南首都）协同作业，实现国内合规审查与越南本地审批、政府部门对接高效同步。",
    },
    {
      zh: "双法域闭环研判",
      vi: "Tư vấn theo pháp luật hai nước",
      descVi:
        "Đối chiếu quy định của Trung Quốc và Việt Nam để tư vấn thủ tục đầu tư ra nước ngoài (ODI), điều kiện tiếp cận thị trường, chuyển vốn góp qua biên giới và quy tắc xuất xứ RCEP.",
      descZh:
        "中国法+越南法双向协同研判，精通ODI对外投资备案、外资准入、资本金跨境汇入、RCEP原产地规则等跨境合规核心要点。",
    },
    {
      zh: "实体赛道深度深耕",
      vi: "Am hiểu các ngành trọng điểm",
      descVi:
        "Tập trung vào công trình hạ tầng, phát triển đất đai, khai khoáng, sản xuất vật liệu xây dựng, thương mại nông sản và khu hạ tầng tính toán AI. Đội ngũ am hiểu tập quán kinh doanh và chính sách ngành tại Việt Nam.",
      descZh:
        "专注基建工程、土地开发、矿山资源、建材制造、农产品贸易、AI算力园区等实体项目，深谙越南本土商业惯例与产业政策。",
    },
    {
      zh: "中越双语全周期服务",
      vi: "Hỗ trợ song ngữ trong suốt quá trình",
      descVi:
        "Luật sư sử dụng tiếng Việt và tiếng Trung hỗ trợ từ đàm phán, thành lập và triển khai hoạt động đến kiểm soát rủi ro hằng ngày, xử lý tranh chấp và soạn văn bản pháp lý chính thức bằng hai ngôn ngữ.",
      descZh:
        "专业中越双语律师团队，贯穿商务谈判、主体设立落地、日常运营风控、争议处置全流程，可直接出具双语正式法律文书。",
    },
    {
      zh: "前置式风险防控",
      vi: "Nhận diện rủi ro từ sớm",
      descVi:
        "Phối hợp với cơ quan có thẩm quyền, khu công nghiệp và tổ chức trọng tài tại Việt Nam để sớm nhận diện rủi ro về đầu tư, thuế và xuất xứ, giúp doanh nghiệp tránh sai sót và hạn chế chi phí phát sinh.",
      descZh:
        "对接越南各级主管机关、产业园区、仲裁机构，提前识别投资、税务、原产地等关键风险，帮助企业减少出海试错成本。",
    },
  ],
} as const;

export const SERVICES_SECTION = {
  eyebrowNum: "05",
  eyebrowText: {
    vi: "Dịch vụ 业务版图",
    zh: "全链条业务版图",
  },
  title: {
    vi: "Dịch vụ pháp lý trọn gói",
    zh: "全链条业务版图",
  },
  subtitle: {
    vi: "Dịch vụ pháp lý xuyên biên giới trọn gói cho các hoạt động liên quan đến Việt Nam.",
    zh: "专注涉越南一站式跨境法律服务，护航中越双向投资行稳致远。",
  },
  subtitleBadge: {
    vi: "全链条业务版图",
    zh: "一站式涉越跨境法律服务",
  },
  tracksHeading: {
    eyebrow: { vi: "Ngành trọng điểm", zh: "五大深耕赛道" },
    title: { vi: "Năm lĩnh vực trọng tâm", zh: "聚焦五大重点行业赛道" },
    hint: {
      vi: "Chọn một lĩnh vực trên sơ đồ hoặc dùng nút mũi tên",
      zh: "点击图示节点或使用箭头切换行业赛道",
    },
    centerTop: { vi: "Trọng tâm", zh: "核心聚焦" },
    centerMain: { vi: "Việt Nam", zh: "越南全境" },
    centerSub: "越南赛道",
  },
  scopeHeading: {
    eyebrow: { vi: "Phạm vi công việc", zh: "业务与重点行业" },
    title: { vi: "Hạng mục dịch vụ chi tiết", zh: "一站式跨境服务清单" },
    description: {
      vi: "Giải pháp phù hợp với nhu cầu của từng khách hàng và thực tiễn tại Việt Nam, góp phần hỗ trợ hoạt động đầu tư hai chiều Việt–Trung lâu dài và ổn định.",
      zh: "依托万益平台与中越双语双证专业团队，以客户实际业务需求为导向，输出贴合越南本土实操的法律方案，护航中越双向投资行稳致远。",
    },
  },
  cards: [
    {
      no: "01",
      img: "/images/services/service-1.jpg",
      alt: { vi: "Đầu tư và M&A", zh: "投资并购" },
      zh: "投资并购",
      title: { vi: "Đầu tư và M&A", zh: "投资并购" },
      tags: {
        vi: ["Thẩm định pháp lý", "Đàm phán triển khai dự án", "Thủ tục đầu tư ra nước ngoài (ODI)"],
        zh: ["项目尽职调查", "跨境项目落地谈判", "ODI备案"],
      },
      cell: "lg:col-span-7 lg:row-span-2 min-h-[360px] lg:min-h-0",
    },
    {
      no: "02",
      img: "/images/services/service-2.jpg",
      alt: { vi: "Cố vấn và tuân thủ", zh: "法律顾问与合规" },
      zh: "法律顾问与合规",
      title: { vi: "Cố vấn và tuân thủ", zh: "法律顾问与合规" },
      tags: {
        vi: ["Tư vấn pháp lý thường xuyên", "Rà soát hồ sơ hằng năm"],
        zh: ["常年法律顾问", "境外公司年审审计"],
      },
      cell: "lg:col-span-5 min-h-[260px]",
    },
    {
      no: "03",
      img: "/images/services/service-3.jpg",
      alt: { vi: "Hỗ trợ doanh nghiệp", zh: "商事配套" },
      zh: "商事配套",
      title: { vi: "Hỗ trợ doanh nghiệp", zh: "商事配套" },
      tags: {
        vi: ["Đăng ký doanh nghiệp", "Thuê địa điểm", "Nhãn hiệu", "Tài khoản ngân hàng"],
        zh: ["越南公司注册", "实体地址租赁", "商标注册与转让", "银行及电子账户开户"],
      },
      cell: "lg:col-span-5 min-h-[260px]",
    },
    {
      no: "04",
      img: "/images/services/service-4.jpg",
      alt: { vi: "Giải quyết tranh chấp", zh: "争议解决" },
      zh: "争议解决",
      title: { vi: "Giải quyết tranh chấp", zh: "争议解决" },
      tags: {
        vi: ["Tranh chấp dân sự", "Tranh chấp thương mại", "Vụ việc hình sự xuyên biên giới"],
        zh: ["跨境民商事争议处理", "商事仲裁与诉讼", "跨境刑事法律业务"],
      },
      cell: "lg:col-span-12 min-h-[240px]",
    },
  ],
  tracks: [
    {
      no: "01",
      hz: "智",
      zh: "AI算力",
      title: { vi: "Hạ tầng tính toán AI", zh: "AI算力" },
      desc: {
        vi: "Tư vấn đầu tư, cấp phép và triển khai khu hạ tầng tính toán AI tại Việt Nam.",
        zh: "聚焦AI算力园区投资准入、合规审批与项目落地全流程法律服务。",
      },
      tags: {
        vi: ["Tư vấn đầu tư", "Cấp phép", "Triển khai hạ tầng AI"],
        zh: ["投资咨询", "合规审批", "AI算力园区落地"],
      },
    },
    {
      no: "02",
      hz: "建",
      zh: "基建工程",
      title: { vi: "Xây dựng hạ tầng", zh: "基建工程" },
      desc: {
        vi: "Thẩm định dự án, hợp đồng tổng thầu và quản lý rủi ro vận hành công trình.",
        zh: "提供基建工程项目尽职调查、总承包合同审查及运营风控服务。",
      },
      tags: {
        vi: ["Thẩm định dự án", "Hợp đồng tổng thầu", "Rủi ro vận hành"],
        zh: ["项目尽职调查", "总承包合同", "工程运营风控"],
      },
    },
    {
      no: "03",
      hz: "地",
      zh: "地产开发",
      title: { vi: "Phát triển bất động sản", zh: "地产开发" },
      desc: {
        vi: "Pháp lý đất đai, thuê địa điểm khu công nghiệp, M&A và chuyển nhượng dự án.",
        zh: "深耕土地开发法规、工业园区选址租赁、地产并购及项目转让。",
      },
      tags: {
        vi: ["Pháp lý đất đai", "Thuê địa điểm KCN", "M&A và chuyển nhượng dự án"],
        zh: ["土地法律尽调", "工业园地址租赁", "地产并购转让"],
      },
    },
    {
      no: "04",
      hz: "矿",
      zh: "矿产资源",
      title: { vi: "Tài nguyên khoáng sản", zh: "矿产资源" },
      desc: {
        vi: "Thủ tục tiếp cận thị trường, cấp phép khai thác và tuân thủ chuyên ngành.",
        zh: "涵盖矿产资源外资准入、开采许可审批及行业合规管控。",
      },
      tags: {
        vi: ["Tiếp cận thị trường", "Cấp phép khai thác", "Tuân thủ chuyên ngành"],
        zh: ["外资准入", "开采许可", "行业合规运营"],
      },
    },
    {
      no: "05",
      hz: "农",
      zh: "现代农业",
      title: { vi: "Nông nghiệp hiện đại", zh: "现代农业" },
      desc: {
        vi: "Chuỗi cung ứng nông sản xuyên biên giới, quy tắc xuất xứ FTA và RCEP.",
        zh: "服务农产品跨境供应链贸易、自贸协定及RCEP原产地规则合规。",
      },
      tags: {
        vi: ["Chuỗi cung ứng nông sản", "Quy tắc xuất xứ FTA", "RCEP"],
        zh: ["农产品跨境供应链", "FTA原产地规则", "RCEP合规"],
      },
    },
  ],
  scope: {
    vi: [
      "M&A xuyên biên giới",
      "Thẩm định pháp lý",
      "Đàm phán triển khai dự án",
      "Tư vấn pháp lý thường xuyên",
      "Tranh chấp dân sự, thương mại",
      "Vụ việc hình sự xuyên biên giới",
      "Thủ tục đầu tư ra nước ngoài (ODI)",
      "Đăng ký doanh nghiệp tại Việt Nam",
      "Làm visa, công văn nhập cảnh, thẻ tạm trú, Giấy phép lao động,…",
      "Thủ tục đăng ký kinh doanh",
      "Rà soát hồ sơ hằng năm",
      "Mở tài khoản ngân hàng và tài khoản điện tử",
    ],
    zh: [
      "跨境投资并购",
      "项目尽职调查",
      "跨境项目落地谈判",
      "常年法律顾问",
      "跨境民商事争议处理",
      "跨境刑事法律业务",
      "ODI对外投资备案",
      "越南公司注册",
      "实体地址租赁",
      "工商代办",
      "境外公司年审",
      "银行及电子账户开户",
    ],
  },
} as const;

export type RegionKey = "bac" | "trung" | "nam";

export const NETWORK_SECTION = {
  eyebrowNum: "06",
  eyebrowText: {
    vi: "Mạng lưới 跨境服务网络",
    zh: "全域跨境服务网络",
  },
  title: {
    vi: "Mạng lưới dịch vụ từ Quảng Tây đến ba miền Việt Nam",
    zh: "国内枢纽联动越南全境重点省市",
  },
  subtitle: {
    vi: "全域跨境服务网络｜国内枢纽联动越南全境重点省市",
    zh: "以南宁为国内总枢纽，崇左为沿边前沿支点，河内为越南区域中心。",
  },
  hubsEyebrow: {
    vi: "Sơ đồ đầu mối phối hợp Việt–Trung",
    zh: "中越服务节点示意",
  },
  hubs: [
    {
      key: "nn",
      vi: "Nam Ninh",
      zh: "南宁",
      role: { vi: "Đầu mối chính", zh: "国内总枢纽" },
      country: { vi: "Trung Quốc", zh: "中国" },
      desc: {
        vi: "Đầu mối chính của mạng lưới tại Trung Quốc.",
        zh: "万益在华服务网络核心总枢纽。",
      },
    },
    {
      key: "st",
      vi: "Sùng Tả",
      zh: "崇左",
      role: { vi: "Cửa khẩu", zh: "沿边前沿支点" },
      country: { vi: "Trung Quốc", zh: "中国" },
      desc: {
        vi: "Kết nối khu vực cửa khẩu giữa hai nước.",
        zh: "联动中越沿边口岸区域。",
      },
    },
    {
      key: "hn",
      vi: "Hà Nội",
      zh: "河内",
      role: { vi: "Trung tâm Việt Nam", zh: "越南区域中心" },
      country: { vi: "Việt Nam", zh: "越南" },
      desc: {
        vi: "Trung tâm phục vụ khách hàng tại Việt Nam.",
        zh: "万益服务越南全境客户的核心枢纽。",
      },
    },
  ],
  regions: [
    {
      key: "bac" as RegionKey,
      vi: "Miền Bắc",
      zh: "越南北部",
      hz: "北",
      places: ["Hà Nội", "Bắc Ninh", "Cao Bằng", "Lạng Sơn", "Quảng Ninh", "Hải Phòng"],
      placesZh: ["河内", "北宁", "高平", "谅山", "广宁", "海防"],
    },
    {
      key: "trung" as RegionKey,
      vi: "Miền Trung",
      zh: "越南中部",
      hz: "中",
      places: ["Thanh Hóa", "Nghệ An", "Đà Nẵng"],
      placesZh: ["清化", "乂安", "岘港"],
    },
    {
      key: "nam" as RegionKey,
      vi: "Miền Nam",
      zh: "越南南部",
      hz: "南",
      places: ["TP. Hồ Chí Minh", "Bình Dương", "Đồng Nai", "Long An"],
      placesZh: ["胡志明市", "平阳", "同奈", "隆安"],
    },
  ],
  spine: [
    { region: "bac" as RegionKey, name: "Cao Bằng", nameZh: "高平" },
    { region: "bac" as RegionKey, name: "Lạng Sơn", nameZh: "谅山" },
    { region: "bac" as RegionKey, name: "Quảng Ninh", nameZh: "广宁" },
    { region: "bac" as RegionKey, name: "Hải Phòng", nameZh: "海防" },
    { region: "bac" as RegionKey, name: "Bắc Ninh", nameZh: "北宁" },
    { region: "bac" as RegionKey, name: "Hà Nội", nameZh: "河内" },
    { region: "trung" as RegionKey, name: "Thanh Hóa", nameZh: "清化" },
    { region: "trung" as RegionKey, name: "Nghệ An", nameZh: "乂安" },
    { region: "trung" as RegionKey, name: "Đà Nẵng", nameZh: "岘港" },
    { region: "nam" as RegionKey, name: "Đồng Nai", nameZh: "同奈" },
    { region: "nam" as RegionKey, name: "Bình Dương", nameZh: "平阳" },
    { region: "nam" as RegionKey, name: "TP. Hồ Chí Minh", nameZh: "胡志明市" },
    { region: "nam" as RegionKey, name: "Long An", nameZh: "隆安" },
  ],
  banner: {
    image: SITE_INFO.images.networkExchange,
    alt: {
      vi: "Hoạt động giao lưu Việt–Trung",
      zh: "中越交流活动",
    },
    zhLabel: "中越交流活动",
    title: {
      vi: "Hoạt động giao lưu Việt–Trung",
      zh: "中越交流活动",
    },
    quote: {
      vi: "Đội ngũ Việt–Trung phối hợp hỗ trợ các dự án thuộc nhiều ngành, từ Trung Quốc đến các vùng công nghiệp trọng điểm ở cả ba miền Việt Nam.",
      zh: "中越团队全域协同响应，实现国内到越南北-中-南全产业区域项目同步服务。",
    },
  },
} as const;

export const CONTACT_SECTION_DATA = {
  eyebrowNum: "07",
  eyebrowText: {
    vi: "Liên hệ 联系我们",
    zh: "联系我们",
  },
  poster: {
    src: SITE_INFO.images.contactPoster,
    alt: { vi: "Liên hệ Vạn Ích", zh: "联系万益河内分所" },
    seal: "万",
    zhLines: ["连接中越", "助力中资出海"],
    viLines: ["KẾT NỐI VIỆT–TRUNG", "HỖ TRỢ DOANH NGHIỆP TRUNG QUỐC", "VƯƠN RA QUỐC TẾ"],
  },
  headingPrefix: {
    vi: "Kết nối Việt–Trung, ",
    zh: "连接中越，",
  },
  headingItalic: {
    vi: "hỗ trợ doanh nghiệp Trung Quốc vươn ra quốc tế",
    zh: "助力中资出海",
  },
  headingZh: "连接中越，助力中资出海",
  hanoiOfficeTitle: {
    vi: "Văn phòng Hà Nội · 河内",
    zh: "河内办公室 · Hà Nội",
  },
  hanoiAddressVi: `${SITE_INFO.contact.addressHanoi.vi}.`,
  hanoiAddressZh: SITE_INFO.contact.addressHanoi.zh,
  phones: SITE_INFO.contact.hanoiHotlines.map((p) => p.label),
  email: SITE_INFO.contact.email,
  fanpage: `Fanpage: ${SITE_INFO.contact.fanpage}`,
  director: {
    nameTitle: "Ling Chen · 凌晨",
    role: {
      vi: "Trưởng chi nhánh Hà Nội",
      zh: "河内分所主任",
    },
    phone: SITE_INFO.contact.branchDirector.phone,
    wechatLine: `WeChat ID ${SITE_INFO.contact.branchDirector.wechat}`,
    email: SITE_INFO.contact.branchDirector.email,
  },
  qrCodes: [
    {
      src: SITE_INFO.images.qrMain,
      alt: { vi: "QR WeChat trụ sở chính", zh: "总所微信二维码" },
      caption: { vi: "WeChat trụ sở chính", zh: "总所微信" },
    },
    {
      src: SITE_INFO.images.qrLingChen,
      alt: { vi: "QR WeChat luật sư Ling Chen", zh: "凌晨主任微信二维码" },
      caption: { vi: "WeChat của luật sư Ling Chen", zh: "凌晨主任微信" },
    },
  ],
  serviceBullets: [
    {
      vi: "Hỗ trợ doanh nghiệp đầu tư và triển khai hoạt động tại nước ngoài",
      zh: "企业出海落地",
    },
    {
      vi: "Thành lập doanh nghiệp và thiết kế cấu trúc vốn chủ sở hữu",
      zh: "公司设立与股权架构设计",
    },
    {
      vi: "Mua bán, sáp nhập và tái cấu trúc doanh nghiệp (M&A)",
      zh: "企业并购重组",
    },
    {
      vi: "Trí tuệ nhân tạo (AI), năng lượng mới",
      zh: "AI、新能源",
    },
    {
      vi: "Bất động sản, cơ sở hạ tầng, vật liệu xây dựng, khai khoáng, nông nghiệp",
      zh: "地产、基建、建材、矿业、农业",
    },
    {
      vi: "Giải quyết các vụ việc dân sự, thương mại và hình sự xuyên biên giới",
      zh: "跨境民商事、刑事案件处理",
    },
  ],
  ctaButton: {
    vi: "Liên hệ tư vấn",
    zh: "立即咨询",
  },
} as const;

export interface HomeLicenseTier {
  id: string;
  badgeChar: string;
  title: BilingualText;
}

export interface HomeLicenseItem {
  id: string;
  tierId: string;
  image: string;
  docNumber: string;
  title: BilingualText;
  zhTitle: string;
  issuedBy: BilingualText;
  details: BilingualText[];
  redacted?: boolean;
}

export interface HomeLicensesConfig {
  eyebrowNum: string;
  eyebrowText: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  watermarkChar: string;
  footerNote: BilingualText;
  tiers: HomeLicenseTier[];
  items: HomeLicenseItem[];
}

export const LICENSES_SECTION: HomeLicensesConfig = {
  eyebrowNum: "03",
  eyebrowText: {
    vi: "Giấy phép & hồ sơ pháp lý 资质档案",
    zh: "资质档案 · 执业许可",
  },
  title: {
    vi: "Đăng ký hoạt động và giấy phép hành nghề",
    zh: "执业登记与执业许可：逐件查阅官方批文与证书",
  },
  subtitle: {
    vi: "Bản scan Giấy đăng ký hoạt động của Chi nhánh tại Hà Nội và Giấy phép hành nghề tại Việt Nam của luật sư nước ngoài.",
    zh: "公开河内分所执业登记证及外国律师在越南执业许可证扫描件。",
  },
  watermarkChar: "证",
  footerNote: {
    vi: "Số căn cước và số hộ chiếu trên các bản scan đã được che.",
    zh: "扫描件中的身份证号及护照号已做脱敏遮盖处理。",
  },
  tiers: [
    {
      id: "licenses",
      badgeChar: "证",
      title: {
        vi: "Đăng ký hoạt động và giấy phép hành nghề",
        zh: "执业登记与执业许可",
      },
    },
  ],
  items: [
    {
      id: "lic-1",
      tierId: "licenses",
      image: "/images/licenses/bia-giay-phep-hanh-nghe-luat-su-nuoc-ngoai.jpg",
      docNumber: "Bìa GP BTP",
      title: {
        vi: "Bìa Giấy phép hành nghề tại Việt Nam của luật sư nước ngoài",
        zh: "外国律师越南执业许可证封面",
      },
      zhTitle: "外国律师越南执业许可证",
      issuedBy: {
        vi: "Bộ Tư pháp nước CHXHCN Việt Nam",
        zh: "越南社会主义共和国司法部",
      },
      details: [
        {
          vi: "Trang bìa chính thức song ngữ Việt – Trung do Bộ Tư pháp phát hành cho luật sư nước ngoài hành nghề tại Việt Nam.",
          zh: "越南司法部向获准在越执业外国律师颁发的越中双语正式执业许可证封面。",
        },
      ],
    },
    {
      id: "lic-2",
      tierId: "licenses",
      image: "/images/licenses/giay-phep-hanh-nghe-ling-chen-802-btp-gp.jpg",
      docNumber: "802/BTP/GP",
      title: {
        vi: "Giấy phép hành nghề tại Việt Nam – Luật sư Ling Chen (Lăng Thần)",
        zh: "越南执业许可证 – 凌晨（Ling Chen）律师",
      },
      zhTitle: "越南执业许可证",
      issuedBy: {
        vi: "Bộ Tư pháp · 22/01/2024",
        zh: "越南司法部 · 2024/01/22",
      },
      details: [
        {
          vi: "Cho phép luật sư Ling Chen (quốc tịch Trung Quốc) hành nghề luật sư nước ngoài tại Việt Nam.",
          zh: "批准中国籍律师凌晨（Ling Chen）作为外国律师在越南执业。",
        },
        {
          vi: "Lĩnh vực hành nghề: Tư vấn pháp luật nước ngoài và pháp luật quốc tế (Điều 76 Luật Luật sư).",
          zh: "执业范围：外国法及国际法咨询（依据《越南律师法》第76条）。",
        },
        {
          vi: "Hiệu lực 5 năm kể từ ngày ký và có thể được gia hạn, mỗi lần không quá 5 năm.",
          zh: "自签署之日起有效期五年，期满可申请延续，每次不超过五年。",
        },
      ],
    },
    {
      id: "lic-3",
      tierId: "licenses",
      image: "/images/licenses/giay-dang-ky-hoat-dong-ha-noi-2026.png",
      docNumber: "ĐKHĐ 2026",
      title: {
        vi: "Giấy đăng ký hoạt động Chi nhánh tại Hà Nội (cấp đổi 06/08/2026)",
        zh: "河内分所执业登记证（2026/08/06变更）",
      },
      zhTitle: "分支机构执业登记证",
      issuedBy: {
        vi: "Sở Tư pháp TP. Hà Nội · 06/08/2026",
        zh: "河内市司法厅 · 2026/08/06",
      },
      redacted: true,
      details: [
        {
          vi: "Tên chi nhánh: Chi nhánh Văn phòng luật sư Vạn Ích Quảng Tây tại Hà Nội (Giấy phép thành lập số 181/BTP-GP ngày 22/01/2025).",
          zh: "分所名称：广西万益律师事务所河内分所（设立许可证号：181/BTP-GP，2025年1月22日签发）。",
        },
        {
          vi: "Địa chỉ trụ sở: Tầng 3, nhà TT16, số 204 đường Nguyễn Tuân, phường Thanh Xuân, thành phố Hà Nội.",
          zh: "办公地址：河内市青春坊阮遵路204号TT16栋3层。",
        },
        {
          vi: "Trưởng chi nhánh: luật sư Ling Chen (Giấy phép hành nghề tại Việt Nam số 802/BTP/GP).",
          zh: "分所负责人：凌晨（Ling Chen）律师（越南执业许可证号：802/BTP/GP）。",
        },
      ],
    },
  ],
};

export interface HomeWhyChooseConfig {
  backgroundImage: string;
  watermarkChar: string;
  eyebrow: BilingualText;
  title: BilingualText;
  leftParagraphs: BilingualText[];
  rightParagraphs: BilingualText[];
  ctaLabel: BilingualText;
}

export const WHY_CHOOSE_SECTION: HomeWhyChooseConfig = {
  backgroundImage: SITE_INFO.images.officeMain,
  watermarkChar: "信",
  eyebrow: {
    vi: "CHÚNG TÔI LÀ CHUYÊN GIA",
    zh: "专业跨境法律团队",
  },
  title: {
    vi: "Tại sao chọn Luật Vạn Ích?",
    zh: "为什么选择万益律所？",
  },
  leftParagraphs: [
    {
      vi: "Với gần 30 năm nền tảng từ trụ sở chính Vạn Ích Quảng Tây kết hợp đội ngũ luật sư song ngữ Việt – Trung tại Hà Nội, chúng tôi mong muốn đồng hành cùng doanh nghiệp trên hành trình đầu tư, mở rộng hoạt động và phát triển bền vững tại hai thị trường.",
      zh: "依托广西万益总所近三十年的专业积淀与河内分所中越双语律师团队，我们致力于伴随企业在越中两国市场稳健投资、拓展业务并实现可持续发展。",
    },
    {
      vi: "Chúng tôi tư vấn phương án pháp lý tối ưu cho từng giao dịch M&A, thành lập doanh nghiệp, tuân thủ RCEP và giải quyết tranh chấp, xem việc bảo vệ vững chắc giá trị mà khách hàng đang xây dựng là nhiệm vụ hàng đầu.",
      zh: "我们针对并购（M&A）、企业设立、RCEP合规及争议解决提供务实优化的法律方案，始终将守护客户核心商业价值作为首要使命。",
    },
  ],
  rightParagraphs: [
    {
      vi: "Đặt chữ “Tín” lên hàng đầu, mỗi khách hàng của Luật Vạn Ích đều được phục vụ bằng sự tận tâm, minh bạch, phản hồi kịp thời và tinh thần trách nhiệm cao nhất trong từng hồ sơ vụ việc.",
      zh: "万益秉持“诚信为本”的服务准则，以专业、严谨、透明与高度负责的态度，为每一位合作伙伴提供高效可靠的法律支持。",
    },
    {
      vi: "Hãy liên hệ ngay với chúng tôi khi doanh nghiệp của bạn cần tham vấn pháp lý chuyên sâu hoặc đồng hành xử lý các vấn đề đầu tư, thương mại xuyên biên giới Việt – Trung.",
      zh: "如您的企业在跨境投资、商事贸易或合规运营中需要专业法律支持，欢迎随时与我们联系咨询。",
    },
  ],
  ctaLabel: {
    vi: "Liên hệ tư vấn →",
    zh: "立即联系咨询 →",
  },
};
