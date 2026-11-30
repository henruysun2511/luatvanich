import { SITE_INFO, type BilingualText } from "./site.constants";

export const ABOUT_HERO = {
  watermarkHanzi: "万益",
  breadcrumbs: {
    home: { vi: "Trang chủ", zh: "首页" },
    about: { vi: "Giới thiệu", zh: "关于我们" },
    current: { vi: "Về Vạn Ích", zh: "关于万益" },
  },
  eyebrow: {
    hanzi: "关于我们",
    vi: "Giới thiệu",
    zh: "关于万益",
  },
  title: {
    vi: { prefix: "Về", highlight: "Vạn Ích" },
    zh: { prefix: "关于", highlight: "万益" },
  },
  description: {
    vi: "Từ trụ sở chính ở Nam Ninh đến văn phòng tại Hà Nội: câu chuyện, cách tổ chức và nguyên tắc làm việc của Văn phòng Luật sư Vạn Ích Quảng Tây.",
    zh: "从南宁总所到河内办公室：广西万益律师事务所的故事、组织架构与执业原则。",
  },
  ctas: {
    primary: { vi: "Liên hệ văn phòng", zh: "联系办公室", href: "#lienhe-cta" },
    secondary: { vi: "Xem chặng đường", zh: "核心团队", href: "#chang-duong" },
  },
  stats: [
    { num: "1996", label: { vi: "Thành lập trụ sở chính", zh: "总所设立年份" } },
    { num: "≈ 300", label: { vi: "Luật sư và nhân sự", zh: "律师及专业人员" } },
    { num: "3", label: { vi: "Đầu mối: Nam Ninh, Sùng Tả, Hà Nội", zh: "南宁 · 崇左 · 河内" } },
  ],
  collage: {
    primaryImage: {
      src: SITE_INFO.images.officeMain,
      alt: {
        vi: "Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội",
        zh: "广西万益（河内）律师事务所",
      },
    },
    secondaryImage: {
      src: SITE_INFO.images.teamGroup,
      alt: {
        vi: "Tập thể luật sư Vạn Ích Quảng Tây",
        zh: "广西万益律师事务所律师团队",
      },
    },
    sealYear: String(SITE_INFO.brand.foundedYear),
    sealLabel: { vi: "Thành lập", zh: "创立年份" },
  },
} as const;

export const ABOUT_NAME_MEANING = {
  eyebrow: {
    hanzi: "名称",
    vi: "Tên gọi và biểu trưng",
    zh: "名称与标识",
  },
  title: {
    vi: "Vạn Ích, muôn điều có lợi",
    zh: "万益，万事皆有益",
  },
  subtitle: {
    vi: "Tên gọi cũng là lời nhắc về mục tiêu: mỗi vụ việc phải mang lại lợi ích thực cho các bên hợp tác.",
    zh: "“万益”也是对执业目标的提醒：每一宗案件都必须为合作各方带来切实利益。",
  },
  characters: [
    {
      hanzi: "万",
      title: { vi: "Vạn", zh: "万" },
      desc: {
        vi: "Mười nghìn, nghĩa là rất nhiều: nhiều ngành, nhiều dạng giao dịch, nhiều đối tác.",
        zh: "一万，即包罗万象：众多行业、多种交易形态、众多合作伙伴。",
      },
    },
    {
      hanzi: "益",
      title: { vi: "Ích", zh: "益" },
      desc: {
        vi: "Lợi ích. Mục tiêu của mọi tư vấn là lợi ích hợp pháp và bền vững cho khách hàng.",
        zh: "利益。一切法律咨询的目标都是为客户创造合法且可持续的利益。",
      },
    },
  ],
  logoCard: {
    src: SITE_INFO.images.logoFull,
    alt: "Biểu trưng Guangxi Wan Yi Law Firm",
    title: { vi: "Biểu trưng", zh: "标识" },
    desc: {
      vi: "Chữ W trong biểu trưng là chữ cái đầu của Wan Yi (万益).",
      zh: "标识中的字母 W 即“万益（Wan Yi）”的首字母。",
    },
  },
} as const;

