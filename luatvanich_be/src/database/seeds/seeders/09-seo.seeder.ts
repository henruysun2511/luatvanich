import { DataSource } from 'typeorm';
import { SeoConfig } from '../../../modules/seo/entities/seo-config.entity';
import { SeoPageMeta } from '../../../modules/seo/entities/seo-page-meta.entity';
import { SEO_CONFIG_KEY } from '../../../modules/seo/constants/seo.constant';
import { SeoPageKey } from '../../../modules/seo/enums/seo-page-key.enum';

export async function seedSeo(dataSource: DataSource) {
  const configRepo = dataSource.getRepository(SeoConfig);
  const pageRepo = dataSource.getRepository(SeoPageMeta);

  const defaultConfigs: Array<{
    configKey: string;
    value: Record<string, any>;
    description: string;
  }> = [
    {
      configKey: SEO_CONFIG_KEY.GLOBAL,
      description: 'Cấu hình SEO tổng thể, Open Graph mặc định, Verification & Analytics',
      value: {
        siteUrl: 'https://luatvanich.vn',
        siteName: {
          vi: 'Luật Vạn Ích (Hà Nội)',
          zh: '广西万益（河内）律师事务所',
        },
        titleTemplate: {
          vi: '%s | Luật Vạn Ích',
          zh: '%s | 广西万益（河内）律师事务所',
        },
        defaultTitle: {
          vi: 'Luật Vạn Ích (Hà Nội) | 广西万益（河内）律师事务所',
          zh: '广西万益（河内）律师事务所 | 越中跨境法律服务',
        },
        defaultDescription: {
          vi: 'Chi nhánh Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội (Giấy phép số 73/TP/ĐKHĐ-ĐN). Chuyên sâu tư vấn Đầu tư FDI, M&A Doanh nghiệp, Thương mại và Giải quyết tranh chấp song ngữ Việt - Trung.',
          zh: '广西万益（河内）律师事务所（越南司法部许可证号：73/TP/ĐKHĐ-ĐN）——深耕越中跨境投资FDI、企业并购M&A、商事合规与争议解决的双语专业律师团队。',
        },
        defaultKeywords: {
          vi: [
            'Luật Vạn Ích',
            'Văn phòng luật sư Trung Quốc tại Hà Nội',
            'Tư vấn đầu tư FDI Việt Nam',
            'Luật sư tiếng Trung tại Việt Nam',
            'M&A doanh nghiệp',
          ],
          zh: [
            '广西万益河内律师事务所',
            '越南投资律师',
            '中越双语律师',
            '越南FDI法律咨询',
            '越南公司设立与并购',
          ],
        },
        defaultOgImage: '/og-image.png',
        robotsDefault: {
          index: true,
          follow: true,
        },
        verification: {
          google: '',
          bing: '',
          baidu: '',
        },
        analytics: {
          ga4Id: '',
          gtmId: '',
        },
      },
    },
    {
      configKey: SEO_CONFIG_KEY.SCHEMA,
      description: 'Cấu hình Structured Data (Schema.org JSON-LD LegalService)',
      value: {
        enabled: true,
        type: 'LegalService',
        legalName: 'Chi nhánh Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội',
        alternateName: '广西万益（河内）律师事务所',
        telephone: '+86 152 7702 0681',
        email: 'wanyilawhn@gmail.com',
        taxID: '0108962624',
        priceRange: '$$$',
        openingHours: 'Mo-Fr 08:30-17:30',
        foundingDate: '2019',
        streetAddress: 'Số 17, Đường 23, KĐT Thành phố Giao Lưu, Cổ Nhuế 2',
        addressLocality: 'Bắc Từ Liêm',
        addressRegion: 'Hà Nội',
        addressCountry: 'VN',
        areaServed: ['VN', 'CN'],
        knowsLanguage: ['vi', 'zh-CN'],
        sameAs: [],
      },
    },
    {
      configKey: SEO_CONFIG_KEY.ROBOTS,
      description: 'Cấu hình robots.txt & sitemap.xml động',
      value: {
        allowIndexing: true,
        disallowPaths: ['/admin', '/admin/*', '/api/*'],
        sitemapEnabled: true,
        includePosts: true,
        includeLawyers: true,
        includeServices: true,
      },
    },
  ];

  for (const item of defaultConfigs) {
    const existing = await configRepo.findOne({
      where: { configKey: item.configKey },
    });
    if (!existing) {
      await configRepo.save(configRepo.create(item));
    }
  }

  const defaultPages: Array<Partial<SeoPageMeta> & { pageKey: string }> = [
    {
      pageKey: SeoPageKey.HOME,
      titleVi: 'Luật Vạn Ích (Hà Nội) — Cầu nối pháp lý song ngữ Việt - Trung',
      titleZh: '广西万益（河内）律师事务所 — 中越双语跨境法律桥梁',
      descriptionVi:
        'Tư vấn pháp lý chuyên sâu cho doanh nghiệp Trung Quốc đầu tư tại Việt Nam: FDI, M&A, Hợp đồng thương mại, Lao động và Tranh tụng.',
      descriptionZh:
        '专注为中国企业赴越投资提供FDI设立、并购M&A、商事合同、劳动合规及诉讼仲裁等一站式双语法律服务。',
      keywordsVi: ['Luật Vạn Ích', 'Luật sư Việt Trung', 'Tư vấn đầu tư FDI'],
      keywordsZh: ['广西万益河内', '越南投资法律顾问', '中越双语律师'],
    },
    {
      pageKey: SeoPageKey.ABOUT,
      titleVi: 'Giới thiệu Luật Vạn Ích (Hà Nội)',
      titleZh: '关于广西万益（河内）律师事务所',
      descriptionVi:
        'Lịch sử hình thành từ hệ thống Quảng Tây Vạn Ích (1994) đến Chi nhánh Hà Nội — Sứ mệnh, cơ cấu tổ chức và quy trình phục vụ chuẩn mực.',
      descriptionZh:
        '源于1994年创立的广西万益律师事务所，了解河内分所的发展历程、组织架构、服务流程与核心使命。',
      keywordsVi: ['Giới thiệu Luật Vạn Ích', 'Văn phòng luật sư Vạn Ích'],
      keywordsZh: ['万益所简介', '广西万益律师事务所'],
    },
    {
      pageKey: SeoPageKey.LAWYERS,
      titleVi: 'Đội ngũ Luật sư Song ngữ Việt – Trung',
      titleZh: '中越双语专业律师团队',
      descriptionVi:
        'Đội ngũ luật sư hai quốc tịch, am hiểu pháp luật Việt Nam & Trung Quốc, đồng hành cùng doanh nghiệp xuyên suốt chu kỳ đầu tư.',
      descriptionZh:
        '汇集中越执业律师与双语法律顾问，精通两国法律实务与商业文化，护航企业全生命周期合规运营。',
      keywordsVi: ['Đội ngũ luật sư', 'Luật sư biết tiếng Trung', 'Luật Vạn Ích'],
      keywordsZh: ['越南中文律师', '万益律师团队'],
    },
    {
      pageKey: SeoPageKey.LEGAL_SERVICES,
      titleVi: 'Dịch vụ Pháp lý Chuyên sâu Việt – Trung',
      titleZh: '中越跨境核心法律服务',
      descriptionVi:
        'Danh mục dịch vụ pháp lý toàn diện: Thành lập doanh nghiệp FDI, M&A, Giấy phép đầu tư, Sở hữu trí tuệ, Thuế, Lao động và Giải quyết tranh chấp.',
      descriptionZh:
        '提供外商投资设立、并购重组、行业准入许可、知识产权、财税合规、劳动人事及商事争议解决等全方位法律服务。',
      keywordsVi: ['Dịch vụ pháp lý', 'Tư vấn FDI', 'Thành lập công ty Trung Quốc'],
      keywordsZh: ['越南FDI公司注册', '越南并购法律服务'],
    },
    {
      pageKey: SeoPageKey.OFFICES,
      titleVi: 'Hệ thống Văn phòng Đại diện Việt – Trung',
      titleZh: '中越跨境办公室网络',
      descriptionVi:
        'Thông tin liên hệ và địa chỉ các văn phòng Luật Vạn Ích tại Hà Nội, Nam Ninh, Sùng Tả và mạng lưới phối hợp tại Việt Nam – Trung Quốc.',
      descriptionZh:
        '查阅广西万益律师事务所河内分所、南宁总所、崇左分所及中越各地协同办公网络与联系方式。',
      keywordsVi: ['Văn phòng Luật Vạn Ích', 'Chi nhánh Hà Nội', 'Chi nhánh Nam Ninh'],
      keywordsZh: ['万益河内地址', '万益南宁总所'],
    },
    {
      pageKey: SeoPageKey.POSTS,
      titleVi: 'Cẩm nang Pháp lý & Bản tin Đầu tư Việt – Trung',
      titleZh: '越南投资法律实务与资讯中心',
      descriptionVi:
        'Cập nhật chính sách pháp luật mới nhất, hướng dẫn đầu tư FDI, thuế, lao động và kinh nghiệm thực tiễn dành cho nhà đầu tư Trung Quốc tại Việt Nam.',
      descriptionZh:
        '实时分享越南最新法规解读、FDI投资实务指南、税务劳动合规及中资企业在越经营法律案例分析。',
      keywordsVi: ['Cẩm nang pháp lý', 'Luật đầu tư Việt Nam', 'Bản tin FDI'],
      keywordsZh: ['越南法律资讯', '越南投资实务文章'],
    },
  ];

  for (const page of defaultPages) {
    const existing = await pageRepo.findOne({
      where: { pageKey: page.pageKey },
    });
    if (!existing) {
      await pageRepo.save(pageRepo.create(page));
    }
  }

  console.log('Seeded SEO configs and page metas.');
}
