import { LangCode } from '../../../common/enums/lang.enum';
import { PostSection } from '../../../modules/posts/enums/post-section.enum';
import { PostStatus } from '../../../modules/posts/enums/post-status.enum';
import type { PostContentBlock } from '../../../modules/posts/entities/post-translation.entity';

export interface CategorySeedItem {
  code: string;
  parentCode?: string;
  section: PostSection;
  displayOrder: number;
  hanziBadge?: string;
  translations: {
    languageCode: LangCode;
    name: string;
    slug: string;
    description?: string;
  }[];
}

export interface TagSeedItem {
  colorHex: string;
  translations: {
    languageCode: LangCode;
    name: string;
    slug: string;
  }[];
}

export interface PostSeedItem {
  categoryCode: string;
  authorSlugKey?: string;
  thumbnailUrl?: string;
  status: PostStatus;
  isFeatured: boolean;
  viewsCount: number;
  tagSlugs: string[];
  serviceSlugs?: string[];
  translations: {
    languageCode: LangCode;
    title: string;
    slug: string;
    summary: string;
    contentHtml: string;
    contentBlocks?: PostContentBlock[];
    metaTitle?: string;
    metaDescription?: string;
  }[];
}

export const CATEGORIES_SEED_DATA: CategorySeedItem[] = [
  {
    code: 'news-events',
    section: PostSection.NEWS,
    displayOrder: 0,
    hanziBadge: '闻',
    translations: [
      {
        languageCode: LangCode.VI,
        name: 'Tin tức & Sự kiện',
        slug: 'tin-tuc-su-kien',
        description: 'Thông báo, hội thảo và hoạt động hợp tác của Hãng luật Vạn Ích.',
      },
      {
        languageCode: LangCode.ZH_CN,
        name: '新闻与活动',
        slug: 'news-events',
        description: '万益律师事务所的公告、研讨会及合作动态。',
      },
    ],
  },
  {
    code: 'fdi-guide',
    section: PostSection.HANDBOOK,
    displayOrder: 1,
    hanziBadge: '投',
    translations: [
      {
        languageCode: LangCode.VI,
        name: 'Cẩm nang Đầu tư FDI tại Việt Nam',
        slug: 'cam-nang-dau-tu-fdi-tai-viet-nam',
        description: 'Tổng hợp hướng dẫn pháp lý, quy trình thành lập và vận hành doanh nghiệp có vốn đầu tư nước ngoài tại Việt Nam.',
      },
      {
        languageCode: LangCode.ZH_CN,
        name: '越南外商直接投资(FDI)实务指南',
        slug: 'vietnam-fdi-practical-guide',
        description: '全面汇总中资企业赴越直接投资设立、合规运营及政府审批核心要点。',
      },
    ],
  },
  {
    code: 'setup-permits',
    parentCode: 'fdi-guide',
    section: PostSection.HANDBOOK,
    displayOrder: 1,
    hanziBadge: '企',
    translations: [
      {
        languageCode: LangCode.VI,
        name: 'Thành lập Doanh nghiệp & Giấy phép',
        slug: 'thanh-lap-doanh-nghiep-va-giay-phep',
        description: 'Thủ tục cấp Giấy chứng nhận đầu tư IRC, Giấy phép kinh doanh ERC và các giấy phép con.',
      },
      {
        languageCode: LangCode.ZH_CN,
        name: '企业设立与官方许可申办',
        slug: 'company-setup-licensing',
        description: 'IRC投资证、ERC营业执照及行业前置特许资质申办指南。',
      },
    ],
  },
  {
    code: 'labor-hr',
    parentCode: 'fdi-guide',
    section: PostSection.HANDBOOK,
    displayOrder: 2,
    hanziBadge: '劳',
    translations: [
      {
        languageCode: LangCode.VI,
        name: 'Lao động & Nhân sự Doanh nghiệp',
        slug: 'lao-dong-va-nhan-su-doanh-nghiep',
        description: 'Bộ luật Lao động Việt Nam, giấy phép lao động cho người nước ngoài và bảo hiểm xã hội.',
      },
      {
        languageCode: LangCode.ZH_CN,
        name: '越南劳动用工与外籍人事合规',
        slug: 'labor-expatriate-employment-rules',
        description: '越南劳动法典、员工手册合规、中方外派专家工作许可及社保规制。',
      },
    ],
  },
  {
    code: 'industrial-land',
    parentCode: 'fdi-guide',
    section: PostSection.HANDBOOK,
    displayOrder: 3,
    hanziBadge: '地',
    translations: [
      {
        languageCode: LangCode.VI,
        name: 'Đất đai & Nhà xưởng Khu Công nghiệp',
        slug: 'dat-dai-va-nha-xuong-khu-cong-nghiep',
        description: 'Pháp lý thuê đất, mua bán nhà xưởng và hợp đồng thi công xây dựng trong KCN.',
      },
      {
        languageCode: LangCode.ZH_CN,
        name: '工业园区土地与厂房建设工程',
        slug: 'industrial-land-plant-construction',
        description: '工业地块租赁转让、厂房建设合规及环评消防审批实务。',
      },
    ],
  },
  {
    code: 'legal-updates',
    section: PostSection.NEWS,
    displayOrder: 2,
    hanziBadge: '诉',
    translations: [
      {
        languageCode: LangCode.VI,
        name: 'Tiêu điểm Pháp lý & Chính sách Mới',
        slug: 'tieu-diem-phap-ly-va-chinh-sach-moi',
        description: 'Cập nhật nhanh các văn bản luật, nghị định, thông tư mới nhất tác động đến môi trường đầu tư kinh doanh.',
      },
      {
        languageCode: LangCode.ZH_CN,
        name: '越南法律焦点与新政速递',
        slug: 'vietnam-legal-updates-policies',
        description: '第一时间解读越南国会最新法案、政府议定及外商投资监管新趋势。',
      },
    ],
  },
  {
    code: 'cross-border-biz',
    section: PostSection.KNOWLEDGE_BASE,
    displayOrder: 3,
    hanziBadge: '约',
    translations: [
      {
        languageCode: LangCode.VI,
        name: 'Văn hóa Kinh doanh & Pháp luật Việt - Trung',
        slug: 'van-hoa-kinh-doanh-va-phap-luat-viet-trung',
        description: 'Chia sẻ kinh nghiệm thực tế về văn hóa đàm phán, tập quán thương mại và phòng ngừa rủi ro tranh chấp hai nước.',
      },
      {
        languageCode: LangCode.ZH_CN,
        name: '中越商业文化与跨境法律实务',
        slug: 'china-vietnam-business-culture-law',
        description: '深度剖析中越两国民商事习惯、谈判文化差异与跨境履约风险防范技巧。',
      },
    ],
  },
];

