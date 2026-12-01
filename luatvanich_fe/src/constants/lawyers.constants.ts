import type { BilingualText } from "./site.constants";

export const LAWYERS_PAGE = {
  hero: {
    hanziChar: "团",
    eyebrowHanzi: "律师名录",
    eyebrowLabel: { vi: "Đội ngũ", zh: "专家团队" } as BilingualText,
    breadcrumbHome: { vi: "Trang chủ", zh: "首页" } as BilingualText,
    breadcrumbAbout: { vi: "Giới thiệu", zh: "关于我们" } as BilingualText,
    breadcrumbCurrent: { vi: "Danh sách luật sư", zh: "律师名录" } as BilingualText,
    titlePrefix: { vi: "Danh sách ", zh: "专业 " } as BilingualText,
    titleHighlight: { vi: "luật sư", zh: "中越双语律师名录" } as BilingualText,
    description: {
      vi: "Hơn 200 luật sư và chuyên viên pháp lý làm việc bằng tiếng Việt, tiếng Trung hoặc cả hai. Lọc theo lĩnh vực, ngôn ngữ và văn phòng để tìm người phù hợp.",
      zh: "200 余名精通越南语、中文及涉外商业法律的专业律师与法务专员。根据业务领域、语言与执业办公室精准匹配最契合的办案团队。",
    } as BilingualText,
    searchPlaceholder: {
      vi: "Tìm theo tên, chữ Hán hoặc lĩnh vực…",
      zh: "按姓名、汉字或擅长领域搜索…",
    } as BilingualText,
    searchButton: { vi: "Tìm", zh: "搜索" } as BilingualText,
  },
  groups: {
    core_leadership: { vi: "Ban lãnh đạo", zh: "核心领导" } as BilingualText,
    chinese_team: { vi: "Phía Trung Quốc", zh: "中方律师" } as BilingualText,
    vietnamese_team: { vi: "Phía Việt Nam", zh: "越方律师" } as BilingualText,
    external_affairs: { vi: "Bộ phận đối ngoại", zh: "对外联络部" } as BilingualText,
    senior_advisor: { vi: "Cố vấn cấp cao", zh: "高级顾问" } as BilingualText,
  },
  directory: {
    allGroup: { vi: "Tất cả", zh: "全部" } as BilingualText,
    viewGrid: { vi: "Lưới", zh: "网格" } as BilingualText,
    viewList: { vi: "Danh sách", zh: "列表" } as BilingualText,
    bookConsultation: { vi: "Đặt lịch tư vấn", zh: "预约咨询" } as BilingualText,
    viewProfile: { vi: "Xem hồ sơ →", zh: "查看详情 →" } as BilingualText,
    emptyTitle: { vi: "Không tìm thấy luật sư phù hợp", zh: "未找到匹配条件的律师" } as BilingualText,
    emptyNoDataTitle: { vi: "Chưa có hồ sơ luật sư công khai", zh: "暂无公开的律师资料" } as BilingualText,
    emptyFilterDesc: {
      vi: "Không tìm thấy luật sư phù hợp với tiêu chí lọc hiện tại. Vui lòng xóa bớt điều kiện lọc hoặc tìm kiếm lại.",
      zh: "未找到匹配您当前筛选条件的律师。请尝试清除或放宽筛选条件。",
    } as BilingualText,
    emptyAllDesc: {
      vi: "Hồ sơ các luật sư thành viên đang được cập nhật đầy đủ.",
      zh: "律师名录正在编撰录入中，敬请期待。",
    } as BilingualText,
    resetFilterBtn: { vi: "Xóa tất cả bộ lọc", zh: "重置所有条件" } as BilingualText,
    errorTitle: { vi: "Không thể tải danh bạ luật sư", zh: "暂时无法加载律师名录" } as BilingualText,
    errorDesc: {
      vi: "Kết nối mạng hoặc hệ thống tạm thời gián đoạn. Vui lòng nhấn thử lại để tải lại dữ liệu.",
      zh: "网络连接不稳定或服务暂时受限。请检查您的网络并点击重试。",
    } as BilingualText,
    retryBtn: { vi: "Thử lại ngay", zh: "重新加载" } as BilingualText,
  },
  book: {
    eyebrow: { vi: "Kỷ yếu luật sư", zh: "典册名录" } as BilingualText,
    title: { vi: "Sổ tay giới thiệu luật sư", zh: "万益涉外律师团队录" } as BilingualText,
    subtitle: {
      vi: "Lật từng trang hồ sơ để tìm hiểu kinh nghiệm xử lý tranh chấp và tư vấn đầu tư.",
      zh: "翻阅名册，查阅主办涉外商事争端、跨国投资与合规的主任及资深律师履历。",
    } as BilingualText,
    prevPage: { vi: "Trang trước", zh: "上一卷" } as BilingualText,
    nextPage: { vi: "Trang sau", zh: "下一卷" } as BilingualText,
  },
  detail: {
    backToDirectory: { vi: "Quay lại danh bạ luật sư", zh: "返回律师名录" } as BilingualText,
    notFoundTitle: { vi: "Không tìm thấy hồ sơ luật sư", zh: "未找到该律师档案" } as BilingualText,
    notFoundDesc: {
      vi: "Hồ sơ luật sư bạn tìm kiếm không tồn tại hoặc đã được điều chuyển. Vui lòng quay lại danh bạ luật sư để xem các thành viên khác.",
      zh: "抱歉，您访问的律师个人档案不存在或已被调整。请返回律师名录查阅其他团队成员。",
    } as BilingualText,
    practiceAreasTitle: { vi: "Lĩnh vực chuyên sâu", zh: "核心业务领域" } as BilingualText,
    bioTitle: { vi: "Tiểu sử nghề nghiệp", zh: "执业背景与简介" } as BilingualText,
    languagesTitle: { vi: "Ngôn ngữ làm việc", zh: "工作语言" } as BilingualText,
    officeTitle: { vi: "Văn phòng làm việc", zh: "执业机构与地点" } as BilingualText,
  },
} as const;
