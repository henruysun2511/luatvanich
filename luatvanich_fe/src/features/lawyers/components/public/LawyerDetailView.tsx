"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  PhoneCall,
  Mail,
  Calendar,
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import {
  usePublicLawyerDetail,
  usePublicLawyers,
} from "../../queries/useLawyersQuery";
import type {
  LawyerDetailPublicItem,
  LawyerPublicItem,
} from "../../types/lawyers.types";

interface LawyerDetailViewProps {
  lang: string;
  slug?: string;
}

const LANG_MAP: Record<string, { vi: string; zh: string; badge: string }> = {
  vi: { vi: "Tiếng Việt", zh: "越南语", badge: "VI" },
  "zh-CN": { vi: "Tiếng Trung (中文)", zh: "中文", badge: "中文" },
  zh: { vi: "Tiếng Trung (中文)", zh: "中文", badge: "中文" },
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

// Hàm vẽ ảnh SVG chân dung fallback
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

  // State cho widget đặt lịch hẹn
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeSpy, setActiveSpy] = useState<string>("p1");

  // Fetch API chi tiết luật sư theo slug
  const {
    data: lawyer,
    isLoading,
    isError,
  } = usePublicLawyerDetail(slug || "", apiLang);

  // Fetch đồng nghiệp cùng nhóm
  const { data: peers = [] } = usePublicLawyers(
    apiLang,
    lawyer?.teamGroup,
  );

  const relatedLawyers = useMemo(() => {
    if (!lawyer) return [];
    return peers.filter((p) => p.id !== lawyer.id).slice(0, 3);
  }, [peers, lawyer]);

  // Phân loại hồ sơ năng lực (Credentials)
  const experienceMilestones = useMemo(
    () =>
      (lawyer?.credentials || [])
        .filter((c) => c.kind === "experience")
        .sort((a, b) => (b.yearStart ?? 0) - (a.yearStart ?? 0)),
    [lawyer?.credentials],
  );

  const educationAndCerts = useMemo(
    () =>
      (lawyer?.credentials || []).filter(
        (c) =>
          c.kind === "education" ||
          c.kind === "certificate" ||
          c.kind === "membership" ||
          c.kind === "award",
      ),
    [lawyer?.credentials],
  );

  const notableCases = useMemo(
    () =>
      (lawyer?.credentials || []).filter((c) => c.kind === "notable_case"),
    [lawyer?.credentials],
  );

  const publications = useMemo(
    () =>
      (lawyer?.credentials || []).filter((c) => c.kind === "publication"),
    [lawyer?.credentials],
  );

  // Tạo 5 ngày làm việc tiếp theo (bỏ qua T7, CN)
  const [availableDays, setAvailableDays] = useState<
    { date: number; month: number; year: string; dayName: string }[]
  >([]);

  useEffect(() => {
    const dayNamesVi = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
    const dayNamesZh = [
      "周日",
      "周一",
      "周二",
      "周三",
      "周四",
      "周五",
      "周六",
    ];
    const days: {
      date: number;
      month: number;
      year: string;
      dayName: string;
    }[] = [];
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

  const handleConfirmBooking = () => {
    if (selectedDayIndex !== null && selectedTime && lawyer) {
      const day = availableDays[selectedDayIndex];
      showToast(
        isZh
          ? `已成功登记预约：${day.dayName} ${day.date}/${day.month} ${selectedTime} 与 ${lawyer.fullName} 律师面谈。`
          : `Đã ghi nhận yêu cầu đặt lịch: ${day.dayName} ${day.date}/${day.month} lúc ${selectedTime} với Luật sư ${lawyer.fullName}.`,
      );
      setSelectedDayIndex(null);
      setSelectedTime(null);
    }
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
      <div className="bg-vanich-navy-deep min-h-[70vh] flex flex-col items-center justify-center px-4 text-center text-white">
        <h2 className="font-royal text-3xl sm:text-5xl font-bold text-vanich-gold-light mb-4">
          {isZh ? "未找到该律师档案" : "Không tìm thấy hồ sơ luật sư"}
        </h2>
        <p className="text-vanich-mute-ice max-w-md mb-8 text-sm sm:text-base leading-relaxed">
          {isZh
            ? "抱歉，您访问的律师档案可能已调整或不存在，请返回律师名录重新查阅。"
            : "Hồ sơ luật sư bạn tìm kiếm không tồn tại hoặc đã được điều chuyển. Vui lòng quay lại danh bạ luật sư."}
        </p>
        <Link
          href={`/${lang}/lawyers`}
          className="inline-flex items-center gap-2 bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white px-6 py-3 text-xs font-semibold uppercase tracking-wider shadow-lg hover:brightness-110 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          {isZh ? "返回律师名录" : "Quay lại danh bạ luật sư"}
        </Link>
      </div>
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
            <b className="font-normal text-vanich-gold-light">
              {lawyer.fullName}
            </b>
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
                  avatarUrl={lawyer.avatarUrl}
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
                {lawyer.title ||
                  lawyer.secondaryTitle ||
                  (isZh ? "执业律师" : "Luật sư thành viên")}
              </span>

              <h1 className="font-royal font-bold text-4xl sm:text-6xl lg:text-7xl leading-tight text-white mt-4 mb-1.5">
                {lawyer.fullName}
              </h1>
              {lawyer.latinName && lawyer.latinName !== lawyer.fullName && (
                <div className="font-chinese font-semibold text-2xl text-vanich-gold-light tracking-[8px] mb-4">
                  {lawyer.latinName}
                </div>
              )}

              <p className="text-vanich-mute-ice text-base sm:text-[17px] max-w-[580px] leading-relaxed mb-5 font-sans">
                {lawyer.bio ||
                  (isZh
                    ? "专注为中越两国跨境企业提供专业法务合规、外商投资准入与商事争议化解。"
                    : "Tư vấn hợp đồng song ngữ, đầu tư nước ngoài và xử lý các vấn đề pháp lý cho doanh nghiệp Việt Nam – Trung Quốc.")}
              </p>

              {/* Chips ngôn ngữ làm việc */}
              <div className="flex gap-2 flex-wrap mb-7">
                {uniqueLangs.length > 0 ? (
                  uniqueLangs.map((c) => {
                    const info = getLangBadge(c);
                    return (
                      <span
                        key={c}
                        className="border border-vanich-gold text-vanich-gold-light font-sans font-semibold text-xs px-3.5 py-1 tracking-wide"
                      >
                        {info.badge} · {isZh ? info.zh : info.vi}
                      </span>
                    );
                  })
                ) : (
                  <span className="border border-vanich-gold text-vanich-gold-light font-sans font-semibold text-xs px-3.5 py-1 tracking-wide">
                    {isZh ? "中文 / 越南语" : "Tiếng Việt / 中文"}
                  </span>
                )}
              </div>

              {/* Nút hành động */}
              <div className="flex gap-3.5 flex-wrap">
                <a
                  href="#datlich"
                  className="inline-flex items-center gap-2.5 bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-[0_8px_20px_rgba(163,23,30,0.3)] hover:brightness-110 hover:gap-4 transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  {isZh ? "预约律师面谈" : "Đặt lịch với luật sư"}
                </a>
                {lawyer.mobilePhone ? (
                  <a
                    href={`tel:${lawyer.mobilePhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2.5 bg-transparent text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10 transition-all"
                  >
                    <PhoneCall className="w-4 h-4" />
                    {isZh
                      ? `致电 ${lawyer.mobilePhone}`
                      : `Gọi ${lawyer.mobilePhone}`}
                  </a>
                ) : (
                  <a
                    href="#lienhe-cta"
                    className="inline-flex items-center gap-2.5 bg-transparent text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10 transition-all"
                  >
                    <PhoneCall className="w-4 h-4" />
                    {isZh ? "致电律所咨询" : "Gọi hotline tư vấn"}
                  </a>
                )}
                {lawyer.wechatId && (
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        isZh
                          ? `微信 ID: ${lawyer.wechatId}`
                          : `WeChat ID: ${lawyer.wechatId}`,
                      )
                    }
                    className="inline-flex items-center gap-2.5 bg-transparent text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10 cursor-pointer transition-all"
                  >
                    WeChat: {lawyer.wechatId}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Khối 4 chỉ số KPI (.kp) */}
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10 -mt-[46px] relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 bg-white shadow-[0_18px_50px_rgba(11,29,63,0.18)] border-t-[3px] border-vanich-gold">
          {/* KPI 1: Số năm kinh nghiệm */}
          <div className="p-6 lg:px-7 lg:py-6 border-r border-vanich-line border-b lg:border-b-0">
            <b className="block font-royal font-bold text-4xl lg:text-[46px] leading-none text-vanich-navy">
              {lawyer.experienceYears ? `${lawyer.experienceYears}+` : "10+"}
            </b>
            <small className="text-vanich-mute text-[13px] font-sans mt-1 block">
              {isZh ? "年涉外实战经验" : "năm hành nghề"}
            </small>
          </div>

          {/* KPI 2: Số hồ sơ xử lý */}
          <div className="p-6 lg:px-7 lg:py-6 border-r-0 lg:border-r border-vanich-line border-b lg:border-b-0">
            <b className="block font-royal font-bold text-4xl lg:text-[46px] leading-none text-vanich-navy">
              {lawyer.casesCount || "300+"}
            </b>
            <small className="text-vanich-mute text-[13px] font-sans mt-1 block">
              {isZh ? "宗已办结涉华案件" : "hồ sơ đã xử lý"}
            </small>
          </div>

          {/* KPI 3: Ngôn ngữ */}
          <div className="p-6 lg:px-7 lg:py-6 border-r border-vanich-line">
            <b className="block font-royal font-bold text-4xl lg:text-[46px] leading-none text-vanich-navy">
              {uniqueLangs.length > 0 ? uniqueLangs.length : 2}
            </b>
            <small className="text-vanich-mute text-[13px] font-sans mt-1 block">
              {isZh ? "门工作语言" : "ngôn ngữ làm việc"}
            </small>
          </div>

          {/* KPI 4: Cam kết phản hồi */}
          <div className="p-6 lg:px-7 lg:py-6">
            <b className="block font-royal font-bold text-4xl lg:text-[46px] leading-none text-vanich-navy">
              24h
            </b>
            <small className="text-vanich-mute text-[13px] font-sans mt-1 block">
              {isZh ? "工作日首轮反馈" : "phản hồi cam kết"}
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
            <p className="text-base sm:text-[17px] leading-[1.9] mb-5 text-vanich-ink-soft whitespace-pre-line">
              {lawyer.bio ||
                (isZh
                  ? "该律师深谙中越跨国法律法规与企业投资流程，能够为涉华企业提供专业、高效与严谨的跨境法律服务。"
                  : "Luật sư có kinh nghiệm sâu sắc trong các vấn đề pháp lý và đầu tư xuyên biên giới Việt Nam – Trung Quốc, hỗ trợ toàn diện các yêu cầu pháp lý của doanh nghiệp.")}
            </p>

            {/* Highlights chips */}
            {lawyer.highlights && lawyer.highlights.length > 0 && (
              <div className="flex gap-2 flex-wrap mt-4 pt-3 border-t border-vanich-line">
                {lawyer.highlights.map((chip, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 bg-[#fbf9f4] border border-[#d6cdbd] text-vanich-navy px-3 py-1.5 text-xs font-semibold"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-vanich-red" />
                    {chip}
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* P2: Lĩnh vực chuyên môn (.sk) */}
          <section
            id="p2"
            className="scroll-mt-28 border-t border-vanich-line pt-10"
          >
            <h2 className="font-royal font-bold text-3xl sm:text-[38px] text-vanich-navy mb-6">
              <span className="block font-sans font-semibold text-xs tracking-[3px] text-vanich-red uppercase mb-2">
                02
              </span>
              {isZh ? "专业业务擅长" : "Lĩnh vực chuyên môn"}
            </h2>

            {lawyer.practiceAreas && lawyer.practiceAreas.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {lawyer.practiceAreas.map((pa) => (
                  <div
                    key={pa.id}
                    className="bg-[#fbf9f4] border border-vanich-line p-4 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <Briefcase className="w-4 h-4 text-vanich-red" />
                      <span className="font-semibold text-sm text-vanich-navy">
                        {pa.name}
                      </span>
                    </div>
                    {pa.isPrimary && (
                      <span className="bg-vanich-navy text-vanich-gold-light text-[10px] uppercase font-bold tracking-wider px-2 py-0.5">
                        {isZh ? "主要专业" : "Trọng tâm"}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-vanich-mute italic">
                {notAvailableText}
              </p>
            )}
          </section>

          {/* P3: Dấu mốc nghề nghiệp (.sp2) */}
          <section
            id="p3"
            className="scroll-mt-28 border-t border-vanich-line pt-10"
          >
            <h2 className="font-royal font-bold text-3xl sm:text-[38px] text-vanich-navy mb-6">
              <span className="block font-sans font-semibold text-xs tracking-[3px] text-vanich-red uppercase mb-2">
                03
              </span>
              {isZh ? "执业历程与里程碑" : "Dấu mốc nghề nghiệp"}
            </h2>

            {experienceMilestones.length > 0 ? (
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
                    {item.description && (
                      <span className="text-[15px] text-vanich-mute leading-relaxed block">
                        {item.description}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-vanich-mute italic">
                {notAvailableText}
              </p>
            )}
          </section>

          {/* P4: Học vấn & chứng chỉ (.ck) */}
          <section
            id="p4"
            className="scroll-mt-28 border-t border-vanich-line pt-10"
          >
            <h2 className="font-royal font-bold text-3xl sm:text-[38px] text-vanich-navy mb-6">
              <span className="block font-sans font-semibold text-xs tracking-[3px] text-vanich-red uppercase mb-2">
                04
              </span>
              {isZh ? "教育背景与资格证书" : "Học vấn & chứng chỉ"}
            </h2>

            {educationAndCerts.length > 0 || lawyer.barAssociation ? (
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
                {educationAndCerts.map((item, idx) => (
                  <li
                    key={item.id || idx}
                    className="flex items-start gap-3 text-base text-vanich-ink-soft pt-2 border-t border-vanich-line"
                  >
                    <span className="w-2 h-2 bg-vanich-red rotate-45 shrink-0 mt-2" />
                    <div>
                      <span>{item.title}</span>
                      {item.institution && (
                        <small className="text-vanich-mute block mt-0.5">
                          {item.institution}
                        </small>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-vanich-mute italic">
                {notAvailableText}
              </p>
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

          {/* P5: Vụ việc tiêu biểu (.cs3) */}
          <section
            id="p5"
            className="scroll-mt-28 border-t border-vanich-line pt-10"
          >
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
                    {cs.institution && (
                      <small className="font-sans font-semibold text-[11px] tracking-[2px] uppercase text-vanich-red block">
                        {cs.institution}
                      </small>
                    )}
                    <b className="block font-royal font-bold text-xl lg:text-2xl text-vanich-navy my-2 leading-tight">
                      {cs.title}
                    </b>
                    {cs.description && (
                      <p className="text-sm text-vanich-mute leading-relaxed m-0">
                        {cs.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-vanich-mute italic">
                {isZh
                  ? "典型案例文档整理中，如需了解特定行业案件成果请直接咨询。"
                  : "Thông tin vụ việc tiêu biểu đang được cập nhật và bảo mật theo quy định đạo đức nghề nghiệp."}
              </p>
            )}

            <p className="text-xs text-vanich-mute-ice-dim mt-3 italic">
              *{" "}
              {isZh
                ? "案件信息已根据保密原则进行脱敏处理，以往办案成果不作为对未来案件结果的绝对保证。"
                : "Thông tin vụ việc đã được ẩn danh theo nguyên tắc bảo mật. Kết quả trong quá khứ không bảo đảm cho mọi vụ việc tương lai."}
            </p>
          </section>

          {/* P6: Bài viết của luật sư (.al) */}
          <section
            id="p6"
            className="scroll-mt-28 border-t border-vanich-line pt-10"
          >
            <h2 className="font-royal font-bold text-3xl sm:text-[38px] text-vanich-navy mb-6">
              <span className="block font-sans font-semibold text-xs tracking-[3px] text-vanich-red uppercase mb-2">
                06
              </span>
              {isZh ? "发表之法评文章" : "Bài viết của luật sư"}
            </h2>

            {publications.length > 0 ? (
              <div className="divide-y divide-vanich-line">
                {publications.map((art, idx) => (
                  <div key={art.id || idx} className="py-4 space-y-1">
                    <b className="font-royal font-bold text-lg text-vanich-navy block">
                      {art.title}
                    </b>
                    {art.description && (
                      <p className="text-xs text-vanich-mute">
                        {art.description}
                      </p>
                    )}
                    {art.institution && (
                      <small className="text-[11px] text-vanich-red">
                        {art.institution}
                      </small>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-vanich-mute italic">
                {isZh
                  ? "暂无公开法评文章。"
                  : "Chưa có bài viết pháp lý công bố."}
              </p>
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
                { id: "p3", label: isZh ? "执业历程" : "Dấu mốc nghề nghiệp" },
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
            className="bg-white border border-vanich-line border-t-[3px] border-t-vanich-gold p-6 shadow-sm"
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
                ? `Lịch hẹn: ${availableDays[selectedDayIndex].dayName} ${availableDays[selectedDayIndex].date}/${availableDays[selectedDayIndex].month} lúc ${selectedTime} với Luật sư ${lawyer.fullName}.`
                : isZh
                ? "请选择面谈日期及时间段。"
                : "Chọn ngày và giờ để đặt lịch."}
            </p>

            <button
              type="button"
              disabled={selectedDayIndex === null || !selectedTime}
              onClick={handleConfirmBooking}
              className="w-full bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white font-sans font-semibold text-xs tracking-wider uppercase py-3 shadow-[0_8px_20px_rgba(163,23,30,0.3)] hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              {isZh ? "确认提交预约" : "Xác nhận đặt lịch"}
            </button>
          </div>

          {/* Liên hệ trực tiếp */}
          <div className="bg-white border border-vanich-line p-6 shadow-sm text-sm font-sans space-y-2.5">
            <h4 className="font-semibold text-[11.5px] tracking-[2.5px] uppercase text-vanich-red mb-3">
              {isZh ? "直接联络方式" : "Liên hệ trực tiếp"}
            </h4>
            <p className="m-0 flex items-center gap-2">
              <span className="text-vanich-red font-bold">✆</span>
              {lawyer.mobilePhone ? (
                <a
                  href={`tel:${lawyer.mobilePhone.replace(/\s+/g, "")}`}
                  className="hover:text-vanich-red"
                >
                  {lawyer.mobilePhone}
                </a>
              ) : (
                <span className="text-vanich-mute">{notAvailableText}</span>
              )}
            </p>
            <p className="m-0 flex items-center gap-2">
              <span className="text-vanich-red font-bold">✉</span>
              {lawyer.email ? (
                <a
                  href={`mailto:${lawyer.email}`}
                  className="hover:text-vanich-red"
                >
                  {lawyer.email}
                </a>
              ) : (
                <span className="text-vanich-mute">{notAvailableText}</span>
              )}
            </p>
            <p className="m-0 flex items-center gap-2">
              <span className="text-vanich-red font-bold">微信:</span>
              <span>{lawyer.wechatId || notAvailableText}</span>
            </p>
            {lawyer.officeName && (
              <p className="m-0 flex items-center gap-2 pt-2 border-t border-vanich-line">
                <span className="text-vanich-red font-bold">📍</span>
                <span className="text-xs text-vanich-mute">
                  {lawyer.officeName}
                </span>
              </p>
            )}
          </div>
        </aside>
      </div>

      {/* 4. Đồng nghiệp cùng nhóm (.rc3) */}
      {relatedLawyers.length > 0 && (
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
                {isZh
                  ? "每个项目配备主办律师及协作团队，确保跨境业务连续高效推进。"
                  : "Mỗi hồ sơ có luật sư phụ trách chính và đội ngũ cộng sự đảm bảo tiến độ liên tục."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedLawyers.map((col) => (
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
              ))}
            </div>
          </div>
        </section>
      )}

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
              Gọi hotline tư vấn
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

      {/* Toast thông báo */}
      {toastMessage && (
        <div className="fixed left-1/2 bottom-8 -translate-x-1/2 bg-vanich-navy text-vanich-gold-light border border-vanich-gold px-6 py-3 text-sm font-sans z-[100] shadow-xl animate-fade-in pointer-events-none">
          {toastMessage}
        </div>
      )}
    </>
  );
}
