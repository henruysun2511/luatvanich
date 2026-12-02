export interface BilingualPair {
  vi: string;
  zh: string;
}

export interface DevProjectItem {
  name: string;
  zhChar: string;
  subtitle: BilingualPair;
  type: BilingualPair;
  role: BilingualPair;
  stack: string[];
  metrics: Array<{ value: string; label: BilingualPair }>;
  bullets: { vi: string[]; zh: string[] };
  feRepo: string;
  beRepo: string;
  demoUrl: string;
}

export const NHAT_HUY_PORTFOLIO = {
  ticker: [
    { label: "Next.js", zh: "前端" },
    { label: "NestJS", zh: "后端" },
    { label: "TypeScript", zh: "类型" },
    { label: "Redis", zh: "缓存" },
    { label: "Socket.IO", zh: "实时" },
    { label: "MongoDB", zh: "数据" },
    { label: "Prisma", zh: "ORM" },
    { label: "BullMQ", zh: "队列" },
    { label: "OAuth 2.0", zh: "认证" },
    { label: "Tailwind", zh: "样式" },
  ],
  hero: {
    tag: { vi: "Fullstack Developer Intern", zh: "全栈开发实习生" },
    name: "Nhật Huy",
    subName: "Yichen",
    description: {
      vi: "Xây dựng ứng dụng web full-stack từ giao diện React/Next.js đến API NestJS/Express: thời gian thực, tích hợp AI và thanh toán trực tuyến.",
      zh: "从 React/Next.js 前端界面到 NestJS/Express 后端接口的全栈 Web 应用开发：涵盖实时通信、AI 集成与在线支付。",
    },
    ctaProjects: { vi: "Xem dự án →", zh: "查看项目 →" },
    ctaContact: { vi: "Liên hệ", zh: "联系我" },
    portraitSrc: "/images/dev/nhat-huy.jpg",
    portraitAlt: {
      vi: "Chân dung Nhật Huy (Yichen)",
      zh: "Nhật Huy (Yichen) 个人头像",
    },
  },
  stats: [
    {
      hanzi: "项",
      value: "5+",
      label: {
        vi: "Ứng dụng web full-stack đã xây dựng",
        zh: "已构建的全栈 Web 应用",
      },
    },
    {
      hanzi: "绩",
      value: "3.73",
      label: {
        vi: "GPA trên thang 4.0 · Học viện Ngân hàng",
        zh: "GPA（满分 4.0）· 越南银行学院",
      },
    },
    {
      hanzi: "语",
      value: "875",
      label: {
        vi: "TOEIC Listening & Reading (/990)",
        zh: "TOEIC 听力与阅读（满分 990）",
      },
    },
    {
      hanzi: "企",
      value: "2",
      label: {
        vi: "Hệ thống doanh nghiệp tham gia phát triển",
        zh: "参与开发的企业级业务系统",
      },
    },
  ],
  intro: {
    eyebrowNum: "01",
    eyebrow: { vi: "Giới thiệu 简介", zh: "个人简介" },
    lead: {
      viBefore: "Sinh viên năm tư Công nghệ thông tin, ",
      viEm: "xây sản phẩm",
      viAfter: " thay vì chỉ viết bài tập.",
      zhBefore: "信息技术大四学生，专注于",
      zhEm: "打造真实产品",
      zhAfter: "，而不止步于课程作业。",
    },
    p1: {
      vi: "Có kinh nghiệm thực hành xây dựng hơn 5 ứng dụng web full-stack bằng React/Next.js và Node.js (NestJS/Express), gồm hệ thống thời gian thực, tích hợp AI và xử lý thanh toán.",
      zh: "拥有使用 React/Next.js 与 Node.js（NestJS/Express）开发 5 个以上全栈 Web 应用的实战经验，涵盖实时交互系统、AI 能力集成及在线支付流程。",
    },
    p2: {
      vi: "Đang tìm vị trí thực tập Frontend hoặc Backend Developer để áp dụng nền tảng kỹ thuật vững vào các sản phẩm production.",
      zh: "正在寻找前端或后端开发实习生岗位，希望将扎实的工程基础应用到真实生产环境产品中。",
    },
    profileCard: [
      { label: { vi: "Họ tên", zh: "姓名" }, value: "Nhật Huy", type: "bold" as const },
      { label: { vi: "Phiên âm", zh: "英文/中文名" }, value: "YICHEN", type: "italic" as const },
      {
        label: { vi: "Vai trò", zh: "方向" },
        value: { vi: "Fullstack Developer Intern", zh: "全栈开发实习生" },
      },
      {
        label: { vi: "Trường", zh: "院校" },
        value: {
          vi: "Học viện Ngân hàng · 09/2023 – 06/2027",
          zh: "越南银行学院 · 2023/09 – 2027/06",
        },
      },
      {
        label: { vi: "Địa điểm", zh: "地点" },
        value: { vi: "Hà Nội, Việt Nam", zh: "越南河内" },
      },
      {
        label: { vi: "Tìm kiếm", zh: "求职意向" },
        value: {
          vi: "Thực tập Frontend / Backend Developer",
          zh: "前端 / 后端开发实习生",
        },
      },
    ],
  },
  skills: {
    eyebrowNum: "02",
    eyebrow: { vi: "Kỹ năng 技术栈", zh: "核心技术栈" },
    title: { vi: "Bộ công cụ làm việc hằng ngày", zh: "日常工程开发技术栈" },
    subtitle: {
      vi: "Từ giao diện đến cơ sở dữ liệu, tập trung vào hệ sinh thái JavaScript / TypeScript.",
      zh: "覆盖从前端交互到数据库架构，深耕 JavaScript / TypeScript 全栈生态。",
    },
    groups: [
      {
        hanzi: "语",
        title: { vi: "Ngôn ngữ", zh: "编程语言" },
        sub: "Languages",
        chips: ["JavaScript", "TypeScript"],
      },
      {
        hanzi: "前",
        title: { vi: "Frontend", zh: "前端开发" },
        sub: "Giao diện",
        chips: [
          "React.js",
          "Next.js",
          "Tailwind CSS",
          "Ant Design",
          "shadcn/ui",
          "TanStack Query",
          "TanStack Router",
          "Zustand",
          "Axios",
        ],
      },
      {
        hanzi: "后",
        title: { vi: "Backend", zh: "后端服务" },
        sub: "Máy chủ",
        chips: [
          "Express.js",
          "NestJS",
          "Deno",
          "Elysia",
          "JWT",
          "OAuth 2.0",
          "Socket.IO",
          "BullMQ",
        ],
      },
      {
        hanzi: "库",
        title: { vi: "Database & Storage", zh: "数据库与存储" },
        sub: "Dữ liệu",
        chips: [
          "MongoDB",
          "Supabase",
          "Prisma ORM",
          "Drizzle ORM",
          "Redis",
          "Cloudinary",
        ],
      },
      {
        hanzi: "具",
        title: { vi: "Công cụ", zh: "工程工具" },
        sub: "Tools",
        chips: ["Postman", "Git", "GitHub", "GitLab", "Jira"],
      },
    ],
  },
  experience: {
    eyebrowNum: "03",
    eyebrow: { vi: "Kinh nghiệm 工作经历", zh: "实习工作经历" },
    title: {
      vi: "Thực tập Fullstack tại FSI Technology",
      zh: "FSI Technology 全栈开发实习",
    },
    subtitle: {
      vi: "Làm việc theo sprint Agile/Scrum trên hai hệ thống nghiệp vụ lớn.",
      zh: "采用 Agile/Scrum 敏捷迭代模式，深度参与两大核心企业级系统研发。",
    },
    company: {
      period: "8/2026 – 11/2026",
      name: "FSI Technology Investment and Trading JSC",
      role: {
        vi: "Fullstack Developer Intern · Hà Nội",
        zh: "全栈开发实习生 · 河内",
      },
      chips: [
        "React",
        "TanStack Router",
        "Deno",
        "Elysia",
        "Drizzle ORM",
        "GitLab",
        "Jira",
      ],
      notes: {
        vi: [
          "Làm việc theo sprint Agile/Scrum, dùng Jira để chia nhỏ task, ước lượng story point và theo dõi tiến độ.",
          "Góp phần xác định Git Flow và quy trình làm việc trên GitLab.",
        ],
        zh: [
          "遵循 Agile/Scrum 敏捷迭代流程，使用 Jira 拆解任务、评估 Story Point 并跟进交付进度。",
          "参与制定团队 Git Flow 分支规范与 GitLab 协作评审流程。",
        ],
      },
    },
    projects: [
      {
        badge: "项目 01",
        title: "PVEP Bidding Management System",
        team: { vi: "Nhóm 4 người", zh: "4 人开发团队" },
        items: {
          vi: [
            "Phát triển quản lý nhà thầu và danh mục gói thầu (CRUD, nhà thầu tham gia theo từng danh mục); sửa lỗi toàn vẹn dữ liệu khi xóa nhà thầu đã gắn với gói thầu.",
            "Xây dựng danh sách, tìm kiếm và tạo gói thầu, cùng lịch sử và kết quả import hàng loạt từ Excel.",
            "Phát triển module lưu trữ điện tử: tạo/xóa thư mục, tải tài liệu, cập nhật metadata và tìm kiếm.",
            "Xây dựng lịch đồng bộ cấu hình được, kéo dữ liệu dự án/lô từ các API bên thứ ba.",
          ],
          zh: [
            "负责承包商与标段目录管理（CRUD 及按标段关联承包商）；修复删除已关联标段承包商时的数据完整性缺陷。",
            "开发标段列表、多条件检索、创建功能以及 Excel 批量导入历史与结果追踪。",
            "构建电子归档模块：支持目录创建/删除、文档上传、元数据维护与全文检索。",
            "实现可配置的定时同步任务，自动从第三方接口拉取项目与区块数据。",
          ],
        },
      },
      {
        badge: "项目 02",
        title: "Document Digitization & Archiving System",
        team: { vi: "Theo Thông tư 05", zh: "遵循第 05 号通函标准" },
        items: {
          vi: [
            "Tham gia thiết kế kiến trúc multi-tenant và schema cơ sở dữ liệu, cô lập dữ liệu giữa các tổ chức trên cùng một nền tảng.",
            "Cấu hình đặt tên tệp từ metadata tài liệu để chuẩn hóa tên file số hóa.",
            "Xuất các gói DIP, AIP, SIP phục vụ bảo quản số và lưu trữ dữ liệu.",
            "Thành lập hội đồng thẩm định hủy tài liệu và quản lý quy trình tiêu hủy.",
            "Nhập metadata, báo lỗi và quy trình rà soát để duyệt nhập kho lưu trữ.",
          ],
          zh: [
            "参与多租户（Multi-tenant）架构与数据库 Schema 设计，实现同一平台下不同机构的数据逻辑隔离。",
            "基于文档元数据动态配置命名规则，标准化数字化档案文件命名。",
            "实现符合长期数字保存标准的 DIP、AIP、SIP 信息包导出功能。",
            "开发档案销毁鉴定委员会组建与全流程销毁审批管理。",
            "构建元数据录入、异常退回及入库审核归档工作流。",
          ],
        },
      },
    ],
  },
  projects: {
    eyebrowNum: "04",
    eyebrow: { vi: "Dự án 作品", zh: "代表作品集" },
    title: { vi: "Bốn sản phẩm tiêu biểu", zh: "四个代表性全栈项目" },
    subtitle: {
      vi: "Mỗi dự án đều có mã nguồn frontend, backend và bản demo trực tuyến.",
      zh: "每个项目均包含完整的前后端源码与线上可访问 Demo。",
    },
    githubBase: "https://github.com/henruysun2511/",
    items: [
      {
        name: "iTEST",
        zhChar: "考",
        subtitle: {
          vi: "Nền tảng thi trực tuyến cho Học viện Ngân hàng",
          zh: "面向越南银行学院的智能在线考试平台",
        },
        type: { vi: "Dự án nhóm · 4 người", zh: "团队项目 · 4 人" },
        role: {
          vi: "Full-stack Developer (thiên Frontend)",
          zh: "全栈开发（偏前端架构）",
        },
        stack: [
          "Next.js",
          "React",
          "TypeScript",
          "NestJS",
          "Prisma",
          "Supabase",
          "Redis",
          "BullMQ",
          "SSE",
          "OAuth 2.0",
        ],
        metrics: [
          {
            value: "7",
            label: {
              vi: "nhóm hành vi gian lận được phát hiện",
              zh: "类异常作弊行为实时识别",
            },
          },
          {
            value: "5s",
            label: { vi: "chu kỳ heartbeat", zh: "心跳检测周期" },
          },
          {
            value: "10s",
            label: {
              vi: "tự lưu nháp vào Redis",
              zh: "自动缓存答卷至 Redis",
            },
          },
        ],
        bullets: {
          vi: [
            "Xây dựng trình tạo đề thi bằng AI (Gemini API), chuyển tài liệu PDF của môn học thành đề thi có cấu trúc, xử lý song song và loại bỏ câu trùng lặp.",
            "Phát triển Exam Editor phân cấp, hỗ trợ nhiều loại câu hỏi, hiển thị công thức toán và đính kèm media nhiều cấp.",
            "Giám sát thi thời gian thực bằng MediaPipe FaceMesh, phát hiện 7 nhóm hành vi gian lận (vắng mặt, nhiều khuôn mặt, quay đầu, chuyển tab, đổi IP) và gửi cảnh báo tới giám thị qua Server-Sent Events.",
            "Thiết kế luồng làm bài bền bỉ: heartbeat 5 giây, tự lưu nháp vào Redis mỗi 10 giây và tự khôi phục phiên sau khi mất kết nối.",
          ],
          zh: [
            "基于 Gemini API 构建 AI 智能出题引擎，将课程 PDF 资料并发解析为结构化题库并自动去重。",
            "开发多层级试卷编辑器（Exam Editor），支持多种题型、数学公式渲染及多级媒体附件。",
            "集成 MediaPipe FaceMesh 实现实时监考，识别 7 类异常行为（离座、多人脸、转头、切屏、IP 变更），并通过 SSE 实时推送告警至监考端。",
            "设计高可用答题会话机制：5 秒心跳保活、10 秒 Redis 自动保存草稿及断网重连现场恢复。",
          ],
        },
        feRepo: "itest",
        beRepo: "itest_backend",
        demoUrl: "https://itest-five.vercel.app/",
      },
      {
        name: "NovaWave",
        zhChar: "乐",
        subtitle: {
          vi: "Nền tảng nghe nhạc trực tuyến",
          zh: "实时协同在线音乐流媒体平台",
        },
        type: { vi: "Dự án nhóm · 2 người", zh: "团队项目 · 2 人" },
        role: {
          vi: "Full-stack Developer (thiên Frontend)",
          zh: "全栈开发（偏前端交互）",
        },
        stack: [
          "Next.js",
          "React",
          "TypeScript",
          "NestJS",
          "MongoDB",
          "Socket.IO",
          "OAuth 2.0",
        ],
        metrics: [
          {
            value: "2",
            label: {
              vi: "chiều đồng bộ waveform ↔ tiến trình",
              zh: "音频波形与进度条双向同步",
            },
          },
          {
            value: "WS",
            label: {
              vi: "phòng nghe chung qua WebSocket",
              zh: "基于 WebSocket 的一起听房间",
            },
          },
        ],
        bullets: {
          vi: [
            "Xây dựng đồng bộ hai chiều giữa thanh tiến trình và waveform âm thanh theo thời gian thực.",
            "Phát triển phòng nghe chung qua WebSocket, đồng bộ play/pause/seek giữa nhiều thành viên, kèm chat trực tiếp và yêu cầu bài hát.",
          ],
          zh: [
            "实现音频播放器进度条与声波图（Waveform）的实时双向精准同步。",
            "基于 WebSocket 构建多人“一起听”房间，支持多端播放/暂停/拖拽进度同步、实时聊天与点歌队列。",
          ],
        },
        feRepo: "novawave",
        beRepo: "novawave_backend",
        demoUrl: "https://novawave-music-streaming.vercel.app/",
      },
      {
        name: "Recalio",
        zhChar: "记",
        subtitle: {
          vi: "Nền tảng học từ vựng theo lặp lại ngắt quãng",
          zh: "基于间隔重复算法的智能词汇记忆平台",
        },
        type: { vi: "Dự án cá nhân", zh: "个人独立项目" },
        role: { vi: "Full-stack Developer", zh: "全栈开发工程师" },
        stack: [
          "Next.js",
          "React",
          "TypeScript",
          "NestJS",
          "Prisma",
          "Supabase",
          "Redis",
          "BullMQ",
          "OAuth 2.0",
          "Gemini AI",
        ],
        metrics: [
          {
            value: "2",
            label: {
              vi: "thuật toán lặp lại ngắt quãng",
              zh: "套可配置间隔重复算法",
            },
          },
          {
            value: "4",
            label: { vi: "loại flashcard", zh: "种闪卡学习题型" },
          },
          {
            value: "3",
            label: {
              vi: "tầng pipeline text-to-speech",
              zh: "级 TTS 语音合成管线",
            },
          },
        ],
        bullets: {
          vi: [
            "Triển khai hai thuật toán lặp lại ngắt quãng cấu hình được, thiết lập theo từng bộ thẻ: learning steps, leech threshold và target retention rate.",
            "Xây dựng 4 loại flashcard (Basic, Basic Reversed, Cloze deletion, Image Occlusion với SVG overlay theo nhóm) cùng chế độ ôn tập toàn màn hình, hiệu ứng lật 3D và tự chấm 4 mức.",
            "Tích hợp AI tạo từ vựng đa nguồn (văn bản thô, chủ đề hoặc nhận diện hình ảnh), tự điền IPA, định nghĩa và ví dụ chỉ với một cú nhấp.",
            "Thiết kế pipeline text-to-speech 3 tầng (cache database, Dictionary API, Google TTS dự phòng), âm thanh lưu trên Cloudinary.",
          ],
          zh: [
            "实现两套可按卡组独立配置的间隔重复算法（学习步长、顽固词阈值、目标记忆保留率）。",
            "开发 4 种闪卡题型（基础卡、双向卡、填空卡、分组 SVG 图像遮挡卡），配备全屏复习模式、3D 翻转动画与 4 级自评机制。",
            "集成多模态 AI 制卡（纯文本、主题或图像识别），一键自动生成国际音标 IPA、释义与例句。",
            "设计三级 Text-to-Speech 语音管线（数据库缓存 → Dictionary API → Google TTS 兜底），音频持久化于 Cloudinary。",
          ],
        },
        feRepo: "recalio",
        beRepo: "recalio_backend",
        demoUrl: "https://recalio-wheat.vercel.app/",
      },
      {
        name: "BingeBox",
        zhChar: "票",
        subtitle: {
          vi: "Nền tảng đặt vé xem phim",
          zh: "全流程在线影院选座购票平台",
        },
        type: { vi: "Dự án cá nhân", zh: "个人独立项目" },
        role: { vi: "Full-stack Developer", zh: "全栈开发工程师" },
        stack: [
          "Next.js",
          "React",
          "TypeScript",
          "Express.js",
          "MongoDB",
          "Socket.IO",
          "Redis",
          "OAuth 2.0",
          "SePay",
        ],
        metrics: [
          {
            value: "HMAC",
            label: {
              vi: "SHA-256 xác thực webhook",
              zh: "SHA-256 支付回调验签",
            },
          },
          {
            value: "2–15’",
            label: { vi: "TTL cache Redis", zh: "Redis 缓存过期策略" },
          },
          {
            value: "5",
            label: { vi: "yếu tố tính giá vé", zh: "维动态票价计算模型" },
          },
        ],
        bullets: {
          vi: [
            "Xây dựng hệ thống chọn ghế thời gian thực bằng Socket.IO: giữ/nhả ghế tức thì, chống đặt trùng khi nhiều người dùng đồng thời.",
            "Thiết kế trình chỉnh sơ đồ ghế linh hoạt cho admin: bố cục phòng không đều, ghế đôi và khoảng trống, mô phỏng đúng mặt bằng rạp thực tế.",
            "Triển khai logic giá vé đa yếu tố: loại ghế, định dạng phòng (2D/3D/IMAX), suất chiếu, ngày trong tuần và nhóm tuổi khách hàng.",
            "Xây dựng luồng đặt vé end-to-end bằng MongoDB transactions, kèm sinh vé điện tử mã QR.",
            "Tích hợp thanh toán SePay, xác thực webhook bằng HMAC-SHA256 và tự xác nhận đặt vé sau khi chuyển khoản thành công.",
            "Tối ưu hiệu năng bằng Redis cache cho danh sách phim, suất chiếu và thống kê dashboard (TTL 2–15 phút), tự động vô hiệu hóa cache.",
          ],
          zh: [
            "基于 Socket.IO 实现实时选座锁座系统：毫秒级锁座/释放同步，有效防止高并发超卖。",
            "开发灵活的影厅座位图编辑器：支持异形影厅、情侣座与过道空位，高度还原真实影厅布局。",
            "实现 5 维动态票价引擎：涵盖座位等级、放映制式（2D/3D/IMAX）、场次时段、星期及观众年龄段。",
            "基于 MongoDB 事务构建端到端购票流程，并自动生成电子二维码影票。",
            "集成 SePay 在线支付与 HMAC-SHA256 Webhook 验签，实现转账到账自动出票确认。",
            "利用 Redis 缓存影片列表、场次排期与后台统计数据（TTL 2–15 分钟）并支持变更自动失效。",
          ],
        },
        feRepo: "bingebox",
        beRepo: "bingebox_backend",
        demoUrl: "https://bingebox-flax.vercel.app/",
      },
    ] as DevProjectItem[],
  },
  education: {
    eyebrowNum: "05",
    eyebrow: { vi: "Học vấn & chứng chỉ 学历", zh: "学历背景与荣誉证书" },
    title: {
      vi: "Nền tảng học thuật và ngoại ngữ",
      zh: "扎实的学术功底与英语能力",
    },
    school: {
      badge: "学历",
      name: { vi: "Học viện Ngân hàng", zh: "越南银行学院 (Banking Academy)" },
      desc: {
        vi: "Cử nhân Công nghệ thông tin · Hà Nội · 09/2023 – 06/2027",
        zh: "信息技术工学学士 · 河内 · 2023/09 – 2027/06",
      },
      gpa: "3.73",
      gpaSub: "/ 4.0 GPA",
    },
    toeic: {
      badge: "证书",
      name: "TOEIC",
      desc: { vi: "Chứng chỉ tiếng Anh", zh: "国际交流英语测评证书" },
      lrLabel: "Listening & Reading",
      lrScore: "875 / 990",
      lrPercent: "88.4%",
      swLabel: "Speaking & Writing",
      swScore: "320 / 400",
      swPercent: "80%",
    },
    scholarship: {
      badge: "奖学金",
      name: {
        vi: "Học bổng khuyến khích học tập",
        zh: "校级学业优秀奖学金",
      },
      desc: { vi: "Học viện Ngân hàng", zh: "越南银行学院颁发" },
      items: [
        { no: "01", text: { vi: "Học kỳ 1 (2024–2025)", zh: "2024–2025 学年第一学期" } },
        { no: "02", text: { vi: "Học kỳ 2 (2024–2025)", zh: "2024–2025 学年第二学期" } },
      ],
    },
  },
  contact: {
    eyebrowNum: "06",
    eyebrow: { vi: "Liên hệ 联系", zh: "联系方式" },
    titleBefore: { vi: "Cùng xây một sản phẩm ", zh: "携手打造令人自豪的" },
    titleEm: { vi: "đáng tự hào", zh: "优秀产品" },
    sub: "Yichen",
    desc: {
      vi: "Sẵn sàng cho vị trí thực tập Frontend hoặc Backend Developer. Hãy nhắn cho mình để trao đổi thêm.",
      zh: "已准备好加入前端或后端开发实习团队，欢迎随时联系交流。",
    },
    email: "huysun2511@gmail.com",
    sendEmail: { vi: "Gửi email →", zh: "发送邮件 →" },
    links: [
      {
        label: { vi: "Điện thoại", zh: "联系电话" },
        value: "0865 146 495",
        href: "tel:0865146495",
        arrow: "→",
        external: false,
      },
      {
        label: { vi: "GitHub", zh: "GitHub" },
        value: "github.com/henruysun2511",
        href: "https://github.com/henruysun2511",
        arrow: "↗",
        external: true,
      },
      {
        label: { vi: "LinkedIn", zh: "LinkedIn" },
        value: "linkedin.com/in/nhat-huy-dang-455568328",
        href: "https://www.linkedin.com/in/nhat-huy-dang-455568328/",
        arrow: "↗",
        external: true,
      },
      {
        label: { vi: "Portfolio", zh: "个人作品集" },
        value: "dang-nhat-huy-portfolio.vercel.app",
        href: "https://dang-nhat-huy-portfolio.vercel.app/",
        arrow: "↗",
        external: true,
      },
      {
        label: { vi: "Địa điểm", zh: "所在城市" },
        value: { vi: "Hà Nội, Việt Nam", zh: "越南河内" },
        href: "#top",
        arrow: "↑",
        external: false,
      },
    ],
  },
};
