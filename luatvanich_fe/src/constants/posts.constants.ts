import type { BilingualText } from "./site.constants";

export const POSTS_PAGE = {
  hero: {
    hanziChar: "文",
    eyebrowHanzi: "观点",
    eyebrowLabel: { vi: "Cẩm nang pháp lý", zh: "实务法评" } as BilingualText,
    breadcrumbHome: { vi: "Trang chủ", zh: "首页" } as BilingualText,
    breadcrumbHandbook: { vi: "Cẩm nang", zh: "法务指南" } as BilingualText,
    breadcrumbCurrent: { vi: "Tiêu điểm luật", zh: "法律焦点" } as BilingualText,
    titlePrefix: { vi: "Tiêu điểm ", zh: "法律 " } as BilingualText,
    titleHighlight: { vi: "luật", zh: "实务精要与判例洞察" } as BilingualText,
    description: {
      vi: "Phân tích ngắn gọn về hợp đồng, đầu tư, thu hồi nợ và tranh chấp thương mại có yếu tố Trung Quốc.",
      zh: "聚焦涉华合同审裁、外商投资准入、跨境债务追收与商事纠纷解决的实务分析与实操指南。",
    } as BilingualText,
    searchPlaceholder: {
      vi: "Tìm bài viết, ví dụ: đặt cọc, FDI, VIAC…",
      zh: "搜索文章，例如：定金、FDI、仲裁…",
    } as BilingualText,
    searchButton: { vi: "Tìm", zh: "搜索" } as BilingualText,
  },
  directory: {
    allFilter: { vi: "Tất cả", zh: "全部" } as BilingualText,
    featuredBadgePrefix: { vi: "Nổi bật · ", zh: "精选 · " } as BilingualText,
    readArticle: { vi: "Đọc bài viết", zh: "阅读文章" } as BilingualText,
    readingTimeSuffix: { vi: "phút đọc", zh: "分钟阅读" } as BilingualText,
    emptyTitle: { vi: "Không tìm thấy bài viết phù hợp", zh: "未找到相关文章" } as BilingualText,
    emptyFilterDesc: {
      vi: "Không có bài viết nào phù hợp với bộ lọc chuyên mục hoặc từ khóa tìm kiếm của bạn. Vui lòng thử lại.",
      zh: "没有符合您搜索关键词或所选专栏的文章。请尝试重置筛选或使用其他关键词。",
    } as BilingualText,
    emptyAllDesc: {
      vi: "Kho bài viết cẩm nang pháp lý đang được cập nhật.",
      zh: "文章库正在更新编撰中，敬请期待。",
    } as BilingualText,
    resetFilterBtn: { vi: "Xóa tất cả bộ lọc", zh: "清除筛选条件" } as BilingualText,
  },
  detail: {
    backToDirectory: { vi: "Danh mục bài viết", zh: "文章列表" } as BilingualText,
    tocTitle: { vi: "Mục lục nội dung", zh: "本文目录" } as BilingualText,
    shareTitle: { vi: "Chia sẻ bài viết", zh: "分享本文" } as BilingualText,
    copyLink: { vi: "Sao chép liên kết", zh: "复制链接" } as BilingualText,
    copySuccess: { vi: "Đã sao chép liên kết bài viết", zh: "已复制文章链接" } as BilingualText,
    copyError: { vi: "Không sao chép được, hãy copy thủ công", zh: "无法复制，请手动复制" } as BilingualText,
    disclaimer: {
      vi: "Tuyên bố miễn trừ trách nhiệm: Bài viết chỉ nhằm mục đích cung cấp thông tin tham khảo chuyên môn và không cấu thành ý kiến tư vấn pháp lý chính thức cho bất kỳ trường hợp cụ thể nào.",
      zh: "免责声明：本文仅供法律实务与行业交流参考，不构成对任何具体个案的正式法律意见或承诺。",
    } as BilingualText,
    relatedEyebrow: { vi: "Cùng chuyên mục", zh: "相关解读" } as BilingualText,
    relatedTitle: { vi: "Bài viết liên quan", zh: "推荐阅读" } as BilingualText,
  },
} as const;