export const TAGS_SEED_DATA: TagSeedItem[] = [
  {
    colorHex: '#0284c7',
    translations: [
      { languageCode: LangCode.VI, name: 'FDI Việt Nam', slug: 'fdi-viet-nam' },
      { languageCode: LangCode.ZH_CN, name: '越南FDI投资', slug: 'vietnam-fdi' },
    ],
  },
  {
    colorHex: '#16a34a',
    translations: [
      { languageCode: LangCode.VI, name: 'Thành lập công ty', slug: 'thanh-lap-cong-ty' },
      { languageCode: LangCode.ZH_CN, name: '在越设立公司', slug: 'company-setup' },
    ],
  },
  {
    colorHex: '#f59e0b',
    translations: [
      { languageCode: LangCode.VI, name: 'Giấy phép lao động', slug: 'giay-phep-lao-dong' },
      { languageCode: LangCode.ZH_CN, name: '工作许可证', slug: 'work-permit' },
    ],
  },
  {
    colorHex: '#8b5cf6',
    translations: [
      { languageCode: LangCode.VI, name: 'M&A Doanh nghiệp', slug: 'ma-doanh-nghiep' },
      { languageCode: LangCode.ZH_CN, name: '跨境并购重组', slug: 'cross-border-ma' },
    ],
  },
  {
    colorHex: '#ef4444',
    translations: [
      { languageCode: LangCode.VI, name: 'Trọng tài VIAC', slug: 'trong-tai-viac' },
      { languageCode: LangCode.ZH_CN, name: 'VIAC国际仲裁', slug: 'viac-arbitration' },
    ],
  },
  {
    colorHex: '#0f172a',
    translations: [
      { languageCode: LangCode.VI, name: 'Luật Vạn Ích', slug: 'luat-van-ich' },
      { languageCode: LangCode.ZH_CN, name: '广西万益律所', slug: 'wanyi-law-firm' },
    ],
  },
];

