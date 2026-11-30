import { SITE_INFO } from "./site.constants";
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
  { num: "1996", hz: "年", label: "Năm thành lập trụ sở chính", labelZh: "总所设立年份" },
  { num: "≈ 300", hz: "团", label: "Luật sư và nhân sự chuyên môn", labelZh: "专业律师与团队成员" },
  { num: "3", hz: "点", label: "Đầu mối: Nam Ninh, Sùng Tả, Hà Nội", labelZh: "核心枢纽：南宁、崇左、河内" },
  { num: "5", hz: "业", label: "Lĩnh vực trọng điểm", labelZh: "核心业务领域" },
];

export const INTRO_SECTION = {
  eyebrowNum: "01",
  eyebrowText: "Giới thiệu 简介",
  title: "Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội",
  subtitle:
    "Chi nhánh nước ngoài của văn phòng luật sư xuất sắc toàn quốc, phục vụ đầu tư và giao thương Việt–Trung bằng hai ngôn ngữ.",
  tabs: [
    {
      zh: "品牌定位",
      vi: "Vai trò tại ASEAN",
      paragraphs: [
        "Được Bộ Tư pháp Việt Nam chấp thuận thành lập, chi nhánh Hà Nội là đầu mối dịch vụ pháp lý xuyên biên giới của Vạn Ích tại ASEAN.",
        "Văn phòng hỗ trợ hoạt động đầu tư và thương mại Việt–Trung trong các lĩnh vực hạ tầng, vật liệu xây dựng, bất động sản, khoáng sản, y tế, hạ tầng tính toán AI và nông nghiệp hiện đại.",
        "Kết hợp kinh nghiệm thực tiễn tại hai nước với mạng lưới ASEAN, văn phòng xây dựng giải pháp phù hợp cho từng dự án, từ triển khai đầu tư, quản lý rủi ro vận hành đến xử lý rủi ro và giải quyết tranh chấp.",
      ],
    },
    {
      zh: "机构背景",
      vi: "Nền tảng và phạm vi hoạt động",
      paragraphs: [
        "Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội là chi nhánh ở nước ngoài của Văn phòng Luật sư Vạn Ích Quảng Tây, đơn vị được vinh danh là văn phòng luật sư xuất sắc toàn quốc.",
        "Chi nhánh đã hoàn tất thủ tục lưu hồ sơ tại Bộ Tư pháp Trung Quốc, tuân thủ pháp luật Việt Nam và phối hợp với luật sư được cấp phép hành nghề tại Việt Nam để cung cấp dịch vụ pháp lý bằng tiếng Việt và tiếng Trung.",
      ],
    },
    {
      zh: "跨境法律服务",
      vi: "Dịch vụ pháp lý xuyên biên giới",
      paragraphs: [
        "Dựa trên mạng lưới dịch vụ pháp lý tại ASEAN của trụ sở chính và lợi thế cửa khẩu của chi nhánh Sùng Tả, văn phòng hỗ trợ doanh nghiệp Trung Quốc đầu tư, giao thương, triển khai dự án hạ tầng, khoáng sản và phát triển chuỗi cung ứng tại Việt Nam.",
        "Đội ngũ am hiểu pháp luật hai nước, từ thủ tục đầu tư ra nước ngoài của Trung Quốc (ODI), điều kiện tiếp cận thị trường Việt Nam, quy tắc xuất xứ theo các FTA và RCEP đến trọng tài thương mại.",
        "Dịch vụ bao quát thẩm định dự án, thành lập và triển khai hoạt động, quản lý tuân thủ và rủi ro vận hành, giải quyết tranh chấp, đồng thời kết nối với cơ quan có thẩm quyền và các doanh nghiệp hàng đầu tại Việt Nam.",
      ],
    },
    {
      zh: "区位布局",
      vi: "Vị trí và mạng lưới",
      paragraphs: [
        "Văn phòng đặt tại khu vực hành chính trọng điểm của Hà Nội, gần cơ quan quản lý đầu tư nước ngoài, tổ chức trọng tài và công chứng.",
        "Mạng lưới Nam Ninh, Sùng Tả và Hà Nội lấy Hà Nội làm đầu mối tại Việt Nam, kết nối với Nam Ninh và các cửa khẩu tại Sùng Tả.",
        "Mạng lưới phục vụ các vùng công nghiệp trọng điểm ở cả ba miền, bao gồm Hà Nội, Bắc Ninh, Hải Phòng, Lạng Sơn và Cao Bằng, giúp đáp ứng kịp thời nhu cầu pháp lý của các dự án Việt–Trung.",
      ],
    },
  ],
} as const;

