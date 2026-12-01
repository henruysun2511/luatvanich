"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { usePublicBookLawyers } from "../../queries/useLawyersQuery";
import type { LawyerPublicItem } from "../../types/lawyers.types";

interface LawyersBookSectionProps {
  lang: string;
}

const VOLUME_NUMERALS = [
  "一", "二", "三", "四", "五", "六", "七", "八", "九", "十",
  "十一", "十二", "十三", "十四", "十五"
];
const PAGE_NUMERALS = ["一", "二", "三", "四"];

const LANG_MAP: Record<string, string> = {
  vi: "VI",
  "zh-CN": "中文",
  zh: "中文",
  en: "EN",
  V: "VI",
  C: "中文",
  E: "EN",
};

const GROUP_OPTIONS = [
  { value: "all", labelVi: "Tất cả đội ngũ", labelZh: "全部团队" },
  { value: "core_leadership", labelVi: "Lãnh đạo nòng cốt", labelZh: "核心领导" },
  { value: "chinese_team", labelVi: "Phía Trung Quốc", labelZh: "中方涉外团队" },
  { value: "vietnamese_team", labelVi: "Phía Việt Nam", labelZh: "越方本土团队" },
  { value: "external_affairs", labelVi: "Đối ngoại & Cố vấn", labelZh: "对外与顾问" },
];

// Hàm vẽ ảnh minh họa chân dung SVG phong cách cổ điển khi ảnh thật chưa tải hoặc fallback
function renderFallbackPortrait(i: number, name: string) {
  const isFemale = i % 2 !== 0;
  const pick = (arr: string[], k: number) => arr[(i * k + (i >> 1)) % arr.length];
  const skin = pick(["#f0cfa8", "#e8bf94", "#f3d6b5", "#e2b68a"], 3);
  const neck = pick(["#dcb68c", "#d4a67a", "#e2c19a", "#cfa073"], 3);
  const hair = pick(["#1b1410", "#2a1a12", "#3a2a20", "#16161a"], 5);
  const suit = pick(
    isFemale
      ? ["#2b3a6b", "#6a2f36", "#3b3b44", "#2e4a45"]
      : ["#1f2a55", "#2d2d35", "#3a2b2a", "#25403c"],
    7
  );
  const bg = pick(["#d9c7a0", "#c8d3d6", "#dcc5b4", "#c9d4c0", "#d5cbe0"], 11);
  const tie = pick(["#b5362a", "#8b3422", "#1a2f86", "#7a6a2a"], 13);
  const glasses = i % 3 === 0;

  const backHair = isFemale
    ? `<path d="M19 50C13 22 27 9 40 9s27 13 21 41l3 32H16z" fill="${hair}"/>`
    : "";
  const topHair = isFemale
    ? `<path d="M24 45C20 22 31 15 41 15c12 0 19 8 15 30-1-13-8-19-18-19-7 3-11 9-14 19z" fill="${hair}"/>`
    : `<path d="M24 41C21 22 31 16 41 16c11 0 18 7 15 25-2-9-8-14-16-14s-13 5-16 14z" fill="${hair}"/>`;

  const bodyClothing = isFemale
    ? `<path d="M31 73l9 15 9-15z" fill="#f6efe0"/><path d="M31 73l9 15-5 12H20z M49 73l-9 15 5 12h15z" fill="${suit}" opacity="0"/>`
    : `<path d="M31 73l9 14 9-14z" fill="#f6efe0"/><path d="M38 80h4l2 18-4 2-4-2z" fill="${tie}"/><path d="M31 73l9 14-4 3-8-12zM49 73l-9 14 4 3 8-12z" fill="#fff" opacity=".85"/>`;

  const glassesSvg = glasses
    ? `<g fill="none" stroke="#3a2414" stroke-width="1.1"><circle cx="33.5" cy="43" r="5"/><circle cx="46.5" cy="43" r="5"/><path d="M38.5 43h3"/></g>`
    : "";

  return (
    <svg
      viewBox="0 0 80 100"
      className="w-full h-full block"
      role="img"
      aria-label={`Ảnh chân dung ${name}`}
      dangerouslySetInnerHTML={{
        __html: `
        <defs>
          <linearGradient id="pt_g${i}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="${bg}"/>
            <stop offset="1" stop-color="#b79a6e"/>
          </linearGradient>
        </defs>
        <rect width="80" height="100" fill="url(#pt_g${i})"/>
        ${backHair}
        <path d="M4 100c2-22 18-28 36-28s34 6 36 28z" fill="${suit}"/>
        ${bodyClothing}
        <rect x="34" y="57" width="12" height="18" rx="5" fill="${neck}"/>
        <ellipse cx="25.5" cy="44" rx="2.6" ry="4" fill="${skin}"/>
        <ellipse cx="54.5" cy="44" rx="2.6" ry="4" fill="${skin}"/>
        <ellipse cx="40" cy="42" rx="15" ry="18" fill="${skin}"/>
        ${topHair}
        <g stroke="${hair}" stroke-width="1.4" stroke-linecap="round">
          <path d="M31 38.5h5M44 38.5h5"/>
        </g>
        <circle cx="34" cy="43" r="1.5" fill="#2a1a12"/>
        <circle cx="46" cy="43" r="1.5" fill="#2a1a12"/>
        ${glassesSvg}
        <path d="M40 44l-1.5 6h3" fill="none" stroke="#b78760" stroke-width="1"/>
        <path d="M35.5 54.5q4.5 3 9 0" fill="none" stroke="#8a4a3a" stroke-width="1.3" stroke-linecap="round"/>
      `,
      }}
    />
  );
}