export const ABOUT_MISSION = {
  bgImage: SITE_INFO.images.networkExchange,
  eyebrow: {
    hanzi: "使命",
    vi: "Sứ mệnh và tầm nhìn",
    zh: "使命与愿景",
  },
  title: {
    vi: "Làm cầu nối pháp lý Việt–Trung",
    zh: "打造中越跨境法治桥梁",
  },
  subtitle: {
    vi: "Ba điều định hướng cách văn phòng chọn vụ việc, chọn người phụ trách và đo kết quả.",
    zh: "决定我们如何遴选案件、指派律师及衡量服务成果的三项核心准则。",
  },
  cards: [
    {
      hanzi: "使命",
      title: { vi: "Sứ mệnh", zh: "使命" },
      desc: {
        vi: "Đồng hành pháp lý vững chắc cho doanh nghiệp Việt–Trung, giúp doanh nghiệp Trung Quốc vươn ra quốc tế một cách tuân thủ và an toàn.",
        zh: "为中越企业提供坚实的法律护航，助力中资企业合规、安全出海。",
      },
    },
    {
      hanzi: "愿景",
      title: { vi: "Tầm nhìn", zh: "愿景" },
      desc: {
        vi: "Trở thành đầu mối dịch vụ pháp lý xuyên biên giới đáng tin cậy giữa Trung Quốc và ASEAN, lấy Hà Nội làm trung tâm phục vụ khách hàng tại Việt Nam.",
        zh: "成为中国与东盟之间值得信赖的跨境法律服务枢纽，以河内为中心服务越南全境客户。",
      },
    },
    {
      hanzi: "方法",
      title: { vi: "Cách tiếp cận", zh: "执业方式" },
      desc: {
        vi: "Song ngữ, song pháp: luật sư làm việc bằng tiếng Việt và tiếng Trung, đối chiếu pháp luật hai nước và phối hợp luật sư có giấy phép hành nghề tại Việt Nam.",
        zh: "双语双法：中越双语律师直接办案，双向研判两国法律并联合越南本土持证律师协同服务。",
      },
    },
  ],
} as const;

export const ABOUT_TIMELINE = {
  eyebrow: {
    hanzi: "历程",
    vi: "Chặng đường",
    zh: "发展历程",
  },
  title: {
    vi: "Gần ba mươi năm và những dấu mốc được ghi nhận",
    zh: "近三十年深耕与重要荣誉里程碑",
  },
  subtitle: {
    vi: "Từ năm thành lập trụ sở chính đến các danh hiệu cấp khu tự trị và cấp quốc gia. Bấm vào ảnh bằng khen để xem rõ.",
    zh: "从总所设立到自治区级、国家级荣誉资质。点击奖牌照片查看大图。",
  },
  milestones: {
    m1996: {
      year: "1996",
      title: { vi: "Thành lập trụ sở chính", zh: "设立广西万益总所" },
      desc: {
        vi: "Văn phòng Luật sư Vạn Ích Quảng Tây ra đời tại Nam Ninh, Quảng Tây.",
        zh: "广西万益律师事务所在广西南宁正式设立。",
      },
      statNum: "≈ 300",
      statDesc: {
        vi: "luật sư và nhân sự chuyên môn tại trụ sở chính hiện nay",
        zh: "总所现有律师及专业人员",
      },
    },
    m2005: {
      year: "2005",
      title: {
        vi: "Văn phòng luật sư xuất sắc toàn quốc",
        zh: "全国优秀律师事务所",
      },
      desc: {
        vi: "Được Hiệp hội Luật sư toàn quốc Trung Quốc trao danh hiệu.",
        zh: "荣获中华全国律师协会授予的“全国优秀律师事务所”称号。",
      },
      image: "/images/awards/bang-khen-pho-bien-phap-luat-toan-khu.jpeg",
      caption: {
        vi: "Xuất sắc toàn quốc · 2005",
        zh: "全国优秀律师事务所 · 2005",
      },
    },
    m2008: {
      year: "2008–10",
      title: {
        vi: "Xuất sắc tại Quảng Tây",
        zh: "广西优秀律师事务所",
      },
      desc: {
        vi: "Danh hiệu cấp khu tự trị giai đoạn 2008–2010.",
        zh: "2008–2010年度自治区级优秀律所荣誉。",
      },
      image: "/images/awards/danh-hieu-luat-su-xuat-sac-sung-ta.jpeg",
      caption: {
        vi: "Xuất sắc tại Quảng Tây · 2008–10",
        zh: "广西优秀律师事务所 · 2008–10",
      },
    },
    m2011: {
      year: "2011",
      title: {
        vi: "Xuất sắc toàn quốc lần nữa",
        zh: "再次获评全国优秀律师事务所",
      },
      desc: {
        vi: "Tiếp tục được Hiệp hội Luật sư toàn quốc Trung Quốc ghi nhận.",
        zh: "持续获得中华全国律师协会高度认可。",
      },
      image: "/images/awards/chung-nhan-dang-vien-xuat-sac.jpeg",
      caption: {
        vi: "Xuất sắc toàn quốc · 2011",
        zh: "全国优秀律师事务所 · 2011",
      },
    },
    m2019: {
      year: "2019",
      title: {
        vi: "Tập thể tiên tiến về dịch vụ pháp luật công",
        zh: "全国公共法律服务工作先进集体",
      },
      desc: {
        vi: "Do Bộ Tư pháp Trung Quốc trao tặng.",
        zh: "由中华人民共和国司法部授予。",
      },
      image: "/images/awards/bang-khen-doan-luat-su-quang-tay.jpeg",
      caption: {
        vi: "Dịch vụ pháp luật công · 2019",
        zh: "公共法律服务先进集体 · 2019",
      },
    },
    m2020: {
      year: "2020",
      title: {
        vi: "Đơn vị văn minh toàn quốc",
        zh: "全国文明单位",
      },
      desc: {
        vi: "Danh hiệu do ban chỉ đạo xây dựng văn minh tinh thần cấp trung ương trao tặng.",
        zh: "由中央精神文明建设指导委员会授予。",
      },
      image: "/images/awards/bang-khen-bo-tu-phap-trung-quoc.jpeg",
      caption: {
        vi: "Văn minh · 2020",
        zh: "全国文明单位 · 2020",
      },
    },
    m2023: {
      year: "2023",
      title: {
        vi: "Tiếp tục là tập thể tiên tiến",
        zh: "再次获评公共法律服务先进集体",
      },
      desc: {
        vi: "Lần thứ hai được Bộ Tư pháp Trung Quốc ghi nhận về dịch vụ pháp luật công.",
        zh: "第二次获得中华人民共和国司法部表彰。",
      },
      image: "/images/awards/bang-khen-dang-bo-quang-tay.jpeg",
      caption: {
        vi: "Dịch vụ pháp luật công · 2023",
        zh: "公共法律服务先进集体 · 2023",
      },
    },
    hanoi: {
      year: { vi: "Hà Nội", zh: "河内" },
      title: {
        vi: "Mở rộng sang Việt Nam",
        zh: "拓展越南河内分所",
      },
      desc: {
        vi: "Chi nhánh Hà Nội hoàn tất thủ tục lưu hồ sơ tại Bộ Tư pháp Trung Quốc, được Bộ Tư pháp Việt Nam chấp thuận thành lập và phối hợp với luật sư có giấy phép hành nghề tại Việt Nam để phục vụ khách hàng bằng tiếng Việt và tiếng Trung.",
        zh: "河内分所已完成中国司法部备案并获越南司法部批准设立，联合越南本土持证律师，为客户提供中越双语法律服务。",
      },
      image: SITE_INFO.images.officeMain,
      caption: {
        vi: "Văn phòng Vạn Ích tại Hà Nội",
        zh: "广西万益（河内）律师事务所",
      },
    },
  },
} as const;