export const HONORS_SECTION = {
  eyebrowNum: "02",
  eyebrowText: "Danh hiệu & chứng chỉ 荣誉资质",
  title: "Kết nối ASEAN, hỗ trợ đầu tư hai chiều Việt–Trung",
  subtitlePrefix:
    "Dịch vụ pháp lý xuyên biên giới hai chiều, dựa trên nền tảng trụ sở chính và hệ thống giấy phép đầy đủ. ",
  subtitleHighlightZh: "立足东盟前沿 · 赋能中越双向投资",
  groupPhoto: {
    src: SITE_INFO.images.teamGroup,
    alt: "Tập thể luật sư Vạn Ích Quảng Tây",
    zhLabel: "广西万益律师事务所律师团队",
    title: "Tập thể luật sư Vạn Ích Quảng Tây",
    stats: [
      { num: "1996", label: "Năm thành lập trụ sở chính" },
      { num: "≈ 300", label: "Luật sư và nhân sự chuyên môn" },
    ],
  },
  honorsHeading: {
    title: "Một số danh hiệu của trụ sở chính",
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
      zh: "先进集体",
      vi: "Dịch vụ pháp luật công",
      src: "/images/awards/bang-khen-doan-luat-su-quang-tay.jpeg",
    },
    {
      id: "h6",
      year: "2023",
      zh: "先进集体",
      vi: "Dịch vụ pháp luật công",
      src: "/images/awards/bang-khen-dang-bo-quang-tay.jpeg",
    },
  ],
  licensesHeading: {
    title: "Đăng ký hoạt động và giấy phép hành nghề",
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
  name: string;
  zhName: string;
  role: string;
  bio: string;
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
  eyebrowText: "Đội ngũ 核心团队",
  title: "Thành viên nòng cốt của đội ngũ luật sư Trung – Việt",
  leader: {
    portrait: "/images/lawyers/ling-chen.jpeg",
    badge: "Người sáng lập",
    zhTitle: "凌晨主任",
    name: "Ling Chen",
    role: "Người sáng lập và Trưởng chi nhánh Hà Nội",
    chips: [
      "Giám đốc điều hành Chi nhánh Sùng Tả",
      "Hai giấy phép hành nghề",
      "Song ngữ Việt – Trung",
      "Hơn 10 năm kinh nghiệm",
    ],
    paragraphs: [
      "Đồng thời là Giám đốc điều hành Chi nhánh Sùng Tả. Cử nhân Luật, từng học tại Trường Đại học Hà Nội năm 2010. Ông sử dụng tiếng Việt và tiếng Trung, có hai giấy phép hành nghề và kinh nghiệm xử lý các vụ việc có yếu tố nước ngoài.",
      "Ủy viên Chính hiệp Sùng Tả khóa IV, V, VI; cố vấn lập pháp cho Đại hội Đại biểu Nhân dân Sùng Tả; thành viên Ủy ban Pháp luật ASEAN thuộc Hiệp hội Luật sư Quảng Tây. Danh hiệu gồm cá nhân tiên tiến về phổ biến pháp luật toàn khu, luật sư xuất sắc Sùng Tả và đảng viên xuất sắc ngành luật sư Quảng Tây.",
      "Hơn 10 năm kinh nghiệm pháp lý xuyên biên giới Việt–Trung. Ông tư vấn đầu tư, M&A, đàm phán, thẩm định pháp lý và xử lý vụ việc dân sự, thương mại, hình sự xuyên biên giới. Ông am hiểu RCEP và pháp luật Việt Nam trong các lĩnh vực quốc tế, AI, hạ tầng, khai khoáng, bất động sản và nông nghiệp hiện đại. Ông cũng hỗ trợ các tổ chức, doanh nghiệp Việt Nam tại Trung Quốc và các dự án hai chiều.",
    ],
  },
  groups: [
    {
      labelVi: "Phía Trung Quốc",
      labelZh: "中方",
      gridClass: "tg",
      members: [
        {
          id: "lb",
          name: "Ling Bin",
          zhName: "凌斌",
          role: "Giám đốc trụ sở chính · 广西万益总所主任",
          bio: "Giám đốc trụ sở chính Vạn Ích Quảng Tây, Bí thư Đảng ủy. Luật sư hạng nhất, tiến sĩ, nghiên cứu sau tiến sĩ về luật tại Đại học Chính pháp Tây Nam. Luật sư xuất sắc toàn quốc do Bộ Tư pháp Trung Quốc công nhận.",
          portrait: "/images/lawyers/ling-bin.png",
        },
        {
          id: "wu",
          name: "Wu Guanghong",
          zhName: "伍光红",
          role: "Giáo sư, luật sư",
          bio: "Giáo sư, luật sư, Tiến sĩ Luật tại Đại học Quốc gia Hà Nội. Hướng dẫn nghiên cứu sinh tại Học viện Luật, Đại học Dân tộc Quảng Tây, đồng thời hướng dẫn nghiên cứu sinh tại Trường Đại học Luật, Đại học Quốc gia Hà Nội.",
          portrait: "/images/lawyers/wu-guanghong.jpg",
        },
        {
          id: "jz",
          name: "Jiang Nvzhen",
          zhName: "蒋女贞",
          role: "Tư vấn đầu tư nước ngoài",
          bio: "Thành thạo tiếng Trung và tiếng Việt.",
          portrait: "/images/lawyers/jiang-nvzhen.png",
        },
        {
          id: "la",
          name: "Liu Ai",
          zhName: "柳爱",
          role: "Cử nhân ĐH Sư phạm Nam Kinh",
          bio: "Luật sư Trung Quốc được cấp phép tại Việt Nam.",
          portrait: "/images/lawyers/liu-ai.png",
        },
        {
          id: "qk",
          name: "Qin Kaiyi",
          zhName: "覃恺逸",
          role: "Thạc sĩ · Đầu tư xuyên biên giới",
          bio: "Thương mại quốc tế, đầu tư và thành lập công ty.",
          portrait: "/images/lawyers/qin-kaiyi.png",
        },
        {
          id: "hc",
          name: "Huang Changjun",
          zhName: "黄嫦君",
          role: "Thạc sĩ · Doanh nghiệp, dân thương",
          bio: "Tư vấn doanh nghiệp, dân sự và thương mại.",
          portrait: "/images/lawyers/huang-changjun.jpeg",
        },
      ],
    },
    {
      labelVi: "Phía Việt Nam",
      labelZh: "越方",
      gridClass: "tg f4",
      members: [
        {
          id: "lt",
          name: "Lê Chí Trinh",
          zhName: "黎志贞",
          role: "Luật sư Việt Nam · Tiến sĩ",
          bio: "Luật sư Việt Nam. Tiến sĩ, từng được đào tạo bằng tiếng Trung.",
          portrait: "/images/lawyers/le-chi-trinh.png",
        },
        {
          id: "at",
          name: "Trần Anh Tú",
          zhName: "陈英秀",
          role: "Luật sư Việt Nam · Tiến sĩ Luật",
          bio: "Tư vấn đầu tư Việt–Trung, M&A, tuân thủ và tranh chấp thương mại. Thành thạo tiếng Trung.",
          portrait: "/images/lawyers/tran-anh-tu.jpg",
        },
        {
          id: "th",
          name: "Trần Thị Hằng",
          zhName: "陈氏恒",
          role: "Luật sư Việt Nam · Tiến sĩ",
          bio: "Luật sư hành nghề tại Việt Nam, có bằng tiến sĩ tại Việt Nam.",
          portrait: "/images/lawyers/tran-thi-hang.jpg",
        },
        {
          id: "ht",
          name: "Hoàng Thương Hà",
          zhName: "",
          role: "Luật sư Việt Nam · 10+ năm kinh nghiệm",
          bio: "Luật sư Việt Nam. Tư vấn đầu tư, M&A và tuân thủ pháp luật.",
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
          role: "Trưởng bộ phận",
          bio: "Phụ trách liên hệ với Bộ Công an, Bộ Nội vụ, Bộ Tài chính, Bộ Khoa học và Công nghệ, Bộ Nông nghiệp và Môi trường, Bộ Giáo dục và Đào tạo, và Bộ Y tế.",
          portrait: "/images/lawyers/duong-huyen.jpeg",
        },
        {
          id: "tm",
          name: "Trần Trà My",
          zhName: "陈茶媚 · 副部长",
          role: "Phó trưởng bộ phận",
          bio: "Tiến sĩ Kinh tế tại Đại học Kinh tế và Thương mại Đối ngoại ở Bắc Kinh. Thành thạo tiếng Việt, tiếng Trung và tiếng Anh. Phụ trách liên hệ với Bộ Công Thương, Bộ Xây dựng và Ngân hàng Nhà nước Việt Nam.",
          portrait: "/images/lawyers/tran-tra-my.jpeg",
        },
      ],
    },
  ] as HomeTeamGroup[],
} as const;

