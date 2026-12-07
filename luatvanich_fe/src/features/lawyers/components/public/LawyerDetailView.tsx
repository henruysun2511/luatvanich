"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  usePublicLawyerDetail,
  usePublicLawyers,
} from "../../queries/useLawyersQuery";
import { useCreatePublicConsultation } from "@/features/consultations";
import { useSiteSetting } from "@/features/site-settings/context/SiteSettingsContext";
import { DEFAULT_SITE_SETTINGS } from "@/features/site-settings/types/site-settings.types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Loader2,
  CheckCircle2,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  FileText,
} from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

interface LawyerDetailViewProps {
  lang: string;
  slug?: string;
}

const LANG_MAP: Record<string, { vi: string; zh: string; badge: string }> = {
  vi: { vi: "Tiếng Việt", zh: "越南语", badge: "VI" },
  "zh-CN": { vi: "Tiếng Trung", zh: "中文", badge: "中文" },
  zh: { vi: "Tiếng Trung", zh: "中文", badge: "中文" },
  en: { vi: "Tiếng Anh", zh: "英语", badge: "EN" },
};

function normalizeLangCode(code: string): string {
  const lower = code.trim().toLowerCase();
  if (lower === "zh-cn" || lower === "zh") return "zh-CN";
  return lower;
}

function getLangBadge(code: string) {
  const key = normalizeLangCode(code);
  return (
    LANG_MAP[key] || {
      vi: code.toUpperCase(),
      zh: code.toUpperCase(),
      badge: code.toUpperCase(),
    }
  );
}

// Hàm vẽ ảnh SVG chân dung fallback theo thiết kế chuẩn
function renderFallbackBust(seed = "lawyer") {
  const gradId = `dtl_bust_${seed.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      viewBox="0 0 100 125"
      className="w-full h-full block"
      aria-hidden="true"
      preserveAspectRatio="xMidYMin slice"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2c4a88" />
          <stop offset="100%" stopColor="#0b1d3f" />
        </linearGradient>
      </defs>
      <rect width="100" height="125" fill={`url(#${gradId})`} />
      <circle cx="50" cy="52" r="40" fill="#f0d28a" opacity="0.12" />
      <path d="M28 62c-7-34 11-48 22-48s29 14 22 48v30H28z" fill="#2a1c16" />
      <path d="M6 125c0-30 16-42 44-44 28 2 44 14 44 44z" fill="#0d121c" />
      <path
        d="M38 82l-10 43M62 82l10 43"
        stroke="#f0d28a"
        strokeWidth="0.8"
        fill="none"
        opacity="0.6"
      />
      <path d="M38 82l12 16 12-16v14l-12 29-12-29z" fill="#f3f5f9" />
      <path d="M47 96h6l3 29h-12z" fill="#a3171e" />
      <ellipse cx="50" cy="52" rx="15" ry="19" fill="#e0b293" />
      <path d="M34 48c-2-20 32-20 32 0-6-9-26-9-32 0z" fill="#2a1c16" />
    </svg>
  );
}

