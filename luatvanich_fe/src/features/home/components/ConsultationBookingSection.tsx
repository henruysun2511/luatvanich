"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { EyebrowBadge } from "@/components/ui/eyebrow-badge";
import { useCreatePublicConsultation } from "@/features/consultations";
import { Loader2, Phone, Mail, CheckCircle2 } from "lucide-react";

export function ConsultationBookingSection() {
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    practiceArea: "fdi",
    content: "",
  });
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const createConsultation = useCreatePublicConsultation();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) return;

    try {
      const isWeChat =
        formData.phone.toLowerCase().startsWith("wx_") ||
        formData.phone.startsWith("+") ||
        /[a-zA-Z]/.test(formData.phone);

      const res = await createConsultation.mutateAsync({
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        contactChannel: isWeChat ? "wechat" : "phone",
        contactChannelId: formData.phone.trim(),
        title: `Yêu cầu tư vấn: ${formData.practiceArea.toUpperCase()}`,
        content: formData.content.trim() || (isZh ? "客户通过网站Section 06提交了咨询预约。" : "Khách hàng để lại thông tin yêu cầu tư vấn pháp lý từ Section 06 trên Trang chủ."),
        languageCode: isZh ? "zh" : "vi",
        consent: true,
      });

      setSuccessMessage(
        res?.message ||
          (isZh
            ? "已成功接收您的咨询预约。万益中越资深律师将在24工作小时内直接与您联系！"
            : "Đã tiếp nhận yêu cầu thành công! Luật sư chuyên trách của Vạn Ích sẽ trực tiếp liên hệ lại trong vòng 24 giờ làm việc.")
      );

      setFormData({
        fullName: "",
        phone: "",
        practiceArea: "fdi",
        content: "",
      });
    } catch {
      // Error is handled by react-query onError toast
    }
  };

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-[#071530] to-[#102a58] text-white scroll-mt-20" id="lienhe">
      <div
        className="absolute -left-10 -bottom-36 font-hanzi font-bold text-[500px] text-transparent pointer-events-none select-none"
        style={{ WebkitTextStroke: "1px rgba(194, 154, 69, 0.2)" }}
        aria-hidden="true"
      >
        律
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <EyebrowBadge hz="06" text={isZh ? "联系万益" : "Liên hệ"} variant="gold" />
          
          <h2 className="font-royal text-4xl sm:text-5xl font-bold leading-tight my-4">
            {isZh ? (
              <>
                与中越资深 <i className="not-italic text-[#f0d28a]">涉外律师</i> 直接沟通
              </>
            ) : (
              <>
                Nói chuyện với <i className="not-italic text-[#f0d28a]">luật sư</i> bằng tiếng Việt hoặc 中文
              </>
            )}
          </h2>

          {/* Hotline chính thức */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3">
              <span className="w-[80px] inline-flex items-center justify-center gap-1 font-sans text-xs font-bold text-[#c29a45] py-0.5 border border-[#c29a45]/60 shrink-0">
                <Phone className="size-3" />
                <span>{isZh ? "热线" : "HOTLINE"}</span>
              </span>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <a
                  href="tel:+84338875783"
                  className="font-royal font-bold text-2xl sm:text-3xl text-[#f0d28a] hover:underline tracking-wide"
                >
                  033 8875783
                </a>
                <span className="text-xs text-[#9bb0d1] font-sans">
                  {isZh ? "（越南热线 · 037 504 2370）" : "(Hotline VN · 037 504 2370)"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-[80px] inline-flex items-center justify-center font-hanzi text-xs font-bold text-[#c29a45] py-0.5 border border-[#c29a45]/60 shrink-0">
                微信/TEL
              </span>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <a
                  href="tel:+8615277020681"
                  className="font-royal font-bold text-2xl sm:text-3xl text-white hover:text-[#f0d28a] hover:underline tracking-wide"
                >
                  +86 152 7702 0681
                </a>
                <span className="text-xs text-[#9bb0d1] font-sans">
                  {isZh ? "（蒋女贞 律师 · 涉外业务总协调）" : "(LS. Tưởng Nữ Trinh · Điều phối quốc tế)"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#b6c0d6] mb-8">
            <Mail className="size-4 text-[#c29a45] shrink-0" />
            <span>vanichglobal@gmail.com &bull; {isZh ? "全天候24/7响应" : "Hỗ trợ 24/7"}</span>
          </div>

          {/* Mạng lưới 4 Trụ sở trọng điểm của Vạn Ích */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#a3171e]">
            <div className="space-y-1">
              <b className="block font-royal text-lg text-white">
                {isZh ? "河内办事处" : "Hà Nội"}
              </b>
              <span className="text-xs text-[#b6c0d6]">
                {isZh ? "越南核心分支机构" : "Văn phòng chính tại VN"} &bull;{" "}
                <em className="not-italic text-[#f0d28a] font-hanzi">河内</em>
              </span>
            </div>
            
            <div className="space-y-1">
              <b className="block font-royal text-lg text-white">
                {isZh ? "崇左分所" : "Sùng Tả"}
              </b>
              <span className="text-xs text-[#b6c0d6]">
                {isZh ? "中越友谊关沿边口岸" : "Cửa khẩu Hữu Nghị Quan"} &bull;{" "}
                <em className="not-italic text-[#f0d28a] font-hanzi">崇左</em>
              </span>
            </div>

            <div className="space-y-1 pt-3 border-t border-white/10 sm:border-t-0">
              <b className="block font-royal text-lg text-white">
                {isZh ? "广西南宁" : "Nam Ninh"}
              </b>
              <span className="text-xs text-[#b6c0d6]">
                {isZh ? "中国总部·九洲国际" : "Tổng sở Cửu Châu Quốc Tế"} &bull;{" "}
                <em className="not-italic text-[#f0d28a] font-hanzi">南宁</em>
              </span>
            </div>

            <div className="space-y-1 pt-3 border-t border-white/10 sm:border-t-0">
              <b className="block font-royal text-lg text-white">
                {isZh ? "胡志明市" : "TP. Hồ Chí Minh"}
              </b>
              <span className="text-xs text-[#b6c0d6]">
                {isZh ? "南部商业辐射中心" : "Thị trường kinh tế phía Nam"} &bull;{" "}
                <em className="not-italic text-[#f0d28a] font-hanzi">胡志明市</em>
              </span>
            </div>
          </div>
        </div>

        {/* Form Đặt lịch tư vấn với 4 góc họa tiết vàng (corner-accents) */}
        <div className="corner-accents bg-gradient-to-br from-white/[0.09] to-white/[0.02] border border-[#c29a45]/45 p-8 sm:p-12 backdrop-blur-md">
          <form onSubmit={handleContactSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] font-semibold text-[#f0d28a] uppercase tracking-wider mb-1">
                {isZh ? "姓名 / 企业名称 *" : "Họ tên / Tên Doanh nghiệp *"}
              </label>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder={isZh ? "例如：张先生 / 某某实业有限公司..." : "Ví dụ: Nguyễn Văn A / Công ty TNHH..."}
                className="w-full bg-transparent border-0 border-b border-white/35 text-white p-2.5 text-sm outline-none focus:border-[#f0d28a] placeholder:text-[#7f8aa6]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#f0d28a] uppercase tracking-wider mb-1">
                {isZh ? "联系电话或微信号 (WeChat ID) *" : "Số điện thoại hoặc WeChat ID *"}
              </label>
              <input
                type="text"
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                placeholder={isZh ? "请输入手机号或微信号码" : "Nhập số điện thoại hoặc tài khoản WeChat"}
                className="w-full bg-transparent border-0 border-b border-white/35 text-white p-2.5 text-sm outline-none focus:border-[#f0d28a] placeholder:text-[#7f8aa6]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#f0d28a] uppercase tracking-wider mb-1">
                {isZh ? "关注业务领域" : "Lĩnh vực quan tâm"}
              </label>
              <select
                name="practiceArea"
                value={formData.practiceArea}
                onChange={handleInputChange}
                className="w-full bg-transparent border-0 border-b border-white/35 text-white p-2.5 text-sm outline-none focus:border-[#f0d28a] cursor-pointer [&_option]:text-black"
              >
                <option value="fdi">{isZh ? "外商直接投资 (FDI) 与项目准入" : "Đầu tư nước ngoài (FDI)"}</option>
                <option value="contract">{isZh ? "中越双语商事合同起草与审查" : "Hợp đồng song ngữ"}</option>
                <option value="litigation">{isZh ? "商事仲裁与涉外争议诉讼" : "Tranh tụng & Trọng tài"}</option>
                <option value="ma">{isZh ? "企业并购重组 (M&A) 与法律尽调" : "Mua bán & Sáp nhập (M&A)"}</option>
                <option value="tax_compliance">{isZh ? "跨境税务筹划、劳工与资金合规" : "Thuế, Lao động & Chuyển vốn"}</option>
                <option value="other">{isZh ? "其他涉外法律业务" : "Tư vấn vấn đề khác"}</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#f0d28a] uppercase tracking-wider mb-1">
                {isZh ? "案件或咨询简述" : "Nội dung sơ bộ"}
              </label>
              <textarea
                name="content"
                rows={3}
                value={formData.content}
                onChange={handleInputChange}
                placeholder={isZh ? "请简要说明案情或需要法律支持的事项..." : "Mô tả tóm tắt tình huống pháp lý hoặc câu hỏi cần giải đáp..."}
                className="w-full bg-transparent border-0 border-b border-white/35 text-white p-2.5 text-sm outline-none focus:border-[#f0d28a] placeholder:text-[#7f8aa6] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={createConsultation.isPending}
              className="btn-royal w-full justify-center mt-4 disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {createConsultation.isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>{isZh ? "正在提交预约..." : "Đang gửi yêu cầu tư vấn..."}</span>
                </>
              ) : (
                <span>{isZh ? "提交咨询预约 →" : "Gửi yêu cầu tư vấn →"}</span>
              )}
            </button>

            {successMessage && (
              <div className="p-3.5 bg-[#f0d28a]/15 border border-[#f0d28a]/40 text-[#f0d28a] text-xs leading-relaxed rounded mt-3 flex items-start gap-2 animate-in fade-in">
                <CheckCircle2 className="size-4 shrink-0 text-[#f0d28a] mt-0.5" />
                <div>
                  <strong>{isZh ? "提交成功！" : "Đã tiếp nhận yêu cầu thành công."}</strong> {successMessage}
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