export const ADVANTAGES_SECTION = {
  eyebrowNum: "04",
  eyebrowText: "Lợi thế 核心优势",
  title: "Năm lợi thế giúp doanh nghiệp giảm rủi ro và chi phí khi đầu tư vào Việt Nam",
  subtitleZh: "五大核心优势，降低出海试错成本",
  items: [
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
  ],
} as const;

export const SERVICES_SECTION = {
  eyebrowNum: "05",
  eyebrowText: "Dịch vụ 核心业务",
  title: "Bốn nhóm dịch vụ và năm lĩnh vực trọng điểm",
  subtitle: "四大业务板块与五大深耕赛道",
  cards: [
    {
      no: "01",
      img: "/images/services/service-1.jpg",
      alt: "Đầu tư và M&A",
      zh: "投资并购",
      title: "Đầu tư và M&A",
      tags: ["Thẩm định pháp lý", "Đàm phán triển khai dự án", "Thủ tục đầu tư ra nước ngoài (ODI)"],
      cell: "lg:col-span-7 lg:row-span-2 min-h-[360px] lg:min-h-0",
    },
    {
      no: "02",
      img: "/images/services/service-2.jpg",
      alt: "Cố vấn và tuân thủ",
      zh: "法律顾问与合规",
      title: "Cố vấn và tuân thủ",
      tags: ["Tư vấn pháp lý thường xuyên", "Rà soát hồ sơ hằng năm"],
      cell: "lg:col-span-5 min-h-[260px]",
    },
    {
      no: "03",
      img: "/images/services/service-3.jpg",
      alt: "Hỗ trợ doanh nghiệp",
      zh: "商事配套",
      title: "Hỗ trợ doanh nghiệp",
      tags: ["Đăng ký doanh nghiệp", "Thuê địa điểm", "Nhãn hiệu", "Tài khoản ngân hàng"],
      cell: "lg:col-span-5 min-h-[260px]",
    },
    {
      no: "04",
      img: "/images/services/service-4.jpg",
      alt: "Giải quyết tranh chấp",
      zh: "争议解决",
      title: "Giải quyết tranh chấp",
      tags: ["Tranh chấp dân sự", "Tranh chấp thương mại", "Vụ việc hình sự xuyên biên giới"],
      cell: "lg:col-span-12 min-h-[240px]",
    },
  ],
  tracks: [
    {
      no: "01",
      hz: "智",
      zh: "AI算力",
      title: "Hạ tầng tính toán AI",
      desc: "Tư vấn đầu tư, cấp phép và triển khai khu hạ tầng tính toán AI tại Việt Nam.",
      tags: ["Tư vấn đầu tư", "Cấp phép", "Triển khai hạ tầng AI"],
    },
    {
      no: "02",
      hz: "建",
      zh: "基建工程",
      title: "Xây dựng hạ tầng",
      desc: "Thẩm định dự án, hợp đồng tổng thầu và quản lý rủi ro vận hành công trình.",
      tags: ["Thẩm định dự án", "Hợp đồng tổng thầu", "Rủi ro vận hành"],
    },
    {
      no: "03",
      hz: "地",
      zh: "地产开发",
      title: "Phát triển bất động sản",
      desc: "Pháp lý đất đai, thuê địa điểm khu công nghiệp, M&A và chuyển nhượng dự án.",
      tags: ["Pháp lý đất đai", "Thuê địa điểm KCN", "M&A và chuyển nhượng dự án"],
    },
    {
      no: "04",
      hz: "矿",
      zh: "矿产资源",
      title: "Tài nguyên khoáng sản",
      desc: "Thủ tục tiếp cận thị trường, cấp phép khai thác và tuân thủ chuyên ngành.",
      tags: ["Tiếp cận thị trường", "Cấp phép khai thác", "Tuân thủ chuyên ngành"],
    },
    {
      no: "05",
      hz: "农",
      zh: "现代农业",
      title: "Nông nghiệp hiện đại",
      desc: "Chuỗi cung ứng nông sản xuyên biên giới, quy tắc xuất xứ FTA và RCEP.",
      tags: ["Chuỗi cung ứng nông sản", "Quy tắc xuất xứ FTA", "RCEP"],
    },
  ],
  scope: [
    "M&A xuyên biên giới",
    "Thẩm định pháp lý",
    "Đàm phán triển khai dự án",
    "Tư vấn pháp lý thường xuyên",
    "Tranh chấp dân sự, thương mại",
    "Vụ việc hình sự xuyên biên giới",
    "Thủ tục đầu tư ra nước ngoài (ODI)",
    "Đăng ký doanh nghiệp tại Việt Nam",
    "Thuê địa điểm hoạt động",
    "Thủ tục đăng ký kinh doanh",
    "Đăng ký và chuyển nhượng nhãn hiệu",
    "Rà soát hồ sơ hằng năm",
    "Kiểm toán doanh nghiệp ở nước ngoài",
    "Mở tài khoản ngân hàng và tài khoản điện tử",
  ],
} as const;

