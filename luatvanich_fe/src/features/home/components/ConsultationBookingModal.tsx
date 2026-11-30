"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useCreatePublicConsultation } from "@/features/consultations";
import { Loader2, CheckCircle2, ShieldCheck, PhoneCall, Send } from "lucide-react";

interface ConsultationBookingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang?: string;
}

export function ConsultationBookingModal({
  open,
  onOpenChange,
  lang = "vi",
}: ConsultationBookingModalProps) {
  const isZh = lang === "zh-CN" || lang === "zh";

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) return;

    try {
      const isWeChat =
        formData.phone.toLowerCase().startsWith("wx_") ||
        formData.phone.startsWith("+86") ||
        /[a-zA-Z]/.test(formData.phone);

      const res = await createConsultation.mutateAsync({
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || undefined,
        contactChannel: isWeChat ? "wechat" : "phone",
        contactChannelId: formData.phone.trim(),
        title: `Yêu cầu tư vấn: ${formData.practiceArea.toUpperCase()}`,
        content:
          formData.content.trim() ||
          (isZh
            ? "客户通过网站目录版提交了在线预约咨询。"
            : "Khách hàng gửi yêu cầu tư vấn trực tuyến từ giao diện Catalogue trên website."),
        languageCode: isZh ? "zh" : "vi",
        consent: true,
      });

      setSuccessMessage(
        res?.message ||
          (isZh
            ? "已成功接收您的咨询预约。万益中越资深双语律师将在24小时内直接与您联系！"
            : "Đã tiếp nhận yêu cầu thành công! Luật sư chuyên trách song ngữ của Vạn Ích sẽ trực tiếp liên hệ lại trong vòng 24 giờ làm việc.")
      );

      setFormData({
        fullName: "",
        phone: "",
        email: "",
        practiceArea: "fdi",
        content: "",
      });
    } catch {
      // Error handled by query hook
    }
  };

  const handleClose = (nextOpen: boolean) => {
    if (!nextOpen) {
      setSuccessMessage(null);
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg bg-vanich-paper border border-vanich-gold/40 text-vanich-ink p-6 sm:p-8">
        <DialogHeader className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="font-hanzi font-bold text-xs text-vanich-red tracking-[2px] uppercase">
              {isZh ? "广西万益律师事务所 · 涉外预约" : "VẠN ÍCH · LIÊN HỆ TƯ VẤN"}
            </span>
          </div>
          <DialogTitle className="font-royal text-2xl sm:text-3xl font-bold text-vanich-navy tracking-wide">
            {isZh ? "预约中越双语律师咨询" : "Đặt lịch tư vấn với Luật sư"}
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-vanich-mute leading-relaxed">
            {isZh
              ? "请填写您的联系信息，万益资深涉外律师将严格保密并尽快为您提供专业法律建议。"
              : "Vui lòng để lại thông tin, Luật sư phụ trách của Vạn Ích sẽ bảo mật tuyệt đối và liên hệ lại với bạn trong thời gian sớm nhất."}
          </DialogDescription>
        </DialogHeader>

        {successMessage ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="size-8" />
            </div>
            <h3 className="font-royal text-xl font-bold text-vanich-navy">
              {isZh ? "预约已成功提交" : "Gửi yêu cầu thành công"}
            </h3>
            <p className="text-sm text-vanich-mute max-w-sm mx-auto leading-relaxed">
              {successMessage}
            </p>
            <button
              type="button"
              onClick={() => handleClose(false)}
              className="mt-4 px-6 py-2.5 bg-vanich-navy text-white text-xs font-semibold tracking-wider uppercase hover:bg-vanich-navy-light transition-colors"
            >
              {isZh ? "关闭窗口" : "Đóng cửa sổ"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-vanich-navy mb-1">
                  {isZh ? "您的姓名" : "Họ và tên"}{" "}
                  <span className="text-vanich-red">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder={isZh ? "例：李总 / 张经理" : "VD: Nguyễn Văn A"}
                  className="w-full px-3.5 py-2.5 bg-white border border-vanich-line text-sm text-vanich-ink placeholder:text-stone-400 focus:outline-none focus:border-vanich-gold transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-vanich-navy mb-1">
                  {isZh ? "电话 / 微信" : "Số điện thoại / Zalo / WeChat"}{" "}
                  <span className="text-vanich-red">*</span>
                </label>
                <input
                  type="text"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder={isZh ? "例：+86 138... / 微信号" : "VD: 0912 345 678"}
                  className="w-full px-3.5 py-2.5 bg-white border border-vanich-line text-sm text-vanich-ink placeholder:text-stone-400 focus:outline-none focus:border-vanich-gold transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-vanich-navy mb-1">
                  Email ({isZh ? "选填" : "Không bắt buộc"})
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="contact@company.com"
                  className="w-full px-3.5 py-2.5 bg-white border border-vanich-line text-sm text-vanich-ink placeholder:text-stone-400 focus:outline-none focus:border-vanich-gold transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-vanich-navy mb-1">
                  {isZh ? "咨询领域" : "Lĩnh vực cần tư vấn"}
                </label>
                <select
                  name="practiceArea"
                  value={formData.practiceArea}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 bg-white border border-vanich-line text-sm text-vanich-ink focus:outline-none focus:border-vanich-gold transition-colors"
                >
                  <option value="fdi">
                    {isZh ? "外商直接投资 (FDI)" : "Đầu tư nước ngoài (FDI)"}
                  </option>
                  <option value="ma">
                    {isZh ? "并购重组 (M&A)" : "Mua bán & Sáp nhập (M&A)"}
                  </option>
                  <option value="contract">
                    {isZh ? "双语合同审查" : "Hợp đồng song ngữ Việt – Trung"}
                  </option>
                  <option value="dispute">
                    {isZh ? "诉讼与仲裁 (VIAC)" : "Tranh tụng & Trọng tài"}
                  </option>
                  <option value="compliance">
                    {isZh ? "企业法律顾问与合规" : "Cố vấn doanh nghiệp & Tuân thủ"}
                  </option>
                  <option value="other">
                    {isZh ? "其他涉外法务需求" : "Lĩnh vực pháp lý khác"}
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-vanich-navy mb-1">
                {isZh ? "案件简述 / 咨询内容" : "Nội dung cần tư vấn sơ bộ"}
              </label>
              <textarea
                name="content"
                rows={3}
                value={formData.content}
                onChange={handleInputChange}
                placeholder={
                  isZh
                    ? "请简要阐述您遇到的法律问题、项目背景或预期目标..."
                    : "Mô tả ngắn gọn về tình huống pháp lý hoặc câu hỏi của bạn..."
                }
                className="w-full px-3.5 py-2 bg-white border border-vanich-line text-sm text-vanich-ink placeholder:text-stone-400 focus:outline-none focus:border-vanich-gold transition-colors resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-xs text-vanich-mute">
                <ShieldCheck className="size-4 text-vanich-gold shrink-0" />
                <span>{isZh ? "信息严格保密" : "Bảo mật thông tin tuyệt đối"}</span>
              </div>

              <button
                type="submit"
                disabled={createConsultation.isPending}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white font-sans font-semibold text-xs tracking-wider uppercase px-6 py-3 shadow-[0_4px_14px_rgba(163,23,30,0.3)] hover:shadow-lg transition-all disabled:opacity-50"
              >
                {createConsultation.isPending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <span>{isZh ? "正在提交..." : "Đang gửi..."}</span>
                  </>
                ) : (
                  <>
                    <Send className="size-3.5" />
                    <span>{isZh ? "确认提交预约" : "Gửi yêu cầu tư vấn"}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
