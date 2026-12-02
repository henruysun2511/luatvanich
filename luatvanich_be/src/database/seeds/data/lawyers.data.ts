import { LangCode } from '../../../common/enums/lang.enum';
import { ContentStatus } from '../../../common/enums/content-status.enum';
import { LawyerTeamGroup } from '../../../modules/lawyers/enums/lawyer-team-group.enum';
import { CredentialKind } from '../../../modules/lawyers/enums/credential-kind.enum';

export interface LawyerSeedItem {
  slugKey: string;
  officeCode: string;
  teamGroup: LawyerTeamGroup;
  avatarUrl?: string;
  licenseNumber?: string;
  barAssociation?: string;
  email?: string;
  mobilePhone?: string;
  wechatId?: string;
  practiceStartDate?: string;
  displayOrder: number;
  isFeatured: boolean;
  status: ContentStatus;
  practiceAreaCodes: string[];
  languages: {
    languageCode: string;
    isNative: boolean;
  }[];
  credentials: {
    kind: CredentialKind;
    yearStart?: number;
    yearEnd?: number;
    displayOrder: number;
    translations: {
      languageCode: LangCode;
      title: string;
      institution?: string;
      description?: string;
    }[];
  }[];
  translations: {
    languageCode: LangCode;
    fullName: string;
    latinName?: string;
    slug: string;
    title?: string;
    secondaryTitle?: string;
    academicTitle?: string;
    affiliatedOrganization?: string;
    bio?: string;
    highlights?: string[];
    metaTitle?: string;
    metaDescription?: string;
  }[];
}

