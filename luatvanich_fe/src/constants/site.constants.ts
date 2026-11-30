export interface BilingualText {
  vi: string;
  zh: string;
}

export interface OfficeContactInfo {
  id: "hanoi" | "sungta" | "namninh";
  title: BilingualText;
  address: BilingualText;
  phones?: { label: string; href: string }[];
  email?: string;
  fanpage?: string;
}

export const SITE_INFO = {
  brand: {
    sealChar: "W",
    shortName: {
      vi: "LUẬT VẠN ÍCH",
      zh: "广西万益（河内）律师事务所",
    },
    subName: {
      vi: "广西万益（河内）律师事务所",
      zh: "VĂN PHÒNG LUẬT SƯ VẠN ÍCH (HÀ NỘI)",
    },
    subNameHeaderZh: "Văn phòng Luật sư Vạn Ích (Hà Nội)",
    fullName: {
      vi: "Chi nhánh Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội",
      zh: "广西万益（河内）律师事务所",
    },
    headerTitle: {
      vi: "Chi nhánh Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội • 广西万益（河内）律师事务所",
      zh: "广西万益（河内）律师事务所 • 越南分支机构",
    },
    parentFirmZh: "广西万益律师事务所",
    foundedYear: 1996,
    slogan: {
      vi: "Kết nối Việt – Trung, đồng hành pháp lý vững chắc",
      zh: "链接中越 · 法律护航",
    },
    copyrightSuffix: {
      vi: "Bảo lưu mọi quyền.",
      zh: "保留所有权利。",
    },
  },
  legal: {
    licenseNumber: "73/TP/ĐKHĐ-ĐN",
    taxCode: "0108962624",
    licenseText: {
      vi: "Giấy phép hoạt động số 73/TP/ĐKHĐ-ĐN do Bộ Tư pháp cấp · MST: 0108962624",
      zh: "越南司法部第 73/TP/ĐKHĐ-ĐN 号设立许可证 · 税号：0108962624",
    },
    footerIntro: {
      vi: "Hãng luật thành lập từ năm 1996, thuộc hệ thống Hãng luật xuất sắc toàn quốc (Trung Quốc). Chi nhánh Hà Nội đồng hành pháp lý toàn diện cùng doanh nghiệp FDI và nhà đầu tư xuyên biên giới.",
      zh: "万益律师事务所成立于1996年，系中国全国优秀律师事务所。河内办公室依托中越两国双重法域实战经验，全周期护航中资企业赴越投资落地与涉外争议解决。",
    },
  },
  contact: {
    urgentHotline: {
      display: "+86 152 7702 0681",
      href: "tel:+8615277020681",
    },
    hanoiHotlines: [
      { label: "033 8875783", href: "tel:0338875783" },
      { label: "0375042370", href: "tel:0375042370" },
    ],
    zaloUrl: "https://zalo.me/0338875783",
    email: "vanichglobal@gmail.com",
    fanpage: "Văn phòng Luật Vạn Ích Hà Nội",
    addressHanoi: {
      vi: "Số 17 đường số 23, KĐT Thành phố Giao Lưu, phường Đông Ngạc, Hà Nội",
      zh: "越南河内市 Đông Ngạc 坊，交流城都市区23号路17号",
    },
    branchDirector: {
      role: {
        vi: "Trưởng chi nhánh Hà Nội · Ling Chen",
        zh: "河内分所主任 · 凌晨",
      },
      name: {
        vi: "Ling Chen (凌晨)",
        zh: "凌晨 (Ling Chen)",
      },
      phone: "+86 137 6865 5101",
      phoneHref: "tel:+8613768655101",
      wechat: "Lc1376865101",
      email: "lingchen@wanyimail.com",
    },
  },
  offices: [
    {
      id: "hanoi",
      title: {
        vi: "Văn phòng Hà Nội (Chi nhánh VN)",
        zh: "河内办公室（越南分支机构）",
      },
      address: {
        vi: "Số 17 đường số 23, KĐT Thành phố Giao Lưu, phường Đông Ngạc, Hà Nội",
        zh: "越南河内市 Đông Ngạc 坊，交流城都市区23号路17号",
      },
      phones: [
        { label: "033 8875783", href: "tel:0338875783" },
        { label: "0375042370", href: "tel:0375042370" },
      ],
      email: "vanichglobal@gmail.com",
      fanpage: "Văn phòng Luật Vạn Ích Hà Nội",
    },
    {
      id: "sungta",
      title: {
        vi: "Chi nhánh Sùng Tả (Cửa khẩu TQ)",
        zh: "崇左分所（边境口岸前沿）",
      },
      address: {
        vi: "Khu hợp tác kinh tế biên giới Hữu Nghị Quan, TP. Bằng Tường / Sùng Tả",
        zh: "广西崇左市友谊关口岸联检大楼 / 凭祥综合保税区",
      },
    },
    {
      id: "namninh",
      title: {
        vi: "Tổng sở Nam Ninh (Trung Quốc)",
        zh: "广西南宁总所（中国总部）",
      },
      address: {
        vi: "Tầng 27, Tòa nhà Cửu Châu Quốc Tế, số 9 đường Trung Tân, TP. Nam Ninh",
        zh: "南宁市青秀区中新路9号九洲国际大厦27层",
      },
    },
  ] as OfficeContactInfo[],
  images: {
    logoFull: "/images/brand/logo-wanyi-full.png",
    officeMain: "/images/office/catalogue_p1_xref49_1448x1086.jpeg",
    teamGroup: "/images/office/tap-the-van-ich.png",
    networkExchange: "/images/network/network-exchange.jpg",
    qrMain: "/images/contact/qr-main.jpg",
    qrLingChen: "/images/contact/qr-lingchen.jpg",
    contactPoster: "/images/contact/contact-poster.jpg",
  },
} as const;