export const POSTS_SEED_DATA: PostSeedItem[] = [
  {
    categoryCode: 'setup-permits',
    authorSlugKey: 'ling-chen',
    thumbnailUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    status: PostStatus.PUBLISHED,
    isFeatured: true,
    viewsCount: 1580,
    tagSlugs: ['fdi-viet-nam', 'thanh-lap-cong-ty', 'luat-van-ich'],
    serviceSlugs: ['dau-tu-nuoc-ngoai', 'doanh-nghiep-va-tuan-thu'],
    translations: [
      {
        languageCode: LangCode.VI,
        title: 'Quy trình và điều kiện nhà đầu tư Trung Quốc thành lập công ty tại Việt Nam năm 2026',
        slug: 'quy-trinh-nha-dau-tu-trung-quoc-thanh-lap-cong-ty-tai-viet-nam-2026',
        summary: 'Hướng dẫn chi tiết toàn bộ các bước pháp lý cần chuẩn bị, từ hợp pháp hóa lãnh sự tài liệu, đăng ký cấp giấy chứng nhận IRC, ERC đến mở tài khoản vốn đầu tư trực tiếp.',
        contentHtml: '',
        contentBlocks: [
          { type: 'paragraph', text: 'Năm 2026 ghi nhận làn sóng đầu tư mạnh mẽ từ các doanh nghiệp Trung Quốc vào Việt Nam, đặc biệt trong các ngành điện tử, năng lượng mới và phụ trợ cơ khí. Nhà đầu tư cần chuẩn bị đầy đủ hồ sơ [[hợp pháp hóa lãnh sự]] ngay từ đầu để tránh kéo dài tiến độ.' },
          { type: 'heading', text: 'Hồ sơ chuẩn bị từ công ty mẹ tại Trung Quốc' },
          { type: 'checklist', items: ['Giấy phép kinh doanh (营业执照) và Điều lệ công ty mẹ', 'Báo cáo tài chính đã kiểm toán 02 năm gần nhất hoặc xác nhận số dư ngân hàng', 'Nghị quyết cử người đại diện phần vốn góp và hộ chiếu người đại diện'] },
          { type: 'pullquote', text: 'Chuẩn bị đúng ngay từ khâu hợp pháp hóa lãnh sự giúp rút ngắn tới 40% thời gian cấp phép IRC tại Việt Nam.' },
          { type: 'heading', text: 'Đối chiếu quy định góp vốn & chuyển tiền' },
          {
            type: 'bilingual',
            vi: { no: 'Khoản 2 Điều 42', title: 'Thời hạn góp vốn', text: 'Nhà đầu tư phải góp đủ 100% số vốn điều lệ đã đăng ký trong vòng [[90 ngày]] kể từ ngày được cấp ERC.' },
            zh: { no: '第四十二条第二款', title: '注册资本缴付期限', text: '外商投资者须自取得ERC营业执照之日起[[90天]]内足额实缴注册资本。' },
            flag: 'Phải chuyển tiền qua tài khoản DICA đứng tên doanh nghiệp tại Việt Nam; không được thanh toán tiền mặt hoặc qua bên thứ ba.',
          },
          {
            type: 'table',
            columns: ['Giai đoạn', 'Thời gian luật định', 'Kết quả nhận được'],
            rows: [
              ['1. Xin cấp IRC', '15 ngày làm việc', 'Giấy chứng nhận đăng ký đầu tư'],
              ['2. Xin cấp ERC', '03 ngày làm việc', 'Giấy chứng nhận đăng ký doanh nghiệp & Mã số thuế'],
              ['3. Mở tài khoản DICA', '05 ngày làm việc', 'Tài khoản vốn đầu tư trực tiếp hợp pháp'],
            ],
          },
          { type: 'callout', variant: 'legal', title: 'Lưu ý pháp lý', text: 'Thời gian trên tính từ khi nộp đủ hồ sơ hợp lệ. Các dự án thuộc diện chấp thuận chủ trương đầu tư cần thêm bước thẩm định liên ngành.' },
          { type: 'heading', text: 'Các bước triển khai thực tế' },
          {
            type: 'steps',
            items: [
              { title: 'Công chứng & Hợp pháp hóa lãnh sự', desc: 'Thực hiện tại Phòng Công chứng Nhà nước Trung Quốc, Bộ Ngoại giao và ĐSQ/LSQ Việt Nam.' },
              { title: 'Nộp hồ sơ IRC & ERC', desc: 'Kê khai trên Cổng thông tin quốc gia về đầu tư nước ngoài và nộp bản cứng tại Sở KH&ĐT / Ban QL KCN.' },
              { title: 'Mở DICA & Góp vốn đúng hạn', desc: 'Mở tài khoản DICA tại ngân hàng thương mại Việt Nam và chuyển vốn trong 90 ngày.' },
            ],
          },
        ],
        metaTitle: 'Hướng dẫn nhà đầu tư Trung Quốc thành lập công ty tại Việt Nam 2026',
        metaDescription: 'Bài viết chi tiết của Luật sư Lăng Thần hướng dẫn thủ tục mở công ty vốn FDI Trung Quốc tại Việt Nam.',
      },
      {
        languageCode: LangCode.ZH_CN,
        title: '2026年中资企业赴越南直接投资设立公司全流程实操指南',
        slug: '2026-china-invest-vietnam-company-setup-guide',
        summary: '万益河内律师团队撰写：中企赴越投资必备，深度详解公证认证双认证、IRC投资许可证、ERC执照申领及资金出境合规要点。',
        contentHtml: '',
        contentBlocks: [
          { type: 'paragraph', text: '2026年，随着中越跨境产业链深度融合，越南已成为中资制造与贸易企业出海东盟的首选枢纽。提前做好[[领事双认证]]准备是加快落地进度的关键。' },
          { type: 'heading', text: '母公司主体资格文书准备清单' },
          { type: 'checklist', items: ['中国母公司营业执照及最新公司章程', '近两年经审计财务报告或银行资信证明', '委派书及法定代表人护照公证认证件'] },
          { type: 'pullquote', text: '前期双认证文件一步到位，可为企业在越南IRC审批阶段节省高达40%的沟通与补正时间。' },
          { type: 'heading', text: '注册资本缴付合规对照' },
          {
            type: 'bilingual',
            vi: { no: 'Khoản 2 Điều 42', title: 'Thời hạn góp vốn', text: 'Nhà đầu tư phải góp đủ 100% vốn điều lệ trong vòng [[90 ngày]] kể từ ngày cấp ERC.' },
            zh: { no: '第四十二条第二款', title: '注册资本缴付期限', text: '外国投资人须自ERC营业执照签发之日起[[90天]]内足额实缴注册资本。' },
            flag: '必须通过越南银行开立的DICA直接投资资本账户跨境汇入，禁止现金代付或第三方代缴。',
          },
          {
            type: 'steps',
            items: [
              { title: '公证与领事双认证', desc: '于中国涉外公证处、外交部及越南驻华使领馆办理完成。' },
              { title: '申领IRC投资证与ERC执照', desc: '向项目所在地计划投资厅或工业区管委会提交全套越文申报文件。' },
              { title: '开立DICA账户并按期注资', desc: '在90天法定期限内完成境外同名账户注资。' },
            ],
          },
        ],
        metaTitle: '2026中资企业赴越南设立公司全流程指南 - 万益河内律所',
        metaDescription: '万益河内主任凌晨律师详解：越南IRC投资许可、ERC执照及双认证全流程实操攻略。',
      },
    ],
  },
  {
    categoryCode: 'industrial-land',
    authorSlugKey: 'jiang-nvzhen',
    thumbnailUrl: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1200&q=80',
    status: PostStatus.PUBLISHED,
    isFeatured: true,
    viewsCount: 1320,
    tagSlugs: ['fdi-viet-nam', 'luat-van-ich'],
    serviceSlugs: ['hop-dong-song-ngu', 'thu-hoi-no'],
    translations: [
      {
        languageCode: LangCode.VI,
        title: 'Mất tiền đặt cọc thuê nhà xưởng KCN: sai lầm cần tránh khi ký hợp đồng song ngữ',
        slug: 'mat-tien-dat-coc-thue-nha-xuong-kcn-sai-lam-can-tranh',
        summary: 'Một khoản đặt cọc vài trăm triệu đồng có thể biến thành tranh chấp kéo dài chỉ vì thiếu một dòng trong hợp đồng thuê nhà xưởng song ngữ Việt – Trung.',
        contentHtml: '',
        contentBlocks: [
          { type: 'heading', text: 'Vì sao doanh nghiệp hay mất tiền đặt cọc?' },
          { type: 'paragraph', text: 'Nhiều nhà đầu tư nước ngoài chuyển tiền cọc ngay sau cuộc trao đổi đầu tiên, khi chưa kiểm tra [[quyền cho thuê]] của chủ nhà xưởng và chưa thống nhất điều kiện hoàn trả trong hợp đồng song ngữ.' },
          { type: 'checklist', items: ['Hợp đồng đặt cọc chỉ có bản tiếng Trung hoặc bản dịch sơ sài, hai bản lệch nghĩa', 'Không ghi rõ mục đích của khoản tiền: đặt cọc, tạm ứng hay thanh toán trước', 'Người ký không có thẩm quyền, hoặc nhà xưởng chưa đủ giấy tờ PCCC và môi trường', 'Không quy định thời hạn giao kết hợp đồng thuê chính thức'] },
          { type: 'pullquote', text: 'Hợp đồng tốt không phải hợp đồng dài, mà là hợp đồng mà cả hai bên đều hiểu giống nhau.' },
          { type: 'heading', text: 'Đối chiếu điều khoản đặt cọc song ngữ Việt – Trung' },
          {
            type: 'bilingual',
            vi: { no: 'Điều 5', title: 'Hậu quả khi từ chối giao kết', text: 'Nếu bên nhận cọc từ chối giao kết hợp đồng thuê thì phải hoàn trả tiền cọc và [[một khoản tiền tương đương số tiền cọc]].' },
            zh: { no: '第五条', title: '拒绝订约的后果', text: '如收取定金一方拒绝订立租赁合同，应返还定金并[[另行支付与定金等额的款项]]。' },
            flag: 'Đối chiếu hai bản để chắc chắn mức bồi hoàn được hiểu giống nhau, và ghi rõ bản tiếng Việt hoặc tiếng Trung là bản ưu tiên.',
          },
          {
            type: 'table',
            columns: ['Tiêu chí', 'Đặt cọc', 'Tạm ứng', 'Phạt vi phạm'],
            rows: [
              ['Mục đích', 'Bảo đảm giao kết, thực hiện', 'Thanh toán trước một phần', 'Chế tài khi vi phạm'],
              ['Bên nhận vi phạm', 'Hoàn trả và thêm khoản tương đương', 'Hoàn trả số đã nhận', 'Theo thỏa thuận (tối đa 8% thương mại)'],
              ['Bên giao vi phạm', 'Mất khoản đã đặt cọc', 'Không mất', 'Theo thỏa thuận'],
            ],
          },
          { type: 'callout', variant: 'legal', title: 'Lưu ý pháp lý', text: 'Bảng trên tóm tắt nguyên tắc chung theo Bộ luật Dân sự và Luật Thương mại Việt Nam. Từng vụ việc cần xem hồ sơ chứng cứ cụ thể.' },
          { type: 'heading', text: 'Năm bước nên làm trước khi chuyển tiền cọc' },
          {
            type: 'steps',
            items: [
              { title: 'Xác minh chủ sở hữu nhà xưởng', desc: 'Kiểm tra Giấy chứng nhận quyền sử dụng đất, giấy phép xây dựng và nghiệm thu PCCC.' },
              { title: 'Thống nhất điều kiện bằng văn bản', desc: 'Giá thuê, thời hạn, bàn giao và các trường hợp được hoàn cọc (ví dụ không xin được IRC).' },
              { title: 'Đối chiếu hợp đồng song ngữ', desc: 'Nhờ luật sư Vạn Ích đọc trực tiếp cả hai bản Việt – Trung trước khi ký.' },
              { title: 'Chuyển khoản có nội dung rõ ràng', desc: 'Ghi đúng mục đích đặt cọc và mã hợp đồng, giữ đầy đủ chứng từ.' },
            ],
          },
        ],
        metaTitle: 'Mất tiền đặt cọc thuê nhà xưởng KCN: sai lầm cần tránh - Luật Vạn Ích',
        metaDescription: 'Phân tích rủi ro hợp đồng đặt cọc thuê nhà xưởng KCN song ngữ Việt - Trung và cách phòng ngừa tranh chấp.',
      },
      {
        languageCode: LangCode.ZH_CN,
        title: '越南工业园厂房租赁定金陷阱：双语合同签署必避误区',
        slug: 'vietnam-factory-lease-deposit-contract-pitfalls',
        summary: '万益河内团队实务解析：中资企业在越租用厂房时如何避免因双语定金条款歧义或房东资质缺失导致的巨额定金损失。',
        contentHtml: '',
        contentBlocks: [
          { type: 'heading', text: '企业为何常在厂房定金环节受损？' },
          { type: 'paragraph', text: '许多中资投资人在初次考察园区厂房后便急于支付定金，却未核查出租方的[[合法转租权]]与消防验收资质，且仅签署了语义偏差的中文翻译件。' },
          { type: 'checklist', items: ['仅依赖非专业翻译件，中越文本对“定金”与“预付款”界定不清', '未查验厂房土地证（红本）及消防验收合格文件', '未约定若因审批未通过（如IRC未获批）时的无条件退还定金条款'] },
          { type: 'pullquote', text: '一份好合同不在于篇幅多长，而在于中越双方对每一项违约后果的理解完全一致。' },
          { type: 'heading', text: '定金违约条款中越双语核对示例' },
          {
            type: 'bilingual',
            vi: { no: 'Điều 5', title: 'Hậu quả khi từ chối', text: 'Bên nhận cọc từ chối giao kết thì phải hoàn trả tiền cọc và [[một khoản tương đương số tiền cọc]].' },
            zh: { no: '第五条', title: '拒绝订约的后果', text: '如收取定金一方拒绝订立租赁合同，应返还定金并[[另行支付与定金等额的款项]]。' },
            flag: '务必明确约定当双语版本发生歧义时以哪一版本为准，并清晰区分“定金”与“预付款”。',
          },
          {
            type: 'steps',
            items: [
              { title: '核验房东权属与消防资质', desc: '核查工业用地使用权证及消防验收批准文书。' },
              { title: '聘请双语律师审阅定金协议', desc: '逐条核校中越双语条款并加入审批退定金保障机制。' },
              { title: '规范银行转账与证据留存', desc: '转账备注清晰注明定金用途，妥善保存微信与邮件往来。' },
            ],
          },
        ],
        metaTitle: '越南厂房租赁定金风险与双语合同防范 - 万益河内律所',
        metaDescription: '万益律师解析中资企业在越南租用工业园厂房定金纠纷防范与双语合同审查要点。',
      },
    ],
  },
  {
    categoryCode: 'legal-updates',
    authorSlugKey: 'liu-ai',
    thumbnailUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80',
    status: PostStatus.PUBLISHED,
    isFeatured: false,
    viewsCount: 980,
    tagSlugs: ['trong-tai-viac', 'ma-doanh-nghiep', 'luat-van-ich'],
    serviceSlugs: ['tranh-tung-va-trong-tai', 'thu-hoi-no'],
    translations: [
      {
        languageCode: LangCode.VI,
        title: 'Giải quyết tranh chấp & Thu hồi nợ xuyên biên giới Việt – Trung: Trọng tài VIAC hay Tòa án?',
        slug: 'giai-quyet-tranh-chap-va-thu-hoi-no-viet-trung-viac-hay-toa-an',
        summary: 'So sánh thực tiễn giữa Tòa án nhân dân và Trọng tài Thương mại (VIAC/CIETAC), kết hợp biện pháp phong tỏa tài sản và công nhận phán quyết theo Công ước New York 1958.',
        contentHtml: '',
        contentBlocks: [
          { type: 'paragraph', text: 'Trong giao dịch thương mại và tổng thầu EPC giữa doanh nghiệp Việt Nam và Trung Quốc, điều khoản [[giải quyết tranh chấp]] là chốt chặn quyết định khả năng thu hồi công nợ khi đối tác vi phạm nghĩa vụ thanh toán.' },
          { type: 'heading', text: 'So sánh Trọng tài Thương mại và Tòa án' },
          {
            type: 'table',
            columns: ['Tiêu chí', 'Tòa án Nhà nước', 'Trọng tài Thương mại (VIAC / CIETAC)'],
            rows: [
              ['Tính bảo mật', 'Xét xử công khai', 'Bảo mật tuyệt đối thông tin doanh nghiệp'],
              ['Hiệu lực phán quyết', 'Có thể kháng cáo nhiều cấp', 'Chung thẩm, có hiệu lực thi hành ngay'],
              ['Thi hành xuyên biên giới', 'Phụ thuộc hiệp định tương trợ tư pháp', 'Công nhận tại >160 nước (Công ước New York 1958)'],
            ],
          },
          { type: 'heading', text: 'Lộ trình thu hồi công nợ & phong tỏa tài sản' },
          {
            type: 'steps',
            items: [
              { title: 'Thu thập chứng cứ & vi bằng', desc: 'Rà soát hợp đồng, biên bản giao nhận, hóa đơn, email và tin nhắn WeChat.' },
              { title: 'Gửi thư yêu cầu thanh toán & đàm phán', desc: 'Tạo áp lực pháp lý bằng văn bản chính thức của Luật sư trước khi khởi kiện.' },
              { title: 'Khởi kiện & Yêu cầu áp dụng biện pháp khẩn cấp', desc: 'Nộp đơn tại Tòa án/VIAC kèm yêu cầu phong tỏa tài khoản ngân hàng hoặc tài sản con nợ.' },
            ],
          },
          { type: 'callout', variant: 'disclaimer', title: 'Miễn trừ trách nhiệm', text: 'Bài viết mang tính tham khảo chung. Mỗi hồ sơ công nợ cần luật sư thẩm định thời hiệu khởi kiện và khả năng thanh toán của bên nợ.' },
        ],
        metaTitle: 'Tranh chấp & Thu hồi nợ Việt - Trung: VIAC hay Tòa án? - Luật Vạn Ích',
        metaDescription: 'Luật sư Liễu Ái phân tích lựa chọn Trọng tài VIAC/CIETAC và quy trình thu hồi nợ xuyên biên giới Việt - Trung.',
      },
      {
        languageCode: LangCode.ZH_CN,
        title: '中越跨境商事争议解决与债务追收实务：VIAC仲裁还是法院诉讼？',
        slug: 'china-vietnam-dispute-resolution-debt-recovery',
        summary: '对比越南法院诉讼与VIAC/CIETAC商事仲裁在跨境债务追收中的效率与《纽约公约》跨国裁决执行力。',
        contentHtml: '',
        contentBlocks: [
          { type: 'paragraph', text: '在中越国际贸易及工程承包合同中，[[争议解决条款]]的设计直接决定了发生货款拖欠时能否顺利冻结对方资产并实现跨境执行。' },
          { type: 'heading', text: '法院诉讼与商事仲裁核心对比' },
          {
            type: 'table',
            columns: ['比较维度', '越南法院诉讼', '商事仲裁 (VIAC / CIETAC)'],
            rows: [
              ['审理保密性', '原则上公开开庭审理', '高度保密，保护商业机密'],
              ['裁决终局性', '存在二审及再审程序', '一裁终局，作出即生效'],
              ['跨境执行力', '依双边司法协助条约审查', '依据1958年《纽约公约》在160余国通用'],
            ],
          },
          { type: 'heading', text: '跨境商账催收与资产保全三步法' },
          {
            type: 'steps',
            items: [
              { title: '固定全套交易与往来证据', desc: '整理合同、提单、发票、对账单及微信邮件沟通记录。' },
              { title: '签发正式律师函施压谈判', desc: '由万益双语律师团队介入谈判，争取诉前分期回款或担保。' },
              { title: '立案并申请财产保全冻结', desc: '向VIAC或法院提起程序，同步申请冻结债务人在越银行账户。' },
            ],
          },
          { type: 'callout', variant: 'disclaimer', title: '免责声明', text: '本文仅供一般法律参考，具体追收方案须经律师结合诉讼时效与债务人资产状况个案评估。' },
        ],
        metaTitle: '中越跨境争议解决与债务追收实务 - 万益河内律所',
        metaDescription: '万益河内专职律师柳爱深度解析涉越债务追收、财产保全与VIAC/CIETAC仲裁执行。',
      },
    ],
  },
  {
    categoryCode: 'cross-border-biz',
    authorSlugKey: 'ling-chen',
    thumbnailUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    status: PostStatus.PUBLISHED,
    isFeatured: true,
    viewsCount: 1850,
    tagSlugs: ['luat-van-ich', 'fdi-viet-nam'],
    serviceSlugs: ['dau-tu-nuoc-ngoai', 'hop-dong-song-ngu', 'tranh-tung-va-trong-tai'],
    translations: [
      {
        languageCode: LangCode.VI,
        title: 'Giới thiệu Văn phòng Luật Vạn Ích Hà Nội: Nền tảng pháp lý song ngữ Việt – Trung từ năm 1996',
        slug: 'gioi-thieu-van-phong-luat-van-ich-ha-noi-nen-tang-phap-ly-viet-trung',
        summary: 'Thành lập từ năm 1996 tại Trung Quốc và mở rộng văn phòng đại diện tại Hà Nội, Luật Vạn Ích kết nối 12 bộ phận chuyên môn hỗ trợ toàn diện doanh nghiệp Việt – Trung.',
        contentHtml: '',
        contentBlocks: [
          { type: 'paragraph', text: 'Công ty Luật Vạn Ích Quảng Tây được thành lập từ ngày [[30/01/1996]], quy tụ hơn 300 luật sư và chuyên gia pháp lý cùng mạng lưới văn phòng tại Trung Quốc, Singapore, Malaysia và Việt Nam. Văn phòng Hà Nội chính thức mang tên Luật Vạn Ích Hà Nội, tọa lạc tại KĐT Thành phố Giao Lưu (Phạm Văn Đồng, Hà Nội).' },
          { type: 'heading', text: 'Năng lực liên kết xuyên biên giới Việt Nam – ASEAN' },
          { type: 'checklist', items: ['Đội ngũ luật sư Trung Quốc có giấy phép hành nghề tại Việt Nam trực tiếp thụ lý hồ sơ', '12 bộ phận chuyên môn sâu: Doanh nghiệp, Đầu tư FDI, Bất động sản & Xây dựng, Tranh tụng & Trọng tài, Phá sản & Thực thi án', 'Thành viên Liên minh Luật sư "Vành đai và Con đường", nhiều lần đạt danh hiệu Hãng luật Xuất sắc Toàn quốc'] },
          { type: 'pullquote', text: 'Thượng tôn pháp luật, trọng đức giữ tín — Đồng hành trọn vòng đời dự án của nhà đầu tư tại Việt Nam.' },
          { type: 'heading', text: 'Các lĩnh vực trọng tâm tại Văn phòng Hà Nội' },
          {
            type: 'table',
            columns: ['Nhóm dịch vụ', 'Phạm vi hỗ trợ cốt lõi'],
            rows: [
              ['Đầu tư FDI & Doanh nghiệp', 'Thiết kế cấu trúc đầu tư, xin IRC/ERC, quản trị nội bộ, M&A và thoái vốn'],
              ['Thương mại & Hợp đồng', 'Soạn thảo, đối chiếu hợp đồng song ngữ Việt – Trung, tham gia đàm phán'],
              ['Tranh chấp & Thu hồi nợ', 'Đại diện tại Tòa án nhân dân, trọng tài VIAC/CIETAC và thi hành phán quyết'],
            ],
          },
          { type: 'callout', variant: 'legal', title: 'Liên hệ Văn phòng Hà Nội', text: 'Địa chỉ: Số nhà 17, đường 23, khu biệt thự liền kề KĐT Thành phố Giao Lưu, Phạm Văn Đồng, Hà Nội. Hotline song ngữ: 033 887 5783 / +86 152 7702 0681.' },
        ],
        metaTitle: 'Giới thiệu Văn phòng Luật Vạn Ích Hà Nội - Hãng luật Việt Trung',
        metaDescription: 'Hồ sơ năng lực Văn phòng Luật Vạn Ích Hà Nội: lịch sử từ 1996, đội ngũ luật sư song ngữ Việt - Trung và các dịch vụ trọng tâm.',
      },
      {
        languageCode: LangCode.ZH_CN,
        title: '广西万益（河内）律师事务所简介：始于1996年的中越双语跨境法律平台',
        slug: 'guangxi-wanyi-hanoi-law-firm-profile',
        summary: '万益律所创立于1996年，曾多次获评“全国优秀律师事务所”。河内办公室立足河内交流城，统筹中越双语执业律师团队全周期护航中企赴越投资。',
        contentHtml: '',
        contentBlocks: [
          { type: 'paragraph', text: '广西万益律师事务所成立于[[1996年1月30日]]，拥有约300名律师及专业人员、9000多平方米办公面积，在国内外设有10余家办公室。万益（河内）律师事务所于2026年7月经越南司法部批准更名迁址河内交流城，专注构建中越及东盟跨境法律服务平台。' },
          { type: 'heading', text: '核心团队与专业实力' },
          { type: 'checklist', items: ['拥有越南执业许可的中国律师（凌晨、柳爱等）与越籍双语律师协同办案', '设立12个专业部门：涉外法律部、公司业务部、房地产与建设工程部、高端民商事争议解决部等', '曾多次荣获中华全国律师协会“全国优秀律师事务所”及司法部先进集体表彰'] },
          { type: 'pullquote', text: '厚法重德、崇信尚义 — 以高效、优质的跨境法律服务，全生命周期护航中资企业落地越南。' },
          { type: 'heading', text: '河内办公室重点业务矩阵' },
          {
            type: 'table',
            columns: ['业务板块', '核心服务内容'],
            rows: [
              ['外商投资与公司治理', '跨境投资架构设计、IRC/ERC审批、企业设立与并购重组、退出处置'],
              ['双语合同与国际贸易', '中越双语合同起草比对、商务谈判陪同、日常证据保全指引'],
              ['跨境争议解决与执行', '越南法院诉讼、VIAC/CIETAC商事仲裁及域外判决裁决承认与执行'],
            ],
          },
          { type: 'callout', variant: 'legal', title: '河内办公室联系方式', text: '地址：河内市交流城都市区联排别墅区23路17号（公安部附近）。双语咨询热线：+86 152 7702 0681 / 033 887 5783。' },
        ],
        metaTitle: '广西万益（河内）律师事务所简介 - 始于1996年全国优秀律所',
        metaDescription: '了解万益河内办公室发展历程、中越双语执业律师团队与赴越投资争议解决核心法律服务。',
      },
    ],
  },
];
