import { LangCode } from '../../../common/enums/lang.enum';

export interface OfficeSeedItem {
  code: string;
  phone?: string;
  fax?: string;
  email?: string;
  wechatId?: string;
  wechatQrUrl?: string;
  imageUrl?: string;
  latitude?: number;
  longitude?: number;
  mapEmbedUrl?: string;
  isHeadquarters: boolean;
  displayOrder: number;
  status?: string;
  translations: {
    languageCode: LangCode;
    name: string;
    address: string;
    workingHours?: string;
    description?: string;
  }[];
}

export const OFFICES_SEED_DATA: OfficeSeedItem[] = [
  {
    code: 'hanoi_hq',
    phone: '033 887 5783 · 037 504 2370',
    email: 'vanichglobal@gmail.com',
    wechatId: 'Lc1376865101',
    wechatQrUrl: '/images/contact/qr-main.jpg',
    imageUrl: '/images/office/khu-vuc-tiep-khach-van-ich.jpeg',
    latitude: 21.0538,
    longitude: 105.7824,
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.6339798031267!2d105.78021!3d21.0538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDAzJzEzLjciTiAxMDXCsDQ2JzU2LjYiRQ!5e0!3m2!1svi!2svn!4v1600000000000',
    isHeadquarters: true,
    displayOrder: 1,
    status: 'published',
    translations: [
      {
        languageCode: LangCode.VI,
        name: 'Văn phòng Luật sư Vạn Ích (Hà Nội)',
        address:
          'Số 17 đường số 23, KĐT Thành phố Giao Lưu, Phường Đông Ngạc, Quận Bắc Từ Liêm, TP. Hà Nội',
        workingHours:
          'Thứ 2 - Thứ 6: 08:30 - 17:30 (Hotline & WeChat trực tuyến 24/7)',
        description:
          'Văn phòng đại diện chính thức của Công ty Luật Vạn Ích (Quảng Tây) tại Việt Nam, được Bộ Tư pháp Việt Nam cấp phép. Là đầu mối trung tâm kết nối mạng lưới pháp lý Đông Nam Á (ASEAN), chuyên sâu tư vấn đầu tư FDI, M&A, giải quyết tranh chấp thương mại xuyên biên giới và các thủ tục thương mại quốc tế Việt - Trung.',
      },
      {
        languageCode: LangCode.ZH_CN,
        name: '广西万益（河内）律师事务所 (越南总所)',
        address: '越南河内市北慈廉郡东鄂坊，交流城都市区23号路17号',
        workingHours:
          '周一至周五: 08:30 - 17:30 (微信及紧急联络热线提供24小时全天候响应)',
        description:
          '万益河内办公室经越南司法部正式批准设立，系万益布局东盟的核心跨境法律服务平台。深耕中越投资贸易、基建工程、建材地产、矿产资源、医疗健康、AI算力、现代农业重点赛道，融合中越双法域实战经验与东盟协同服务网络，为客户提供全周期定制化法律解决方案。',
      },
    ],
  },
  {
    code: 'chongzuo_branch',
    phone: '+86 771 782 8888',
    email: 'chongzuo@wanyimail.com',
    wechatId: 'WanYi_Chongzuo',
    imageUrl: '/images/office/so-do-mang-luoi-van-phong.png',
    latitude: 22.4087,
    longitude: 106.9011,
    isHeadquarters: false,
    displayOrder: 2,
    status: 'published',
    translations: [
      {
        languageCode: LangCode.VI,
        name: 'Chi nhánh Sùng Tả (Đầu mối biên mậu Việt – Trung)',
        address:
          'Khu Khởi động Khu Hợp tác Kinh tế Qua biên giới Trung - Việt, TP. Sùng Tả, Khu tự trị Quảng Tây, Trung Quốc',
        workingHours: 'Thứ 2 - Thứ 6: 09:00 - 18:00 (Giờ Bắc Kinh)',
        description:
          'Chi nhánh do Luật sư Lăng Thần làm Giám đốc điều hành, nằm tại vị trí giáp ranh các cửa khẩu biên giới trọng yếu Lạng Sơn - Cao Bằng. Chuyên trách xử lý pháp lý thương mại biên mậu, xuất nhập khẩu, logistics và các tranh chấp thương mại tại các cửa khẩu Hữu Nghị Quan, Tân Thanh, Trà Lĩnh.',
      },
      {
        languageCode: LangCode.ZH_CN,
        name: '广西万益（崇左）律师事务所 (中越边贸枢纽)',
        address: '中国广西崇左市中越跨境经济合作区启动区',
        workingHours: '周一至周五: 09:00 - 18:00 (北京时间)',
        description:
          '由凌晨主任兼任执行主任，地处中越边境核心口岸重镇。依托友谊关等重要陆路口岸地缘优势，重点服务中越边贸企业通关合规、边境贸易投资、口岸物流供应链金融及跨境民商事争端就地解决。',
      },
    ],
  },
  {
    code: 'nanning_hq',
    phone: '+86 771 588 8888',
    fax: '+86 771 588 8889',
    email: 'nanning@wanyimail.com',
    wechatId: 'WanYi_China',
    imageUrl: '/images/office/tru-so-cuu-chau-quoc-te-van-ich.jpeg',
    latitude: 22.817,
    longitude: 108.366,
    isHeadquarters: false,
    displayOrder: 3,
    status: 'published',
    translations: [
      {
        languageCode: LangCode.VI,
        name: 'Tổng bộ Nam Ninh (Trung Quốc)',
        address:
          'Tầng 27 Tòa nhà Cửu Châu Quốc Tế, Số 9 đường Trung Tân, Quận Thanh Tú, TP. Nam Ninh, Khu tự trị Quảng Tây, Trung Quốc',
        workingHours: 'Thứ 2 - Thứ 6: 09:00 - 18:00 (Giờ Bắc Kinh)',
        description:
          'Trụ sở chính của Hãng luật Vạn Ích sáng lập năm 1996, quy mô hơn 300 luật sư và chuyên gia pháp lý, diện tích văn phòng 9.000m² tại Tòa nhà Cửu Châu Quốc Tế. Là trung tâm đầu não điều phối dịch vụ pháp lý liên kết toàn diện Trung Quốc - ASEAN.',
      },
      {
        languageCode: LangCode.ZH_CN,
        name: '广西万益律师事务所 (南宁总所)',
        address: '中国广西南宁市青秀区中新路9号九洲国际27层',
        workingHours: '周一至周五: 09:00 - 18:00 (北京时间)',
        description:
          '万益总所创立于1996年，系全国优秀律师事务所，拥有约300名专业人员及9000余平米现代办公空间，为中国企业出海东盟提供坚实的境内外一体化法律支撑。',
      },
    ],
  },
  {
    code: 'bacninh_branch',
    phone: '033 887 5783',
    email: 'bacninh@luatvanich.vn',
    wechatId: 'WanYi_BacNinh',
    imageUrl: '/images/office/khong-gian-lam-viec-van-ich.jpeg',
    latitude: 21.1861,
    longitude: 106.0763,
    isHeadquarters: false,
    displayOrder: 4,
    status: 'published',
    translations: [
      {
        languageCode: LangCode.VI,
        name: 'Văn phòng Bắc Ninh (Hỗ trợ KCN)',
        address:
          'Đường Lý Thái Tổ, Phường Ninh Xá, Thành phố Bắc Ninh, Tỉnh Bắc Ninh',
        workingHours: 'Thứ 2 - Thứ 6: 08:30 - 17:30',
        description:
          'Tiền thân là Chi nhánh Bắc Ninh thành lập phục vụ các tập đoàn sản xuất FDI tại KCN Quế Võ, Yên Phong, VSIP Bắc Ninh. Hiện là điểm phụ trách tư vấn đất đai công nghiệp, nhà xưởng, lao động và môi trường cho các doanh nghiệp FDI.',
      },
      {
        languageCode: LangCode.ZH_CN,
        name: '万益越南北宁办公室 (工业区支持中心)',
        address: '越南北宁省北宁市宁舍坊李太祖路',
        workingHours: '周一至周五: 08:30 - 17:30',
        description:
          '万益河内办公室的前身运营基地，紧邻桂武、安丰及VSIP等重点工业园区，专注为中资制造业企业提供土地租赁、厂房建设、外籍用工及劳资合规法律服务。',
      },
    ],
  },
  {
    code: 'beijing_branch',
    phone: '+86 10 6588 6688',
    email: 'beijing@wanyimail.com',
    imageUrl: '/images/office/hero-bg-van-ich.jpeg',
    latitude: 39.9042,
    longitude: 116.4074,
    isHeadquarters: false,
    displayOrder: 5,
    status: 'published',
    translations: [
      {
        languageCode: LangCode.VI,
        name: 'Văn phòng Bắc Kinh (Trung Quốc)',
        address: 'Quận Triều Dương, Thủ đô Bắc Kinh, Trung Quốc',
        workingHours: 'Thứ 2 - Thứ 6: 09:00 - 18:00 (Giờ Bắc Kinh)',
        description:
          'Văn phòng cầu nối chính sách và các tập đoàn nhà nước, doanh nghiệp lớn tại Bắc Kinh đầu tư sang Việt Nam.',
      },
      {
        languageCode: LangCode.ZH_CN,
        name: '广西万益(北京)律师事务所',
        address: '中国北京市朝阳区核心商务区',
        workingHours: '周一至周五: 09:00 - 18:00 (北京时间)',
        description:
          '万益在首都北京的重要窗口，重点服务央国企及头部大型民营企业的对外投资审批及涉外争议解决业务。',
      },
    ],
  },
];
