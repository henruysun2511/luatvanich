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
  officePhone?: string;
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
    officePhone: '0771-7823330',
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
        kind: CredentialKind.CERTIFICATE,
        displayOrder: 1,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Chứng chỉ hành nghề luật sư (Trung Quốc) & Giấy phép hành nghề tại Việt Nam',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '律师资格（中国律师执业证及越南执业许可证）',
          },
        ],
      },
      {
        kind: CredentialKind.EDUCATION,
        yearStart: 2010,
        displayOrder: 2,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Cử nhân, Đại học Quảng Tây (Lưu học sinh Trường Đại học Hà Nội 2010)',
            institution: 'Đại học Quảng Tây',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '广西大学 学士（2010年留学河内大学）',
            institution: '广西大学',
          },
        ],
      },
      {
        kind: CredentialKind.AWARD,
        yearStart: 2017,
        displayOrder: 3,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Danh hiệu “Luật sư xuất sắc thành phố Sùng Tả giai đoạn 2012–2016”',
            institution: 'Ngành Luật sư TP. Sùng Tả (2017)',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '2017年获崇左市律师行业“2012年—2016年崇左市优秀律师”称号',
            institution: '崇左市律师行业',
          },
        ],
      },
      {
        kind: CredentialKind.AWARD,
        yearStart: 2021,
        displayOrder: 4,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Danh hiệu “Cá nhân tiên tiến trong công tác phổ biến pháp luật toàn khu giai đoạn 2016–2020”',
            institution: 'Ban Tuyên giáo Khu ủy & Sở Tư pháp Quảng Tây (2021)',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '2021年获自治区党委宣传部、司法厅联合表彰“2016年—2020年全区普法先进个人”称号',
            institution: '自治区党委宣传部、司法厅',
          },
        ],
      },
      {
        kind: CredentialKind.MEMBERSHIP,
        displayOrder: 5,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Ủy viên Chính hiệp TP. Sùng Tả khóa VI; Luật sư trợ giúp pháp lý công ích TP. Sùng Tả',
            description: 'Đồng thời là Ủy viên Chính hiệp Sùng Tả khóa IV, V, VI; Cố vấn lập pháp Đại hội Đại biểu Nhân dân Sùng Tả; Thành viên Ủy ban Pháp luật ASEAN thuộc Hiệp hội Luật sư Quảng Tây.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '崇左市第六届政协委员、崇左市法律援助公益律师',
            description: '兼任崇左市第四、五、六届政协委员、崇左市人大立法专家顾问、广西律协东盟法律专业委员会委员。',
          },
        ],
      },
      {
        kind: CredentialKind.EXPERIENCE,
        displayOrder: 6,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Dịch vụ pháp lý hành chính & Cố vấn cơ quan nhà nước',
            description: 'Đang hoặc từng cung cấp dịch vụ cố vấn pháp lý thường xuyên và chuyên đề cho: Ban Tuyên giáo TP. Sùng Tả, Cục Dân chính, Cục Tài nguyên Thiên nhiên, Ban Chỉ huy Giải phóng mặt bằng và Thu hồi đất, Cục Lâm nghiệp, Cục Giao thông Vận tải, Cục Thủy lợi, Cục Môi trường Sinh thái, Trung tâm Quản lý Công trình Chống hạn Tả Giang, Chi đội Cảnh sát Vũ trang, Chi đội PCCC & CNCH, Trung tâm Quản lý Quỹ Nhà ở Công tích, Trung tâm Quản lý Sự vụ Cơ quan, Hội Người khuyết tật TP. Sùng Tả và Cục Tư pháp TP. Bằng Tường.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '行政法律服务与政府机关法律顾问',
            description: '现为或曾为广西崇左市宣传部、民政局、自然资源局、征地拆迁办指挥部、林业局、交通运输局、水利局、生态环境局、左江治旱工程管理中心、武警支队、消防救援支队、住房公积金管理中心、机关事务管理中心、残联、凭祥市司法局等机关单位提供常年及专项法律服务。',
          },
        ],
      },
      {
        kind: CredentialKind.EXPERIENCE,
        displayOrder: 7,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Dịch vụ pháp lý doanh nghiệp & Thương mại biên mậu',
            description: 'Cố vấn pháp lý thường xuyên cho Tập đoàn Đầu tư Xây dựng Đô thị Sùng Tả Quảng Tây, Bất động sản Kim Đỉnh, Đầu tư Lương Tân, Kiểm định Ô tô Vận Thông, Khách sạn Nghi Thượng, Đầu tư Địa ốc Dịch Đại và nhiều doanh nghiệp biên mậu, xuất nhập khẩu, xây dựng công trình tại Sùng Tả.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '公司法律服务与边贸企业常年顾问',
            description: '现任或曾任广西崇左市城市建设投资集团有限公司、崇左市金鼎房地产、广西良滨投资、崇左市运通汽车检测、宜尚酒店、广西易大置业投资及崇左本地多家边境贸易、进出口、工程建设类企业常年法律顾问。',
          },
        ],
      },
      {
        kind: CredentialKind.EXPERIENCE,
        displayOrder: 8,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Pháp vụ đối ngoại & Dự án đầu tư, M&A xuyên biên giới Việt–Trung',
            description: 'Phụ trách các dự án: Đầu tư của Ninh Ba Mox tại KCN Đại Đồng – Bắc Ninh; Đầu tư dệt may của Công ty Hào Thái (Hồng Kông) tại Việt Nam; Khoáng sản Tụ Bảo Nguyên (Hồng Kông) mua lại Công ty Gia Long (Việt Nam); Công ty Rượu Mao Thị Trường Sa M&A Công ty Rượu Mẫu Sơn Lạng Sơn; Công ty Lực Tuấn (Hồng Kông) mua lại Công ty Hán Ba; Công ty May mặc Trung Miên Mới thành lập Chi nhánh Trung Miên tại Việt Nam; Tổng cố vấn pháp lý Tập đoàn Hưng Phát Việt Nam.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '涉外法务及中越跨境投资并购项目',
            description: '现为或曾为宁波摩克斯越南北宁大同工业园投资项目、香港豪泰公司纺织品越南投资项目、香港聚宝源矿业公司收购越南嘉龙公司项目、湖南长沙毛氏酒业收购越南谅山母山酒业并购项目、香港力俊公司收购越南汉波公司项目、香港中棉新服装公司新设越南中棉分公司项目、越南兴发集团总顾问等。',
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
        bio: 'Với hơn 10 năm kinh nghiệm pháp lý xuyên biên giới Việt–Trung, ông trực tiếp tư vấn đầu tư, M&A, đàm phán dự án, thẩm định pháp lý và xử lý các vụ việc dân sự, thương mại, hình sự có yếu tố nước ngoài. Ông am hiểu RCEP và thực tiễn pháp luật bản địa trong các lĩnh vực thương mại quốc tế, AI, hạ tầng, khai khoáng, bất động sản và nông nghiệp hiện đại, đồng thời hỗ trợ các tổ chức và doanh nghiệp Việt Nam xử lý công việc pháp lý tại Trung Quốc.\n\nÔng tốt nghiệp Đại học Quảng Tây và từng học tập tại Trường Đại học Hà Nội năm 2010. Ông thông thạo tiếng Việt và tiếng Trung, có chứng chỉ hành nghề luật sư tại Trung Quốc và giấy phép hành nghề tại Việt Nam.',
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
    email: 'lingbin@wanyimail.com',
    mobilePhone: '0771-2854880',
    officePhone: '0771-2826636',
    displayOrder: 2,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI', 'MA', 'DISPUTE'],
    languages: [{ languageCode: 'zh-CN', isNative: true }],
    credentials: [
      {
        kind: CredentialKind.CERTIFICATE,
        displayOrder: 1,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Luật sư hạng nhất; Chuyên gia kinh tế cao cấp; Trợ lý kế toán; Thành viên HĐQT độc lập công ty niêm yết',
            description: 'Thành viên trung gian đăng ký tại Sở Giao dịch Cổ phần Thiên Tân; Chuyên gia giám định xâm phạm sáng chế Cục Sở hữu trí tuệ Quảng Tây; Chuyên gia thẩm định Kho chuyên gia KH&CN Sở KH&CN Quảng Tây, Hà Nam và tỉnh Giang Tây; Luật sư chuyên trách Luật Doanh nghiệp; Luật sư chuyên trách Sở hữu trí tuệ.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '一级律师、高级经济师、助理会计师、上市公司独立董事',
            description: '天津股权交易所中介机构注册成员、广西知识产权局专利侵权判定专家、广西/河南/江西科技专家库评审专家、公司法专业律师、知识产权专业律师。',
          },
        ],
      },
      {
        kind: CredentialKind.EDUCATION,
        displayOrder: 2,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Song bằng Cử nhân Quản lý học & Luật học',
            institution: 'Đại học Chính pháp Tây Nam',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '管理学、法学双学士',
            institution: '西南政法大学',
          },
        ],
      },
      {
        kind: CredentialKind.EDUCATION,
        displayOrder: 3,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Sau đại học chuyên ngành Luật Dân sự – Thương mại',
            institution: 'Đại học Chính pháp Trung Quốc',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '民商法研究生',
            institution: '中国政法大学',
          },
        ],
      },
      {
        kind: CredentialKind.EDUCATION,
        displayOrder: 4,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Tiến sĩ (ĐH Sư phạm Bắc Kinh & ĐH Quốc gia Tarlac, Philippines); Nghiên cứu sau Tiến sĩ Luật học (ĐH Chính pháp Tây Nam)',
            institution: 'ĐH Sư phạm Bắc Kinh · ĐH Chính pháp Tây Nam',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '北京师范大学、菲律宾Tarlac State University 博士；西南政法大学 法学博士后',
            institution: '北京师范大学 · 西南政法大学',
          },
        ],
      },
      {
        kind: CredentialKind.AWARD,
        yearStart: 2020,
        displayOrder: 5,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Luật sư xuất sắc toàn quốc (Bộ Tư pháp, 2020) & Giải Ba hiến kế phòng chống dịch – phát triển KT-XH (2020)',
            description: 'Cùng các danh hiệu: Luật sư xuất sắc Quảng Tây (2008–2011, 2012–2014, 2015–2019); Giải Đóng góp nổi bật ngành Luật sư Quảng Tây kỷ niệm 30 năm (2009) & 40 năm (2019); Giải Bài viết xuất sắc Diễn đàn Luật sư Trung Quốc (2009) & Miền Tây (2010, 2011, 2012); Đảng viên xuất sắc (2009, 2011), Cán bộ Đảng xuất sắc (2021); Trọng tài viên xuất sắc 2019–2020 (2021); Doanh nhân tiêu biểu ngành dịch vụ TP. Nam Ninh (2023); Cựu sinh viên luật sư trẻ xuất sắc khóa đầu tiên ĐH Chính pháp Tây Nam (2015).',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '司法部全国优秀律师（2020）；抗疫建言献策活动三等奖（2020）',
            description: '其他个人荣誉：广西优秀律师（2008-2011、2012-2014、2015-2019）；广西律师行业/专业突出贡献奖（2009、2019）；中国律师论坛（2009）及西部律师论坛（2010-2012）优秀论文奖；优秀共产党员（2009、2011）、优秀党务工作者（2021）；2019-2020年度优秀仲裁员（2021）；南宁市服务业明星企业家（2023）；西南政法大学首届优秀青年律师校友（2015）。',
          },
        ],
      },
      {
        kind: CredentialKind.MEMBERSHIP,
        displayOrder: 6,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Chuyên gia VKSND Tối cao; Ủy viên UB Luật Doanh nghiệp (HLSTQ); Phó Trưởng ban Kiểm sát HLS Quảng Tây; Trọng tài viên',
            description: 'Chuyên gia Mạng lưới tư vấn kiểm sát dân sự – hành chính VKSND Tối cao; Chuyên gia pháp quy nội bộ Đảng Văn phòng Khu ủy; Ủy viên HĐ Tuyển chọn Thẩm phán Ban Chính pháp Khu ủy; Chuyên gia đầu ngành Hội Luật gia Khu tự trị; Chuyên gia Think-tank Khu TMTD Quảng Tây (Nam Ninh); HĐQT độc lập Ngân hàng Quế Lâm; GVHD Thạc sĩ Luật ĐH Chính pháp Tây Nam & ĐH Quảng Tây; Viện trưởng Viện Nghiên cứu Quản trị Tuân thủ Vạn Ích Quảng Tây; Trọng tài viên Nam Ninh, Liễu Châu, Quế Lâm. Từng giữ các chức vụ: Ủy viên HĐ HLSTQ khóa VIII, Phó Chủ tịch HLS Quảng Tây khóa VIII & IX...',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '最高检咨询网专家、全国律协公司法委委员、广西律协副监事长、多地仲裁员',
            description: '兼任自治区党委办公厅党内法规专家、自治区法学会首席专家、广西自贸区南宁片区智库专家、桂林银行独立董事、西南政法大学/广西大学法律硕士导师、广西国际民商事调解中心理事长、广西万益合规管理研究院院长、南宁/柳州/桂林仲裁委员会仲裁员；曾任全国律协理事（八届）、广西律协副会长（八、九届）等。',
          },
        ],
      },
      {
        kind: CredentialKind.EXPERIENCE,
        displayOrder: 7,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Cố vấn pháp lý cơ quan chính quyền Khu tự trị & các tập đoàn, ngân hàng lớn',
            description: 'Đang hoặc từng làm cố vấn cho Chính quyền Nhân dân Khu tự trị Quảng Tây, Văn phòng Chính quyền, NDRC, SASAC, Cục An toàn Lao động, Cục Báo chí – Phát thanh, Sở Cựu chiến binh, Chính quyền quận Thanh Tú; cùng Tập đoàn Đầu tư Quảng Tây, China Mobile, China Unicom, Tập đoàn Hoàng Thị, Xây dựng Đô thị Quảng Tây, Vinh Hòa, Gia Hòa, Đường sắt Đô thị Nam Ninh, Citic Dameng, Ngân hàng Phát triển Quốc gia, Eximbank, Quế Lâm, CMB, SPDB, Ngân hàng Vịnh Bắc Bộ...',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '自治区政府部门及大型国企、金融机构常年法律顾问',
            description: '曾任或现任自治区人民政府及办公厅、发改委、国资委、南宁市青秀区政府、广西投资集团、广西移动、中国联通、皇氏集团、中信大锰、国家开发银行、进出口银行、桂林银行、招商银行、浦发银行、广西北部湾银行等常年法律顾问。',
          },
        ],
      },
      {
        kind: CredentialKind.EXPERIENCE,
        displayOrder: 8,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Tranh tụng ~70 vụ án dân thương trọng đại, >100 vụ SHTT & >10 dự án phá sản, tái cấu trúc, IPO',
            description: 'Đại diện tranh tụng ~70 vụ án trọng đại tại TAND Tối cao, TAND Cấp cao Quảng Tây, TAND Trung cấp Nam Ninh; đại diện >100 vụ việc tố tụng và phi tố tụng về sở hữu trí tuệ (nhiều vụ đăng trên Nhân dân Pháp viện Báo); chủ trì phá sản/tái cấu trúc >10 doanh nghiệp (Đường cao tốc Dương Lộc...); tham gia M&A >10 dự án (Citic Dameng...) và tư vấn niêm yết nước ngoài.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '约70件重大民商事案件、百余件知识产权案件及十余项破产重整并购项目',
            description: '曾在最高法院、广西高院及南宁中院代理约70件重大民商事案件；代理100余件知识产权案件（多件入选典型案例）；主持广西阳鹿高速等十余家公司破产重整，参与中信大锰等十余个重组并购及海外上市项目。',
          },
        ],
      },
      {
        kind: CredentialKind.PUBLICATION,
        displayOrder: 9,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Tham gia ~30 văn bản lập pháp địa phương, công bố ~20 bài báo lõi quốc gia & ~10 đề tài cấp tỉnh/bộ',
            institution: 'Nghiên cứu & Lập pháp',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '参与约30项地方立法研讨，在国家级核心期刊发表论文约20篇，主持参与省部级课题约10项',
            institution: '立法与学术研究',
          },
        ],
      },
    ],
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
    credentials: [
      {
        kind: CredentialKind.EDUCATION,
        yearStart: 1997,
        displayOrder: 1,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Cử nhân Luật (1997)',
            institution: 'Trường Luật – Đại học Sơn Đông',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '法学学士（1997）',
            institution: '山东大学法学院',
          },
        ],
      },
      {
        kind: CredentialKind.EDUCATION,
        yearStart: 2002,
        displayOrder: 2,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Thạc sĩ Luật Tố tụng (2002)',
            institution: 'Trường Luật – Đại học Vũ Hán',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '诉讼法学硕士（2002）',
            institution: '武汉大学法学院',
          },
        ],
      },
      {
        kind: CredentialKind.EDUCATION,
        yearStart: 2011,
        displayOrder: 3,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Tiến sĩ Luật (2011)',
            institution: 'Khoa Luật – Đại học Quốc gia Hà Nội, Việt Nam',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '法学博士（2011）',
            institution: '越南河内国家大学法学院',
          },
        ],
      },
      {
        kind: CredentialKind.MEMBERSHIP,
        displayOrder: 4,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Giáo sư, GVHD Tiến sĩ ĐH Dân tộc Quảng Tây & ĐH Luật – ĐHQG Hà Nội; Trọng tài viên nhiều trung tâm trọng tài',
            description: 'Ủy viên Hội đồng Học thuật ĐH Dân tộc Quảng Tây; Ủy viên Thường vụ Hội nghiên cứu Lịch sử Pháp luật Nước ngoài toàn quốc; Chuyên gia tư vấn pháp luật hàng đầu Hội Luật gia Quảng Tây; Nhân tài trọng tài thương mại & luật sư đối ngoại đợt đầu Quảng Tây; Hòa giải viên Trung tâm Hòa giải Dân sự Thương mại Quốc tế Quảng Tây; Phó Chủ tịch Hội nghiên cứu Luật Tố tụng Quảng Tây.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '广西民族大学教授/博导、兼任越南河内国家大学法律大学博导、多地仲裁员',
            description: '兼任广西民族大学学术委员会委员、全国外国法制史研究会常务理事、广西法学会首席法律咨询专家、广西首批涉外仲裁及涉外律师人才、广西国际民商事调解中心调解员、广西诉讼法研究会副会长。',
          },
        ],
      },
      {
        kind: CredentialKind.EXPERIENCE,
        displayOrder: 5,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Tư vấn chính sách, pháp luật & các dự án đầu tư, EPC, M&A tại Việt Nam',
            description: 'Thường xuyên tư vấn chuyên sâu về pháp luật Việt Nam cho các cơ quan chính phủ và làm cố vấn cho nhiều doanh nghiệp, cá nhân Trung Quốc trong các giao dịch đầu tư tại Việt Nam, đàm phán và đấu thầu dự án EPC, mua bán và sáp nhập, giao dịch vốn, soát xét hợp đồng, quản lý lao động và xử lý tranh chấp.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '涉越南政策法律咨询、投资、EPC工程谈判与并购业务',
            description: '常年为国内相关政府部门提供专项咨询和研究服务，并为多家中国企业或个人在越南投资、EPC工程项目谈判与招投标、并购与股权交易、合同审查、劳工管理等事务提供法律服务。',
          },
        ],
      },
      {
        kind: CredentialKind.PUBLICATION,
        displayOrder: 6,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Bộ luật Dân sự Việt Nam (dịch) & Tập hợp Pháp luật Thương mại Đầu tư Việt Nam (dịch)',
            institution: 'Thương vụ Ấn thư Trung Quốc / NXB Chính trị Quốc gia VN',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '《越南民法典》《越南商贸投资法律汇编》等10余部著作',
            institution: '中国商务印书馆 / 越南国家政治出版社',
          },
        ],
      },
      {
        kind: CredentialKind.PUBLICATION,
        displayOrder: 7,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Lịch sử Pháp luật Việt Nam, Bộ luật Tố tụng Hình sự Việt Nam (dịch) & Giải đáp Pháp luật KT-TM-ĐT Việt Nam',
            description: 'Cùng hơn 10 đề tài nghiên cứu khoa học cấp quốc gia/tỉnh và hơn 40 bài báo chuyên ngành pháp luật quốc tế.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '《越南法律史》《越南刑事诉讼法典》《越南经贸投资法律问题解答》及40余篇涉外法治论文',
            description: '主持和参与国家级、省部级科研课题10余项，发表核心期刊论文40余篇。',
          },
        ],
      },
    ],
    translations: [
      {
        languageCode: LangCode.VI,
        fullName: 'Wu Guanghong',
        latinName: '伍光红',
        slug: 'wu-guanghong',
        title: 'Giáo sư, luật sư',
        academicTitle: 'Tiến sĩ Luật · ĐHQG Hà Nội',
        bio: 'Ngũ Quang Hồng, nam, sinh năm 1975, dân tộc Hán. Năm 1997 tốt nghiệp đại học ngành Luật tại trường Luật Đại học Sơn Đông; năm 2002 nhận bằng Thạc sĩ Luật tố tụng tại trường Luật Đại học Vũ Hán; năm 2011 nhận bằng Tiến sĩ Luật tại Khoa Luật trực thuộc Đại học Quốc gia Hà Nội, Việt Nam.\n\nÔng đã chủ trì và tham gia hơn 10 đề tài nghiên cứu khoa học cấp quốc gia và cấp tỉnh; công bố hơn 40 bài báo chuyên ngành pháp luật quốc tế; xuất bản hơn 10 chuyên khảo tại Thương vụ Ấn thư Trung Quốc và Nhà xuất bản Chính trị Quốc gia Việt Nam.\n\nVới nhiều năm nghiên cứu và sinh sống tại Việt Nam, ông thường xuyên tư vấn chính sách, pháp luật Việt Nam cho cơ quan chính phủ và hỗ trợ doanh nghiệp Trung Quốc trong đầu tư, đấu thầu dự án EPC, M&A, giao dịch vốn, soát xét hợp đồng và quản lý lao động tại Việt Nam.',
        highlights: ['Tiến sĩ Luật ĐHQG Hà Nội', 'Giáo sư · Hướng dẫn NCS'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '伍光红',
        latinName: 'Wu Guanghong',
        slug: 'wu-guanghong',
        title: '教授、律师',
        academicTitle: '越南河内国家大学法学博士 · 博导',
        bio: '伍光红，男，1975年出生，1997年毕业于山东大学法学院，2002年获武汉大学诉讼法学硕士学位，2011年获越南河内国家大学法学博士学位。\n\n主持和参与国家级、省部级科研课题10余项，发表涉外法治专业论文40余篇，出版《越南民法典》《越南法律史》《越南商贸投资法律汇编》等10余部著作。长期为政府部门及中资企业赴越投资、EPC工程谈判、并购及合规运营提供法律服务。',
        highlights: ['河内国家大学法学博士', '中越高校博导'],
      },
    ],
  },
  {
    slugKey: 'jiang-nvzhen',
    officeCode: 'beijing_branch',
    teamGroup: LawyerTeamGroup.CHINESE_TEAM,
    avatarUrl: '/images/lawyers/jiang-nvzhen.png',
    email: 'jiangnvzhen@wanyimail.com',
    mobilePhone: '19163665158',
    officePhone: '010-87152603',
    displayOrder: 4,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI', 'DISPUTE', 'CONTRACT'],
    languages: [
      { languageCode: 'zh-CN', isNative: true },
      { languageCode: 'en', isNative: false },
      { languageCode: 'vi', isNative: false },
    ],
    credentials: [
      {
        kind: CredentialKind.CERTIFICATE,
        displayOrder: 1,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Chứng chỉ hành nghề luật sư; Luật sư chuyên trách pháp lý đối ngoại; Chứng chỉ hành nghề ngân hàng; Chứng chỉ hành nghề quỹ đầu tư',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '律师资格、涉外法律服务专业律师、银行专业人员职业资格、基金从业资格',
          },
        ],
      },
      {
        kind: CredentialKind.EDUCATION,
        displayOrder: 2,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Cử nhân, Đại học Quảng Tây',
            institution: 'Đại học Quảng Tây',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '广西大学 学士',
            institution: '广西大学',
          },
        ],
      },
      {
        kind: CredentialKind.EDUCATION,
        displayOrder: 3,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Trường Đại học Khoa học Xã hội và Nhân văn (Việt Nam)',
            institution: 'ĐHQG Hà Nội / ĐH KHXH&NV',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '越南社会科学与人文大学',
            institution: '越南社会科学与人文大学',
          },
        ],
      },
      {
        kind: CredentialKind.EXPERIENCE,
        displayOrder: 4,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Tố tụng dân sự – thương mại, bào chữa hình sự, thi hành án, tư vấn đầu tư nước ngoài & cố vấn doanh nghiệp',
            description: 'Từng nhiều năm công tác trong lĩnh vực tài chính và giáo dục tại ngân hàng thương mại và trường đại học/cao đẳng, sở hữu nền tảng kiến thức liên ngành về pháp luật, tài chính, ngoại ngữ và thương mại quốc tế. Chuyên sâu tranh chấp hợp đồng dân sự – thương mại, hôn nhân gia đình, xây dựng công trình, tư vấn đầu tư nước ngoài và bào chữa hình sự.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '民商事诉讼、刑事辩护、案件执行、涉外投资咨询及企业法律顾问',
            description: '曾在商业银行、大专院校从事金融、教育工作多年，具有法律、金融、外语、国际贸易等复合型知识与专业资质，主要业务涉及民商事合同纠纷、婚姻家事纠纷、建设工程争议解决、涉外投资咨询及刑事辩护等领域。',
          },
        ],
      },
    ],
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
    officeCode: 'chongzuo_branch',
    teamGroup: LawyerTeamGroup.CHINESE_TEAM,
    avatarUrl: '/images/lawyers/liu-ai.png',
    email: '18376621496@163.com',
    displayOrder: 5,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI', 'MA', 'DISPUTE'],
    languages: [
      { languageCode: 'zh-CN', isNative: true },
      { languageCode: 'vi', isNative: false },
    ],
    credentials: [
      {
        kind: CredentialKind.CERTIFICATE,
        displayOrder: 1,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Chứng chỉ hành nghề luật sư (Trung Quốc) & Giấy phép hành nghề tại Việt Nam',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '律师资格；获准在越南执业的中国律师',
          },
        ],
      },
      {
        kind: CredentialKind.EDUCATION,
        displayOrder: 2,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Cử nhân, Đại học Sư phạm Nam Kinh',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '南京师范大学学士',
          },
        ],
      },
      {
        kind: CredentialKind.EXPERIENCE,
        displayOrder: 3,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Giải quyết tranh chấp dân sự – thương mại (Cố vấn thường xuyên & Đại diện tố tụng)',
            description: 'Từng cung cấp dịch vụ cố vấn pháp lý thường xuyên và đại diện tố tụng cho: Công ty TNHH Tập đoàn Phát triển Đầu tư Xây dựng Đô thị Sùng Tả Quảng Tây, Cục Môi trường Sinh thái TP. Sùng Tả, Công ty TNHH Đầu tư Phát triển Khoáng sản Sùng Tả, Công ty TNHH Cấp thoát nước Đô thị Sùng Tả và Công ty TNHH Phát triển Bất động sản Ích Gia Hòa Sùng Tả Quảng Tây.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '民商事争议解决（常年法律顾问及诉讼代理）',
            description: '曾为广西崇左市城市建设投资发展集团有限公司、崇左市生态环境局、崇左市矿业投资开发有限公司、崇左市城市水务有限公司、广西崇左益嘉禾房地产开发有限责任公司提供常年法律顾问及代理诉讼服务。',
          },
        ],
      },
      {
        kind: CredentialKind.EXPERIENCE,
        displayOrder: 4,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Đầu tư & Mua bán sáp nhập doanh nghiệp (M&A) tại Việt Nam',
            description: 'Đang hoặc từng cung cấp dịch vụ cố vấn pháp lý cho thương vụ M&A tại Việt Nam của một công ty sản xuất kim loại chính xác tại Hồng Kông và dự án đầu tư mới (Greenfield investment) tại Việt Nam của một công ty thương mại xuất nhập khẩu tại Hồng Kông.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '涉越投资并购实务',
            description: '曾为或现为香港某精密金属制造有限公司在越并购、香港某进出口贸易有限公司绿地投资提供法律顾问服务。',
          },
        ],
      },
    ],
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
    officeCode: 'nanning_hq',
    teamGroup: LawyerTeamGroup.CHINESE_TEAM,
    avatarUrl: '/images/lawyers/qin-kaiyi.png',
    email: 'qinkaiyi@wanyimail.com',
    mobilePhone: '18378842603',
    officePhone: '0771-2854880',
    displayOrder: 6,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['FDI', 'MA'],
    languages: [
      { languageCode: 'zh-CN', isNative: true },
      { languageCode: 'en', isNative: false },
    ],
    credentials: [
      {
        kind: CredentialKind.CERTIFICATE,
        displayOrder: 1,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Chứng chỉ hành nghề luật sư; Tư cách tranh tụng tại Tòa án Trung tâm Tài chính Quốc tế Astana (AIFC)',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '律师资格；哈萨克斯坦阿斯塔纳国际金融中心法院（AIFC）出庭资格',
          },
        ],
      },
      {
        kind: CredentialKind.EDUCATION,
        displayOrder: 2,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Cử nhân, Đại học Sơn Đông',
            institution: 'Đại học Sơn Đông',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '山东大学 学士',
            institution: '山东大学',
          },
        ],
      },
      {
        kind: CredentialKind.EDUCATION,
        displayOrder: 3,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Đào tạo sau đại học, Đại học Sheffield (The University of Sheffield, Anh)',
            institution: 'Đại học Sheffield (Anh)',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '英国谢菲尔德大学（The University of Sheffield）研究生',
            institution: '谢菲尔德大学',
          },
        ],
      },
      {
        kind: CredentialKind.AWARD,
        yearStart: 2021,
        displayOrder: 4,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Giải Bài viết xuất sắc Hội thảo chuyên đề Luật sư Đối ngoại Quảng Tây (2021)',
            description: 'Bài viết: “Thị trường dịch vụ pháp lý đối ngoại Quảng Tây thích ứng với sự phát triển của Khu Thương mại Tự do Quảng Tây như thế nào”.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '2021年度广西涉外律师法律服务主题研讨征文活动优秀征文',
            description: '获奖论文：《广西涉外法律服务市场如何匹配广西自贸区的发展》。',
          },
        ],
      },
      {
        kind: CredentialKind.AWARD,
        yearStart: 2024,
        displayOrder: 5,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Bài viết tuyển chọn vào Kỷ yếu Diễn đàn Tuân thủ Đầu tư & Thương mại Nam Á – Đông Nam Á (2024)',
            description: 'Bài viết: “Triển vọng mới của dịch vụ pháp lý đối ngoại trong kỷ nguyên RCEP”.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '论文收录于2024年南亚东南亚投资与贸易合规管理及法律风险防范论坛论文集',
            description: '入选论文：《RCEP时代下涉外法律服务新展望》。',
          },
        ],
      },
      {
        kind: CredentialKind.EXPERIENCE,
        displayOrder: 6,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Phòng vệ thương mại, đầu tư xuyên biên giới & thành lập công ty tại nước ngoài',
            description: 'Tham gia xử lý vụ việc phá sản Tập đoàn Xây dựng Hoa Nam Quảng Tây; rà soát hợp đồng và phát hành ý kiến pháp lý cho Sở Thương mại Quảng Tây, Thương mại Quốc tế Vật Sản Quảng Tây, Điện ảnh Dân tộc Nam Ninh, Học viện Nghề Thương mại Quốc tế Quảng Tây, Đầu tư Phát triển Khu Bảo thuế Tổng hợp Ngô Châu; phụ trách công tác tại Trạm Cảnh báo Phòng vệ Thương mại và An toàn Ngành nghề Quảng Tây (đào tạo, ứng phó các vụ việc chống bán phá giá, chống trợ cấp, tự vệ thương mại); hỗ trợ thành lập công ty và thẩm định pháp lý doanh nghiệp tại Thái Lan.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '贸易救济、跨境投资与海外公司设立',
            description: '参与广西华南建设集团破产案件；为广西商务厅、广西物产国际贸易、南宁民族影业、广西国际商务职业技术学院、梧州综合保税区投资开发公司提供合同审查及法律意见；负责广西贸易救济与产业安全预警工作站相关工作（企业培训、应对“两反一保”案件、监测文章及专题视频）；协助客户于泰国设立公司及开展法律尽职调查。',
          },
        ],
      },
      {
        kind: CredentialKind.PUBLICATION,
        yearStart: 2024,
        displayOrder: 7,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Nấc thang mới của thương mại quốc tế – Sự phát triển và tương lai của Cảng Thương mại Tự do',
            institution: 'Chuyên đề Thương mại',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '《国际贸易新台阶——自由贸易港的发展与未来》',
            institution: '国际贸易研究',
          },
        ],
      },
      {
        kind: CredentialKind.PUBLICATION,
        yearStart: 2024,
        displayOrder: 8,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Góp ý sửa đổi Luật Trọng tài nước CHND Trung Hoa (Dự thảo lấy ý kiến)',
            institution: 'Nghiên cứu Lập pháp',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '《对<中华人民共和国仲裁法（修订）(征求意见稿)>的修改建议》',
            institution: '仲裁法研究',
          },
        ],
      },
      {
        kind: CredentialKind.PUBLICATION,
        yearStart: 2021,
        displayOrder: 9,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Thị trường dịch vụ pháp lý đối ngoại Quảng Tây thích ứng với Khu Thương mại Tự do Quảng Tây',
            institution: 'Pháp lý Đối ngoại',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '《广西涉外法律服务市场如何匹配广西自贸区的发展》',
            institution: '涉外法治',
          },
        ],
      },
      {
        kind: CredentialKind.PUBLICATION,
        yearStart: 2024,
        displayOrder: 10,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Hướng về EU! Khởi động lại điều tra rào cản thương mại đối ngoại: Phân tích án lệ và pháp lý',
            institution: 'Phòng vệ Thương mại',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '《剑指欧盟！对外贸易壁垒调查案再启：我国对外贸易壁垒调查案例及法律解析》',
            institution: '贸易救济',
          },
        ],
      },
      {
        kind: CredentialKind.PUBLICATION,
        yearStart: 2024,
        displayOrder: 11,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'ESG và Tuân thủ doanh nghiệp: Giải mã và bài học từ vụ bê bối “Dieselgate” của Volkswagen',
            institution: 'Tuân thủ ESG',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '《ESG与企业合规；大众“柴油门”案件解读与启示》',
            institution: '企业合规',
          },
        ],
      },
      {
        kind: CredentialKind.PUBLICATION,
        yearStart: 2024,
        displayOrder: 12,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Giám sát ma sát thương mại | EU áp thuế chống trợ cấp tạm thời tới 38,1% đối với xe điện Trung Quốc',
            institution: 'Phòng vệ Thương mại',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '《贸易摩擦监测｜最高加征关税38.1%！欧盟对我国电动车企业加征临时反补贴税》',
            institution: '贸易摩擦监测',
          },
        ],
      },
      {
        kind: CredentialKind.PUBLICATION,
        yearStart: 2024,
        displayOrder: 13,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Mức lương tối thiểu tại Việt Nam tăng mới – Doanh nghiệp Trung Quốc đầu tư tại Việt Nam cần ứng phó ra sao?',
            institution: 'Đầu tư Việt Nam',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '《越南最低工资标准上新，在越投资的中企该如何应对？》',
            institution: '涉越法务',
          },
        ],
      },
    ],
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
    officeCode: 'nanning_hq',
    teamGroup: LawyerTeamGroup.CHINESE_TEAM,
    avatarUrl: '/images/lawyers/huang-changjun.png',
    email: 'huangchangjun@wanyimail.com',
    mobilePhone: '15277020681',
    officePhone: '0771-2854880',
    displayOrder: 7,
    isFeatured: true,
    status: ContentStatus.PUBLISHED,
    practiceAreaCodes: ['CONTRACT', 'MA'],
    languages: [{ languageCode: 'zh-CN', isNative: true }],
    credentials: [
      {
        kind: CredentialKind.CERTIFICATE,
        displayOrder: 1,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Chứng chỉ hành nghề luật sư',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '律师资格',
          },
        ],
      },
      {
        kind: CredentialKind.EDUCATION,
        displayOrder: 2,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Song bằng Cử nhân Luật học & Kinh tế học',
            institution: 'Đại học Công nghệ Hoa Nam',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '法学、经济学双学士',
            institution: '华南理工大学',
          },
        ],
      },
      {
        kind: CredentialKind.EDUCATION,
        displayOrder: 3,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Thạc sĩ Luật học',
            institution: 'Đại học Trung Văn Hồng Kông (CUHK)',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '法学硕士',
            institution: '香港中文大学',
          },
        ],
      },
      {
        kind: CredentialKind.EXPERIENCE,
        displayOrder: 4,
        translations: [
          {
            languageCode: LangCode.VI,
            title: 'Cố vấn doanh nghiệp thường xuyên, đầu tư – gọi vốn, M&A & tranh tụng thương mại',
            description: 'Cung cấp dịch vụ cố vấn pháp lý thường xuyên, đầu tư gọi vốn, M&A, tăng vốn cổ phần, giải thể và thanh lý cho Ủy ban Quản lý Tài sản Nhà nước Quảng Tây (SASAC), Tập đoàn Vật liệu mới Nhôm Sản Đầu Nam Ninh, Tập đoàn Viện Thiết kế Khảo sát Nam Ninh, Công ty CNTT Số Quảng Tín Sáng Quảng Tây, Tập đoàn Thực phẩm Xanh Nông Khẩn Quảng Tây cùng nhiều doanh nghiệp nhà nước và tư nhân; giải quyết các vụ án tranh chấp chuyển nhượng vốn góp, hiệu lực nghị quyết công ty, giải thể – thanh lý, hợp đồng mua bán và ủy thác.',
          },
          {
            languageCode: LangCode.ZH_CN,
            title: '常年法律顾问、投融资并购及公司民商事诉讼',
            description: '为广西壮族自治区国资委、南宁产投铝基新材料集团、南宁市勘测设计院集团、广西数广信创信息技术、广西农垦绿色食品集团等提供常年法律顾问及投融资并购、增资扩股、解散清算服务，办理股权转让、公司决议效力、买卖及委托合同等诉讼案件。',
          },
        ],
      },
    ],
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
        fullName: 'Lê Chí Chinh',
        latinName: '黎志征',
        slug: 'le-chi-trinh',
        title: 'Luật sư Việt Nam · CCHN số 22212/TP/LS-CCHN',
        academicTitle: 'Tiến sĩ chuyên ngành tiếng Trung',
        bio: 'Tiến sĩ chuyên ngành tiếng Trung, có hơn 10 năm kinh nghiệm trong lĩnh vực pháp lý doanh nghiệp, đầu tư và thương mại Việt–Trung; chuyên tư vấn hợp tác và hoạt động xuyên biên giới. Thành thạo tiếng Việt và tiếng Trung.',
        highlights: ['CCHN: 22212/TP/LS-CCHN', 'Hơn 10 năm kinh nghiệm', 'Thành thạo Việt – Trung'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '黎志征',
        latinName: 'Lê Chí Chinh',
        slug: 'le-chi-trinh',
        title: '越南律师 · 执业证号 22212/TP/LS-CCHN',
        academicTitle: '中文专业博士',
        bio: '中文专业博士，拥有十余年越中企业法务、投资及商事贸易法律实务经验，专注跨境合作与涉外业务咨询。精通越南语与中文。',
        highlights: ['执业证号：22212/TP/LS-CCHN', '十余年涉外经验', '精通中越双语'],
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
        title: 'Luật sư Việt Nam · CCHN số 9021/TP/LS-CCHN',
        academicTitle: 'Tiến sĩ Luật (ĐH Chính pháp Tây Nam) · Thạc sĩ (ĐH Trung Sơn)',
        bio: 'Tốt nghiệp Đại học Luật Hà Nội, Thạc sĩ Luật tại Đại học Trung Sơn và Tiến sĩ Luật tại Đại học Chính pháp Tây Nam. Chuyên về đầu tư xuyên biên giới Việt–Trung, M&A, tuân thủ doanh nghiệp và giải quyết tranh chấp thương mại.',
        highlights: ['CCHN: 9021/TP/LS-CCHN', 'Tiến sĩ Luật tại Trung Quốc', 'Đầu tư, M&A & Tranh chấp'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '陈英秀',
        latinName: 'Trần Anh Tú',
        slug: 'tran-anh-tu',
        title: '越南律师 · 执业证号 9021/TP/LS-CCHN',
        academicTitle: '西南政法大学法学博士 · 中山大学法学硕士',
        bio: '毕业于河内法律大学，中山大学法学硕士、西南政法大学法学博士。专注越中跨境投资、并购（M&A）、企业合规及商事争议解决。',
        highlights: ['执业证号：9021/TP/LS-CCHN', '法学博士', '跨境投资与并购'],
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
        fullName: 'Trần Thị Thu Hằng',
        latinName: '陈氏恒',
        slug: 'tran-thi-hang',
        title: 'Luật sư Việt Nam · CCHN số 23921/TP/LS-CCHN',
        academicTitle: 'Thạc sĩ Luật học (Học viện KHXH)',
        bio: 'Cử nhân Luật, Đại học Luật Hà Nội; Thạc sĩ Luật học, Học viện Khoa học xã hội. Có 15 năm kinh nghiệm tư vấn doanh nghiệp, đầu tư, đất đai và đại diện khách hàng trong các vụ việc tranh chấp trong và ngoài tố tụng.',
        highlights: ['CCHN: 23921/TP/LS-CCHN', '15 năm kinh nghiệm', 'Doanh nghiệp, Đất đai & Tranh tụng'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '陈氏恒',
        latinName: 'Trần Thị Thu Hằng',
        slug: 'tran-thi-hang',
        title: '越南律师 · 执业证号 23921/TP/LS-CCHN',
        academicTitle: '越南社会科学学院法学硕士',
        bio: '河内法律大学法学学士，越南社会科学学院法学硕士。拥有15年企业法务、投资及土地领域咨询经验，擅长代理客户处理诉讼及非诉讼争议案件。',
        highlights: ['执业证号：23921/TP/LS-CCHN', '15年执业经验', '企业法务与土地争议'],
      },
    ],
  },
  {
    slugKey: 'hoang-thuong-ha',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.VIETNAMESE_TEAM,
    avatarUrl: '/images/lawyers/hoang-thuong-ha.jpeg',
    practiceStartDate: '2011-01-01',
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
        latinName: '黄恩河',
        slug: 'hoang-thuong-ha',
        title: 'Luật sư Việt Nam · CCHN số 19011/TP/LS-CCHN',
        academicTitle: 'Thạc sĩ Luật học (Học viện KHXH)',
        bio: 'Cử nhân Luật, Đại học Luật Hà Nội; Thạc sĩ Luật học, Học viện Khoa học xã hội. Có 15 năm kinh nghiệm trong lĩnh vực pháp lý doanh nghiệp, đầu tư, đất đai và giải quyết tranh chấp có yếu tố nước ngoài.',
        highlights: ['CCHN: 19011/TP/LS-CCHN', '15 năm kinh nghiệm', 'Tranh chấp có yếu tố nước ngoài'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '黄恩河',
        latinName: 'Hoàng Thương Hà',
        slug: 'hoang-thuong-ha',
        title: '越南律师 · 执业证号 19011/TP/LS-CCHN',
        academicTitle: '越南社会科学学院法学硕士',
        bio: '河内法律大学法学学士，越南社会科学学院法学硕士。拥有15年企业法务、投资、土地及涉外争议解决实务经验。',
        highlights: ['执业证号：19011/TP/LS-CCHN', '15年执业经验', '涉外争议解决'],
      },
    ],
  },
  {
    slugKey: 'duong-huyen',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.EXTERNAL_AFFAIRS,
    avatarUrl: '/images/lawyers/duong-huyen.jpg',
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
        academicTitle: 'Cử nhân Đại học Dược Hà Nội',
        bio: 'Cử nhân Đại học Dược Hà Nội. Phụ trách liên hệ với Bộ Công an, Bộ Nội vụ, Bộ Tài chính, Bộ Khoa học và Công nghệ, Bộ Nông nghiệp và Môi trường, Bộ Giáo dục và Đào tạo, và Bộ Y tế.',
        highlights: ['Bộ Công an', 'Bộ Tài chính', 'Bộ Nội vụ', 'Bộ Y tế'],
      },
      {
        languageCode: LangCode.ZH_CN,
        fullName: '杨玄 · 部长',
        latinName: 'Duong Huyen',
        slug: 'duong-huyen',
        title: '对外联络部部长',
        academicTitle: '河内药科大学学士',
        bio: '河内药科大学学士。负责主要部委：公安部、内务部、财政部、科学技术部、农业与环境部、教育部、卫生部。',
        highlights: ['公安部', '财政部', '内务部', '卫生部'],
      },
    ],
  },
  {
    slugKey: 'tran-tra-my',
    officeCode: 'hanoi_hq',
    teamGroup: LawyerTeamGroup.EXTERNAL_AFFAIRS,
    avatarUrl: '/images/lawyers/tran-tra-my.jpg',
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