export type AboutOrgKey = "hq" | "st" | "hn" | "lt" | "lv" | "dn";

export const ABOUT_ORG = {
  eyebrow: {
    hanzi: "架构",
    vi: "Cơ cấu tổ chức",
    zh: "组织架构",
  },
  title: {
    vi: "Ba đầu mối, một đội ngũ",
    zh: "三大枢纽，一支团队",
  },
  subtitle: {
    vi: "Nam Ninh là đầu mối chính tại Trung Quốc, Sùng Tả kết nối khu vực cửa khẩu, Hà Nội phục vụ khách hàng tại Việt Nam. Bấm vào từng điểm để xem chi tiết.",
    zh: "南宁为中国总枢纽，崇左联动沿边口岸，河内服务越南客户。点击各节点查看详情。",
  },
  dataVi: {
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
        `Địa chỉ: ${SITE_INFO.contact.addressHanoi.vi}.`,
      ],
    ],
    lt: [
      "Đội ngũ",
      "Luật sư phía Trung Quốc",
      "Nhóm luật sư và chuyên gia học thuật phụ trách hồ sơ Trung – Việt.",
      ["Ling Bin, Wu Guanghong", "Jiang Nvzhen, Liu Ai", "Qin Kaiyi, Huang Changjun"],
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
  } as Record<AboutOrgKey, [string, string, string, string[]]>,
  dataZh: {
    hq: [
      "总所",
      "南宁总所",
      "广西万益律师事务所成立于1996年，位于广西南宁九洲国际大厦27层，现有约300名律师及专业人员。",
      ["凌斌担任总所主任、党委书记。", "南宁是万益在华服务网络的核心总枢纽。"],
    ],
    st: [
      "口岸支点",
      "崇左分所",
      "连接广西沿边口岸与越南的跨境服务支点。",
      ["凌晨同时担任崇左分所执行主任。", "与河内办公室高效联动处理跨境项目。"],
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
  } as Record<AboutOrgKey, [string, string, string, string[]]>,
  partnerOfficesHeading: {
    vi: "Mạng lưới văn phòng liên kết",
    zh: "关联办公网络",
  },
  partnerOffices: [
    { vi: "Bắc Kinh", zh: "北京" },
    { vi: "Thượng Hải", zh: "上海" },
    { vi: "Thâm Quyến", zh: "深圳" },
    { vi: "Sùng Tả", zh: "崇左" },
    { vi: "Đông Hưng", zh: "东兴" },
    { vi: "Bách Sắc", zh: "百色" },
    { vi: "Phòng Thành Cảng", zh: "防城港" },
  ] as BilingualText[],
} as const;

