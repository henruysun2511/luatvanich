import { LangCode } from '../../../common/enums/lang.enum';
import { ContentStatus } from '../../../common/enums/content-status.enum';

export interface ServiceSeedItem {
  code: string;
  practiceAreaCode: string;
  displayOrder: number;
  status: ContentStatus;
  isFeatured: boolean;
  coverImageUrl?: string;
  hanziBadge?: string;
  durationEstimate?: string;
  billingType?: string;
  supportedLanguages?: string;
  keyIndustries?: string[];
  translations: {
    languageCode: LangCode;
    title: string;
    slug: string;
    excerpt: string;
    tags?: string[];
    whenNeededCases?: string[];
    scopeItems?: Array<{ hanzi?: string; title: string; desc: string }>;
    processSteps?: Array<{ step?: number; timeline?: string; hanzi?: string; title: string; desc: string }>;
    pricingPackages?: Array<{ name: string; hanzi?: string; isPopular?: boolean; features: string[] }>;
    comparisonExample?: {
      title?: string;
      desc?: string;
      viTerm: string;
      viClause: string;
      viContent: string;
      zhTerm: string;
      zhClause: string;
      zhContent: string;
      flagLabel?: string;
      flagContent: string;
      note?: string;
    };
    faqItems?: Array<{ question: string; answer: string }>;
    contentHtml: string;
    metaTitle?: string;
    metaDescription?: string;
  }[];
}