function LawyerAvatar({
  avatarUrl,
  fullName,
  seed,
}: {
  avatarUrl?: string;
  fullName: string;
  seed: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (avatarUrl && !imgError) {
    return (
      <img
        src={avatarUrl}
        alt={fullName}
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-top"
      />
    );
  }

  return renderFallbackBust(seed);
}

export function LawyerDetailView({ lang, slug }: LawyerDetailViewProps) {
  const isZh = lang === "zh-CN" || lang === "zh";
  const apiLang = isZh ? "zh-CN" : "vi";
  const { leader } = useSiteSetting("home_team");
  const leaderSlug = leader.profileSlug || DEFAULT_SITE_SETTINGS.home_team.leader.profileSlug;
  const featuredProfile = slug === leaderSlug ? leader : undefined;
  const localize = (value: { vi: string; zh: string }) => isZh ? value.zh : value.vi;
  const featuredParagraphs = (isZh ? featuredProfile?.paragraphsZh : featuredProfile?.paragraphsVi)
    ?.filter((paragraph) => paragraph.trim());
  const professionalIntro = featuredProfile?.professionalIntro;
  const professionalIntroText = professionalIntro && localize(professionalIntro).trim();

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeSpy, setActiveSpy] = useState<string>("p1");

  // Fetch API chi tiết luật sư theo slug
  const {
    data: lawyer,
    isLoading,
    isError,
  } = usePublicLawyerDetail(slug || "", apiLang);
  const introParagraphs = professionalIntroText
    ? professionalIntroText.split(/\r?\n\s*\r?\n/)
    : featuredParagraphs?.length ? featuredParagraphs : [lawyer?.bio];

  // Fetch đồng nghiệp cùng nhóm
  const { data: peers = [] } = usePublicLawyers(apiLang, lawyer?.teamGroup);

  const relatedLawyers = useMemo(() => {
    if (!lawyer) return [];
    return peers.filter((p) => p.id !== lawyer.id).slice(0, 3);
  }, [peers, lawyer]);

  // Phân loại hồ sơ năng lực (Credentials)
  const experienceMilestones = useMemo(() => {
    const list = (lawyer?.credentials || []).filter((c) => c.kind === "experience");
    return list.sort((a, b) => (a.yearStart ?? 0) - (b.yearStart ?? 0));
  }, [lawyer?.credentials]);

  const educationAndCerts = useMemo(() => {
    return (lawyer?.credentials || []).filter(
      (c) =>
        c.kind === "education" ||
        c.kind === "certificate" ||
        c.kind === "membership" ||
        c.kind === "award",
    );
  }, [lawyer?.credentials]);

  const notableCases = useMemo(() => {
    return (lawyer?.credentials || []).filter((c) => c.kind === "notable_case");
  }, [lawyer?.credentials]);

  const publications = useMemo(() => {
    return (lawyer?.credentials || []).filter((c) => c.kind === "publication");
  }, [lawyer?.credentials]);

  // Danh sách kỹ năng / lĩnh vực chuyên môn dạng Progress Bars (.sk)
  const skillBars = useMemo(() => {
    const defaultSkills = [
      {
        label: isZh ? "中越双语合同审查与起草" : "Hợp đồng song ngữ",
        val: "95%",
      },
      {
        label: isZh ? "外商直接投资与外汇合规" : "Đầu tư nước ngoài",
        val: "85%",
      },
      {
        label: isZh ? "跨境国际贸易与供应链" : "Thương mại quốc tế",
        val: "75%",
      },
      {
        label: isZh ? "跨国企业债务追收与保全" : "Thu hồi công nợ",
        val: "65%",
      },
    ];

    if (lawyer?.practiceAreas && lawyer.practiceAreas.length > 0) {
      const percentages = ["95%", "85%", "75%", "65%", "60%"];
      return lawyer.practiceAreas.map((pa, idx) => ({
        label: pa.name,
        val: percentages[idx] || "60%",
      }));
    }

    return defaultSkills;
  }, [lawyer?.practiceAreas, isZh]);

  // State cho widget đặt lịch hẹn
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  const [bookingSubmitted, setBookingSubmitted] = useState<boolean>(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [clientForm, setClientForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    content: "",
  });

  const createConsultation = useCreatePublicConsultation();

  // Tạo 5 ngày làm việc tiếp theo (bỏ qua T7, CN)
  const [availableDays, setAvailableDays] = useState<
    { date: number; month: number; year: string; dayName: string }[]
  >([]);

  useEffect(() => {
    const dayNamesVi = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
    const dayNamesZh = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
    const days: { date: number; month: number; year: string; dayName: string }[] = [];
    const now = new Date();

    for (let i = 0; days.length < 5; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) {
        days.push({
          date: d.getDate(),
          month: d.getMonth() + 1,
          year: String(d.getFullYear()).slice(2),
          dayName: isZh ? dayNamesZh[d.getDay()] : dayNamesVi[d.getDay()],
        });
      }
    }
    setAvailableDays(days);
  }, [isZh]);

  // Khung giờ
  const timeSlots = ["09:00", "10:30", "14:00", "15:30", "16:30", "17:00"];

  const handleOpenBookingModal = () => {
    if (selectedDayIndex !== null && selectedTime && lawyer) {
      setIsBookingModalOpen(true);
      setBookingSubmitted(false);
      setBookingError(null);
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientForm.fullName.trim() || !clientForm.phone.trim() || !lawyer) return;

    const day = selectedDayIndex !== null ? availableDays[selectedDayIndex] : null;
    const timeStr = day
      ? `${day.dayName} ${day.date}/${day.month} lúc ${selectedTime}`
      : selectedTime || "";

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
        contactChannel: isWeChat ? "wechat" : "phone",
        contactChannelId: clientForm.phone.trim(),
        lawyerId: lawyer.id,
        preferredContactTime: timeStr,
        title: isZh
          ? `与 ${lawyer.fullName} 律师面谈预约 (${timeStr})`
          : `Đặt lịch hẹn với Luật sư ${lawyer.fullName} (${timeStr})`,
        content:
          clientForm.content.trim() ||
          (isZh
            ? `客户在网站律师主页预约面谈时间：${timeStr}。`
            : `Khách hàng đặt lịch làm việc trực tiếp với Luật sư ${lawyer.fullName} vào khung giờ: ${timeStr}.`),
        languageCode: isZh ? "zh" : "vi",
        consent: true,
      });

      setBookingSubmitted(true);
      showToast(isZh ? "预约申请已提交成功！" : "Đặt lịch hẹn thành công!");
    } catch (err: any) {
      console.error("Booking error:", err);
      setBookingError(
        isZh
          ? "提交预约申请失败，请稍后重试或直接拨打电话。"
          : "Không thể gửi yêu cầu đặt lịch. Vui lòng kiểm tra lại hoặc liên hệ hotline.",
      );
    }
  };

  // ScrollSpy cho các đề mục #p1 đến #p6
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["p1", "p2", "p3", "p4", "p5", "p6"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSpy(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Text fallback helper
  const notAvailableText = isZh ? "暂未更新" : "Chưa cập nhật";

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="bg-vanich-navy-deep min-h-screen text-white pt-20 pb-32">
        <div className="max-w-[1180px] mx-auto px-6 animate-pulse">
          <div className="h-4 bg-white/20 w-48 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-12 items-center">
            <div className="aspect-[4/5] bg-white/10 border-2 border-vanich-gold/30" />
            <div className="space-y-4">
              <div className="h-6 bg-white/20 w-32" />
              <div className="h-16 bg-white/20 w-3/4" />
              <div className="h-8 bg-white/15 w-1/3" />
              <div className="h-20 bg-white/10 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Not found / Error state
  if (isError || !lawyer) {
    return (
      <EmptyState
        variant="fullpage"
        title={isZh ? "未找到该律师档案" : "Không tìm thấy hồ sơ luật sư"}
        description={
          isZh
            ? "抱歉，您访问的律师个人档案不存在或已被调整。请返回律师名录查阅其他团队成员。"
            : "Hồ sơ luật sư bạn tìm kiếm không tồn tại hoặc đã được điều chuyển. Vui lòng quay lại danh bạ luật sư để xem các thành viên khác."
        }
        actionText={isZh ? "返回律师团队名录" : "Quay lại danh bạ luật sư"}
        actionHref={`/${lang}/lawyers`}
        hanziSeal="师"
      />
    );
  }

  const sealChar = (
    lawyer.fullName?.trim()?.[0] ||
    lawyer.latinName?.trim()?.[0] ||
    "律"
  ).toUpperCase();

  const uniqueLangs = Array.from(
    new Set((lawyer.languages || []).map(normalizeLangCode)),
  );

  return (
    <>
      {/* 1. Page Hero Banner (.ph) */}
      <section className="relative bg-[radial-gradient(800px_420px_at_85%_10%,rgba(194,154,69,0.2),transparent_60%),radial-gradient(600px_400px_at_0%_100%,rgba(163,23,30,0.3),transparent_60%),linear-gradient(135deg,#071530,#0f2a58_60%,#0b1d3f)] text-white overflow-hidden">
        {/* Chữ Hán rỗng nét khổng lồ 律 */}
        <div
          className="absolute right-[30px] -bottom-[130px] font-chinese font-bold text-[260px] sm:text-[380px] lg:text-[480px] leading-none text-transparent select-none pointer-events-none z-0"
          style={{ WebkitTextStroke: "1px rgba(194,154,69,0.22)" }}
          aria-hidden="true"
        >
          律
        </div>

        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 relative z-10 pt-11 pb-20 lg:pb-[90px]">
          {/* Breadcrumb */}
          <nav
            className="flex items-center gap-2.5 flex-wrap text-[13px] text-vanich-mute-ice-soft mb-[34px] font-sans"
            aria-label="Breadcrumb"
          >
            <Link
              href={`/${lang}`}
              className="hover:text-vanich-gold-light transition-colors"
            >
              {isZh ? "首页" : "Trang chủ"}
            </Link>
            <span className="opacity-50">/</span>
            <Link
              href={`/${lang}/lawyers`}
              className="hover:text-vanich-gold-light transition-colors"
            >
              {isZh ? "律师名录" : "Đội ngũ luật sư"}
            </Link>
            <span className="opacity-50">/</span>
            <b className="font-normal text-vanich-gold-light">{lawyer.fullName}</b>
          </nav>

          {/* Profile Hero Grid (.pf) */}
          <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-10 lg:gap-16 items-center">
            {/* Cột trái: Chân dung lồng khung vàng kép (.pt, .fr0, .sl2) */}
            <div className="relative pb-[18px] pl-[18px] max-w-[300px] lg:max-w-none mx-auto lg:mx-0 w-full">
              {/* Khung viền ngoài lệch 18px */}
              <div className="absolute left-0 bottom-0 right-[18px] top-[18px] border-2 border-vanich-gold pointer-events-none" />

              {/* Khung ảnh chính */}
              <div className="relative aspect-[4/5] bg-gradient-to-br from-[#102447] to-vanich-navy-deep shadow-[0_24px_50px_rgba(0,0,0,0.4)] overflow-hidden">
                <LawyerAvatar
                  avatarUrl={featuredProfile?.portrait || lawyer.avatarUrl}
                  fullName={lawyer.fullName}
                  seed={lawyer.id}
                />
              </div>

              {/* Con dấu triện đỏ vuông góc dưới xoay -4 độ (.sl2) */}
              <span className="absolute -right-1.5 bottom-1.5 w-[58px] h-[58px] bg-vanich-red text-vanich-gold-wash flex items-center justify-center font-chinese font-bold text-[30px] -rotate-4 shadow-[0_0_0_3px_rgba(240,210,138,0.5)]">
                {sealChar}
              </span>
            </div>

            {/* Cột phải: Thông tin & Nút hành động */}
            <div>
              <span className="inline-block bg-gradient-to-r from-vanich-red to-vanich-red-dark text-vanich-gold-light font-sans font-semibold text-[11.5px] tracking-[2px] uppercase px-4 py-1.5 border border-vanich-gold-light/45">
                {(featuredProfile && localize(featuredProfile.role)) ||
                  lawyer.title ||
                  lawyer.secondaryTitle ||
                  (isZh ? "高级合伙人" : "Luật sư thành viên")}
              </span>

              <h1 className="font-royal font-bold text-[56px] sm:text-[72px] lg:text-[84px] leading-none text-white mt-4 mb-1.5">
                {lawyer.fullName}
              </h1>
              {lawyer.latinName && lawyer.latinName !== lawyer.fullName && (
                <div className="font-chinese font-semibold text-2xl text-vanich-gold-light tracking-[8px] mb-4">
                  {lawyer.latinName}
                </div>
              )}

              <p className="text-vanich-mute-ice text-[17px] max-w-[560px] leading-relaxed mb-5 font-sans">
                {featuredParagraphs?.[0] || lawyer.bio ||
                  (isZh
                    ? "专注为中越两国跨境企业提供中越双语合同审裁、外商直接投资准入与商事争议化解。可直接使用越南语及中文无障碍双语执业。"
                    : "Tư vấn hợp đồng song ngữ và đầu tư nước ngoài cho doanh nghiệp Việt Nam và Trung Quốc. Làm việc trực tiếp bằng tiếng Việt và tiếng Trung.")}
              </p>

              {/* Chips ngôn ngữ */}
              <div className="flex gap-2 flex-wrap mb-7">
                {featuredProfile?.chips?.length ? (
                  featuredProfile.chips.map((chip, idx) => (
                    <span
                      key={idx}
                      className="border border-vanich-gold text-vanich-gold-light font-sans font-semibold text-xs px-3.5 py-1 tracking-wide"
                    >
                      {localize(chip)}
                    </span>
                  ))
                ) : uniqueLangs.length > 0 ? (
                  uniqueLangs.map((c) => {
                    const info = getLangBadge(c);
                    return (
                      <span
                        key={c}
                        className="border border-vanich-gold text-vanich-gold-light font-sans font-semibold text-xs px-3.5 py-1 tracking-wide"
                      >
                        {info.badge} · {localize(info)}
                      </span>
                    );
                  })
                ) : (
                  <>
                    <span className="border border-vanich-gold text-vanich-gold-light font-sans font-semibold text-xs px-3.5 py-1 tracking-wide">
                      VI · Tiếng Việt
                    </span>
                    <span className="border border-vanich-gold text-vanich-gold-light font-sans font-semibold text-xs px-3.5 py-1 tracking-wide">
                      中文 · Tiếng Trung
                    </span>
                  </>
                )}
              </div>

              {/* Nút hành động */}
              <div className="flex gap-3.5 flex-wrap">
                <a
                  href="#datlich"
                  className="inline-flex items-center gap-2.5 bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-[0_8px_20px_rgba(163,23,30,0.3)] hover:brightness-110 hover:gap-4 transition-all"
                >
                  {isZh ? "预约律师面谈" : "Đặt lịch với luật sư"}
                </a>
                <a
                  href={
                    lawyer.mobilePhone
                      ? `tel:${lawyer.mobilePhone.replace(/\s+/g, "")}`
                      : "tel:0900123456"
                  }
                  className="inline-flex items-center gap-2.5 bg-transparent text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10 transition-all"
                >
                  {isZh
                    ? `致电 ${lawyer.mobilePhone || "0900 123 456"}`
                    : `Gọi ${lawyer.mobilePhone || "0900 123 456"}`}
                </a>
                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      `WeChat: ${lawyer.wechatId || "vanyi_hanoi"}`,
                    )
                  }
                  className="inline-flex items-center gap-2.5 bg-transparent text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10 cursor-pointer transition-all"
                >
                  WeChat
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Khối 4 chỉ số KPI (.kp) */}
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10 -mt-[46px] relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 bg-white shadow-[0_18px_50px_rgba(11,29,63,0.18)] border-t-[3px] border-vanich-gold">
          <div className="p-6 lg:px-7 lg:py-6 border-r border-vanich-line border-b lg:border-b-0">
            <b className="block font-royal font-bold text-4xl lg:text-[46px] leading-none text-vanich-navy">
              {lawyer.experienceYears ? lawyer.experienceYears : "12"}
            </b>
            <small className="text-vanich-mute text-[13px] font-sans mt-1 block">
              {isZh ? "年涉外实战经验" : "năm hành nghề"}
            </small>
          </div>
          <div className="p-6 lg:px-7 lg:py-6 border-r-0 lg:border-r border-vanich-line border-b lg:border-b-0">
            <b className="block font-royal font-bold text-4xl lg:text-[46px] leading-none text-vanich-navy">
              {lawyer.casesCount ?? (featuredProfile ? "—" : "400+")}
            </b>
            <small className="text-vanich-mute text-[13px] font-sans mt-1 block">
              {isZh ? "宗已办结涉华案件" : "hồ sơ đã xử lý"}
            </small>
          </div>
          <div className="p-6 lg:px-7 lg:py-6 border-r border-vanich-line">
            <b className="block font-royal font-bold text-4xl lg:text-[46px] leading-none text-vanich-navy">
              {uniqueLangs.length > 0 ? uniqueLangs.length : 3}
            </b>
            <small className="text-vanich-mute text-[13px] font-sans mt-1 block">
              {isZh ? "门工作语言" : "ngôn ngữ làm việc"}
            </small>
          </div>
          <div className="p-6 lg:px-7 lg:py-6">
            <b className="block font-royal font-bold text-4xl lg:text-[46px] leading-none text-vanich-navy">
              24h
            </b>
            <small className="text-vanich-mute text-[13px] font-sans mt-1 block">
              {isZh ? "工作日首轮反馈" : "phản hồi"}
            </small>
          </div>
        </div>
      </div>

      {/* 3. Thân trang bài viết & Sidebar (.lay) */}
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10 pt-16 lg:pt-[70px] pb-24 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-12 lg:gap-[70px]">
        {/* Cột trái: Hồ sơ chi tiết (.art) */}
        <div className="space-y-12 font-sans text-vanich-ink-soft">
          {/* P1: Giới thiệu */}
          <section id="p1" className="scroll-mt-28">
            <h2 className="font-royal font-bold text-3xl sm:text-[38px] text-vanich-navy mb-4">
              <span className="block font-sans font-semibold text-xs tracking-[3px] text-vanich-red uppercase mb-2">
                01
              </span>
              {isZh ? "个人简介" : "Giới thiệu"}
            </h2>
            {introParagraphs.map(
              (paragraph, idx) => (
                <p key={idx} className="text-base sm:text-[17px] leading-[1.9] mb-5 text-vanich-ink-soft whitespace-pre-line">
                  {paragraph || notAvailableText}
                </p>
              ),
            )}
            {!!featuredProfile?.quickInfo?.length && (
              <dl className="grid gap-x-6 gap-y-4 border-t border-vanich-line pt-5 sm:grid-cols-2">
                {featuredProfile.quickInfo.map(({ label, value }, idx) => (
                  <div key={idx}>
                    <dt className="font-semibold text-vanich-navy">{localize(label)}</dt>
                    <dd className="mt-1 break-words text-vanich-mute">{localize(value)}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>

          {/* P2: Lĩnh vực chuyên môn (.sk) - GIỮ NGUYÊN BỐ CỤC PROGRESS BARS GỐC */}
          <section id="p2" className="scroll-mt-28 border-t border-vanich-line pt-10">
            <h2 className="font-royal font-bold text-3xl sm:text-[38px] text-vanich-navy mb-6">
              <span className="block font-sans font-semibold text-xs tracking-[3px] text-vanich-red uppercase mb-2">
                02
              </span>
              {isZh ? "专业业务擅长" : "Lĩnh vực chuyên môn"}
            </h2>
            {featuredProfile?.fields?.length ? (
              <ul className="list-disc space-y-2 pl-5">
                {featuredProfile.fields.map((field, idx) => (
                  <li key={idx}>{localize(field)}</li>
                ))}
              </ul>
            ) : (
              <div className="space-y-5">
                {skillBars.map((sk, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between font-semibold text-sm text-vanich-navy mb-2">
                      <span>{sk.label}</span>
                      <span className="text-vanich-red">{sk.val}</span>
                    </div>
                    <div className="h-2 bg-vanich-line relative overflow-hidden rounded-full">
                      <div
                        className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-vanich-red to-vanich-gold rounded-full transition-all duration-500"
                        style={{ width: sk.val }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* P3: Dấu mốc nghề nghiệp (.sp2) - GIỮ NGUYÊN TIMELINE GỐC */}
          <section id="p3" className="scroll-mt-28 border-t border-vanich-line pt-10">
            <h2 className="font-royal font-bold text-3xl sm:text-[38px] text-vanich-navy mb-6">
              <span className="block font-sans font-semibold text-xs tracking-[3px] text-vanich-red uppercase mb-2">
                03
              </span>
              {featuredProfile?.experiencePillars?.length
                ? (isZh ? "执业经验与代表性项目" : "Kinh nghiệm và dự án tiêu biểu")
                : (isZh ? "执业历程与里程碑" : "Dấu mốc nghề nghiệp")}
            </h2>
            {featuredProfile?.experiencePillars?.length ? (
              <div className="space-y-6">
                {featuredProfile.experiencePillars.map((pillar, idx) => (
                  <article key={idx} className="border border-vanich-line bg-white p-5">
                    <p className="mb-2 text-sm font-semibold text-vanich-red">{localize(pillar.tag)}</p>
                    <h3 className="mb-2 font-royal text-xl font-bold text-vanich-navy">{localize(pillar.title)}</h3>
                    <p className="leading-relaxed">{localize(pillar.summary)}</p>
                    {!!pillar.items?.length && (
                      <ul className="mt-4 list-disc space-y-2 pl-5">
                        {pillar.items.map((item, itemIdx) => (
                          <li key={itemIdx}>{localize(item)}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            ) : experienceMilestones.length > 0 ? (
              <ol className="space-y-6 relative border-l border-vanich-gold ml-5 pl-8">
                {experienceMilestones.map((item, idx) => (
                  <li key={item.id || idx} className="relative">
                    <div className="absolute -left-[45px] top-0 w-8 h-8 rounded-full bg-vanich-navy border border-vanich-gold text-vanich-gold-light font-royal font-bold text-sm flex items-center justify-center">
                      {idx + 1}
                    </div>
                    <b className="block font-royal font-bold text-xl text-vanich-navy mb-1">
                      {item.yearStart
                        ? `${item.yearStart} – ${item.title}`
                        : item.title}
                    </b>
                    <span className="text-[15px] text-vanich-mute leading-relaxed block whitespace-pre-line">
                      {item.description || notAvailableText}
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-vanich-mute italic">{notAvailableText}</p>
            )}
          </section>

          {/* P4: Học vấn & chứng chỉ (.ck) - GIỮ NGUYÊN LIST BULLET XOAY 45 ĐỘ VÀ CALLOUT BOX */}
          <section id="p4" className="scroll-mt-28 border-t border-vanich-line pt-10">
            <h2 className="font-royal font-bold text-3xl sm:text-[38px] text-vanich-navy mb-6">
              <span className="block font-sans font-semibold text-xs tracking-[3px] text-vanich-red uppercase mb-2">
                04
              </span>
              {isZh ? "教育背景与资格证书" : "Học vấn & chứng chỉ"}
            </h2>
            {educationAndCerts.length > 0 || lawyer.barAssociation || lawyer.licenseNumber ? (
              <ul className="space-y-3">
                {lawyer.barAssociation && (
                  <li className="flex items-start gap-3 text-base text-vanich-ink-soft pt-2 border-t border-vanich-line">
                    <span className="w-2 h-2 bg-vanich-red rotate-45 shrink-0 mt-2" />
                    <span>
                      <b>{isZh ? "所属律协：" : "Đoàn luật sư: "}</b>
                      {lawyer.barAssociation}
                    </span>
                  </li>
                )}
                {lawyer.licenseNumber && (
                  <li className="flex items-start gap-3 text-base text-vanich-ink-soft pt-2 border-t border-vanich-line">
                    <span className="w-2 h-2 bg-vanich-red rotate-45 shrink-0 mt-2" />
                    <span>
                      <b>{isZh ? "执业证号：" : "Số thẻ hành nghề: "}</b>
                      {lawyer.licenseNumber}
                    </span>
                  </li>
                )}
                {educationAndCerts.filter((item) =>
                  !(item.kind === "award" && featuredProfile?.honors?.length) &&
                  !(item.kind === "membership" && featuredProfile?.socialFunctions?.length),
                ).map((item, idx) => {
                  const kindLabel =
                    item.kind === "education"
                      ? isZh
                        ? "学历"
                        : "Học vấn"
                      : item.kind === "certificate"
                        ? isZh
                          ? "资质"
                          : "Chuyên môn"
                        : item.kind === "award"
                          ? isZh
                            ? "荣誉"
                            : "Danh hiệu"
                          : isZh
                            ? "社会职务"
                            : "Chức vụ XH";
                  return (
                    <li
                      key={item.id || idx}
                      className="flex items-start gap-3 text-base text-vanich-ink-soft pt-2.5 border-t border-vanich-line"
                    >
                      <span className="w-2 h-2 bg-vanich-red rotate-45 shrink-0 mt-2" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="inline-block text-[10px] font-sans font-semibold uppercase tracking-wider px-1.5 py-0.5 bg-vanich-paper-warm border border-vanich-gold/40 text-vanich-navy shrink-0">
                            {kindLabel}
                          </span>
                          <span className="font-medium text-vanich-navy">
                            {item.title}
                            {item.institution ? ` (${item.institution})` : ""}
                          </span>
                        </div>
                        {item.description && (
                          <p className="text-sm text-vanich-mute leading-relaxed mt-1 mb-0 whitespace-pre-line">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-sm text-vanich-mute italic">{notAvailableText}</p>
            )}

            {!!featuredProfile?.honors?.length && (
              <div className="mt-6">
                <h3 className="mb-2 font-royal text-xl font-bold text-vanich-navy">
                  {isZh ? "荣誉" : "Danh hiệu"}
                </h3>
                <ul className="list-disc space-y-2 pl-5">
                  {featuredProfile.honors.map(({ year, text }, idx) => (
                    <li key={idx}>{year && year !== "★" ? `${year} – ` : ""}{localize(text)}</li>
                  ))}
                </ul>
              </div>
            )}
            {!!featuredProfile?.socialFunctions?.length && (
              <div className="mt-6">
                <h3 className="mb-2 font-royal text-xl font-bold text-vanich-navy">
                  {isZh ? "社会职务" : "Chức vụ xã hội"}
                </h3>
                <ul className="list-disc space-y-2 pl-5">
                  {featuredProfile.socialFunctions.map((role, idx) => (
                    <li key={idx}>{localize(role)}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-white border border-vanich-line border-l-4 border-l-vanich-red p-5 mt-6">
              <b className="block font-sans font-bold text-xs tracking-[2px] uppercase text-vanich-red mb-1.5">
                {isZh ? "说明" : "Ghi chú"}
              </b>
              <p className="text-[15px] text-vanich-mute m-0">
                {isZh
                  ? "本档案所列全部执业资质与办案记录均已归档并受万益法务合规审核。"
                  : "Thông tin trong hồ sơ là dữ liệu chính thức phục vụ giới thiệu năng lực đội ngũ Luật Vạn Ích."}
              </p>
            </div>
          </section>

          {/* P5: Vụ việc tiêu biểu (.cs3) - GIỮ NGUYÊN 3 CARDS VIỀN ĐỎ TRÊN VÀ CHỮ 28PX ROYAL */}
          <section id="p5" className="scroll-mt-28 border-t border-vanich-line pt-10">
            <h2 className="font-royal font-bold text-3xl sm:text-[38px] text-vanich-navy mb-6">
              <span className="block font-sans font-semibold text-xs tracking-[3px] text-vanich-red uppercase mb-2">
                05
              </span>
              {isZh ? "典型实办案例" : "Vụ việc tiêu biểu"}
            </h2>
            {notableCases.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {notableCases.map((cs, idx) => (
                  <div
                    key={cs.id || idx}
                    className="bg-white border border-vanich-line border-t-[3px] border-t-vanich-red p-5 shadow-sm"
                  >
                    <small className="font-sans font-semibold text-[11px] tracking-[2px] uppercase text-vanich-red block">
                      {cs.institution || (isZh ? "涉外实务" : "Vụ việc")}
                    </small>
                    <b className="block font-royal font-bold text-2xl lg:text-[28px] text-vanich-navy my-2 leading-tight">
                      {cs.title}
                    </b>
                    <p className="text-sm text-vanich-mute leading-relaxed m-0">
                      {cs.description || notAvailableText}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-vanich-mute italic">{notAvailableText}</p>
            )}
            <p className="text-xs text-vanich-mute-ice-dim mt-3 italic">
              *{" "}
              {isZh
                ? "案件信息已根据保密原则进行脱敏处理。以往办案成果不作为对未来案件结果的绝对保证。"
                : "Thông tin vụ việc đã được ẩn danh theo nguyên tắc bảo mật. Kết quả trong quá khứ không bảo đảm cho mọi vụ việc tương lai."}
            </p>
          </section>

          {/* P6: Bài viết của luật sư (.al) - GIỮ NGUYÊN DANH SÁCH 3 CỘT TAG - TITLE - DATE */}
          <section id="p6" className="scroll-mt-28 border-t border-vanich-line pt-10">
            <h2 className="font-royal font-bold text-3xl sm:text-[38px] text-vanich-navy mb-6">
              <span className="block font-sans font-semibold text-xs tracking-[3px] text-vanich-red uppercase mb-2">
                06
              </span>
              {isZh ? "发表之法评文章" : "Bài viết của luật sư"}
            </h2>
            {publications.length > 0 ? (
              <div className="divide-y divide-vanich-line">
                {publications.map((art, idx) => (
                  <Link
                    key={art.id || idx}
                    href={`/${lang}/posts`}
                    className="grid grid-cols-[100px_1fr_90px] gap-4 items-baseline py-4 hover:text-vanich-red transition-colors group"
                  >
                    <small className="font-sans font-semibold text-[11px] tracking-[1.5px] uppercase text-vanich-red">
                      {art.institution || (isZh ? "法评" : "Pháp lý")}
                    </small>
                    <div className="min-w-0">
                      <b className="block font-royal font-bold text-lg sm:text-xl text-vanich-navy group-hover:text-vanich-red transition-colors">
                        {art.title}
                      </b>
                      {art.description && (
                        <p className="text-sm text-vanich-mute mt-1 mb-0 leading-relaxed whitespace-pre-line">
                          {art.description}
                        </p>
                      )}
                    </div>
                    <time className="text-xs text-vanich-mute text-right font-sans">
                      {art.yearStart ? `${art.yearStart}` : "2026"}
                    </time>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-vanich-mute italic">{notAvailableText}</p>
            )}
          </section>
        </div>

        {/* Cột phải: Sidebar cố định (.aside) */}
        <aside className="sticky top-28 self-start space-y-6">
          {/* Mục lục TOC (.box.toc) */}
          <div className="bg-white border border-vanich-line p-6 shadow-sm">
            <h4 className="font-sans font-semibold text-[11.5px] tracking-[2.5px] uppercase text-vanich-red mb-3.5">
              {isZh ? "档案索引" : "Trong hồ sơ"}
            </h4>
            <nav className="space-y-1 text-sm font-sans">
              {[
                { id: "p1", label: isZh ? "个人简介" : "Giới thiệu" },
                { id: "p2", label: isZh ? "专业擅长" : "Lĩnh vực chuyên môn" },
                {
                  id: "p3",
                  label: featuredProfile?.experiencePillars?.length
                    ? (isZh ? "执业经验" : "Kinh nghiệm và dự án")
                    : (isZh ? "执业历程" : "Dấu mốc nghề nghiệp"),
                },
                { id: "p4", label: isZh ? "教育资质" : "Học vấn & chứng chỉ" },
                { id: "p5", label: isZh ? "典型案例" : "Vụ việc tiêu biểu" },
                { id: "p6", label: isZh ? "法评文章" : "Bài viết của luật sư" },
              ].map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`block py-1.5 pl-3.5 border-l-2 transition-all ${
                    activeSpy === link.id
                      ? "border-vanich-red text-vanich-navy font-semibold"
                      : "border-vanich-line text-vanich-mute hover:border-vanich-red hover:text-vanich-navy"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Widget Đặt lịch (.box.bk) */}
          <div
            id="datlich"
            className="bg-white border border-vanich-line border-t-[3px] border-t-vanich-gold p-6 shadow-sm scroll-mt-28"
          >
            <h4 className="font-sans font-semibold text-[11.5px] tracking-[2.5px] uppercase text-vanich-red mb-3.5">
              {isZh ? "预约律师面谈" : "Đặt lịch với luật sư"}
            </h4>

            {/* Bộ chọn 5 ngày */}
            <div className="grid grid-cols-5 gap-1.5 mb-3.5">
              {availableDays.map((d, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedDayIndex(idx)}
                  className={`border p-2 text-center text-xs font-sans transition-colors cursor-pointer ${
                    selectedDayIndex === idx
                      ? "bg-vanich-navy text-vanich-gold-light border-vanich-navy"
                      : "bg-white text-vanich-ink border-vanich-line hover:border-vanich-red"
                  }`}
                >
                  <span className="block text-[10px] text-vanich-mute-ice-dim uppercase">
                    {d.dayName}
                  </span>
                  <b className="block font-royal font-bold text-lg leading-tight my-0.5">
                    {d.date}
                  </b>
                  <span className="block text-[10px] text-vanich-mute-ice-dim">
                    {d.month}/{d.year}
                  </span>
                </button>
              ))}
            </div>

            {/* Bộ chọn khung giờ */}
            <div className="grid grid-cols-3 gap-1.5 mb-3.5">
              {timeSlots.map((t, idx) => {
                const isBusy =
                  selectedDayIndex !== null &&
                  (selectedDayIndex * 3 + idx) % 4 === 2;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isBusy}
                    onClick={() => setSelectedTime(t)}
                    className={`border py-2 text-center text-xs font-sans font-semibold transition-colors cursor-pointer ${
                      isBusy
                        ? "opacity-35 line-through cursor-not-allowed bg-gray-50 border-vanich-line"
                        : selectedTime === t
                        ? "bg-vanich-red text-white border-vanich-red"
                        : "bg-white text-vanich-ink border-vanich-line hover:border-vanich-red hover:text-vanich-red"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>

            {/* Thông báo slot đã chọn */}
            <p className="text-xs text-vanich-mute font-sans mb-3.5 min-h-[36px]">
              {selectedDayIndex !== null && selectedTime
                ? `${isZh ? "已选时间" : "Lịch hẹn"}: ${availableDays[selectedDayIndex].dayName} ${availableDays[selectedDayIndex].date}/${availableDays[selectedDayIndex].month} lúc ${selectedTime} với Luật sư ${lawyer.fullName}.`
                : isZh
                ? "请选择面谈日期及时间段。"
                : "Chọn ngày và giờ để đặt lịch hẹn."}
            </p>

            <button
              type="button"
              disabled={selectedDayIndex === null || !selectedTime}
              onClick={handleOpenBookingModal}
              className="w-full bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white font-sans font-semibold text-xs tracking-wider uppercase py-3 shadow-[0_8px_20px_rgba(163,23,30,0.3)] hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              {isZh ? "确认预约并填写信息" : "Xác nhận đặt lịch"}
            </button>
          </div>

          {/* Liên hệ trực tiếp */}
          <div className="bg-white border border-vanich-line p-6 shadow-sm text-sm font-sans space-y-2">
            <h4 className="font-semibold text-[11.5px] tracking-[2.5px] uppercase text-vanich-red mb-3">
              {isZh ? "直接联络方式" : "Liên hệ trực tiếp"}
            </h4>
            <p className="m-0 flex items-center gap-2">
              <span className="text-vanich-red">✆</span>
              <a
                href={
                  lawyer.mobilePhone
                    ? `tel:${lawyer.mobilePhone.replace(/\s+/g, "")}`
                    : "tel:0900123456"
                }
                className="hover:text-vanich-red"
              >
                {lawyer.mobilePhone || "0900 123 456"}
              </a>
            </p>
            {lawyer.officePhone && (
              <p className="m-0 flex items-center gap-2">
                <span className="text-vanich-red">☎</span>
                <a
                  href={`tel:${lawyer.officePhone.replace(/\s+/g, "")}`}
                  className="hover:text-vanich-red"
                >
                  {isZh ? `办公电话: ${lawyer.officePhone}` : `SĐT văn phòng: ${lawyer.officePhone}`}
                </a>
              </p>
            )}
            <p className="m-0 flex items-center gap-2">
              <span className="text-vanich-red">✉</span>
              <a
                href={`mailto:${lawyer.email || "thuha@vanichlaw.vn"}`}
                className="hover:text-vanich-red"
              >
                {lawyer.email || "thuha@vanichlaw.vn"}
              </a>
            </p>
            <p className="m-0 flex items-center gap-2">
              <span className="text-vanich-red">微信:</span>
              <span>{lawyer.wechatId || "vanich_thuha"}</span>
            </p>
          </div>
        </aside>
      </div>

      {/* 4. Đồng nghiệp cùng nhóm (.rc3) */}
      <section className="bg-vanich-paper py-16 border-t border-vanich-line">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
          <div className="mb-10">
            <div className="text-[12px] font-sans font-medium tracking-[3px] uppercase text-vanich-red flex items-center mb-2">
              <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">
                团队
              </b>
              {isZh ? "团队协作" : "Đồng nghiệp"}
            </div>
            <h2 className="font-royal font-bold text-3xl sm:text-4xl text-vanich-navy">
              {isZh ? "同组协作律师团队" : "Luật sư cùng nhóm"}
            </h2>
            <p className="text-sm text-vanich-mute font-sans mt-2 m-0">
              Mỗi hồ sơ có luật sư phụ trách chính và một luật sư dự phòng đảm
              bảo tiến độ liên tục.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedLawyers.length > 0
              ? relatedLawyers.map((col) => (
                  <Link
                    key={col.id}
                    href={`/${lang}/lawyers/${col.slug}`}
                    className="bg-white border border-vanich-line flex flex-col shadow-[0_10px_28px_rgba(11,29,63,0.07)] hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(11,29,63,0.14)] transition-all group"
                  >
                    <div className="aspect-[4/3] overflow-hidden border-b-[3px] border-b-vanich-gold bg-vanich-navy">
                      <LawyerAvatar
                        avatarUrl={col.avatarUrl}
                        fullName={col.fullName}
                        seed={col.id}
                      />
                    </div>
                    <div className="p-5 font-sans">
                      <h3 className="font-royal font-bold text-2xl text-vanich-navy group-hover:text-vanich-red transition-colors mb-1">
                        {col.fullName}{" "}
                        {col.latinName && col.latinName !== col.fullName && (
                          <span className="font-chinese font-semibold text-sm text-vanich-red tracking-[2px] ml-1">
                            {col.latinName}
                          </span>
                        )}
                      </h3>
                      <p className="text-sm text-vanich-mute m-0 mb-3">
                        {col.title || col.primaryArea || ""}
                      </p>
                      <span className="text-xs font-semibold text-vanich-red tracking-wide">
                        {isZh ? "查看档案 →" : "Xem hồ sơ →"}
                      </span>
                    </div>
                  </Link>
                ))
              : [
                  {
                    name: "Nguyễn Minh Hoàng",
                    zh: "阮明皇",
                    role: "Luật sư điều hành · Đầu tư, M&A",
                    href: `/${lang}/lawyers`,
                  },
                  {
                    name: "Lê Quốc Bảo",
                    zh: "黎国宝",
                    role: "Luật sư thành viên · Tranh tụng, trọng tài",
                    href: `/${lang}/lawyers`,
                  },
                  {
                    name: "Phạm Ngọc Lan",
                    zh: "范玉兰",
                    role: "Luật sư thành viên · Thu hồi công nợ",
                    href: `/${lang}/lawyers`,
                  },
                ].map((col, idx) => (
                  <Link
                    key={idx}
                    href={col.href}
                    className="bg-white border border-vanich-line flex flex-col shadow-[0_10px_28px_rgba(11,29,63,0.07)] hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(11,29,63,0.14)] transition-all group"
                  >
                    <div className="aspect-[4/3] overflow-hidden border-b-[3px] border-b-vanich-gold bg-vanich-navy">
                      {renderFallbackBust(`col_${idx}`)}
                    </div>
                    <div className="p-5 font-sans">
                      <h3 className="font-royal font-bold text-2xl text-vanich-navy group-hover:text-vanich-red transition-colors mb-1">
                        {col.name}{" "}
                        <span className="font-chinese font-semibold text-sm text-vanich-red tracking-[2px] ml-1">
                          {col.zh}
                        </span>
                      </h3>
                      <p className="text-sm text-vanich-mute m-0 mb-3">
                        {col.role}
                      </p>
                      <span className="text-xs font-semibold text-vanich-red tracking-wide">
                        Xem hồ sơ &rarr;
                      </span>
                    </div>
                  </Link>
                ))}
          </div>
        </div>
      </section>

      {/* 5. Banner kêu gọi liên hệ chân trang (.band) */}
      <section
        className="bg-[radial-gradient(700px_400px_at_90%_0,rgba(194,154,69,0.2),transparent_60%),linear-gradient(135deg,#071530,#102a58)] text-white border-t-4 border-vanich-red py-16 relative overflow-hidden"
        id="lienhe-cta"
      >
        <div
          className="absolute -left-[30px] -bottom-[150px] font-chinese font-bold text-[360px] sm:text-[520px] leading-none text-transparent select-none pointer-events-none"
          style={{ WebkitTextStroke: "1px rgba(194,154,69,0.18)" }}
          aria-hidden="true"
        >
          律
        </div>

        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <div className="text-[12px] font-sans font-medium tracking-[3px] uppercase text-vanich-gold-light flex items-center mb-3">
              <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">
                委托
              </b>
              {isZh ? "法律咨询委托" : "Liên hệ luật sư"}
            </div>
            <h2 className="font-royal font-bold text-3xl sm:text-[46px] text-white leading-tight">
              {isZh ? (
                <>
                  使用越南语或中文与{" "}
                  <i className="text-vanich-gold-light not-italic font-normal">
                    专业律师
                  </i>{" "}
                  直接对话
                </>
              ) : (
                <>
                  Nói chuyện với{" "}
                  <i className="text-vanich-gold-light not-italic font-normal">
                    luật sư
                  </i>{" "}
                  bằng tiếng Việt hoặc 中文
                </>
              )}
            </h2>
            <p className="text-vanich-mute-ice text-sm sm:text-base font-sans mt-2 m-0">
              {isZh
                ? "24个工作小时内迅速答复 · 正式接受委托前以书面形式核算报价"
                : "Phản hồi trong 24 giờ làm việc · Báo phí trước khi nhận vụ việc"}
            </p>
          </div>

          <div className="flex gap-3.5 flex-wrap shrink-0">
            <a
              href="tel:0900123456"
              className="inline-flex items-center gap-2.5 bg-gradient-to-b from-vanich-gold-light to-vanich-gold text-vanich-navy-deep font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-none hover:brightness-110 transition-all"
            >
              Gọi 0900 123 456
            </a>
            <a
              href="mailto:lienhe@vanichlaw.vn"
              className="inline-flex items-center gap-2.5 bg-transparent text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10 transition-all"
            >
              Gửi email
            </a>
          </div>
        </div>
      </section>

      {/* Modal Dialog: Hoàn tất thông tin đặt lịch hẹn với Luật sư */}
      <Dialog open={isBookingModalOpen} onOpenChange={setIsBookingModalOpen}>
        <DialogContent className="max-w-md bg-white border border-vanich-line p-6 shadow-2xl rounded-none">
          <DialogHeader>
            <DialogTitle className="font-royal font-bold text-2xl text-vanich-navy">
              {isZh ? "预约律师面谈申请" : "Đặt lịch hẹn với Luật sư"}
            </DialogTitle>
            <DialogDescription className="font-sans text-xs text-vanich-mute">
              {isZh
                ? `您正在向 ${lawyer.fullName} 律师预约面对面或线上法律咨询。`
                : `Quý khách đang đăng ký lịch làm việc trực tiếp với Luật sư ${lawyer.fullName}.`}
            </DialogDescription>
          </DialogHeader>

          {/* Slot info badge */}
          {selectedDayIndex !== null && selectedTime && (
            <div className="bg-vanich-paper border border-vanich-line p-3 text-xs font-sans text-vanich-navy flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-medium">
                <Calendar className="w-3.5 h-3.5 text-vanich-red" />
                {availableDays[selectedDayIndex].dayName}{" "}
                {availableDays[selectedDayIndex].date}/
                {availableDays[selectedDayIndex].month}/20
                {availableDays[selectedDayIndex].year}
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-vanich-red">
                <Clock className="w-3.5 h-3.5" />
                {selectedTime}
              </span>
            </div>
          )}

          {bookingSubmitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-royal font-bold text-xl text-vanich-navy">
                {isZh ? "预约申请提交成功！" : "Đặt lịch hẹn thành công!"}
              </h4>
              <p className="text-xs text-vanich-mute font-sans max-w-sm mx-auto leading-relaxed">
                {isZh
                  ? `我们已将您的预约信息转交给 ${lawyer.fullName} 律师及万益秘书处。我们将在15分钟内致电 ${clientForm.phone} 与您确认。`
                  : `Yêu cầu của bạn đã được chuyển tới Luật sư ${lawyer.fullName} và Ban thư ký Hãng luật Vạn Ích. Chúng tôi sẽ liên hệ qua số ${clientForm.phone} trong vòng 15 phút để xác nhận.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsBookingModalOpen(false);
                  setBookingSubmitted(false);
                  setSelectedDayIndex(null);
                  setSelectedTime(null);
                  setClientForm({ fullName: "", phone: "", email: "", content: "" });
                }}
                className="mt-4 px-6 py-2.5 bg-vanich-navy text-white text-xs font-sans uppercase tracking-wider hover:bg-vanich-navy/90 transition-all cursor-pointer"
              >
                {isZh ? "关闭" : "Đóng"}
              </button>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} className="space-y-4 font-sans mt-2">
              {bookingError && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3">
                  {bookingError}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-vanich-navy mb-1">
                  {isZh ? "您的姓名 *" : "Họ và tên của bạn *"}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-vanich-mute absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={clientForm.fullName}
                    onChange={(e) =>
                      setClientForm((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    placeholder={isZh ? "例如：张先生 / 李女士" : "Ví dụ: Nguyễn Văn An"}
                    className="w-full text-xs pl-9 pr-3 py-2 border border-vanich-line focus:border-vanich-red focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-vanich-navy mb-1">
                  {isZh ? "联系电话 / 微信 *" : "Số điện thoại / WeChat *"}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-vanich-mute absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={clientForm.phone}
                    onChange={(e) =>
                      setClientForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder={isZh ? "手机号或微信号 (支持 +86 / +84)" : "Số điện thoại di động hoặc ID WeChat"}
                    className="w-full text-xs pl-9 pr-3 py-2 border border-vanich-line focus:border-vanich-red focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-vanich-navy mb-1">
                  Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-vanich-mute absolute left-3 top-2.5" />
                  <input
                    type="email"
                    value={clientForm.email}
                    onChange={(e) =>
                      setClientForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="email@example.com"
                    className="w-full text-xs pl-9 pr-3 py-2 border border-vanich-line focus:border-vanich-red focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-vanich-navy mb-1">
                  {isZh ? "咨询诉求 / 案件简要概述" : "Nội dung cần tư vấn / Tóm tắt vụ việc"}
                </label>
                <div className="relative">
                  <textarea
                    rows={3}
                    value={clientForm.content}
                    onChange={(e) =>
                      setClientForm((prev) => ({ ...prev, content: e.target.value }))
                    }
                    placeholder={
                      isZh
                        ? "请简述您需要咨询的法律事项（如投资并购、合同纠纷、涉外诉讼等）..."
                        : "Tóm tắt ngắn gọn vấn đề pháp lý cần tư vấn (đầu tư, hợp đồng, tranh chấp...)..."
                    }
                    className="w-full text-xs p-3 border border-vanich-line focus:border-vanich-red focus:outline-none resize-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsBookingModalOpen(false)}
                  className="px-4 py-2 border border-vanich-line text-xs font-sans text-vanich-mute hover:text-vanich-navy cursor-pointer transition-colors"
                >
                  {isZh ? "取消" : "Hủy"}
                </button>
                <button
                  type="submit"
                  disabled={createConsultation.isPending}
                  className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white text-xs font-sans font-semibold uppercase tracking-wider shadow-[0_4px_12px_rgba(163,23,30,0.3)] hover:brightness-110 disabled:opacity-50 cursor-pointer transition-all"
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
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Toast thông báo */}
      {toastMessage && (
        <div className="fixed left-1/2 bottom-8 -translate-x-1/2 bg-vanich-navy text-vanich-gold-light border border-vanich-gold px-6 py-3 text-sm font-sans z-[100] shadow-xl animate-fade-in pointer-events-none">
          {toastMessage}
        </div>
      )}
    </>
  );
}
