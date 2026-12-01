"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  Building,
  CheckCircle2,
  Loader2,
  Building2,
  Video,
  ShieldCheck,
  Briefcase,
} from "lucide-react";
import { useCreatePublicConsultation } from "@/features/consultations";
import type { LawyerPublicItem } from "../../types/lawyers.types";

export interface LawyerBookingDialogProps {
  isOpen: boolean;
  onClose: () => void;
  lawyer?: LawyerPublicItem | null;
  lang: string;
}

export function LawyerBookingDialog({
  isOpen,
  onClose,
  lawyer,
  lang,
}: LawyerBookingDialogProps) {
  const isZh = lang === "zh-CN" || lang === "zh";

  // Tab hình thức tư vấn: 'office' | 'online'
  const [consultMethod, setConsultMethod] = useState<"office" | "online">("office");

  // Ngày & Khung giờ được chọn
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [selectedTime, setSelectedTime] = useState<string>("09:00");

  // Form thông tin khách hàng
  const [clientForm, setClientForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    companyName: "",
    content: "",
  });

  const [bookingSubmitted, setBookingSubmitted] = useState<boolean>(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  const createConsultation = useCreatePublicConsultation();

  // Tạo danh sách 5 ngày làm việc tiếp theo (bỏ qua T7, CN)
  const [availableDays, setAvailableDays] = useState<
    { date: number; month: number; year: string; dayName: string; fullDateStr: string }[]
  >([]);

  useEffect(() => {
    const dayNamesVi = ["CN", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
    const dayNamesZh = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
    const days: { date: number; month: number; year: string; dayName: string; fullDateStr: string }[] = [];
    const now = new Date();

    for (let i = 0; days.length < 5; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) {
        days.push({
          date: d.getDate(),
          month: d.getMonth() + 1,
          year: String(d.getFullYear()),
          dayName: isZh ? dayNamesZh[d.getDay()] : dayNamesVi[d.getDay()],
          fullDateStr: `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`,
        });
      }
    }
    setAvailableDays(days);
  }, [isZh]);

  // Reset form khi đóng hoặc mở với luật sư mới
  useEffect(() => {
    if (isOpen) {
      setBookingSubmitted(false);
      setBookingError(null);
    }
  }, [isOpen, lawyer]);

  const timeSlots = ["09:00", "10:30", "14:00", "15:30", "16:30", "17:00"];

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientForm.fullName.trim() || !clientForm.phone.trim()) return;

    const chosenDay = availableDays[selectedDayIndex];
    const methodStr =
      consultMethod === "office"
        ? isZh
          ? "律所现场面谈 (河内)"
          : "Trực tiếp tại văn phòng Hà Nội"
        : isZh
        ? "线上视频 / 电话"
        : "Trực tuyến qua Video Call / Điện thoại";

    const timeStr = chosenDay
      ? `${chosenDay.dayName} ngày ${chosenDay.fullDateStr} lúc ${selectedTime} (${methodStr})`
      : `${selectedTime} (${methodStr})`;

    const lawyerName = lawyer?.fullName || (isZh ? "万益主办律师" : "Luật sư Vạn Ích");

    try {
      setBookingError(null);
      const isWeChat =
        clientForm.phone.toLowerCase().startsWith("wx_") ||
        clientForm.phone.startsWith("+86") ||
        /[a-zA-Z]/.test(clientForm.phone);

      await createConsultation.mutateAsync({
        fullName: clientForm.fullName.trim(),
        phone: clientForm.phone.trim(),
        email: clientForm.email.trim() || undefined,
        companyName: clientForm.companyName.trim() || undefined,
        contactChannel: isWeChat ? "wechat" : "phone",
        contactChannelId: clientForm.phone.trim(),
        lawyerId: lawyer?.id || undefined,
        preferredContactTime: timeStr,
        title: isZh
          ? `预约咨询：${lawyerName} · ${timeStr}`
          : `Đặt lịch hẹn với ${lawyerName} (${timeStr})`,
        content:
          clientForm.content.trim() ||
          (isZh
            ? `客户在网站预约：${timeStr}。咨询方式：${methodStr}。`
            : `Khách hàng đặt lịch làm việc với ${lawyerName} vào khung giờ: ${timeStr}. Hình thức: ${methodStr}.`),
        languageCode: isZh ? "zh" : "vi",
        consent: true,
      });

      setBookingSubmitted(true);
    } catch (err: any) {
      console.error("Booking submission error:", err);
      setBookingError(
        isZh
          ? "提交预约申请失败，请稍后重试或直接致电热线：033 887 5783。"
          : "Không thể gửi yêu cầu đặt lịch. Vui lòng thử lại hoặc liên hệ Hotline: 033 887 5783."
      );
    }
  };

  const handleClose = () => {
    onClose();
    // Delay reset state để animation đóng dialog mượt mà
    setTimeout(() => {
      setBookingSubmitted(false);
      setBookingError(null);
    }, 250);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="max-w-xl max-h-[92vh] overflow-y-auto bg-white border border-vanich-line-soft p-6 sm:p-8 shadow-2xl rounded-none">
        <DialogHeader className="border-b border-vanich-line-soft pb-4">
          <DialogTitle className="font-serif font-bold text-xl sm:text-2xl text-[#0f1b33] flex items-center gap-2">
            <Calendar className="w-5 h-5 text-vanich-red shrink-0" />
            <span>
              {lawyer
                ? isZh
                  ? `预约面谈 · ${lawyer.fullName} 律师`
                  : `Đặt lịch hẹn · Luật sư ${lawyer.fullName}`
                : isZh
                ? "预约专业律师法律咨询"
                : "Đặt lịch tư vấn với Luật sư Vạn Ích"}
            </span>
          </DialogTitle>
          <DialogDescription className="font-serif text-xs sm:text-sm text-vanich-mute-mid mt-1">
            {lawyer
              ? isZh
                ? `您正在向 ${lawyer.fullName} 律师预约专项咨询。我们将在15分钟内致电确认。`
                : `Quý khách đang đăng ký lịch làm việc trực tiếp với Luật sư ${lawyer.fullName}. Phản hồi trong 15 phút.`
              : isZh
              ? "简要描述您的法律需求，万益秘书处将为您安排专业对口的资深主办律师。"
              : "Mô tả ngắn gọn vụ việc, Vạn Ích sẽ sắp xếp luật sư am hiểu sâu nhất phụ trách và liên hệ xác nhận."}
          </DialogDescription>
        </DialogHeader>

        {/* Thẻ tóm tắt thông tin Luật sư (nếu có chỉ định) */}
        {lawyer && (
          <div className="bg-[#fbf3dc]/70 border border-vanich-red-rust/30 p-3 sm:p-4 my-2 flex items-center gap-3.5">
            <div className="w-14 h-16 sm:w-16 sm:h-20 shrink-0 border border-vanich-red-rust p-0.5 bg-white shadow-sm overflow-hidden relative">
              {lawyer.avatarUrl ? (
                <img
                  src={lawyer.avatarUrl}
                  alt={lawyer.fullName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-vanich-navy text-vanich-gold flex items-center justify-center font-chinese font-bold text-lg">
                  {lawyer.fullName[0] || "律"}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0 font-serif">
              <div className="flex items-baseline gap-2">
                <b className="text-sm sm:text-base font-bold text-vanich-navy truncate">
                  {lawyer.fullName}
                </b>
                {lawyer.latinName && lawyer.latinName !== lawyer.fullName && (
                  <span className="font-chinese text-xs text-vanich-red-rust tracking-wider">
                    {lawyer.latinName}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#5a3a22] font-semibold truncate my-0.5">
                {lawyer.title}
                {lawyer.academicTitle ? ` · ${lawyer.academicTitle}` : ""}
              </p>
              <div className="text-[11px] text-vanich-mute-mid truncate">
                {lawyer.officeName ? `📍 ${lawyer.officeName}` : "Hãng luật Vạn Ích (Hà Nội)"}
                {lawyer.primaryArea ? ` · ${lawyer.primaryArea}` : ""}
              </div>
            </div>
          </div>
        )}

        {/* Giao diện kết quả Đặt lịch thành công */}
        {bookingSubmitted ? (
          <div className="py-6 text-center space-y-4 font-serif">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border-2 border-emerald-200">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="font-serif font-bold text-2xl text-vanich-navy">
              {isZh ? "预约申请已提交成功！" : "Đặt lịch hẹn thành công!"}
            </h4>
            <div className="bg-vanich-paper-warm border border-vanich-line-soft p-4 max-w-md mx-auto text-left text-xs space-y-2">
              <div className="flex justify-between border-b border-vanich-line-soft pb-1.5">
                <span className="text-vanich-mute-mid">{isZh ? "指定律师" : "Luật sư phụ trách"}:</span>
                <b className="text-vanich-navy">{lawyer?.fullName || "Vạn Ích chỉ định chuyên gia"}</b>
              </div>
              <div className="flex justify-between border-b border-vanich-line-soft pb-1.5">
                <span className="text-vanich-mute-mid">{isZh ? "预约时间" : "Thời gian hẹn"}:</span>
                <b className="text-vanich-red">
                  {availableDays[selectedDayIndex]?.fullDateStr} · {selectedTime}
                </b>
              </div>
              <div className="flex justify-between">
                <span className="text-vanich-mute-mid">{isZh ? "咨询形式" : "Hình thức"}:</span>
                <b className="text-vanich-navy">
                  {consultMethod === "office"
                    ? isZh
                      ? "律所现场面谈 (河内)"
                      : "Trực tiếp tại văn phòng"
                    : isZh
                    ? "线上视频 / 电话"
                    : "Trực tuyến qua Video Call"}
                </b>
              </div>
            </div>
            <p className="text-xs text-vanich-mute-mid font-serif max-w-md mx-auto leading-relaxed">
              {isZh
                ? `信息已即时转交至万益秘书处。我们将在15分钟内通过电话/微信（${clientForm.phone}）与您核准并发送确认函。`
                : `Yêu cầu của bạn đã được chuyển tới Ban thư ký Hãng luật Vạn Ích. Chúng tôi sẽ gọi điện tới số ${clientForm.phone} trong vòng 15 phút để xác nhận.`}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-8 py-3 bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white text-xs font-semibold uppercase tracking-wider shadow-md hover:brightness-110 transition-all cursor-pointer"
              >
                {isZh ? "确定并完成" : "Hoàn tất"}
              </button>
            </div>
          </div>
        ) : (
          /* Form điền thông tin đặt lịch */
          <form onSubmit={handleBookingSubmit} className="space-y-4 font-serif mt-2">
            {bookingError && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3">
                {bookingError}
              </div>
            )}

            {/* Chọn hình thức tư vấn */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-vanich-navy mb-1.5">
                {isZh ? "1. 选择咨询方式 *" : "1. Chọn hình thức tư vấn *"}
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setConsultMethod("office")}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 border text-xs font-semibold transition-all cursor-pointer ${
                    consultMethod === "office"
                      ? "border-vanich-red bg-vanich-red/5 text-vanich-red shadow-sm"
                      : "border-vanich-line-soft bg-white text-vanich-mute-mid hover:bg-vanich-paper-warm"
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  <span>{isZh ? "律所现场面谈 (河内)" : "Gặp trực tiếp tại Văn phòng"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConsultMethod("online")}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 border text-xs font-semibold transition-all cursor-pointer ${
                    consultMethod === "online"
                      ? "border-vanich-red bg-vanich-red/5 text-vanich-red shadow-sm"
                      : "border-vanich-line-soft bg-white text-vanich-mute-mid hover:bg-vanich-paper-warm"
                  }`}
                >
                  <Video className="w-4 h-4" />
                  <span>{isZh ? "线上远程视频 / 电话" : "Tư vấn Online / Video Call"}</span>
                </button>
              </div>
            </div>

            {/* Chọn ngày & Khung giờ hẹn */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-vanich-navy mb-1.5">
                {isZh ? "2. 选择预约时间 *" : "2. Chọn ngày & khung giờ hẹn *"}
              </label>
              {/* Danh sách ngày làm việc */}
              <div className="grid grid-cols-5 gap-1.5 mb-2">
                {availableDays.map((d, idx) => {
                  const isSelected = selectedDayIndex === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedDayIndex(idx)}
                      className={`flex flex-col items-center justify-center py-2 px-1 border transition-all cursor-pointer ${
                        isSelected
                          ? "border-vanich-red bg-vanich-red text-white shadow-sm"
                          : "border-vanich-line-soft bg-white text-vanich-navy hover:bg-vanich-paper-warm"
                      }`}
                    >
                      <span className="text-[10px] uppercase font-bold tracking-wider">
                        {d.dayName}
                      </span>
                      <b className="text-sm font-bold">
                        {d.date}/{d.month}
                      </b>
                    </button>
                  );
                })}
              </div>

              {/* Các khung giờ */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                {timeSlots.map((slot) => {
                  const isSelected = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`py-1.5 px-2 border text-xs font-semibold text-center transition-all cursor-pointer flex items-center justify-center gap-1 ${
                        isSelected
                          ? "border-vanich-red bg-vanich-red text-white font-bold shadow-sm"
                          : "border-vanich-line-soft bg-white text-vanich-mute-mid hover:border-vanich-red/40 hover:bg-vanich-paper-warm"
                      }`}
                    >
                      <Clock className={`w-3 h-3 ${isSelected ? "text-white" : "text-vanich-red/70"}`} />
                      <span>{slot}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Thông tin liên hệ của khách hàng */}
            <div className="space-y-3 pt-2 border-t border-vanich-line-soft">
              <label className="block text-xs font-bold uppercase tracking-wider text-vanich-navy">
                {isZh ? "3. 填写您的联络信息 *" : "3. Thông tin liên hệ của bạn *"}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Họ tên */}
                <div>
                  <div className="relative">
                    <User className="w-4 h-4 text-vanich-mute-mid absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={clientForm.fullName}
                      onChange={(e) =>
                        setClientForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder={isZh ? "您的姓名 * (例如：张先生)" : "Họ và tên của bạn *"}
                      className="w-full text-xs pl-9 pr-3 py-2.5 border border-vanich-line-soft focus:border-vanich-red focus:outline-none bg-white"
                    />
                  </div>
                </div>

                {/* Số điện thoại / WeChat */}
                <div>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-vanich-mute-mid absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={clientForm.phone}
                      onChange={(e) =>
                        setClientForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder={
                        isZh
                          ? "电话 / 微信号 * (支持 +86 / +84)"
                          : "Số điện thoại / WeChat * (+84 / +86)"
                      }
                      className="w-full text-xs pl-9 pr-3 py-2.5 border border-vanich-line-soft focus:border-vanich-red focus:outline-none bg-white"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Email */}
                <div>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-vanich-mute-mid absolute left-3 top-2.5" />
                    <input
                      type="email"
                      value={clientForm.email}
                      onChange={(e) =>
                        setClientForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder={isZh ? "电子邮箱 (选填)" : "Địa chỉ Email (tùy chọn)"}
                      className="w-full text-xs pl-9 pr-3 py-2.5 border border-vanich-line-soft focus:border-vanich-red focus:outline-none bg-white"
                    />
                  </div>
                </div>

                {/* Tên công ty / Doanh nghiệp */}
                <div>
                  <div className="relative">
                    <Briefcase className="w-4 h-4 text-vanich-mute-mid absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={clientForm.companyName}
                      onChange={(e) =>
                        setClientForm((prev) => ({ ...prev, companyName: e.target.value }))
                      }
                      placeholder={isZh ? "公司/机构名称 (选填)" : "Tên công ty / Doanh nghiệp (tùy chọn)"}
                      className="w-full text-xs pl-9 pr-3 py-2.5 border border-vanich-line-soft focus:border-vanich-red focus:outline-none bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Nội dung yêu cầu */}
              <div>
                <textarea
                  rows={3}
                  required
                  value={clientForm.content}
                  onChange={(e) =>
                    setClientForm((prev) => ({ ...prev, content: e.target.value }))
                  }
                  placeholder={
                    isZh
                      ? "简要描述您需要咨询的法律事项（如跨境投资、合资合规、涉外诉讼纠纷等）..."
                      : "Tóm tắt ngắn gọn vấn đề pháp lý cần tư vấn (đầu tư, hợp đồng kinh tế, tranh chấp, lao động...)..."
                  }
                  className="w-full text-xs p-3 border border-vanich-line-soft focus:border-vanich-red focus:outline-none resize-none bg-white"
                />
              </div>

              {/* Cam kết bảo mật */}
              <div className="flex items-center gap-2 text-[11px] text-vanich-mute-mid">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {isZh
                    ? "万益严格履行律师保密义务，您的咨询内容及联系方式受法律特权保护。"
                    : "Hãng luật Vạn Ích cam kết bảo mật tuyệt đối thông tin khách hàng theo Luật Luật sư."}
                </span>
              </div>
            </div>

            {/* Nút hành động */}
            <div className="pt-3 border-t border-vanich-line-soft flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2.5 border border-vanich-line-soft text-xs text-vanich-mute-mid hover:text-vanich-navy cursor-pointer transition-colors"
              >
                {isZh ? "取消" : "Đóng"}
              </button>
              <button
                type="submit"
                disabled={createConsultation.isPending}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white text-xs font-semibold uppercase tracking-wider shadow-md hover:brightness-110 disabled:opacity-50 cursor-pointer transition-all"
              >
                {createConsultation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{isZh ? "正在提交..." : "Đang xử lý..."}</span>
                  </>
                ) : (
                  <span>{isZh ? "确认提交预约" : "Gửi yêu cầu đặt lịch"}</span>
                )}
              </button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}