export type RegionKey = "bac" | "trung" | "nam";

export const NETWORK_SECTION = {
  eyebrowNum: "06",
  eyebrowText: "Mạng lưới 跨境服务网络",
  title: "Mạng lưới dịch vụ từ Quảng Tây đến ba miền Việt Nam",
  subtitle: "全域跨境服务网络｜国内枢纽联动越南全境重点省市",
  hubs: [
    {
      key: "nn",
      vi: "Nam Ninh",
      zh: "南宁",
      role: "Đầu mối chính",
      country: "Trung Quốc",
      desc: "Đầu mối chính của mạng lưới tại Trung Quốc.",
    },
    {
      key: "st",
      vi: "Sùng Tả",
      zh: "崇左",
      role: "Cửa khẩu",
      country: "Trung Quốc",
      desc: "Kết nối khu vực cửa khẩu giữa hai nước.",
    },
    {
      key: "hn",
      vi: "Hà Nội",
      zh: "河内",
      role: "Trung tâm Việt Nam",
      country: "Việt Nam",
      desc: "Trung tâm phục vụ khách hàng tại Việt Nam.",
    },
  ],
  regions: [
    {
      key: "bac" as RegionKey,
      vi: "Miền Bắc",
      zh: "越南北部",
      hz: "北",
      places: ["Hà Nội", "Bắc Ninh", "Cao Bằng", "Lạng Sơn", "Quảng Ninh", "Hải Phòng"],
    },
    {
      key: "trung" as RegionKey,
      vi: "Miền Trung",
      zh: "越南中部",
      hz: "中",
      places: ["Thanh Hóa", "Nghệ An", "Đà Nẵng"],
    },
    {
      key: "nam" as RegionKey,
      vi: "Miền Nam",
      zh: "越南南部",
      hz: "南",
      places: ["TP. Hồ Chí Minh", "Bình Dương", "Đồng Nai", "Long An"],
    },
  ],
  spine: [
    { region: "bac" as RegionKey, name: "Cao Bằng" },
    { region: "bac" as RegionKey, name: "Lạng Sơn" },
    { region: "bac" as RegionKey, name: "Quảng Ninh" },
    { region: "bac" as RegionKey, name: "Hải Phòng" },
    { region: "bac" as RegionKey, name: "Bắc Ninh" },
    { region: "bac" as RegionKey, name: "Hà Nội" },
    { region: "trung" as RegionKey, name: "Thanh Hóa" },
    { region: "trung" as RegionKey, name: "Nghệ An" },
    { region: "trung" as RegionKey, name: "Đà Nẵng" },
    { region: "nam" as RegionKey, name: "Đồng Nai" },
    { region: "nam" as RegionKey, name: "Bình Dương" },
    { region: "nam" as RegionKey, name: "TP. Hồ Chí Minh" },
    { region: "nam" as RegionKey, name: "Long An" },
  ],
  banner: {
    image: SITE_INFO.images.networkExchange,
    alt: "Hoạt động giao lưu Việt–Trung",
    zhLabel: "中越交流活动",
    title: "Hoạt động giao lưu Việt–Trung",
    quote:
      "Đội ngũ Việt–Trung phối hợp hỗ trợ các dự án thuộc nhiều ngành, từ Trung Quốc đến các vùng công nghiệp trọng điểm ở cả ba miền Việt Nam.",
  },
} as const;