export const LAWYERS_SEED_DATA: LawyerSeedItem[] = [
  {
    slugKey: 'ling-chen',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.CORE_LEADERSHIP,
    avatarUrl: '/images/lawyers/ling-chen.jpeg',
    barAssociation: 'Đoàn Luật sư Quảng Tây & Giấy phép hành nghề tại Việt Nam',
    email: 'lingchen@wanyimail.com',
    mobilePhone: '+86 137 6865 5101',
    wechatId: 'Lc1376865101',
    practiceStartDate: '2014-01-01',
    displayOrder: 1,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI', 'MA', 'DISPUTE', 'REALESTATE'],
    languages: [
      { languageCode: 'zh-CN', isNative: true },
      { languageCode: 'vi', isNative: false },
    ],
    credentials: [
      {
        kind: CredentialKind.EDUCATION,
        yearStart: 2010,
        displayOrder: 1,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Cử nhân Luật · Lưu học sinh Trường Đại học Hà Nội',
            institution: 'Trường Đại học Hà Nội',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '法学学士 · 2010年留学河内大学',
            institution: '河内大学',
          },
        ],
      },
      {
        kind: CredentialKind.MEMBERSHIP,
        displayOrder: 2,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Ủy viên Chính hiệp Sùng Tả khóa IV, V, VI; Cố vấn lập pháp Đại hội Đại biểu Nhân dân Sùng Tả; Thành viên Ủy ban Pháp luật ASEAN thuộc Hiệp hội Luật sư Quảng Tây',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '崇左市第四、五、六届政协委员、崇左市人大立法专家顾问、广西律协东盟法律专业委员会委员',
          },
        ],
      },
      {
        kind: CredentialKind.AWARD,
        displayOrder: 3,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Cá nhân tiên tiến phổ biến pháp luật toàn khu; Luật sư xuất sắc Sùng Tả; Đảng viên xuất sắc ngành luật sư Quảng Tây',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '全区普法先进个人、崇左市优秀律师、广西律师行业优秀共产党员',
          },
        ],
      },
    ],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Ling Chen',
        latinName: 'Ling Chen',
        slug: 'ling-chen',
        title: 'Người sáng lập và Trưởng chi nhánh Hà Nội',
        secondaryTitle: 'Giám đốc điều hành Chi nhánh Sùng Tả',
        academicTitle: 'Cử nhân Luật',
        affiliatedOrganization: 'Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội',
        bio: '广西万益（河内）律师事务所创始人、主任｜广西万益（崇左）律师事务所执行主任。法学学士，2010年留学河内大学，中越双语双证实战涉外律师。\n\n社会职务：崇左市第四、五、六届政协委员、崇左市人大立法专家顾问、广西律协东盟法律专业委员会委员。所获荣誉：全区普法先进个人、崇左市优秀律师、广西律师行业优秀共产党员。\n\n拥有十余年中越跨境法律实务经验，擅长企业赴越投资并购、跨境项目谈判、法律尽职调查、跨境民商事及跨境刑事业务；专业覆盖国际贸易、人工智能、基建工程、矿业、地产、现代农业领域，熟练运用RCEP及越南本土法律实务。同时承接越南机构及企业在华法律业务，为双向跨境项目提供务实落地的法律保障。',
        highlights: [
          'Giám đốc điều hành Chi nhánh Sùng Tả',
          'Hai giấy phép hành nghề',
          'Song ngữ Việt – Trung',
          'Hơn 10 năm kinh nghiệm',
        ],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '凌晨',
        latinName: 'Ling Chen',
        slug: 'ling-chen',
        title: '广西万益（河内）律师事务所创始人、主任',
        secondaryTitle: '广西万益（崇左）律师事务所执行主任',
        academicTitle: '法学学士',
        affiliatedOrganization: '广西万益（河内）律师事务所',
        bio: '拥有十余年中越跨境法律实务经验，擅长企业赴越投资并购、跨境项目谈判、法律尽职调查、跨境民商事及跨境刑事业务；专业覆盖国际贸易、人工智能、基建工程、矿业、地产、现代农业领域，熟练运用RCEP及越南本土法律实务。',
        highlights: [
          '崇左分所执行主任',
          '中越双证执业',
          '中越双语实战',
          '十余年跨境经验',
        ],
      },
    ],
  },
  {
    slugKey: 'ling-bin',
    officeCode: 'nanning_hq',
    teamGroup: LawyerTeamGroup.CHINESE_TEAM,
    avatarUrl: '/images/lawyers/ling-bin.png',
    displayOrder: 2,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI', 'MA', 'DISPUTE'],
    languages: [{ languageCode: 'zh-CN', isNative: true }],
    credentials: [],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Ling Bin',
        latinName: '凌斌',
        slug: 'ling-bin',
        title: 'Giám đốc trụ sở chính',
        secondaryTitle: 'Bí thư Đảng ủy',
        academicTitle: 'Luật sư hạng nhất · Tiến sĩ Luật',
        affiliatedOrganization: 'Văn phòng Luật sư Vạn Ích Quảng Tây',
        bio: 'Giám đốc trụ sở chính Vạn Ích Quảng Tây, Bí thư Đảng ủy. Luật sư hạng nhất, tiến sĩ, nghiên cứu sau tiến sĩ về luật tại Đại học Chính pháp Tây Nam. Luật sư xuất sắc toàn quốc do Bộ Tư pháp Trung Quốc công nhận.',
        highlights: ['Giám đốc trụ sở chính', 'Luật sư hạng nhất', 'Luật sư xuất sắc toàn quốc'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '凌斌',
        latinName: 'Ling Bin',
        slug: 'ling-bin',
        title: '广西万益总所主任',
        secondaryTitle: '党委书记',
        academicTitle: '一级律师 · 法学博士后',
        affiliatedOrganization: '广西万益律师事务所',
        bio: '广西万益总所主任、党委书记；一级律师、博士、西南政法大学法学博士后；司法部全国优秀律师。',
        highlights: ['总所主任', '一级律师', '全国优秀律师'],
      },
    ],
  },
  {
    slugKey: 'wu-guanghong',
    officeCode: 'nanning_hq',
    teamGroup: LawyerTeamGroup.CHINESE_TEAM,
    avatarUrl: '/images/lawyers/wu-guanghong.jpg',
    displayOrder: 3,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI', 'CONTRACT'],
    languages: [
      { languageCode: 'zh-CN', isNative: true },
      { languageCode: 'vi', isNative: false },
    ],
    credentials: [],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Wu Guanghong',
        latinName: '伍光红',
        slug: 'wu-guanghong',
        title: 'Giáo sư, luật sư',
        academicTitle: 'Tiến sĩ Luật · ĐHQG Hà Nội',
        bio: 'Giáo sư, luật sư, Tiến sĩ Luật tại Đại học Quốc gia Hà Nội. Hướng dẫn nghiên cứu sinh tại Học viện Luật, Đại học Dân tộc Quảng Tây, đồng thời hướng dẫn nghiên cứu sinh tại Trường Đại học Luật, Đại học Quốc gia Hà Nội.',
        highlights: ['Tiến sĩ Luật ĐHQG Hà Nội', 'Giáo sư · Hướng dẫn NCS'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '伍光红',
        latinName: 'Wu Guanghong',
        slug: 'wu-guanghong',
        title: '教授、律师',
        academicTitle: '越南河内国家大学法学博士 · 博导',
        bio: '教授、律师，越南河内国家大学法学博士；广西民族大学法学院博导，兼任越南河内国家大学法律大学博导。',
        highlights: ['河内国家大学法学博士', '中越高校博导'],
      },
    ],
  },
  {
    slugKey: 'jiang-nvzhen',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.CHINESE_TEAM,
    avatarUrl: '/images/lawyers/jiang-nvzhen.png',
    displayOrder: 4,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI'],
    languages: [
      { languageCode: 'zh-CN', isNative: true },
      { languageCode: 'en', isNative: false },
      { languageCode: 'vi', isNative: false },
    ],
    credentials: [],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Jiang Nvzhen',
        latinName: '蒋女贞',
        slug: 'jiang-nvzhen',
        title: 'Luật sư tại Văn phòng Nam Ninh',
        academicTitle: 'Cử nhân Đại học Quảng Tây',
        bio: 'Luật sư tư vấn đầu tư nước ngoài, cố vấn pháp lý doanh nghiệp và giải quyết tranh chấp dân sự, thương mại. Ngôn ngữ: Tiếng Trung, tiếng Anh và tiếng Việt.',
        highlights: ['Văn phòng Nam Ninh', 'Đầu tư nước ngoài & Doanh nghiệp', 'Tranh chấp dân sự, thương mại'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '蒋女贞',
        latinName: 'Jiang Nvzhen',
        slug: 'jiang-nvzhen',
        title: '南宁办公室律师',
        academicTitle: '广西大学学士',
        bio: '外商投资法律顾问，专注企业常年法律顾问及民商事争议解决。工作语言：中文、英文及越南语。',
        highlights: ['南宁办公室', '外商投资与企业顾问', '民商事争议解决'],
      },
    ],
  },
  {
    slugKey: 'liu-ai',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.CHINESE_TEAM,
    avatarUrl: '/images/lawyers/liu-ai.png',
    displayOrder: 5,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI', 'CONTRACT'],
    languages: [
      { languageCode: 'zh-CN', isNative: true },
      { languageCode: 'vi', isNative: false },
    ],
    credentials: [],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Liu Ai',
        latinName: '柳爱',
        slug: 'liu-ai',
        title: 'Luật sư tại Văn phòng Sùng Tả',
        academicTitle: 'Cử nhân ĐH Sư phạm Nam Kinh',
        bio: 'Chuyên về giải quyết tranh chấp dân sự, thương mại và tư vấn đầu tư, mua bán và sáp nhập doanh nghiệp (M&A) tại Việt Nam. Có kinh nghiệm tư vấn pháp lý thường xuyên và đại diện khách hàng trong các vụ kiện.',
        highlights: ['Văn phòng Sùng Tả', 'Đầu tư & M&A tại Việt Nam', 'Tranh chấp dân sự, thương mại'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '柳爱',
        latinName: 'Liu Ai',
        slug: 'liu-ai',
        title: '崇左办公室律师',
        academicTitle: '南京师范大学学士',
        bio: '专注民商事争议解决及在越投资与企业并购（M&A）法律咨询，具备常年法律顾问及诉讼代理经验。',
        highlights: ['崇左办公室', '在越投资与并购', '民商事诉讼代理'],
      },
    ],
  },
  {
    slugKey: 'qin-kaiyi',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.CHINESE_TEAM,
    avatarUrl: '/images/lawyers/qin-kaiyi.png',
    displayOrder: 6,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI', 'MA'],
    languages: [
      { languageCode: 'zh-CN', isNative: true },
      { languageCode: 'en', isNative: false },
    ],
    credentials: [],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Qin Kaiyi',
        latinName: '覃恺逸',
        slug: 'qin-kaiyi',
        title: 'Luật sư tại Văn phòng Nam Ninh',
        academicTitle: 'Cử nhân ĐH Sơn Đông · Sau ĐH ĐH Sheffield (Anh)',
        bio: 'Cử nhân Đại học Sơn Đông, đào tạo sau đại học tại Đại học Sheffield (Anh). Chuyên về thương mại quốc tế và đầu tư xuyên biên giới, có kinh nghiệm tư vấn thành lập doanh nghiệp và hỗ trợ xử lý các vụ việc chống bán phá giá, chống trợ cấp. Ngôn ngữ: Tiếng Trung và tiếng Anh.',
        highlights: ['Văn phòng Nam Ninh', 'Thương mại quốc tế & Đầu tư', 'Chống bán phá giá & Chống trợ cấp'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '覃恺逸',
        latinName: 'Qin Kaiyi',
        slug: 'qin-kaiyi',
        title: '南宁办公室律师',
        academicTitle: '山东大学学士 · 英国谢菲尔德大学研究生',
        bio: '山东大学法学学士，英国谢菲尔德大学研究生学历。专注国际贸易与跨境投资，具备企业设立咨询及反倾销、反补贴案件协办经验。工作语言：中文及英文。',
        highlights: ['南宁办公室', '国际贸易与跨境投资', '反倾销与反补贴'],
      },
    ],
  },
  {
    slugKey: 'huang-changjun',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.CHINESE_TEAM,
    avatarUrl: '/images/lawyers/huang-changjun.png',
    displayOrder: 7,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['CONTRACT', 'MA'],
    languages: [{ languageCode: 'zh-CN', isNative: true }],
    credentials: [],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Huang Changjun',
        latinName: '黄嫦君',
        slug: 'huang-changjun',
        title: 'Luật sư',
        academicTitle: 'Song bằng Luật & Kinh tế ĐH Công nghệ Hoa Nam · Thạc sĩ Luật ĐH Trung Văn Hồng Kông',
        bio: 'Có hai bằng cử nhân ngành Luật và Kinh tế tại Đại học Công nghệ Hoa Nam, cùng bằng Thạc sĩ Luật tại Đại học Trung Văn Hồng Kông. Chuyên tư vấn pháp lý thường xuyên cho doanh nghiệp, hỗ trợ các giao dịch đầu tư, huy động vốn, mua bán và sáp nhập (M&A), đồng thời có kinh nghiệm giải quyết tranh chấp dân sự, thương mại.',
        highlights: ['Tư vấn pháp lý thường xuyên', 'Đầu tư, huy động vốn & M&A', 'Tranh chấp dân sự, thương mại'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '黄嫦君',
        latinName: 'Huang Changjun',
        slug: 'huang-changjun',
        title: '律师',
        academicTitle: '华南理工大学法学与经济学双学士 · 香港中文大学法学硕士',
        bio: '华南理工大学法学与经济学双学士，香港中文大学法学硕士。专注企业常年法律顾问，协助投融资及并购（M&A）交易，并具备民商事争议解决经验。',
        highlights: ['常年法律顾问', '投融资与并购', '民商事争议解决'],
      },
    ],
  },
  {
    slugKey: 'le-chi-trinh',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.VIETNAMESE_TEAM,
    avatarUrl: '/images/lawyers/le-chi-trinh.png',
    displayOrder: 8,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI', 'DISPUTE'],
    languages: [
      { languageCode: 'vi', isNative: true },
      { languageCode: 'zh-CN', isNative: false },
    ],
    credentials: [],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Lê Chí Trinh',
        latinName: '黎志贞',
        slug: 'le-chi-trinh',
        title: 'Luật sư Việt Nam',
        academicTitle: 'Tiến sĩ',
        bio: 'Luật sư Việt Nam. Tiến sĩ, từng được đào tạo bằng tiếng Trung.',
        highlights: ['Tiến sĩ Luật', 'Đào tạo bằng tiếng Trung'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '黎志贞',
        latinName: 'Lê Chí Trinh',
        slug: 'le-chi-trinh',
        title: '越南律师',
        academicTitle: '博士',
        bio: '越南执业律师，中文博士。',
        highlights: ['中文博士', '精通中文'],
      },
    ],
  },
  {
    slugKey: 'tran-anh-tu',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.VIETNAMESE_TEAM,
    avatarUrl: '/images/lawyers/tran-anh-tu.jpg',
    displayOrder: 9,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI', 'MA', 'DISPUTE'],
    languages: [
      { languageCode: 'vi', isNative: true },
      { languageCode: 'zh-CN', isNative: false },
    ],
    credentials: [],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Trần Anh Tú',
        latinName: '陈英秀',
        slug: 'tran-anh-tu',
        title: 'Luật sư Việt Nam',
        academicTitle: 'Tiến sĩ Luật',
        bio: 'Tư vấn đầu tư Việt–Trung, M&A, tuân thủ và tranh chấp thương mại. Thành thạo tiếng Trung.',
        highlights: ['Tiến sĩ Luật', 'Thành thạo tiếng Trung', 'M&A & Tranh chấp'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '陈英秀',
        latinName: 'Trần Anh Tú',
        slug: 'tran-anh-tu',
        title: '越南律师',
        academicTitle: '法学博士',
        bio: '法学博士，擅长中越投资、跨境并购、企业合规及商事争议解决，精通中文。',
        highlights: ['法学博士', '精通中文', '跨境并购'],
      },
    ],
  },
  {
    slugKey: 'tran-thi-hang',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.VIETNAMESE_TEAM,
    avatarUrl: '/images/lawyers/tran-thi-hang.jpg',
    displayOrder: 10,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['CONTRACT', 'LABOR'],
    languages: [{ languageCode: 'vi', isNative: true }],
    credentials: [],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Trần Thị Hằng',
        latinName: '陈氏恒',
        slug: 'tran-thi-hang',
        title: 'Luật sư Việt Nam',
        academicTitle: 'Tiến sĩ',
        bio: 'Luật sư hành nghề tại Việt Nam, có bằng tiến sĩ tại Việt Nam.',
        highlights: ['Luật sư Việt Nam', 'Tiến sĩ'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '陈氏恒',
        latinName: 'Trần Thị Hằng',
        slug: 'tran-thi-hang',
        title: '越南律师',
        academicTitle: '博士',
        bio: '越南执业律师，在越南取得博士学位。',
        highlights: ['越南执业律师', '法学博士'],
      },
    ],
  },
  {
    slugKey: 'hoang-thuong-ha',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.VIETNAMESE_TEAM,
    avatarUrl: '/images/lawyers/hoang-thuong-ha.jpeg',
    practiceStartDate: '2015-01-01',
    displayOrder: 11,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI', 'MA'],
    languages: [{ languageCode: 'vi', isNative: true }],
    credentials: [],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Hoàng Thương Hà',
        latinName: '黄商河',
        slug: 'hoang-thuong-ha',
        title: 'Luật sư Việt Nam',
        academicTitle: '10+ năm kinh nghiệm',
        bio: 'Luật sư Việt Nam. Tư vấn đầu tư, M&A và tuân thủ pháp luật.',
        highlights: ['10+ năm kinh nghiệm', 'Đầu tư & M&A'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '黄商河',
        latinName: 'Hoàng Thương Hà',
        slug: 'hoang-thuong-ha',
        title: '越南律师',
        academicTitle: '十余年法律经验',
        bio: '越南执业律师，擅长投资并购与企业合规。',
        highlights: ['十余年经验', '投资并购与合规'],
      },
    ],
  },
  {
    slugKey: 'duong-huyen',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.EXTERNAL_AFFAIRS,
    avatarUrl: '/images/lawyers/duong-huyen.jpeg',
    displayOrder: 12,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI'],
    languages: [{ languageCode: 'vi', isNative: true }],
    credentials: [],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Dương Huyền',
        latinName: '杨玄 · 部长',
        slug: 'duong-huyen',
        title: 'Trưởng bộ phận đối ngoại',
        bio: 'Phụ trách liên hệ với Bộ Công an, Bộ Nội vụ, Bộ Tài chính, Bộ Khoa học và Công nghệ, Bộ Nông nghiệp và Môi trường, Bộ Giáo dục và Đào tạo, và Bộ Y tế.',
        highlights: ['Bộ Công an', 'Bộ Tài chính', 'Bộ Nội vụ', 'Bộ Y tế'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '杨玄 · 部长',
        latinName: 'Duong Huyen',
        slug: 'duong-huyen',
        title: '对外联络部部长',
        bio: '负责主要部委：公安部、内务部、财政部、科学技术部、农业与环境部、教育部、卫生部。',
        highlights: ['公安部', '财政部', '内务部', '卫生部'],
      },
    ],
  },
  {
    slugKey: 'tran-tra-my',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.EXTERNAL_AFFAIRS,
    avatarUrl: '/images/lawyers/tran-tra-my.jpeg',
    displayOrder: 13,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI'],
    languages: [
      { languageCode: 'vi', isNative: true },
      { languageCode: 'zh-CN', isNative: false },
      { languageCode: 'en', isNative: false },
    ],
    credentials: [],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Trần Trà My',
        latinName: '陈茶媚 · 副部长',
        slug: 'tran-tra-my',
        title: 'Phó trưởng bộ phận đối ngoại',
        academicTitle: 'Tiến sĩ Kinh tế · ĐH KT&TM Đối ngoại Bắc Kinh',
        bio: 'Tiến sĩ Kinh tế tại Đại học Kinh tế và Thương mại Đối ngoại ở Bắc Kinh. Thành thạo tiếng Việt, tiếng Trung và tiếng Anh. Phụ trách liên hệ với Bộ Công Thương, Bộ Xây dựng và Ngân hàng Nhà nước Việt Nam.',
        highlights: ['Tiến sĩ Kinh tế', 'Việt – Trung – Anh', 'Bộ Công Thương', 'Ngân hàng Nhà nước'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '陈茶媚 · 副部长',
        latinName: 'Tran Tra My',
        slug: 'tran-tra-my',
        title: '对外联络部副部长',
        academicTitle: '经济学博士 · 对外经济贸易大学',
        bio: '经济学博士；精通中、越、英三国语言，北京对外经济贸易大学博士。负责主要部委：工贸部、建设部、越南国家银行。',
        highlights: ['经济学博士', '中越英三语', '工贸部', '越南国家银行'],
      },
    ],
  },
];