export const ABOUT_WORKFLOW = {
  eyebrow: {
    hanzi: "流程",
    vi: "Cách chúng tôi làm việc",
    zh: "工作流程",
  },
  title: {
    vi: "Bốn bậc thang của một dự án",
    zh: "跨境项目的四个推进阶梯",
  },
  subtitle: {
    vi: "Mỗi giai đoạn có luật sư phụ trách ở cả hai phía, văn bản pháp lý được soạn bằng hai ngôn ngữ.",
    zh: "每一阶段均配备中越双方主办律师，正式法律文书以双语出具。",
  },
  steps: [
    {
      num: "01",
      hanzi: "研",
      title: { vi: "Thẩm định", zh: "尽职研判" },
      desc: {
        vi: "Đối chiếu pháp luật hai nước, đánh giá điều kiện đầu tư ra nước ngoài (ODI) và tiếp cận thị trường Việt Nam.",
        zh: "对照中越两国法律，评估ODI备案与越南市场准入条件。",
      },
    },
    {
      num: "02",
      hanzi: "设",
      title: { vi: "Thành lập", zh: "主体设立" },
      desc: {
        vi: "Đăng ký doanh nghiệp, thuê địa điểm hoạt động, cấu trúc vốn và các thủ tục phê duyệt.",
        zh: "公司注册、实体办公选址、股权架构设计与合规审批。",
      },
    },
    {
      num: "03",
      hanzi: "行",
      title: { vi: "Vận hành", zh: "合规运营" },
      desc: {
        vi: "Tư vấn thường xuyên, kiểm soát tuân thủ và rủi ro vận hành, làm việc với cơ quan có thẩm quyền.",
        zh: "常年法律顾问、运营合规风控及政府主管机关对接。",
      },
    },
    {
      num: "04",
      hanzi: "决",
      title: { vi: "Giải quyết tranh chấp", zh: "争议解决" },
      desc: {
        vi: "Thương lượng, trọng tài hoặc tố tụng khi phát sinh tranh chấp dân sự, thương mại xuyên biên giới.",
        zh: "处理跨境民商事谈判、商事仲裁或诉讼争议。",
      },
    },
  ],
} as const;

export const ABOUT_PRINCIPLES = {
  eyebrow: {
    hanzi: "准则",
    vi: "Nguyên tắc hành nghề",
    zh: "执业准则",
  },
  title: {
    vi: "Năm điều văn phòng giữ",
    zh: "我们坚守的五项原则",
  },
  subtitle: {
    vi: "Các nguyên tắc áp dụng cho mọi vụ việc, dù lớn hay nhỏ. Rê chuột hoặc chạm vào từng cột để đọc.",
    zh: "无论案件大小均严格适用。鼠标悬停或点击各栏查看详情。",
  },
  items: [
    {
      hz: "信",
      tagVi: "Điều 1",
      tagZh: "第一条",
      vi: "Chữ tín",
      zh: "诚信为本",
      descVi: "Đặt lợi ích hợp pháp của khách hàng lên trước.",
      descZh: "始终将客户的合法利益置于首位。",
    },
    {
      hz: "密",
      tagVi: "Điều 2",
      tagZh: "第二条",
      vi: "Bảo mật",
      zh: "严格保密",
      descVi: "Giữ kín thông tin được ủy thác.",
      descZh: "严格保护客户委托的所有商业与法律信息。",
    },
    {
      hz: "法",
      tagVi: "Điều 3",
      tagZh: "第三条",
      vi: "Tuân thủ",
      zh: "合规执业",
      descVi: "Tôn trọng pháp luật Việt Nam và Trung Quốc.",
      descZh: "严格遵守越南与中国的法律法规。",
    },
    {
      hz: "明",
      tagVi: "Điều 4",
      tagZh: "第四条",
      vi: "Minh bạch",
      zh: "公开透明",
      descVi: "Phương án và chi phí rõ ràng bằng văn bản.",
      descZh: "服务方案与收费标准均以书面形式明确。",
    },
    {
      hz: "伴",
      tagVi: "Điều 5",
      tagZh: "第五条",
      vi: "Đồng hành",
      zh: "全程陪伴",
      descVi: "Theo sát dự án đến khi hoàn tất.",
      descZh: "紧跟项目推进全过程直至顺利落地。",
    },
  ],
} as const;

