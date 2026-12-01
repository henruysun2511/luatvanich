import type { BilingualText } from "./site.constants";

export const SERVICES_PAGE = {
  hero: {
    hanziChar: "服",
    eyebrowHanzi: "服务",
    breadcrumbHome: { vi: "Trang chủ", zh: "首页" } as BilingualText,
    breadcrumbCurrent: { vi: "Dịch vụ pháp lý", zh: "法律服务" } as BilingualText,
    titlePrefix: { vi: "Tám mảng tư vấn cho ", zh: "跨国法务服务 " } as BilingualText,
    titleHighlight: { vi: "doanh nghiệp Việt – Trung", zh: "中越企业全方位解决方案" } as BilingualText,
    description: {
      vi: "Mỗi dịch vụ có luật sư phụ trách riêng, quy trình rõ ràng và báo phí bằng văn bản trước khi nhận vụ việc.",
      zh: "每个服务板块均有专职律师负责，流程清晰规范，接案前以书面形式明确报价方案。",
    } as BilingualText,
  },
  directory: {
    allFilter: { vi: "Tất cả", zh: "全部" } as BilingualText,
    viewList: { vi: "Danh sách", zh: "列表" } as BilingualText,
    viewGrid: { vi: "Lưới", zh: "网格" } as BilingualText,
    durationLabel: { vi: "Thời gian", zh: "服务周期" } as BilingualText,
    learnMore: { vi: "Xem chi tiết →", zh: "了解更多 →" } as BilingualText,
    emptyTitle: { vi: "Không tìm thấy dịch vụ phù hợp", zh: "暂无相关法律服务" } as BilingualText,
    emptyFilterDesc: {
      vi: "Lĩnh vực này hiện chưa có dịch vụ công khai. Quý khách vui lòng chọn lĩnh vực khác hoặc liên hệ để được luật sư tư vấn trực tiếp.",
      zh: "当前领域暂无可公开展示的服务项目。请切换其他领域或直接联系我们获取定制方案。",
    } as BilingualText,
    emptyAllDesc: {
      vi: "Hiện chưa có danh mục dịch vụ pháp lý công khai. Quý khách vui lòng liên hệ trực tiếp với Vạn Ích.",
      zh: "目前暂无可用的公开服务内容。请稍后再试或直接联系我们。",
    } as BilingualText,
    resetFilterBtn: { vi: "Xem tất cả dịch vụ", zh: "查看全部服务" } as BilingualText,
    contactBtn: { vi: "Liên hệ luật sư", zh: "联系万益律师" } as BilingualText,
  },
  detail: {
    backToDirectory: { vi: "Quay lại danh mục dịch vụ", zh: "返回服务目录" } as BilingualText,
    billingLabels: {
      fixed: { vi: "Trọn gói", zh: "一口价" },
      hourly: { vi: "Theo giờ", zh: "按小时" },
      contingency: { vi: "Theo kết quả", zh: "按成果" },
      by_contract: { vi: "Theo hợp đồng", zh: "按合同" },
    } as Record<string, BilingualText>,
    sections: {
      scopeEyebrow: { vi: "Phạm vi công việc", zh: "服务范围" } as BilingualText,
      scopeTitle: { vi: "Luật sư sẽ làm gì cho bạn", zh: "我们将为您做些什么" } as BilingualText,
      processEyebrow: { vi: "Quy trình làm việc", zh: "办案流程" } as BilingualText,
      processTitle: { vi: "Bốn bước giải quyết", zh: "标准化四步办案" } as BilingualText,
      whenNeededEyebrow: { vi: "Tình huống áp dụng", zh: "适用场景" } as BilingualText,
      whenNeededTitle: { vi: "Bạn cần dịch vụ này khi", zh: "在以下场景您需要本项服务" } as BilingualText,
      comparisonEyebrow: { vi: "Đối chiếu điều khoản", zh: "双语条款对账" } as BilingualText,
      comparisonTitle: { vi: "Rủi ro lệch ngữ nghĩa", zh: "中越双语法务风险警示" } as BilingualText,
      pricingEyebrow: { vi: "Chi phí & Gói dịch vụ", zh: "收费标准与套餐" } as BilingualText,
      pricingTitle: { vi: "Báo phí minh bạch", zh: "费用公开透明 · 签约前明确" } as BilingualText,
      faqEyebrow: { vi: "Hỏi đáp pháp lý", zh: "常见咨询" } as BilingualText,
      faqTitle: { vi: "Câu hỏi thường gặp", zh: "关于本服务的热点问答" } as BilingualText,
      relatedEyebrow: { vi: "Dịch vụ liên quan", zh: "相关服务" } as BilingualText,
      relatedTitle: { vi: "Có thể bạn cũng cần", zh: "您可能也需要" } as BilingualText,
    },
    cta: {
      eyebrow: { vi: "Liên hệ luật sư", zh: "委托律师" } as BilingualText,
      titlePrefix: { vi: "Nói chuyện với ", zh: "用越南语或 " } as BilingualText,
      titleHighlight: { vi: "luật sư", zh: "中文" } as BilingualText,
      titleSuffix: { vi: " bằng tiếng Việt hoặc 中文", zh: " 与律师沟通" } as BilingualText,
      subTitle: {
        vi: "Phản hồi trong 24 giờ làm việc · Báo phí trước khi nhận vụ việc",
        zh: "工作日24小时内回复 · 接案前先报价",
      } as BilingualText,
      callAction: { vi: "Gọi 033 8875783", zh: "致电 033 8875783" } as BilingualText,
      emailAction: { vi: "Gửi email", zh: "发送邮件" } as BilingualText,
    },
    placeholderSteps: [
      { hanzi: "受", timeline: { vi: "Ngày 1", zh: "第1天" }, title: { vi: "Tiếp nhận", zh: "案件受理" }, desc: { vi: "Tiếp nhận hồ sơ và tài liệu ban đầu từ khách hàng.", zh: "接收客户初始材料并进行形式审查。" } },
      { hanzi: "研", timeline: { vi: "Ngày 2 – 4", zh: "第2–4天" }, title: { vi: "Phân tích", zh: "案情研判" }, desc: { vi: "Rà soát căn cứ pháp luật Việt Nam và chuẩn mực liên quan.", zh: "结合越南最新法律法规与行业判例进行深度研判。" } },
      { hanzi: "策", timeline: { vi: "Ngày 5 – 6", zh: "第5–6天" }, title: { vi: "Đề xuất", zh: "出具方案" }, desc: { vi: "Soạn thảo ý kiến tư vấn và phương án xử lý tối ưu.", zh: "拟定法律意见书及最优商事应对策略方案。" } },
      { hanzi: "交", timeline: { vi: "Ngày 7", zh: "第7天" }, title: { vi: "Bàn giao", zh: "交付交底" }, desc: { vi: "Bàn giao kết quả và hỗ trợ triển khai thực tế.", zh: "正式交付书面成果并与客户团队进行面谈交底。" } },
    ],
  },
} as const;
