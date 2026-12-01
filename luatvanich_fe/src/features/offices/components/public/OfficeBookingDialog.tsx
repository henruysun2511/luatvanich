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
  MapPin,
} from "lucide-react";
import { useCreatePublicConsultation } from "@/features/consultations";
import type { PublicOfficeItem } from "../../types/offices.types";

export interface OfficeBookingDialogProps {
  isOpen: boolean;
  onClose: () => void;
  office?: PublicOfficeItem | null;
  availableOffices?: PublicOfficeItem[];
  lang: string;
}

export function OfficeBookingDialog({
  isOpen,
  onClose,
  office,
  availableOffices = [],
  lang,
}: OfficeBookingDialogProps) {
  const isZh = lang === "zh-CN" || lang === "zh";

  // Văn phòng hiện đang được chọn
  const [selectedOffice, setSelectedOffice] = useState<PublicOfficeItem | null>(office || null);

  // Cập nhật selectedOffice khi prop office thay đổi
  useEffect(() => {
    if (office) {
      setSelectedOffice(office);
    } else if (availableOffices.length > 0 && !selectedOffice) {
      setSelectedOffice(availableOffices[0]);
    }
  }, [office, availableOffices]);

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

  // Reset form khi mở dialog
  useEffect(() => {
    if (isOpen) {
      setBookingSubmitted(false);
      setBookingError(null);
    }
  }, [isOpen]);

  const timeSlots = ["09:00", "10:30", "14:00", "15:30", "16:30", "17:00"];

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientForm.fullName.trim() || !clientForm.phone.trim()) return;

    const currentOffice = selectedOffice || office;
    const officeName = currentOffice?.name || (isZh ? "万益实体办公室" : "Văn phòng Luật Vạn Ích");
    const officeAddress = currentOffice?.address || "";

    const chosenDay = availableDays[selectedDayIndex];
    const methodStr =
      consultMethod === "office"
        ? isZh
          ? `实体面谈 (${officeName})`
          : `Trực tiếp tại ${officeName}`
        : isZh
        ? "线上视频 / 电话会议"
        : "Trực tuyến qua Video Call / Điện thoại";

    const timeStr = chosenDay
      ? `${chosenDay.dayName} ngày ${chosenDay.fullDateStr} lúc ${selectedTime} (${methodStr})`
      : `${selectedTime} (${methodStr})`;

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
        preferredContactTime: timeStr,
        title: isZh
          ? `预约会见：${officeName} · ${timeStr}`
          : `Đặt lịch làm việc tại ${officeName} (${timeStr})`,
        content:
          clientForm.content.trim() ||
          (isZh
            ? `客户在网站预约：${timeStr}。指定地点：${officeAddress || officeName}。`
            : `Khách hàng đặt lịch làm việc tại ${officeName} (${officeAddress}). Khung giờ: ${timeStr}. Hình thức: ${methodStr}.`),
        languageCode: isZh ? "zh" : "vi",
        consent: true,
      });

      setBookingSubmitted(true);
    } catch (err: any) {
      console.error("Office booking submission error:", err);
      setBookingError(
        isZh
          ? "提交预约申请失败，请稍后重试或直接致电热线：033 887 5783。"
          : "Không thể gửi yêu cầu đặt lịch. Vui lòng thử lại hoặc liên hệ Hotline: 033 887 5783."
      );
    }
  };

  const handleClose = () => {
    setBookingSubmitted(false);
    setBookingError(null);
    onClose();
  };

  const currentOffice = selectedOffice || office;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="max-w-2xl max-h-[92vh] overflow-y-auto bg-vanich-paper-warm border border-vanich-line-soft rounded-none p-5 sm:p-7 shadow-2xl">
        <DialogHeader className="border-b border-vanich-line-soft pb-4 text-left">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-vanich-red">
            <span className="w-1.5 h-3 bg-vanich-red inline-block" />
            <span className="font-chinese font-semibold tracking-wider">
              {isZh ? "万益实体办公室 · 预约会见" : "LUẬT VẠN ÍCH · HẸN LỊCH TRỰC TIẾP"}
            </span>
          </div>
          <DialogTitle className="font-serif font-bold text-xl sm:text-2xl text-[#0f1b33] mt-1">
            {isZh ? (
              <>
                预约会见：{currentOffice?.name || "实体办公室"}
              </>
            ) : (
              <>
                Đặt lịch làm việc tại {currentOffice?.name || "Văn phòng Vạn Ích"}
              </>
            )}
          </DialogTitle>
          <DialogDescription className="font-serif text-xs sm:text-sm text-vanich-mute-mid mt-1">
            {isZh
              ? "登记您的来访时间与法律需求，万益秘书处将在15分钟内致电核准，并协调主办律师准备卷宗。"
              : "Đăng ký thời gian làm việc trực tiếp hoặc trực tuyến. Ban thư ký Vạn Ích sẽ liên hệ xác nhận trong 15 phút."}
          </DialogDescription>
        </DialogHeader>

        {/* Thẻ tóm tắt thông tin Văn phòng */}
        {currentOffice && (
          <div className="bg-[#fbf3dc]/70 border border-vanich-red-rust/30 p-3 sm:p-4 my-2 flex items-start gap-3.5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 border border-vanich-gold-warm bg-vanich-navy text-vanich-gold-light flex items-center justify-center shadow-sm">
              <Building2 className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div className="flex-1 min-w-0 font-serif">
              <div className="flex items-baseline gap-2">
                <b className="text-sm sm:text-base font-bold text-vanich-navy truncate">
                  {currentOffice.name}
                </b>
              </div>
              <p className="text-xs text-vanich-charcoal leading-snug flex items-center gap-1.5 my-1">
                <MapPin className="w-3.5 h-3.5 text-vanich-red-rust flex-shrink-0" />
                <span className="truncate">{currentOffice.address}</span>
              </p>
              <div className="text-[11.5px] text-vanich-mute-mid flex items-center gap-3">
                <span>☎ Hotline: <b>{currentOffice.phone || "033 887 5783"}</b></span>
                {currentOffice.workingHours && <span>⏰ {currentOffice.workingHours}</span>}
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
                <span className="text-vanich-mute-mid">{isZh ? "接待地点" : "Địa điểm tiếp đón"}:</span>
                <b className="text-vanich-navy">{currentOffice?.name || "Văn phòng Vạn Ích"}</b>
              </div>
              <div className="flex justify-between border-b border-vanich-line-soft pb-1.5">
                <span className="text-vanich-mute-mid">{isZh ? "预约时间" : "Thời gian hẹn"}:</span>
                <b className="text-vanich-red">
                  {availableDays[selectedDayIndex]?.fullDateStr} · {selectedTime}
                </b>
              </div>
              <div className="flex justify-between">
                <span className="text-vanich-mute-mid">{isZh ? "会见方式" : "Hình thức"}:</span>
                <b className="text-vanich-navy">
                  {consultMethod === "office"
                    ? isZh
                      ? `现场会面 (${currentOffice?.name || "律所"})`
                      : `Trực tiếp tại ${currentOffice?.name || "Văn phòng"}`
                    : isZh
                    ? "线上视频 / 电话会议"
                    : "Trực tuyến qua Video Call"}
                </b>
              </div>
            </div>
            <p className="text-xs text-vanich-mute-mid font-serif max-w-md mx-auto leading-relaxed">
              {isZh
                ? `预约已转送至该办公室主办团队。我们将在15分钟内致电/微信（${clientForm.phone}）核对并发送正式确认单。`
                : `Yêu cầu làm việc đã được chuyển tới Ban tiếp nhận vụ việc. Chúng tôi sẽ gọi tới số ${clientForm.phone} trong vòng 15 phút để xác nhận.`}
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
                {isZh ? "1. 选择会面形式 *" : "1. Chọn hình thức làm việc *"}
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
                  <span>
                    {isZh
                      ? `亲临现场 (${currentOffice?.code?.includes("hn") ? "河内" : "各分所"})`
                      : "Trực tiếp tại văn phòng"}
                  </span>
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
                  <span>{isZh ? "线上远程视频 / 电话" : "Trực tuyến qua Video Call"}</span>
                </button>
              </div>
            </div>

            {/* Đổi văn phòng (nếu có danh sách) */}
            {availableOffices.length > 1 && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-vanich-navy mb-1.5">
                  {isZh ? "2. 指定接待办公室" : "2. Văn phòng tiếp đón"}
                </label>
                <select
                  value={currentOffice?.id || ""}
                  onChange={(e) => {
                    const found = availableOffices.find((o) => o.id === e.target.value);
                    if (found) setSelectedOffice(found);
                  }}
                  className="w-full text-xs font-sans px-3 py-2 border border-vanich-line-soft bg-white text-vanich-charcoal focus:border-vanich-red focus:outline-none"
                >
                  {availableOffices.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name} ({o.address})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Chọn ngày & Khung giờ hẹn */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-vanich-navy mb-1.5">
                {isZh ? "3. 选择预约时间 *" : "3. Chọn ngày & khung giờ hẹn *"}
              </label>

              {/* Danh sách ngày làm việc */}
              <div className="grid grid-cols-5 gap-1.5 mb-2.5">
                {availableDays.map((d, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedDayIndex(idx)}
                    className={`py-2 px-1 text-center border text-xs transition-all cursor-pointer ${
                      selectedDayIndex === idx
                        ? "border-vanich-red bg-vanich-red text-white shadow-sm font-bold"
                        : "border-vanich-line-soft bg-white text-vanich-charcoal hover:border-vanich-red/40"
                    }`}
                  >
                    <div className="text-[10px] uppercase opacity-85 leading-tight">{d.dayName}</div>
                    <div className="font-bold text-sm sm:text-base leading-tight mt-0.5">
                      {d.date}/{d.month}
                    </div>
                  </button>
                ))}
              </div>

              {/* Danh sách khung giờ */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                {timeSlots.map((time) => {
                  const isSelected = selectedTime === time;
                  return (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`py-1.5 text-center border text-xs font-mono transition-all cursor-pointer ${
                        isSelected
                          ? "border-vanich-red bg-vanich-red text-white font-bold shadow-sm"
                          : "border-vanich-line-soft bg-white text-vanich-charcoal hover:border-vanich-red/40"
                      }`}
                    >
                      <Clock
                        className={`w-3 h-3 inline mr-1 ${
                          isSelected ? "text-white opacity-90" : "text-vanich-mute-mid opacity-70"
                        }`}
                      />
                      {time}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Thông tin liên hệ của khách hàng */}
            <div className="space-y-3 pt-2 border-t border-vanich-line-soft">
              <label className="block text-xs font-bold uppercase tracking-wider text-vanich-navy">
                {isZh ? "4. 您的联系方式 *" : "4. Thông tin người đặt lịch *"}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 absolute left-3 top-3 text-vanich-mute-mid" />
                    <input
                      type="text"
                      required
                      placeholder={isZh ? "您的姓名 / 称谓 *" : "Họ và tên của bạn *"}
                      value={clientForm.fullName}
                      onChange={(e) => setClientForm({ ...clientForm, fullName: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs border border-vanich-line-soft bg-white text-vanich-charcoal placeholder:text-vanich-mute-mid focus:border-vanich-red focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 absolute left-3 top-3 text-vanich-mute-mid" />
                    <input
                      type="text"
                      required
                      placeholder={isZh ? "手机号 / 微信号 *" : "Số điện thoại / WeChat *"}
                      value={clientForm.phone}
                      onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs border border-vanich-line-soft bg-white text-vanich-charcoal placeholder:text-vanich-mute-mid focus:border-vanich-red focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <Mail className="w-3.5 h-3.5 absolute left-3 top-3 text-vanich-mute-mid" />
                  <input
                    type="email"
                    placeholder={isZh ? "电子邮箱 (选填)" : "Email tiếp nhận tài liệu (không bắt buộc)"}
                    value={clientForm.email}
                    onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 text-xs border border-vanich-line-soft bg-white text-vanich-charcoal placeholder:text-vanich-mute-mid focus:border-vanich-red focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <Building className="w-3.5 h-3.5 absolute left-3 top-3 text-vanich-mute-mid" />
                  <input
                    type="text"
                    placeholder={isZh ? "企业 / 机构名称 (选填)" : "Tên doanh nghiệp / Đơn vị (nếu có)"}
                    value={clientForm.companyName}
                    onChange={(e) =>
                      setClientForm({ ...clientForm, companyName: e.target.value })
                    }
                    className="w-full pl-9 pr-3 py-2 text-xs border border-vanich-line-soft bg-white text-vanich-charcoal placeholder:text-vanich-mute-mid focus:border-vanich-red focus:outline-none"
                  />
                </div>
              </div>

              <div className="relative">
                <Briefcase className="w-3.5 h-3.5 absolute left-3 top-3 text-vanich-mute-mid" />
                <textarea
                  rows={2}
                  placeholder={
                    isZh
                      ? "简要说明涉案背景、争议焦点或需咨询的法律领域（选填，我们将先行调配专业团队）"
                      : "Tóm tắt ngắn gọn nội dung vụ việc hoặc tài liệu cần chuẩn bị trước (không bắt buộc)"
                  }
                  value={clientForm.content}
                  onChange={(e) => setClientForm({ ...clientForm, content: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 text-xs border border-vanich-line-soft bg-white text-vanich-charcoal placeholder:text-vanich-mute-mid focus:border-vanich-red focus:outline-none resize-none"
                />
              </div>
            </div>

            {/* Cam kết bảo mật & Nút Gửi */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-vanich-line-soft">
              <div className="flex items-center gap-1.5 text-[11px] text-vanich-mute-mid">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>
                  {isZh
                    ? "严格遵循律师执业保密特权，信息全程加密"
                    : "Cam kết bảo mật tuyệt đối theo Quy tắc đạo đức Luật sư"}
                </span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 sm:flex-none px-4 py-2.5 border border-vanich-line-soft text-vanich-charcoal text-xs font-semibold hover:bg-vanich-paper-warm transition-colors cursor-pointer"
                >
                  {isZh ? "取消" : "Đóng"}
                </button>
                <button
                  type="submit"
                  disabled={createConsultation.isPending}
                  className="flex-1 sm:flex-none px-6 py-2.5 bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white text-xs font-semibold uppercase tracking-wider shadow-md hover:brightness-110 disabled:opacity-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {createConsultation.isPending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{isZh ? "正在提交..." : "Đang gửi..."}</span>
                    </>
                  ) : (
                    <span>{isZh ? "确认提交预约" : "Gửi yêu cầu đặt lịch"}</span>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