export const CONTACT_SECTION_DATA = {
  eyebrowNum: "07",
  eyebrowText: "Liên hệ 联系我们",
  poster: {
    src: SITE_INFO.images.contactPoster,
    alt: "Liên hệ Vạn Ích",
    seal: "万",
    zhLines: ["连接中越", "助力中资出海"],
    viLines: ["KẾT NỐI VIỆT–TRUNG", "HỖ TRỢ DOANH NGHIỆP TRUNG QUỐC", "VƯƠN RA QUỐC TẾ"],
  },
  headingPrefix: "Kết nối Việt–Trung, ",
  headingItalic: "hỗ trợ doanh nghiệp Trung Quốc vươn ra quốc tế",
  headingZh: "连接中越，助力中资出海",
  hanoiOfficeTitle: "Văn phòng Hà Nội · 河内",
  hanoiAddressVi: `${SITE_INFO.contact.addressHanoi.vi}.`,
  hanoiAddressZh: SITE_INFO.contact.addressHanoi.zh,
  phones: SITE_INFO.contact.hanoiHotlines.map((p) => p.label),
  email: SITE_INFO.contact.email,
  fanpage: `Fanpage: ${SITE_INFO.contact.fanpage}`,
  director: {
    nameTitle: "Ling Chen · 凌晨",
    role: "Trưởng chi nhánh Hà Nội",
    phone: SITE_INFO.contact.branchDirector.phone,
    wechatLine: `WeChat ID ${SITE_INFO.contact.branchDirector.wechat}`,
    email: SITE_INFO.contact.branchDirector.email,
  },
  qrCodes: [
    {
      src: SITE_INFO.images.qrMain,
      alt: "QR WeChat trụ sở chính",
      caption: "WeChat trụ sở chính",
    },
    {
      src: SITE_INFO.images.qrLingChen,
      alt: "QR WeChat luật sư Ling Chen",
      caption: "WeChat của luật sư Ling Chen",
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