export function LawyersBookSection({ lang }: LawyersBookSectionProps) {
  const isZh = lang === "zh-CN" || lang === "zh";
  const apiLang = isZh ? "zh-CN" : "vi";

  // Phân trang theo Quyển / Tập (mỗi quyển 24 luật sư = 4 trang x 6 luật sư)
  const [selectedGroup, setSelectedGroup] = useState<string>("all");
  const [volume, setVolume] = useState<number>(1);

  // Trạng thái lật trang: 0 = Bìa đóng, 1 = Mở trang 1-2, 2 = Mở trang 3-4, 3 = Trang cuối (跋)
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [scaleFactor, setScaleFactor] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  // Gọi API chuyên dụng cho Book Section
  const { data: bookResponse, isLoading, isError } = usePublicBookLawyers({
    lang: apiLang,
    page: volume,
    limit: 24,
    teamGroup: selectedGroup !== "all" ? selectedGroup : undefined,
  });

  const lawyers = bookResponse?.items ?? [];
  const pagination = bookResponse?.pagination;
  const totalPages = pagination?.totalPages || 1;
  const totalCount = pagination?.total || 0;

  // Chia 24 luật sư của tập hiện tại vào 4 trang sách (mỗi trang tối đa 6 vị)
  const bookPages = useMemo(() => {
    const p1 = lawyers.slice(0, 6);
    const p2 = lawyers.slice(6, 12);
    const p3 = lawyers.slice(12, 18);
    const p4 = lawyers.slice(18, 24);

    const getGroupLabel = (isVi: boolean) => {
      const g = GROUP_OPTIONS.find((opt) => opt.value === selectedGroup);
      if (!g || g.value === "all") {
        return isVi ? `Quyển ${volume}` : `第${VOLUME_NUMERALS[volume - 1] || volume}卷`;
      }
      return isVi ? `${g.labelVi} · Quyển ${volume}` : `${g.labelZh} · 第${VOLUME_NUMERALS[volume - 1] || volume}卷`;
    };

    return [
      {
        index: 0,
        titleVi: `${getGroupLabel(true)} (Trang 1)`,
        titleZh: `${getGroupLabel(false)}（第一页）`,
        members: p1,
      },
      {
        index: 1,
        titleVi: `${getGroupLabel(true)} (Trang 2)`,
        titleZh: `${getGroupLabel(false)}（第二页）`,
        members: p2,
      },
      {
        index: 2,
        titleVi: `${getGroupLabel(true)} (Trang 3)`,
        titleZh: `${getGroupLabel(false)}（第三页）`,
        members: p3,
      },
      {
        index: 3,
        titleVi: `${getGroupLabel(true)} (Trang 4)`,
        titleZh: `${getGroupLabel(false)}（第四页）`,
        members: p4,
      },
    ];
  }, [lawyers, volume, selectedGroup]);

  const BOOK_W = 600;
  const BOOK_H = 760;
  const TOTAL_LEAVES = 3;

  const currentVolumeChar = VOLUME_NUMERALS[volume - 1] || `${volume}`;

  const TAB_LABELS = [
    isZh ? `封面（第${currentVolumeChar}卷）` : `Bìa sách (Quyển ${volume})`,
    isZh ? "第一 – 二页" : "Trang 一 – 二",
    isZh ? "第三 – 四页" : "Trang 三 – 四",
    isZh ? "结语" : "Lời cuối",
  ];

  // Tự động tính toán tỷ lệ scale vừa vặn khung nhìn
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const k = Math.min(1.15, (w - 60) / (2 * BOOK_W), (h - 180) / BOOK_H);
      setScaleFactor(Math.max(0.35, k));
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Lật trang bằng phím mũi tên
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setCurrentStep((prev) => Math.min(TOTAL_LEAVES, prev + 1));
      } else if (e.key === "ArrowLeft") {
        setCurrentStep((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const goToStep = (step: number) => {
    setCurrentStep(Math.max(0, Math.min(TOTAL_LEAVES, step)));
  };

  const handleGroupChange = (groupVal: string) => {
    setSelectedGroup(groupVal);
    setVolume(1);
    if (currentStep === 0) {
      // Giữ nguyên ở bìa
    } else {
      setCurrentStep(1); // Mở trang 1-2 của quyển mới
    }
  };

  const handleVolumeChange = (newVol: number) => {
    if (newVol < 1 || newVol > totalPages) return;
    setVolume(newVol);
    if (currentStep === 0) {
      // Giữ nguyên bìa
    } else {
      setCurrentStep(1); // Mở trang 1-2 của quyển mới
    }
  };

  // Render một thẻ luật sư trong vở cổ trang
  const renderLawyerCard = (item: LawyerPublicItem, index: number) => {
    const detailUrl = `/${lang}/lawyers/${item.slug}`;
    const sealChar = isZh
      ? item.fullName[0] || "万"
      : item.latinName
      ? item.latinName[0]
      : item.fullName[0] || "万";

    const focusText =
      item.highlights && item.highlights.length > 0
        ? item.highlights.slice(0, 2).join(" · ")
        : item.primaryArea || item.bio || "";

    const langs =
      item.languages && item.languages.length > 0
        ? item.languages
        : ["vi", "zh-CN"];

    return (
      <Link
        key={item.id}
        href={detailUrl}
        className="flex gap-3 items-start p-3 border-b border-vanich-red-rust/35 odd:border-r hover:bg-vanich-red-warm/10 transition-colors cursor-pointer group"
      >
        {/* Khung ảnh chân dung cổ điển màu thật (.ph) */}
        <div className="relative shrink-0 w-[96px] h-[122px] p-1 bg-[#fbf3dc] border-[1.5px] border-vanich-red-rust shadow-[2px_3px_6px_rgba(60,30,10,0.3)] group-hover:rotate-0 transition-transform overflow-hidden">
          {item.avatarUrl ? (
            <img
              src={item.avatarUrl}
              alt={item.fullName}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            renderFallbackPortrait(index, item.fullName)
          )}
          {/* Con dấu triện đỏ vuông góc dưới (.sl) */}
          <span className="absolute -right-2 -bottom-2 w-7 h-7 bg-vanich-red-warm text-vanich-gold-wash font-chinese font-bold text-sm leading-7 text-center -rotate-4 shadow-[0_0_0_1.5px_rgba(251,238,208,0.8),1px_2px_3px_rgba(0,0,0,0.3)]">
            {sealChar}
          </span>
        </div>

        {/* Thông tin (.inf) */}
        <div className="flex-1 min-w-0 font-serif">
          <div className="mb-1 leading-tight">
            <b className="block font-bold text-[15px] text-vanich-ink-brown group-hover:text-vanich-red-warm transition-colors truncate">
              {item.fullName}
            </b>
            {item.latinName && item.latinName !== item.fullName && (
              <i className="font-chinese font-semibold text-xs text-vanich-red-rust tracking-wider not-italic">
                {item.latinName}
              </i>
            )}
          </div>
          <p className="m-0 mb-1 text-xs font-semibold text-vanich-ink-brown leading-normal truncate">
            {item.title}
            {item.academicTitle ? ` · ${item.academicTitle}` : ""}
          </p>
          <div className="text-xs text-[#6b4a30] italic leading-tight line-clamp-2">
            {focusText}
          </div>
          <div className="flex gap-1 mt-2">
            {langs.map((c, i) => (
              <span
                key={i}
                className="border border-vanich-red-warm text-vanich-red-warm font-semibold text-[9px] px-1.5 py-0.2 tracking-wider"
              >
                {LANG_MAP[c] || c.toUpperCase()}
              </span>
            ))}
          </div>
        </div>
      </Link>
    );
  };

  // Render một trang sách (.pg)
  const renderBookPage = (pageIdx: number, pageNum: number, isRightPage: boolean) => {
    const pageData = bookPages[pageIdx];
    if (!pageData) return null;

    const title = isZh ? pageData.titleZh : pageData.titleVi;
    const subTitle = isZh ? pageData.titleVi : pageData.titleZh;

    const startIndex = (volume - 1) * 24 + pageIdx * 6 + 1;
    const endIndex = Math.min(
      startIndex + pageData.members.length - 1,
      totalCount
    );

    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#f8e9c2,#f3e2b4_55%,#edd5a0)] p-6 select-none overflow-hidden font-serif">
        {/* Khung viền đỏ son đôi (.fr) */}
        <div className="absolute inset-3 border-2 border-vanich-red-rust/75 pointer-events-none">
          <div className="absolute inset-1 border border-vanich-red-rust/50" />
        </div>

        {/* Header trang (.hd2) */}
        <div className="flex justify-between items-baseline border-b-2 border-vanich-red-rust mx-2 pt-2 pb-1.5 mb-2">
          <div className="flex items-baseline gap-2 truncate max-w-[340px]">
            <b className="font-bold text-lg text-vanich-ink-brown truncate">
              {title}
            </b>
            {totalCount > 0 && pageData.members.length > 0 && (
              <span className="text-[11px] font-semibold text-vanich-red-rust">
                [{startIndex}–{endIndex}/{totalCount}]
              </span>
            )}
          </div>
          <i className="font-chinese font-bold text-base text-vanich-red-warm tracking-[2px] not-italic truncate max-w-[180px]">
            {subTitle}
          </i>
        </div>

        {/* Lưới luật sư */}
        <div className="grid grid-cols-2 grid-rows-3 mx-2 h-[calc(100%-110px)]">
          {pageData.members.map((item, idx) =>
            renderLawyerCard(item, (volume - 1) * 24 + pageIdx * 6 + idx)
          )}

          {/* Nếu trang có ít hơn 6 thành viên -> Render khung triện phong cách cổ điển lấp đầy cân đối */}
          {pageData.members.length < 6 && (
            <div
              className={`${
                pageData.members.length === 0
                  ? "col-span-2 row-span-3"
                  : pageData.members.length <= 2
                  ? "col-span-2 row-span-2"
                  : pageData.members.length <= 4
                  ? "col-span-2 row-span-1"
                  : "col-span-1 row-span-1"
              } m-1 p-4 border border-dashed border-vanich-red-rust/50 bg-[#faeed0]/70 flex items-center justify-center gap-4`}
            >
              <div className="shrink-0 w-12 h-12 border-2 border-vanich-red-warm text-vanich-red-warm grid grid-cols-2 font-chinese font-bold text-xs leading-none text-center p-1 items-center -rotate-2 select-none shadow-sm">
                <span>万</span>
                <span>益</span>
                <span>律</span>
                <span>所</span>
              </div>
              <div className="text-xs text-vanich-ink-brown leading-relaxed max-w-[280px]">
                <b className="block text-vanich-red-warm font-bold text-xs sm:text-sm mb-0.5">
                  {isZh
                    ? "中越双向赋能 · 权威涉外法务"
                    : "Đầu mối pháp lý & Cố vấn cấp cao Việt – Trung"}
                </b>
                <span className="text-[11.5px] text-[#5a3a22]">
                  {isZh
                    ? "熟练运用双语直接办案，竭诚为跨境企业与投资者提供务实合规的法律方案。"
                    : "Làm việc trực tiếp bằng song ngữ Việt – Trung. Cam kết đồng hành cùng doanh nghiệp và nhà đầu tư."}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Số trang Hán tự ở chân trang (.pn) */}
        <div className="absolute bottom-5 left-0 right-0 text-center font-chinese font-semibold text-sm tracking-[3px] text-vanich-red-rust">
          — {PAGE_NUMERALS[pageNum]} —
        </div>

        {/* Góc gấp lật trang (.corner) */}
        <span
          role="button"
          tabIndex={0}
          aria-label={isRightPage ? "Lật trang sau" : "Lật trang trước"}
          onClick={(e) => {
            e.stopPropagation();
            goToStep(isRightPage ? currentStep + 1 : currentStep - 1);
          }}
          className={`absolute bottom-0 w-14 h-14 cursor-pointer z-20 hover:w-20 hover:h-20 transition-all ${
            isRightPage
              ? "right-0 bg-[linear-gradient(135deg,transparent_50%,rgba(120,80,30,0.35)_50%,#e8cf95_52%,#f7ebc6)]"
              : "left-0 bg-[linear-gradient(225deg,transparent_50%,rgba(120,80,30,0.35)_50%,#e8cf95_52%,#f7ebc6)]"
          }`}
        />
      </div>
    );
  };

  // Trang Lời cuối (Colophon / 跋)
  const renderColophonPage = () => (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#f8e9c2,#f3e2b4_55%,#edd5a0)] p-6 select-none font-serif">
      <div className="absolute inset-3 border-2 border-vanich-red-rust/75 pointer-events-none">
        <div className="absolute inset-1 border border-vanich-red-rust/50" />
      </div>

      <div className="flex flex-col items-center text-center px-6 pt-6">
        <div className="font-chinese text-8xl text-vanich-red-warm mt-6 select-none leading-none">
          跋
        </div>
        <p className="font-bold text-lg text-vanich-ink-brown mt-2 mb-2 font-serif">
          {isZh ? "万益律所结语" : "Lời cuối"}
        </p>
        <p className="text-[14.5px] text-[#5a3a22] max-w-[420px] leading-relaxed mb-4">
          {isZh
            ? "名录中每一位律师均熟练运用中文、越南语或中越英三语直接办案，竭诚为跨境企业与投资者提供务实合规的法律方案。"
            : "Mỗi luật sư trong cuốn danh bạ này đều làm việc trực tiếp bằng tiếng Việt, tiếng Trung hoặc song ngữ. Hãy chọn người phù hợp nhất với vụ việc của bạn."}
        </p>

        <dl className="text-left text-sm max-w-[380px] w-full border-t border-vanich-red-rust/30 pt-3 space-y-2 text-vanich-ink-brown">
          <div>
            <dt className="font-bold text-xs uppercase tracking-wider text-vanich-red-rust">
              {isZh ? "热线电话" : "Điện thoại hotline"}
            </dt>
            <dd className="font-semibold text-base mt-0.5">033 887 5783 · 037 504 2370</dd>
          </div>
          <div>
            <dt className="font-bold text-xs uppercase tracking-wider text-vanich-red-rust">
              {isZh ? "电子邮箱" : "Thư điện tử"}
            </dt>
            <dd className="font-semibold text-base mt-0.5">vanichglobal@gmail.com</dd>
          </div>
          <div>
            <dt className="font-bold text-xs uppercase tracking-wider text-vanich-red-rust">
              {isZh ? "河内总部地址" : "Trụ sở Hà Nội"}
            </dt>
            <dd className="font-semibold text-sm mt-0.5">
              Số 17 đường số 23, KĐT Thành phố Giao Lưu, phường Đông Ngạc, Hà Nội
            </dd>
          </div>
        </dl>

        {/* Con dấu đỏ Vạn Ích Luật Sở */}
        <div className="w-16 border-2 border-vanich-red-warm text-vanich-red-warm grid grid-cols-2 font-chinese font-bold text-base leading-tight text-center p-1 mt-6 -rotate-2 select-none opacity-90 shadow-sm">
          <span>万</span>
          <span>益</span>
          <span>律</span>
          <span>所</span>
        </div>

        <p className="text-[11px] text-[#5a3a22]/70 mt-4">
          © 2026 Luật Vạn Ích · 广西万益（河内）律师事务所
        </p>
      </div>

      <div className="absolute bottom-5 left-0 right-0 text-center font-chinese font-semibold text-sm tracking-[3px] text-vanich-red-rust">
        — 终 —
      </div>

      {/* Góc lật về trang trước */}
      <span
        role="button"
        tabIndex={0}
        aria-label="Lật trang trước"
        onClick={() => goToStep(currentStep - 1)}
        className="absolute bottom-0 left-0 w-14 h-14 cursor-pointer z-20 hover:w-20 hover:h-20 transition-all bg-[linear-gradient(225deg,transparent_50%,rgba(120,80,30,0.35)_50%,#e8cf95_52%,#f7ebc6)]"
      />
    </div>
  );

  if (isError) return null;

  return (
    <section className="relative py-14 lg:py-20 bg-[repeating-linear-gradient(90deg,#c9ab80_0_7px,#bf9f72_7px_9px),#c4a477] overflow-hidden border-t-4 border-t-vanich-red-rust shadow-inner">
      {/* Tiêu đề mục cuốn vở cổ trang */}
      <div className="text-center px-4 mb-3">
        <h2 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-vanich-ink-brown tracking-[2px] mb-2 uppercase">
          {isZh ? "万益涉外律师团队名录" : "Danh mục Đội ngũ luật sư"}
        </h2>
        <span className="font-serif font-semibold text-xs tracking-[3px] uppercase text-[#5a3a22]">
          {isZh
            ? "涉外法律专家 · 中越双向赋能 · 万益律所"
            : "Chuyên gia pháp lý & Cố vấn cấp cao · Luật Vạn Ích"}
        </span>
      </div>

      {/* Bộ lọc phân loại theo nhóm đội ngũ */}
      <div className="flex flex-wrap justify-center gap-2 mb-4 px-4 font-serif">
        {GROUP_OPTIONS.map((grp) => {
          const isSelected = selectedGroup === grp.value;
          return (
            <button
              key={grp.value}
              type="button"
              onClick={() => handleGroupChange(grp.value)}
              className={`px-3 py-1.5 text-xs sm:text-sm tracking-wide transition-all border shadow-sm ${
                isSelected
                  ? "bg-vanich-red-warm text-vanich-gold-wash border-vanich-red-rust font-bold scale-105"
                  : "bg-[#fbf3dc]/90 text-vanich-ink-brown border-vanich-red-rust/50 hover:bg-vanich-gold-warm"
              }`}
            >
              {isZh ? grp.labelZh : grp.labelVi}
            </button>
          );
        })}
      </div>

      {/* Thanh chuyển Quyển / Tập (Volume Switcher) */}
      <div className="flex items-center justify-center gap-2 mb-4 px-4 flex-wrap font-serif">
        <button
          type="button"
          disabled={volume <= 1 || isLoading}
          onClick={() => handleVolumeChange(volume - 1)}
          className="bg-vanich-gold-warm border-[1.5px] border-vanich-red-rust text-vanich-ink-brown font-semibold text-xs sm:text-sm px-3 py-1 hover:bg-vanich-red-rust hover:text-vanich-gold-wash disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          ⟪ {isZh ? "上一卷" : "Quyển trước"}
        </button>

        <div className="flex items-center gap-1 overflow-x-auto max-w-full px-1 py-0.5">
          {Array.from({ length: totalPages }, (_, idx) => {
            const volNum = idx + 1;
            const isCurrent = volNum === volume;
            const char = VOLUME_NUMERALS[idx] || `${volNum}`;
            return (
              <button
                key={volNum}
                type="button"
                onClick={() => handleVolumeChange(volNum)}
                className={`min-w-[32px] h-[30px] px-2 text-xs font-chinese font-bold border transition-colors ${
                  isCurrent
                    ? "bg-vanich-red-rust text-vanich-gold-wash border-vanich-red-rust"
                    : "bg-[#fbf3dc]/80 text-vanich-ink-brown border-vanich-red-rust/40 hover:bg-vanich-gold-warm"
                }`}
              >
                {isZh ? `第${char}卷` : `Q.${char}`}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={volume >= totalPages || isLoading}
          onClick={() => handleVolumeChange(volume + 1)}
          className="bg-vanich-gold-warm border-[1.5px] border-vanich-red-rust text-vanich-ink-brown font-semibold text-xs sm:text-sm px-3 py-1 hover:bg-vanich-red-rust hover:text-vanich-gold-wash disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          {isZh ? "下一卷" : "Quyển sau"} ⟫
        </button>

        {totalCount > 0 && (
          <span className="text-xs font-semibold text-[#5a3a22] ml-2">
            ({totalCount} {isZh ? "位律师" : "luật sư"})
          </span>
        )}
      </div>

      {/* Khung chứa cuốn sách cổ 3D (Desktop & Tablet) */}
      <div className="hidden lg:flex flex-col items-center justify-center relative w-full px-4">
        {/* Vùng fit scale */}
        <div
          ref={containerRef}
          style={{
            width: `${BOOK_W * 2 * scaleFactor}px`,
            height: `${BOOK_H * scaleFactor}px`,
          }}
          className="relative my-2"
        >
          {/* Tọa độ perspective scale */}
          <div
            style={{
              width: `${BOOK_W * 2}px`,
              height: `${BOOK_H}px`,
              transform: `scale(${scaleFactor})`,
              transformOrigin: "0 0",
              perspective: "2800px",
            }}
            className="absolute left-0 top-0"
          >
            {/* Đổ bóng nền cuốn sách */}
            <div className="absolute left-[5%] right-[5%] -bottom-7 h-10 bg-[radial-gradient(ellipse_at_center,rgba(40,20,5,0.45),transparent_70%)] filter blur-md" />

            {/* Khối Book 3D Container */}
            <div
              style={{
                transformStyle: "preserve-3d",
                transition: "transform 1s cubic-bezier(0.5, 0.1, 0.2, 1)",
                transform:
                  currentStep === 0
                    ? "translateX(-25%)"
                    : currentStep === TOTAL_LEAVES
                    ? "translateX(25%)"
                    : "translateX(0)",
              }}
              className="absolute inset-0"
            >
              {/* TỜ 0: Bìa trước (Front Cover) & Trang 1 (Trang 一) */}
              <div
                style={{
                  width: `${BOOK_W}px`,
                  height: `${BOOK_H}px`,
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  transition: "transform 1.05s cubic-bezier(0.55, 0.05, 0.25, 1)",
                  transform: currentStep >= 1 ? "rotateY(-180deg)" : "rotateY(0deg)",
                  zIndex: currentStep >= 1 ? 1 : 30,
                }}
                className="absolute left-1/2 top-0"
              >
                {/* Mặt trước Tờ 0: Bìa sách xanh gấm chỉ trắng cổ (.cov.cloth) */}
                <div
                  onClick={() => goToStep(1)}
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  className="absolute inset-0 rounded-r bg-[linear-gradient(135deg,#1a2f86,#12236a)] shadow-[6px_8px_24px_rgba(30,15,0,0.4)] cursor-pointer select-none overflow-hidden"
                >
                  {/* Đường chỉ khâu sách cổ điển (.st) */}
                  <svg
                    className="absolute left-0 top-0 w-[70px] h-full pointer-events-none drop-shadow-[1px_1.5px_0_rgba(0,0,0,0.35)]"
                    viewBox="0 0 70 760"
                    preserveAspectRatio="none"
                  >
                    <g stroke="#f2f2ea" strokeWidth="3.4" fill="none" strokeLinecap="round">
                      <path d="M44 40V720" />
                      <path d="M0 40H44M0 170H44M0 370H44M0 530H44M0 720H44" />
                    </g>
                  </svg>

                  {/* Nhãn thẻ tên dán trên bìa (.lab) */}
                  <div className="absolute left-[240px] top-14 w-[210px] h-[600px] bg-vanich-gold-warm border border-[#1b1b1b] p-2 shadow-lg">
                    <div className="h-full border-[1.5px] border-[#1b1b1b] flex flex-col items-center justify-between py-6 bg-gradient-to-b from-[#fbf3dc] to-[#f1e4bf]">
                      <div className="flex flex-col items-center text-[#16227a] font-chinese font-bold text-5xl tracking-[10px] space-y-3 mt-4">
                        <span>万</span>
                        <span>益</span>
                        <span>律</span>
                        <span>师</span>
                        <span>名</span>
                        <span>录</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <span className="font-chinese font-bold text-lg text-vanich-red-warm tracking-widest">
                          第{currentVolumeChar}卷
                        </span>
                        <span className="w-14 border-2 border-vanich-red-warm text-vanich-red-warm grid grid-cols-2 font-chinese font-bold text-base leading-tight text-center p-1 -rotate-2">
                          <span>万</span>
                          <span>益</span>
                          <span>律</span>
                          <span>所</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="absolute left-0 right-0 bottom-8 text-center text-vanich-gold-warm/80 font-serif font-semibold text-xs tracking-[4px] uppercase">
                    Luật Vạn Ích · Quyển {volume}
                  </span>
                  <span className="absolute right-6 top-6 text-vanich-gold-warm/80 font-serif font-semibold text-[11px] tracking-widest uppercase animate-pulse">
                    {isZh ? "轻触翻开名录" : "Chạm để mở danh mục"}
                  </span>
                </div>

                {/* Mặt sau Tờ 0: Trang 1 (Trang 一) */}
                <div
                  style={{
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  className="absolute inset-0"
                >
                  {renderBookPage(0, 0, false)}
                </div>
              </div>

              {/* TỜ 1: Trang 2 (Trang 二) & Trang 3 (Trang 三) */}
              <div
                style={{
                  width: `${BOOK_W}px`,
                  height: `${BOOK_H}px`,
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  transition: "transform 1.05s cubic-bezier(0.55, 0.05, 0.25, 1)",
                  transform: currentStep >= 2 ? "rotateY(-180deg)" : "rotateY(0deg)",
                  zIndex: currentStep >= 2 ? 2 : 20,
                }}
                className="absolute left-1/2 top-0"
              >
                {/* Mặt trước Tờ 1: Trang 2 (Trang 二) */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  className="absolute inset-0"
                >
                  {renderBookPage(1, 1, true)}
                </div>

                {/* Mặt sau Tờ 1: Trang 3 (Trang 三) */}
                <div
                  style={{
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  className="absolute inset-0"
                >
                  {renderBookPage(2, 2, false)}
                </div>
              </div>

              {/* TỜ 2: Trang 4 (Trang 四) & Trang Lời cuối (跋) */}
              <div
                style={{
                  width: `${BOOK_W}px`,
                  height: `${BOOK_H}px`,
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  transition: "transform 1.05s cubic-bezier(0.55, 0.05, 0.25, 1)",
                  transform: currentStep >= 3 ? "rotateY(-180deg)" : "rotateY(0deg)",
                  zIndex: currentStep >= 3 ? 3 : 10,
                }}
                className="absolute left-1/2 top-0"
              >
                {/* Mặt trước Tờ 2: Trang 4 (Trang 四) */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  className="absolute inset-0"
                >
                  {renderBookPage(3, 3, true)}
                </div>

                {/* Mặt sau Tờ 2: Lời cuối (Colophon / 跋) */}
                <div
                  style={{
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  className="absolute inset-0"
                >
                  {renderColophonPage()}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Thanh nút điều khiển lật trang (.ctl) */}
        <div className="flex gap-3 items-center justify-center flex-wrap mt-6 font-serif">
          <button
            type="button"
            disabled={currentStep === 0}
            onClick={() => goToStep(0)}
            className="bg-vanich-gold-warm border-[1.5px] border-vanich-red-rust text-vanich-ink-brown font-semibold text-xs sm:text-sm px-4 py-2 hover:bg-vanich-red-rust hover:text-vanich-gold-wash disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            ⟲ {isZh ? "返回封面" : "Về bìa"}
          </button>
          <button
            type="button"
            disabled={currentStep === 0}
            onClick={() => goToStep(currentStep - 1)}
            className="bg-vanich-gold-warm border-[1.5px] border-vanich-red-rust text-vanich-ink-brown font-semibold text-xs sm:text-sm px-4 py-2 hover:bg-vanich-red-rust hover:text-vanich-gold-wash disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            &larr; {isZh ? "上一页" : "Trang trước"}
          </button>
          <span className="min-w-[150px] text-center font-bold text-sm text-vanich-ink-brown px-2">
            {TAB_LABELS[currentStep]}
          </span>
          <button
            type="button"
            disabled={currentStep === TOTAL_LEAVES}
            onClick={() => goToStep(currentStep + 1)}
            className="bg-vanich-gold-warm border-[1.5px] border-vanich-red-rust text-vanich-ink-brown font-semibold text-xs sm:text-sm px-4 py-2 hover:bg-vanich-red-rust hover:text-vanich-gold-wash disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {isZh ? "下一页" : "Trang sau"} &rarr;
          </button>
        </div>

        {/* Tab nhảy nhanh đến các trang */}
        <div className="flex gap-2 justify-center mt-3 flex-wrap font-serif">
          {TAB_LABELS.map((label, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goToStep(idx)}
              className={`border-b-2 font-semibold text-xs sm:text-[13px] px-3 py-1 cursor-pointer transition-colors ${
                currentStep === idx
                  ? "border-vanich-red-warm text-vanich-red-warm font-bold"
                  : "border-transparent text-[#4a2e18] hover:text-vanich-red-warm"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Giao diện sổ phẳng cổ trang cho màn hình điện thoại & máy tính bảng (Mobile / Tablet Responsive) */}
      <div className="block lg:hidden max-w-lg mx-auto px-4 mt-6 font-serif">
        <div className="text-center mb-4">
          <span className="inline-block bg-vanich-red-rust text-vanich-gold-wash font-chinese text-xs tracking-widest px-3 py-1">
            {isZh
              ? `万益律师团队名录 · 第${currentVolumeChar}卷（${lawyers.length}位）`
              : `Danh mục Đội ngũ · Quyển ${volume} (${lawyers.length} luật sư)`}
          </span>
        </div>

        <div className="space-y-6">
          {bookPages
            .filter((p) => p.members.length > 0)
            .map((page, pIdx) => (
              <div
                key={pIdx}
                className="bg-[#fbf3dc] border-2 border-vanich-red-rust p-4 shadow-md"
              >
                <div className="flex justify-between items-baseline border-b-2 border-vanich-red-rust pb-2 mb-3">
                  <b className="font-bold text-base text-vanich-ink-brown">
                    {isZh ? page.titleZh : page.titleVi}
                  </b>
                  <i className="font-chinese font-bold text-sm text-vanich-red-warm tracking-wider not-italic">
                    {isZh ? page.titleVi : page.titleZh}
                  </i>
                </div>

                <div className="divide-y divide-vanich-red-rust/30">
                  {page.members.map((item, idx) => {
                    return (
                      <Link
                        key={item.id}
                        href={`/${lang}/lawyers/${item.slug}`}
                        className="flex gap-3 items-center py-3 group"
                      >
                        <div className="w-16 h-20 shrink-0 border border-vanich-red-rust p-0.5 bg-white shadow-sm relative overflow-hidden">
                          {item.avatarUrl ? (
                            <img
                              src={item.avatarUrl}
                              alt={item.fullName}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            renderFallbackPortrait(
                              (volume - 1) * 24 + pIdx * 6 + idx,
                              item.fullName
                            )
                          )}
                          <span className="absolute -right-1 -bottom-1 w-5 h-5 bg-vanich-red-warm text-vanich-gold-wash font-chinese text-[11px] leading-5 text-center">
                            {isZh
                              ? item.fullName[0] || "万"
                              : item.latinName
                              ? item.latinName[0]
                              : item.fullName[0] || "万"}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <b className="block text-sm text-vanich-ink-brown group-hover:text-vanich-red-warm transition-colors truncate">
                            {item.fullName}{" "}
                            {item.latinName && item.latinName !== item.fullName && (
                              <span className="font-chinese text-xs text-vanich-red-rust ml-1">
                                {item.latinName}
                              </span>
                            )}
                          </b>
                          <p className="text-xs text-[#5a3a22] m-0 mb-1 truncate">
                            {item.title}
                            {item.academicTitle ? ` · ${item.academicTitle}` : ""}
                          </p>
                          <p className="text-[11px] text-[#7a4e2f] italic line-clamp-1 m-0">
                            {item.highlights && item.highlights.length > 0
                              ? item.highlights.slice(0, 2).join(" · ")
                              : item.primaryArea || item.bio || ""}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}