export const SERVICES_SEED_DATA: ServiceSeedItem[] = [
  {
    code: 'SVC_FDI_SETUP',
    practiceAreaCode: 'FDI',
    displayOrder: 1,
    status: ContentStatus.PUBLISHED,
    isFeatured: true,
    coverImageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    hanziBadge: '投',
    durationEstimate: '30 – 60 ngày',
    billingType: 'fixed',
    supportedLanguages: 'VI · 中文 · EN',
    keyIndustries: ['AI_COMPUTING', 'INFRASTRUCTURE', 'REAL_ESTATE', 'MODERN_AGRICULTURE'],
    translations: [
      {
        languageCode: LangCode.VI,
        title: 'Đầu tư nước ngoài (FDI)',
        slug: 'dau-tu-nuoc-ngoai',
        excerpt: 'Từ xin chủ trương đến khi doanh nghiệp đi vào hoạt động ổn định và tuân thủ các quy định hiện hành.',
        tags: ['Giấy chứng nhận', 'Cơ cấu vốn', 'Tuân thủ'],
        whenNeededCases: [
          'Chuẩn bị đầu tư thành lập nhà máy hoặc công ty mới tại Việt Nam.',
          'Cần xin cấp Giấy chứng nhận đăng ký đầu tư (IRC) và Đăng ký doanh nghiệp (ERC).',
          'Tư vấn tỷ lệ sở hữu nước ngoài và điều kiện tiếp cận thị trường theo cam kết WTO/CPTPP.',
          'Mở tài khoản vốn đầu tư trực tiếp (DICA) và chuyển vốn hợp pháp từ Trung Quốc sang.',
        ],
        contentHtml: `
<h2>1. Tổng quan về đầu tư nước ngoài tại Việt Nam</h2>
<p>Việt Nam đang là điểm đến hàng đầu của dòng vốn đầu tư từ Trung Quốc và khu vực châu Á. Luật Vạn Ích đồng hành từ khâu xin chấp thuận chủ trương đầu tư, thẩm định quy hoạch đất đai khu công nghiệp đến khi nhà máy chính thức đi vào vận hành.</p>
        `.trim(),
        faqItems: [
          {
            question: 'Nhà đầu tư Trung Quốc cần chuẩn bị những giấy tờ gì để xin IRC tại Việt Nam?',
            answer: 'Cần có Giấy phép đăng ký kinh doanh (hoặc hộ chiếu nếu là cá nhân), báo cáo tài chính kiểm toán 2 năm gần nhất hoặc xác nhận số dư ngân hàng chứng minh năng lực tài chính, tất cả đều phải được hợp pháp hóa lãnh sự và dịch công chứng sang tiếng Việt.',
          },
          {
            question: 'Thời gian từ khi nộp hồ sơ đến khi có Giấy chứng nhận đầu tư (IRC) là bao lâu?',
            answer: 'Thông thường từ 15 – 20 ngày làm việc đối với các dự án không thuộc diện chấp thuận chủ trương đầu tư. Tổng thời gian hoàn tất cả IRC, ERC và khắc dấu khoảng 30 – 45 ngày.',
          },
          {
            question: 'Có bắt buộc phải mở tài khoản vốn đầu tư trực tiếp (DICA) không?',
            answer: 'Có. Theo quy định quản lý ngoại hối của Ngân hàng Nhà nước Việt Nam, doanh nghiệp có vốn đầu tư trực tiếp nước ngoài bắt buộc phải mở tài khoản DICA để thực hiện góp vốn và chuyển lợi nhuận hợp pháp ra nước ngoài.',
          },
        ],
        metaTitle: 'Tư vấn Đầu tư nước ngoài (FDI) tại Việt Nam - Luật Vạn Ích',
        metaDescription: 'Dịch vụ trọn gói từ tư vấn tỷ lệ sở hữu, xin cấp Giấy chứng nhận đầu tư IRC và ERC tại Việt Nam.',
      },
      {
        languageCode: LangCode.ZH_CN,
        title: '外商直接投资设立公司全流程法律服务 (FDI)',
        slug: 'wai-shang-tou-zi-fdi',
        excerpt: '从投资申请、设立登记到企业合法合规投产运营的全周期中越双语护航。',
        tags: ['投资许可证', '资本架构', '外管合规'],
        whenNeededCases: [
          '中资企业赴越投资新设制造业工厂或商贸公司。',
          '需要快速办理《投资登记许可证》（IRC）与《企业营业执照》（ERC）。',
          '论证外商准入负面清单与持股比例上限。',
          '办理商业银行资本账户（DICA）开设及合规跨境注资。',
        ],
        contentHtml: `
<h2>一、越南外商投资核心流程</h2>
<p>万益河内律师团队依托中越两国法域专业资质，为中资赴越落地提供一站式申报、审批与开工合规支持。</p>
        `.trim(),
        faqItems: [
          {
            question: '中资企业在越南设立子公司需要准备哪些公证认证材料？',
            answer: '通常需提供中国母公司营业执照、近两年审计报告或银行资信证明、法定代表人护照等，所有文件需经过中国公证处公证、中国外交部及越南驻华使领馆领事双认证，并在越南翻译公证。',
          },
          {
            question: '申请越南《投资登记证》（IRC）和《企业登记证》（ERC）需要多长时间？',
            answer: '不涉及特殊行业审批的项目，IRC审批一般为15个工作日，ERC为3-5个工作日。整体落地含银行资本金账户开立通常在30至45天内完成。',
          },
        ],
        metaTitle: '越南外商直接投资(FDI)落地服务 - 万益律所',
        metaDescription: '中资赴越设立全资或合资子公司，IRC/ERC申办与外管投资账户一站式服务。',
      },
    ],
  },
  {
    code: 'SVC_BILINGUAL_CONTRACT',
    practiceAreaCode: 'TRADE',
    displayOrder: 2,
    status: ContentStatus.PUBLISHED,
    isFeatured: true,
    coverImageUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
    hanziBadge: '约',
    durationEstimate: '3 – 7 ngày',
    billingType: 'by_contract',
    supportedLanguages: 'VI · 中文 · EN',
    keyIndustries: ['INFRASTRUCTURE', 'REAL_ESTATE', 'MODERN_AGRICULTURE'],
    translations: [
      {
        languageCode: LangCode.VI,
        title: 'Hợp đồng song ngữ Việt – Trung',
        slug: 'hop-dong-song-ngu',
        excerpt: 'Soạn thảo và đối chiếu chặt chẽ để bản Việt và bản Trung cùng một nghĩa, ngăn ngừa tranh chấp trước khi ký kết.',
        tags: ['Đối chiếu', 'Bản ưu tiên', 'Phụ lục'],
        whenNeededCases: [
          'Chuẩn bị ký kết hợp đồng thương mại với đối tác Trung Quốc.',
          'Nhận bản hợp đồng dịch từ tiếng Trung và chưa chắc về ngữ nghĩa pháp lý.',
          'Đối tác đề nghị sửa đổi các điều khoản phạt vi phạm, thanh toán hoặc tài phán.',
          'Cần xác lập chứng cứ rõ ràng, hợp pháp cho giao dịch xuyên biên giới.',
        ],
        scopeItems: [
          { hanzi: '约', title: 'Soạn thảo hợp đồng', desc: 'Soạn hợp đồng thương mại song ngữ theo mục tiêu bảo vệ và khẩu vị rủi ro của bạn.' },
          { hanzi: '对', title: 'Đối chiếu hai bản', desc: 'Đọc song song bản Việt và bản Trung, đánh dấu chính xác từng điều khoản bị lệch nghĩa.' },
          { hanzi: '先', title: 'Ngôn ngữ ưu tiên', desc: 'Soạn điều khoản quy định rõ bản nào được áp dụng khi hai bản phát sinh mâu thuẫn.' },
          { hanzi: '附', title: 'Phụ lục sửa đổi', desc: 'Soạn thảo phụ lục bổ sung để điều chỉnh hợp đồng đang thực hiện một cách an toàn.' },
          { hanzi: '谈', title: 'Tham gia đàm phán', desc: 'Cùng bạn tham gia các phiên đàm phán hợp đồng trực tiếp với đối tác bằng tiếng Trung.' },
          { hanzi: '存', title: 'Lưu giữ chứng cứ', desc: 'Hướng dẫn lưu email, tin nhắn WeChat và biên bản làm việc có giá trị chứng cứ pháp lý.' },
        ],
        processSteps: [
          { step: 1, timeline: 'Ngày 1', hanzi: '受', title: 'Tiếp nhận', desc: 'Nhận bản hợp đồng, xác định mục tiêu và rủi ro ban đầu.' },
          { step: 2, timeline: 'Ngày 2 – 4', hanzi: '研', title: 'Đối chiếu', desc: 'Đọc song song hai bản, đánh dấu điểm lệch và rủi ro điều khoản.' },
          { step: 3, timeline: 'Ngày 5 – 6', hanzi: '策', title: 'Đề xuất', desc: 'Gửi bản sửa đổi và giải thích từng phương án điều chỉnh.' },
          { step: 4, timeline: 'Ngày 7', hanzi: '交', title: 'Bàn giao', desc: 'Hoàn thiện hợp đồng, hướng dẫn lưu giữ chứng cứ giao dịch.' },
        ],
        pricingPackages: [
          { name: 'Rà soát', hanzi: '审阅', isPopular: false, features: ['Đọc và đối chiếu hai bản', 'Báo cáo điểm lệch và rủi ro', 'Một vòng phản hồi'] },
          { name: 'Soạn thảo & rà soát', hanzi: '起草', isPopular: true, features: ['Soạn hợp đồng song ngữ từ đầu', 'Điều khoản ngôn ngữ ưu tiên', 'Ba vòng chỉnh sửa', 'Hướng dẫn lưu giữ chứng cứ'] },
          { name: 'Đồng hành', hanzi: '陪伴', isPopular: false, features: ['Bao gồm gói soạn thảo', 'Tham gia đàm phán với đối tác', 'Theo dõi thực hiện hợp đồng'] },
        ],
        comparisonExample: {
          title: 'Điểm lệch được đánh dấu như thế nào',
          desc: 'Mỗi điều khoản được so sánh song song để bạn thấy ngay chỗ khác nhau.',
          viTerm: 'Phạt vi phạm',
          viClause: 'Điều 12',
          viContent: 'Bên vi phạm phải trả khoản phạt tối đa bằng <mark>8%</mark> giá trị phần nghĩa vụ hợp đồng bị vi phạm.',
          zhTerm: '违约金',
          zhClause: '第十二条',
          zhContent: '违约方应向守约方支付违约金，金额为违约部分价值的<mark>20%</mark>。',
          flagLabel: 'Phát hiện lệch',
          flagContent: 'Bản tiếng Trung ghi mức phạt 20%, cao hơn mức trần 8% theo Luật Thương mại Việt Nam. Cần thống nhất điều khoản và ghi rõ bản ưu tiên.',
          note: 'Ví dụ minh họa quy trình, không phải hồ sơ khách hàng thật.',
        },
        faqItems: [
          {
            question: 'Hợp đồng chỉ có bản tiếng Trung có giá trị tại Việt Nam không?',
            answer: 'Khi cần dùng làm chứng cứ hoặc nộp cho cơ quan nhà nước, tài liệu tiếng nước ngoài thường phải có bản dịch sang tiếng Việt theo quy định. Nên ký song ngữ và ghi rõ bản ưu tiên.',
          },
          {
            question: 'Bản nào được ưu tiên khi hai bản khác nhau?',
            answer: 'Do các bên thỏa thuận trong điều khoản ngôn ngữ. Nếu không ghi rõ, việc giải thích dễ phát sinh tranh cãi.',
          },
          {
            question: 'Tin nhắn WeChat có dùng làm chứng cứ được không?',
            answer: 'Có thể, nếu chứng minh được người gửi, nội dung nguyên vẹn và nguồn gốc. Nên lưu giữ sớm và nhờ luật sư hướng dẫn cách lập vi bằng hoặc công chứng.',
          },
          {
            question: 'Chi phí được tính như thế nào?',
            answer: 'Tùy phạm vi: theo giờ, trọn gói hoặc theo hợp đồng. Mức phí được gửi bằng văn bản trước khi nhận vụ việc.',
          },
        ],
        contentHtml: `
<h2>1. Tầm quan trọng của hợp đồng song ngữ Việt - Trung chuẩn xác</h2>
<p>Một chữ dịch lệch có thể đổi nghĩa cả điều khoản trọng tài hay phạt vi phạm. Đội ngũ luật sư song ngữ của Vạn Ích đọc trực tiếp hai bản, loại bỏ hoàn toàn các rủi ro ngữ nghĩa.</p>
        `.trim(),
        metaTitle: 'Soạn thảo & Đối chiếu Hợp đồng song ngữ Việt - Trung - Luật Vạn Ích',
        metaDescription: 'Dịch vụ rà soát hợp đồng song ngữ tiếng Việt và tiếng Trung chuyên nghiệp, bảo vệ tối đa quyền lợi.',
      },
      {
        languageCode: LangCode.ZH_CN,
        title: '中越双语合同起草与交叉审阅',
        slug: 'zhong-yue-shuang-yu-he-tong',
        excerpt: '精准交叉比对中越双语法律文本，确保法律含义高度一致，防范跨境条款歧义陷阱。',
        tags: ['双语比对', '优先效力', '补充协议'],
        whenNeededCases: [
          '即将与越南合作方签署重要商事采购或供货协议。',
          '取得越方提供的越文合同样本，需准确审校法律风险。',
          '需要设定有利于中方的争议解决与管辖权条款。',
        ],
        scopeItems: [
          { hanzi: '约', title: '双语合同起草', desc: '根据跨境交易目标量身拟定中越双语商业合同。' },
          { hanzi: '对', title: '逐条严谨比对', desc: '逐字核校中文与越文条款，标注法律术语翻译偏差。' },
          { hanzi: '先', title: '效力优先条款', desc: '明确约定双语版本冲突时的解释规则与优先文本。' },
          { hanzi: '附', title: '补充协议拟定', desc: '针对履约过程中重大变更订立严谨补充协议。' },
          { hanzi: '谈', title: '参与商务谈判', desc: '中越双语律师列席谈判会议，保障商务利益落地。' },
          { hanzi: '存', title: '涉诉证据固化', desc: '指导日常微信、邮件往来记录在越南司法实践中的证据留存。' },
        ],
        processSteps: [
          { step: 1, timeline: '第 1 天', hanzi: '受', title: '立项审查', desc: '接收合同草案与交易背景资料，厘清核心关切。' },
          { step: 2, timeline: '第 2–4 天', hanzi: '研', title: '交叉比对', desc: '中越双语律师协同逐条推敲，出具风险审查备忘录。' },
          { step: 3, timeline: '第 5–6 天', hanzi: '策', title: '修改建议', desc: '交付修订版文本并附详尽法律修改说明。' },
          { step: 4, timeline: '第 7 天', hanzi: '交', title: '定稿交付', desc: '确认最终正式签署文本并提供履约风控要点。' },
        ],
        pricingPackages: [
          { name: '审阅比对版', hanzi: '审阅', isPopular: false, features: ['双语逐条比对审查', '风险点排查备忘录', '一轮修改反馈'] },
          { name: '起草与全案版', hanzi: '起草', isPopular: true, features: ['从零起草中越双语文本', '优先适用语言特别条款', '三轮精细修改', '日常证据链保全指引'] },
          { name: '全程伴随版', hanzi: '陪伴', isPopular: false, features: ['包含起草全案', '陪同中英文/中越文谈判', '履约过程合规跟踪'] },
        ],
        comparisonExample: {
          title: '双语条款差异标注示例',
          desc: '逐条并排比对中文与越文文本，直观提示潜在法域冲突。',
          viTerm: 'Phạt vi phạm',
          viClause: 'Điều 12',
          viContent: 'Bên vi phạm phải trả khoản phạt tối đa bằng <mark>8%</mark> giá trị phần nghĩa vụ hợp đồng bị vi phạm.',
          zhTerm: '违约金',
          zhClause: '第十二条',
          zhContent: '违约方应向守约方支付违约金，金额为违约部分价值的<mark>20%</mark>。',
          flagLabel: '发现差异',
          flagContent: '中文版约定违约金为20%，高于越南《商法》规定的8%上限。须在签约前明确违约赔偿条款及优先适用语言版本。',
          note: '本示例仅用于流程演示，非真实客户案件资料。',
        },
        faqItems: [
          {
            question: '仅签署中文版合同在越南具有法律效力吗？',
            answer: '在越南法院或仲裁机构作为证据提交时，外文文件依法必须附有经公证的越文翻译件。建议直接签署中越双语合同并明确优先适用文本。',
          },
          {
            question: '双语版本出现含义冲突时以哪个为准？',
            answer: '由双方在合同“语言条款”中明确约定。若未事先明确，极易在履约争议时产生解释分歧。',
          },
          {
            question: '微信聊天记录在越南能作为有效证据吗？',
            answer: '可以，但需满足发信人身份明确、内容完整未被篡改等要件。建议尽早联系律师指导办理证据公证保全（Vi bằng）。',
          },
        ],
        contentHtml: `
<h2>一、中越双语合同审查核心价值</h2>
<p>杜绝“中越文本各说各话”，万益资深涉外律师直接在越文原件上批注修改，筑牢跨境商贸法律防线。</p>
        `.trim(),
        metaTitle: '中越双语合同审查与起草 - 万益律所',
        metaDescription: '专业提供中越涉外商务合同起草、对译审查及争议解决条款定制。',
      },
    ],
  },
  {
    code: 'SVC_CORPORATE_COMPLIANCE',
    practiceAreaCode: 'FDI',
    displayOrder: 3,
    status: ContentStatus.PUBLISHED,
    isFeatured: true,
    coverImageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    hanziBadge: '企',
    durationEstimate: '1 – 4 tuần',
    billingType: 'fixed',
    supportedLanguages: 'VI · 中文 · EN',
    keyIndustries: ['AI_COMPUTING', 'INFRASTRUCTURE', 'REAL_ESTATE'],
    translations: [
      {
        languageCode: LangCode.VI,
        title: 'Doanh nghiệp & tuân thủ định kỳ',
        slug: 'doanh-nghiep-va-tuan-thu',
        excerpt: 'Thành lập, quản trị nội bộ, kê khai chủ sở hữu hưởng lợi và rà soát tuân thủ pháp lý định kỳ cho doanh nghiệp.',
        tags: ['Thành lập', 'Quản trị', 'Kê khai'],
        whenNeededCases: [
          'Thay đổi người đại diện theo pháp luật, thành viên góp vốn hoặc tăng vốn điều lệ.',
          'Rà soát tuân thủ nghĩa vụ báo cáo đầu tư và chế độ báo cáo định kỳ theo luật Việt Nam.',
          'Kê khai chủ sở hữu hưởng lợi (UBO) và phòng chống rửa tiền.',
        ],
        contentHtml: '<p>Tư vấn quản trị công ty, soạn thảo điều lệ, nghị quyết hội đồng thành viên và đại hội đồng cổ đông chuẩn mực.</p>',
        metaTitle: 'Tư vấn Doanh nghiệp & Tuân thủ định kỳ - Luật Vạn Ích',
        metaDescription: 'Dịch vụ tư vấn quản trị doanh nghiệp, thay đổi đăng ký kinh doanh và tuân thủ pháp luật tại Việt Nam.',
      },
      {
        languageCode: LangCode.ZH_CN,
        title: '越南企业治理与常年法律顾问合规',
        slug: 'qi-ye-zhi-li-he-gui',
        excerpt: '企业设立变更、公司章程制定、实际受益人申报与在越合规运营全阶段顾问服务。',
        tags: ['公司治理', '法定代表人', '合规审计'],
        whenNeededCases: [
          '办理法定代表人变更、经营范围增项、注册资本增减资。',
          '建立符合越南法律的董事会/股东会决议议事规则。',
          '应对越南政府各部门日常涉企合规检查。',
        ],
        contentHtml: '<p>为在越中资企业搭建稳健合规防火墙，化解日常经营法律隐患。</p>',
        metaTitle: '越南企业治理与合规常年顾问 - 万益律所',
        metaDescription: '中资在越子公司常年法律顾问，章程制定与工商变更一站式办理。',
      },
    ],
  },
  {
    code: 'SVC_MA_DUE_DILIGENCE',
    practiceAreaCode: 'MA',
    displayOrder: 4,
    status: ContentStatus.PUBLISHED,
    isFeatured: true,
    coverImageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
    hanziBadge: '并',
    durationEstimate: '2 – 6 tháng',
    billingType: 'by_contract',
    supportedLanguages: 'VI · 中文 · EN',
    keyIndustries: ['INFRASTRUCTURE', 'REAL_ESTATE', 'MINERAL_RESOURCES'],
    translations: [
      {
        languageCode: LangCode.VI,
        title: 'Mua bán & Sáp nhập (M&A)',
        slug: 'mua-ban-va-sap-nhap',
        excerpt: 'Thẩm định pháp lý toàn diện (Due Diligence), đàm phán hợp đồng chuyển nhượng và hoàn tất giao dịch an toàn.',
        tags: ['Thẩm định', 'Đàm phán', 'Chuyển nhượng'],
        whenNeededCases: [
          'Dự định mua lại phần vốn góp hoặc cổ phần của doanh nghiệp tại Việt Nam.',
          'Cần báo cáo thẩm định rủi ro đất đai, nhà xưởng, nợ thuế và tranh chấp tiềm ẩn.',
          'Đàm phán và soạn thảo Hợp đồng mua bán cổ phần (SPA) có cơ chế giữ tiền ký quỹ bảo đảm.',
        ],
        contentHtml: '<p>Thực hiện điều tra pháp lý sâu rộng, bảo vệ quyền lợi tối đa của bên mua trong các thương vụ M&A tại Việt Nam.</p>',
        metaTitle: 'Tư vấn Mua bán & Sáp nhập M&A tại Việt Nam - Luật Vạn Ích',
        metaDescription: 'Thẩm định pháp lý Due Diligence và soạn thảo hợp đồng M&A chuyên nghiệp.',
      },
      {
        languageCode: LangCode.ZH_CN,
        title: '跨境并购重组与法律尽职调查 (M&A)',
        slug: 'kuajing-bing-gou-ma',
        excerpt: '对越南目标公司实施地块权属、厂房合法性、历史债务穿透核查与交易架构设计。',
        tags: ['尽职调查', '股权收购', '交割监管'],
        whenNeededCases: [
          '通过收购在越既有厂房或本地企业实现快速投产。',
          '需要出具具有法律效力的中越双语尽职调查报告（Due Diligence Report）。',
          '起草具有交割前置条件保护的股权买卖协议（SPA）。',
        ],
        contentHtml: '<p>为中资跨境并购提供全面的法律穿透审查与交割风险把控。</p>',
        metaTitle: '中越跨境投资并购与尽调服务 - 万益律所',
        metaDescription: '工业园区厂房股权收购、尽职调查与交易文本谈判全流程服务。',
      },
    ],
  },
  {
    code: 'SVC_IP_PROTECTION',
    practiceAreaCode: 'TRADE',
    displayOrder: 5,
    status: ContentStatus.PUBLISHED,
    isFeatured: false,
    coverImageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80',
    hanziBadge: '权',
    durationEstimate: '2 – 8 tuần',
    billingType: 'fixed',
    supportedLanguages: 'VI · 中文 · EN',
    keyIndustries: ['AI_COMPUTING', 'MODERN_AGRICULTURE'],
    translations: [
      {
        languageCode: LangCode.VI,
        title: 'Sở hữu trí tuệ & Nhãn hiệu',
        slug: 'so-huu-tri-tue',
        excerpt: 'Đăng ký, bảo hộ nhãn hiệu, bản quyền tác giả và xử lý hành vi xâm phạm, hàng giả trên thị trường Việt Nam.',
        tags: ['Nhãn hiệu', 'Bản quyền', 'Xâm phạm'],
        whenNeededCases: [
          'Đăng ký nhãn hiệu sản phẩm Trung Quốc trước khi xuất khẩu chính ngạch sang Việt Nam.',
          'Phát hiện nhãn hiệu của doanh nghiệp bị đối tác hoặc bên thứ ba đăng ký trước tại Việt Nam.',
          'Xử lý hàng giả, hàng vi phạm sở hữu trí tuệ qua Quản lý thị trường và Hải quan.',
        ],
        contentHtml: '<p>Bảo hộ thương hiệu và tài sản trí tuệ là lá chắn hàng đầu của doanh nghiệp khi mở rộng kinh doanh xuyên biên giới.</p>',
        metaTitle: 'Đăng ký Sở hữu trí tuệ & Nhãn hiệu tại Việt Nam - Luật Vạn Ích',
        metaDescription: 'Tư vấn đăng ký nhãn hiệu, bản quyền tác giả và xử lý xâm phạm sở hữu trí tuệ tại Việt Nam.',
      },
      {
        languageCode: LangCode.ZH_CN,
        title: '越南知识产权与商标维权保护',
        slug: 'zhi-shi-chan-quan-shang-biao',
        excerpt: '中国品牌在越商标抢注防御、官方注册申办与海关/市监侵权查处打击。',
        tags: ['商标注册', '海关备案', '侵权下架'],
        whenNeededCases: [
          '中国品牌出海越南前，提前进行商标国际注册与布局。',
          '遭遇越南代理商或竞争对手恶意抢注，需提起商标异议或无效宣告。',
        ],
        contentHtml: '<p>专业代理在越南国家知识产权局（IP Vietnam）的商标注册与维权执法行动。</p>',
        metaTitle: '越南商标注册与知识产权维权 - 万益律所',
        metaDescription: '为中国出海品牌提供越南商标检索、注册申请及侵权维权法律支持。',
      },
    ],
  },
  {
    code: 'SVC_DISPUTE_ARBITRATION',
    practiceAreaCode: 'DISPUTE',
    displayOrder: 6,
    status: ContentStatus.PUBLISHED,
    isFeatured: true,
    coverImageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80',
    hanziBadge: '诉',
    durationEstimate: 'Theo vụ việc',
    billingType: 'hourly',
    supportedLanguages: 'VI · 中文 · EN',
    keyIndustries: ['INFRASTRUCTURE', 'REAL_ESTATE', 'MINERAL_RESOURCES'],
    translations: [
      {
        languageCode: LangCode.VI,
        title: 'Tranh tụng & Trọng tài thương mại',
        slug: 'tranh-tung-va-trong-tai',
        excerpt: 'Đại diện bảo vệ quyền và lợi ích hợp pháp tại Tòa án các cấp và các Trung tâm Trọng tài thương mại (VIAC, SIAC).',
        tags: ['Tòa án', 'Trọng tài', 'Thi hành án'],
        whenNeededCases: [
          'Phát sinh tranh chấp hợp đồng mua bán, gia công quốc tế không thể hòa giải.',
          'Cần luật sư có thể xuất trình chứng cứ bằng cả tiếng Trung và tiếng Việt trước Hội đồng Trọng tài.',
          'Xin áp dụng biện pháp khẩn cấp tạm thời (phong tỏa tài khoản, kê biên tài sản).',
        ],
        contentHtml: '<p>Đội ngũ luật sư có kinh nghiệm thực chiến dày dạn, thông thạo tố tụng và trọng tài quốc tế.</p>',
        metaTitle: 'Đại diện Tranh tụng & Trọng tài VIAC - Luật Vạn Ích',
        metaDescription: 'Luật sư song ngữ đại diện giải quyết tranh chấp kinh doanh thương mại tại Tòa án và Trọng tài.',
      },
      {
        languageCode: LangCode.ZH_CN,
        title: '越南仲裁(VIAC)与涉外民商事司法诉讼',
        slug: 'zhong-cai-su-song-viac',
        excerpt: '代表客户出庭越南各级人民法院与越南国际仲裁中心（VIAC），强力维护中资合法权益。',
        tags: ['商事仲裁', '法庭辩护', '财产保全'],
        whenNeededCases: [
          '国际贸易大额货款违约、EPC工程总包结算纠纷提请仲裁。',
          '中越合资公司控制权、公章争夺及分红争议司法诉讼。',
        ],
        contentHtml: '<p>具备在越南直接出庭出庭辩护实操经验的中越资深律师团队。</p>',
        metaTitle: '越南国际仲裁与民商事诉讼代理 - 万益律所',
        metaDescription: '代理VIAC国际仲裁、越南法院诉讼及跨境判决执行全流程。',
      },
    ],
  },
  {
    code: 'SVC_DEBT_RECOVERY',
    practiceAreaCode: 'DISPUTE',
    displayOrder: 7,
    status: ContentStatus.PUBLISHED,
    isFeatured: true,
    coverImageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80',
    hanziBadge: '债',
    durationEstimate: '2 – 6 tháng',
    billingType: 'contingency',
    supportedLanguages: 'VI · 中文 · EN',
    keyIndustries: ['INFRASTRUCTURE', 'REAL_ESTATE', 'MODERN_AGRICULTURE'],
    translations: [
      {
        languageCode: LangCode.VI,
        title: 'Thu hồi nợ xuyên biên giới',
        slug: 'thu-hoi-no',
        excerpt: 'Kết hợp đàm phán thiện chí, phát hành thông báo pháp lý cảnh báo và khởi kiện cưỡng chế thu hồi công nợ tồn đọng.',
        tags: ['Đàm phán', 'Khởi kiện', 'Thi hành'],
        whenNeededCases: [
          'Đối tác tại Việt Nam chậm trễ hoặc cố tình trốn tránh thanh toán tiền hàng.',
          'Đối tác có dấu hiệu tẩu tán tài sản, giải thể hoặc bỏ trốn.',
          'Cần xác minh năng lực tài chính và tài sản thực tế của bên nợ.',
        ],
        contentHtml: '<p>Áp dụng các biện pháp pháp lý quyết liệt, đúng luật để thu hồi tối đa công nợ cho doanh nghiệp.</p>',
        metaTitle: 'Dịch vụ Thu hồi nợ xuyên biên giới Việt - Trung - Luật Vạn Ích',
        metaDescription: 'Tư vấn đàm phán thu nợ, khởi kiện và thi hành án thu hồi công nợ cho doanh nghiệp.',
      },
      {
        languageCode: LangCode.ZH_CN,
        title: '中越跨境商事账款追收与清欠执行',
        slug: 'kuajing-zhai-wu-zhui-shou',
        excerpt: '律师函施压、财产线索调查、司法起诉与强制执行多轨并行，高效化解涉越呆账死账。',
        tags: ['欠款追讨', '财产调查', '强制执行'],
        whenNeededCases: [
          '越方买家逾期拖欠货款或以质量异议为由拒付尾款。',
          '需要调查目标企业名下土地、厂房、银行账户及应收账款资产线索。',
        ],
        contentHtml: '<p>结合非诉谈判与诉讼保全手段，最大限度挽回中方企业出海经济损失。</p>',
        metaTitle: '越南商事账款催收与清欠法律服务 - 万益律所',
        metaDescription: '专业为中企追索涉越外贸欠款，合法调查资产并申请财产冻结。',
      },
    ],
  },
  {
    code: 'SVC_LABOR_EXPAT',
    practiceAreaCode: 'LABOR',
    displayOrder: 8,
    status: ContentStatus.PUBLISHED,
    isFeatured: false,
    coverImageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
    hanziBadge: '劳',
    durationEstimate: '1 – 4 tuần',
    billingType: 'fixed',
    supportedLanguages: 'VI · 中文 · EN',
    keyIndustries: ['AI_COMPUTING', 'INFRASTRUCTURE', 'REAL_ESTATE'],
    translations: [
      {
        languageCode: LangCode.VI,
        title: 'Lao động, Nhân sự & Giấy phép chuyên gia',
        slug: 'lao-dong-va-nhan-su',
        excerpt: 'Quy chế lao động, nội quy công ty, giấy phép lao động cho chuyên gia nước ngoài và giải quyết tranh chấp lao động.',
        tags: ['Hợp đồng', 'Giấy phép', 'Kỷ luật'],
        whenNeededCases: [
          'Đưa chuyên gia, kỹ sư hoặc nhà quản lý Trung Quốc sang làm việc tại Việt Nam.',
          'Xin cấp Giấy phép lao động (Work Permit) và Thẻ tạm trú 2-3 năm.',
          'Xây dựng thang bảng lương, nội quy lao động và đăng ký với cơ quan quản lý.',
        ],
        contentHtml: '<p>Tư vấn tuân thủ pháp luật lao động Việt Nam, giải quyết hài hòa quan hệ lao động nội bộ doanh nghiệp.</p>',
        metaTitle: 'Pháp lý Lao động & Giấy phép lao động nước ngoài - Luật Vạn Ích',
        metaDescription: 'Xin giấy phép lao động cho chuyên gia nước ngoài và tư vấn hợp đồng lao động tại Việt Nam.',
      },
      {
        languageCode: LangCode.ZH_CN,
        title: '越南用工合规与外籍用工许可(Work Permit)',
        slug: 'lao-dong-nhan-su-work-permit',
        excerpt: '外籍用工需求批文申办、中国籍高管/专家工作许可证（Work Permit）及暂住卡（TRC）一站式办理。',
        tags: ['工作许可', '暂住证TRC', '用工合规'],
        whenNeededCases: [
          '外派中国籍管理层和工程师赴越合法常驻工作。',
          '办理2至3年期越南暂住卡（免除商务签频繁往返烦恼）。',
          '拟定符合越南劳动法规的双语员工手册与竞业禁止协议。',
        ],
        contentHtml: '<p>化解用工违规风险，专业办理合法常驻工作与居留手续。</p>',
        metaTitle: '越南工作许可证与暂住卡(TRC)申办 - 万益律所',
        metaDescription: '专为中资在越企业申办专家工作许可、暂住卡及劳动规章备案。',
      },
    ],
  },
];