export const ABOUT_GALLERY = {
  eyebrow: {
    hanzi: "影像",
    vi: "Hình ảnh",
    zh: "律所影像",
  },
  title: {
    vi: "Văn phòng, con người và hoạt động",
    zh: "办公环境、团队与跨境交流",
  },
  subtitle: {
    vi: "Hình ảnh văn phòng Hà Nội, hoạt động giao lưu Việt–Trung và tập thể luật sư Vạn Ích Quảng Tây.",
    zh: "河内办公室风貌、中越交流活动及广西万益律师团队合影。",
  },
  items: [
    {
      className: "ga",
      src: SITE_INFO.images.officeMain,
      alt: { vi: "Quầy lễ tân văn phòng Hà Nội", zh: "河内办公室前台" },
      modalCaption: { vi: "Văn phòng Vạn Ích tại Hà Nội", zh: "广西万益（河内）律师事务所" },
      caption: { vi: "Văn phòng tại Hà Nội", zh: "河内办公室" },
    },
    {
      className: "gb",
      src: SITE_INFO.images.networkExchange,
      alt: { vi: "Hoạt động giao lưu Việt–Trung", zh: "中越交流活动" },
      modalCaption: { vi: "Hoạt động giao lưu Việt–Trung", zh: "中越交流活动" },
      caption: { vi: "Giao lưu Việt–Trung", zh: "中越交流" },
    },
    {
      className: "gcw",
      src: SITE_INFO.images.teamGroup,
      alt: { vi: "Tập thể luật sư Vạn Ích Quảng Tây", zh: "广西万益律师事务所律师团队" },
      modalCaption: { vi: "Tập thể luật sư Vạn Ích Quảng Tây", zh: "广西万益律师事务所律师团队" },
      caption: { vi: "Tập thể luật sư Vạn Ích Quảng Tây", zh: "广西万益律师事务所律师团队" },
    },
  ],
} as const;

export interface AboutFaqItem {
  q: string;
  a: string;
  defaultOpen?: boolean;
}

export const ABOUT_FAQS = {
  eyebrow: {
    hanzi: "问答",
    vi: "Hỏi đáp về văn phòng",
    zh: "常见问题",
  },
  title: {
    vi: "Những điều khách hàng hay hỏi",
    zh: "客户常问的问题",
  },
  subtitle: {
    vi: "Chưa thấy câu trả lời bạn cần? Gọi hoặc nhắn cho văn phòng để được giải đáp.",
    zh: "未找到您需要的信息？欢迎致电或留言咨询。",
  },
  cta: {
    vi: "Liên hệ văn phòng",
    zh: "联系办公室",
    href: "#lienhe-cta",
  },
  listVi: [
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
  ] as AboutFaqItem[],
  listZh: [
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
  ] as AboutFaqItem[],
} as const;

export const ABOUT_CTA_BAND = {
  eyebrow: {
    hanzi: "委托",
    vi: "Liên hệ luật sư",
    zh: "法律委托",
  },
  title: {
    vi: { prefix: "Nói chuyện với ", italic: "luật sư", suffix: " bằng tiếng Việt hoặc 中文" },
    zh: { prefix: "与", italic: "双语律师", suffix: "直接沟通（中文 / Tiếng Việt）" },
  },
  subtitle: {
    vi: "Phản hồi trong 24 giờ làm việc · Báo phí trước khi nhận vụ việc",
    zh: "24个工作小时内回复 · 受理前明确书面报价",
  },
  phoneButton: {
    href: SITE_INFO.contact.hanoiHotlines[0].href,
    label: {
      vi: `Gọi ${SITE_INFO.contact.hanoiHotlines[0].label}`,
      zh: `致电 ${SITE_INFO.contact.hanoiHotlines[0].label}`,
    },
  },
  emailButton: {
    href: `mailto:${SITE_INFO.contact.email}`,
    label: {
      vi: "Gửi email",
      zh: "发送邮件",
    },
  },
} as const;
