"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  X,
  Grid,
  List,
  PhoneCall,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { usePublicLawyers } from "../../queries/useLawyersQuery";
import type { LawyerPublicItem, LawyerTeamGroup } from "../../types/lawyers.types";
import { LawyerBookingDialog } from "./LawyerBookingDialog";
import { EmptyState } from "@/components/ui/empty-state";
import { CardGridSkeleton } from "@/components/ui/loading-skeleton";
import { LAWYERS_PAGE } from "@/constants/lawyers.constants";

interface LawyersDirectorySectionProps {
  lang: string;
}

const GROUP_LABELS: Record<LawyerTeamGroup, { vi: string; zh: string }> = LAWYERS_PAGE.groups;

const LANG_MAP: Record<string, { vi: string; zh: string; badge: string }> = {
  vi: { vi: "Tiếng Việt", zh: "越南语", badge: "VI" },
  "zh-CN": { vi: "Tiếng Trung (中文)", zh: "中文", badge: "中文" },
  zh: { vi: "Tiếng Trung (中文)", zh: "中文", badge: "中文" },
  en: { vi: "Tiếng Anh", zh: "英语", badge: "EN" },
};

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const HR_COLORS = ["#1b1718", "#2a1c16", "#3a2a22", "#161214"];

function normalizeLangCode(code: string): string {
  const lower = code.trim().toLowerCase();
  if (lower === "zh-cn" || lower === "zh") return "zh-CN";
  return lower;
}

function getLangDisplay(code: string) {
  const normalized = normalizeLangCode(code);
  return (
    LANG_MAP[normalized] || {
      vi: code.toUpperCase(),
      zh: code.toUpperCase(),
      badge: code.toUpperCase(),
    }
  );
}

function getInitialLetter(lawyer: LawyerPublicItem, isZh: boolean): string {
  const raw = (isZh ? lawyer.latinName || lawyer.fullName : lawyer.fullName || "").trim();
  if (!raw) return "";
  const lastWord = raw.split(/\s+/).pop() || raw;
  const normalized = lastWord
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toUpperCase();
  const match = normalized.match(/[A-Z]/);
  return match ? match[0] : "";
}

// Hàm vẽ ảnh SVG chân dung fallback theo giao diện hiện tại
function renderLawyerBust(id: string, index: number) {
  const hairColor = HR_COLORS[index % HR_COLORS.length];
  const isMale = index % 2 === 0;
  const gradId = `dir_b_${id.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 100 125"
      preserveAspectRatio="xMidYMin slice"
      className="w-full h-full block"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2c4a88" />
          <stop offset="100%" stopColor="#0b1d3f" />
        </linearGradient>
      </defs>
      <rect width="100" height="125" fill={`url(#${gradId})`} />
      <circle cx="50" cy="52" r="40" fill="#f0d28a" opacity="0.12" />
      {!isMale && (
        <path d="M28 62c-7-34 11-48 22-48s29 14 22 48v30H28z" fill={hairColor} />
      )}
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
      <path d="M34 48c-2-20 32-20 32 0-6-9-26-9-32 0z" fill={hairColor} />
    </svg>
  );
}

function LawyerDirectoryAvatar({
  lawyer,
  index,
}: {
  lawyer: LawyerPublicItem;
  index: number;
}) {
  const [imgError, setImgError] = useState(false);

  if (lawyer.avatarUrl && !imgError) {
    return (
      <img
        src={lawyer.avatarUrl}
        alt={lawyer.fullName}
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  return renderLawyerBust(lawyer.id, index);
}

function getPageNumbers(currentPage: number, totalPages: number): (number | string)[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "...", totalPages];
  }
  if (currentPage >= totalPages - 3) {
    return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }
  return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
}

export function LawyersDirectorySection({ lang }: LawyersDirectorySectionProps) {
  const isZh = lang === "zh" || lang === "zh-CN";
  const apiLang = isZh ? "zh-CN" : "vi";

  const { data: lawyers = [], isLoading, isError, refetch } = usePublicLawyers(apiLang);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [selectedLangs, setSelectedLangs] = useState<string[]>([]);
  const [selectedOffices, setSelectedOffices] = useState<string[]>([]);
  const [selectedGroups, setSelectedGroups] = useState<LawyerTeamGroup[]>([]);
  const [selectedLetter, setSelectedLetter] = useState<string>("");
  const [sortBy, setSortBy] = useState<"default" | "az" | "exp">("default");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [pageSize, setPageSize] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [bookingLawyer, setBookingLawyer] = useState<LawyerPublicItem | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const directoryRef = useRef<HTMLDivElement>(null);

  const handleOpenBooking = (lawyerToBook?: LawyerPublicItem | null) => {
    setBookingLawyer(lawyerToBook || null);
    setIsBookingOpen(true);
  };

  // Tự động quay về trang 1 khi đổi bộ lọc hoặc từ khóa tìm kiếm
  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchQuery,
    selectedAreas,
    selectedLangs,
    selectedOffices,
    selectedGroups,
    selectedLetter,
    sortBy,
    pageSize,
  ]);

  // Nhận từ khóa từ thanh tìm kiếm ở banner đầu trang
  useEffect(() => {
    const handleExternalSearch = (event: Event) => {
      const query = (event as CustomEvent<string>).detail;
      setSearchQuery(typeof query === "string" ? query : "");
    };

    window.addEventListener("lawyer-search", handleExternalSearch);
    return () => window.removeEventListener("lawyer-search", handleExternalSearch);
  }, []);

  // Dynamic filter options extracted from API data
  const areaOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const l of lawyers) {
      if (l.primaryArea) {
        counts.set(l.primaryArea, (counts.get(l.primaryArea) || 0) + 1);
      }
    }
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [lawyers]);

  const langOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const l of lawyers) {
      const uniqueLangs = new Set((l.languages || []).map(normalizeLangCode));
      for (const code of uniqueLangs) {
        counts.set(code, (counts.get(code) || 0) + 1);
      }
    }
    return Array.from(counts.entries()).map(([code, count]) => ({ code, count }));
  }, [lawyers]);

  const officeOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const l of lawyers) {
      if (l.officeName) {
        counts.set(l.officeName, (counts.get(l.officeName) || 0) + 1);
      }
    }
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [lawyers]);

  const groupOptions = useMemo(() => {
    const counts = new Map<LawyerTeamGroup, number>();
    for (const l of lawyers) {
      counts.set(l.teamGroup, (counts.get(l.teamGroup) || 0) + 1);
    }
    return (Object.keys(GROUP_LABELS) as LawyerTeamGroup[])
      .map((key) => ({ key, count: counts.get(key) || 0 }))
      .filter((item) => item.count > 0);
  }, [lawyers]);

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const l of lawyers) {
      const initial = getInitialLetter(l, isZh);
      if (initial) set.add(initial);
    }
    return set;
  }, [lawyers, isZh]);

  const toggleItem = <T,>(list: T[], item: T, setter: (val: T[]) => void) => {
    if (list.includes(item)) {
      setter(list.filter((x) => x !== item));
    } else {
      setter([...list, item]);
    }
  };

  const handleResetFilters = () => {
    setSelectedAreas([]);
    setSelectedLangs([]);
    setSelectedOffices([]);
    setSelectedGroups([]);
    setSelectedLetter("");
    setSearchQuery("");
  };

  // Filter and Sort Data
  const filteredLawyers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = lawyers.filter((item) => {
      if (selectedAreas.length > 0 && (!item.primaryArea || !selectedAreas.includes(item.primaryArea))) {
        return false;
      }
      if (selectedLangs.length > 0) {
        const itemLangs = (item.languages || []).map(normalizeLangCode);
        if (!selectedLangs.every((c) => itemLangs.includes(c))) {
          return false;
        }
      }
      if (selectedOffices.length > 0 && (!item.officeName || !selectedOffices.includes(item.officeName))) {
        return false;
      }
      if (selectedGroups.length > 0 && !selectedGroups.includes(item.teamGroup)) {
        return false;
      }
      if (selectedLetter && getInitialLetter(item, isZh) !== selectedLetter) {
        return false;
      }
      if (q) {
        const fullStr = [
          item.fullName,
          item.latinName,
          item.title,
          item.primaryArea,
          item.officeName,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!fullStr.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === "default") {
        return (a.displayOrder ?? 0) - (b.displayOrder ?? 0);
      }
      if (sortBy === "az") {
        const sourceA = isZh ? a.latinName || a.fullName : a.fullName;
        const sourceB = isZh ? b.latinName || b.fullName : b.fullName;
        const lastNameA = sourceA.trim().split(/\s+/).pop() || sourceA;
        const lastNameB = sourceB.trim().split(/\s+/).pop() || sourceB;
        const locale = isZh ? "zh-CN" : "vi";
        return lastNameA.localeCompare(lastNameB, locale) || sourceA.localeCompare(sourceB, locale);
      }
      return (b.experienceYears ?? 0) - (a.experienceYears ?? 0);
    });

    return list;
  }, [
    lawyers,
    searchQuery,
    selectedAreas,
    selectedLangs,
    selectedOffices,
    selectedGroups,
    selectedLetter,
    sortBy,
    isZh,
  ]);

  const totalItems = filteredLawyers.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  const paginatedLawyers = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * pageSize;
    return filteredLawyers.slice(startIndex, startIndex + pageSize);
  }, [filteredLawyers, safeCurrentPage, pageSize]);

  const pageNumbers = useMemo(() => {
    return getPageNumbers(safeCurrentPage, totalPages);
  }, [safeCurrentPage, totalPages]);

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === safeCurrentPage) return;
    setCurrentPage(newPage);
    if (directoryRef.current) {
      directoryRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeFiltersCount =
    selectedAreas.length +
    selectedLangs.length +
    selectedOffices.length +
    selectedGroups.length +
    (selectedLetter ? 1 : 0);

  return (
    <section className="bg-[#fbf9f4] text-[#121c2d] py-16 lg:py-24 border-t border-vanich-line-soft">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        {/* Section Header & Search bar */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-vanich-line-soft">
            <div>
              <div className="inline-flex items-center gap-2 text-vanich-red text-xs font-bold tracking-[3px] uppercase mb-2">
                <span className="font-chinese text-sm">律所人才</span>
                <span>{isZh ? "高级律师团队" : "Hồ sơ & Tra cứu"}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-vanich-navy">
                {isZh ? "全方位律师名录检索" : "Tra cứu danh bạ luật sư"}
              </h2>
              <p className="text-vanich-mute-mid text-sm sm:text-base mt-2 max-w-2xl">
                {isZh
                  ? "支持按执业领域、中英越语言能力、所属分所与职务筛选，快速预约适合您事务的专业律师。"
                  : "Lọc theo lĩnh vực chuyên môn, ngôn ngữ làm việc, văn phòng và chữ cái đầu để tìm luật sư phù hợp nhất."}
              </p>
            </div>

            {/* Quick Search Input */}
            <div className="w-full md:w-80 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isZh ? "搜索姓名、拼音、专业领域..." : "Tìm tên, chức danh, lĩnh vực..."}
                className="w-full pl-10 pr-4 py-3 bg-white border border-[#d6cdbd] focus:border-vanich-red focus:outline-none text-sm text-[#121c2d] shadow-sm rounded-none"
              />
              <Search className="w-4 h-4 text-vanich-mute-light absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main Grid: Sidebar + Results */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 items-start">
          {/* Mobile Filter Toggle Button */}
          <div className="lg:hidden flex justify-between items-center bg-white p-4 border border-vanich-line-soft">
            <span className="text-sm font-semibold text-vanich-navy">
              {isZh ? `找到 ${filteredLawyers.length} 位律师` : `Tìm thấy ${filteredLawyers.length} luật sư`}
            </span>
            <button
              type="button"
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="inline-flex items-center gap-2 bg-vanich-navy text-vanich-gold-light px-4 py-2 text-xs font-semibold uppercase tracking-wider"
            >
              <Filter className="w-4 h-4" />
              {isZh ? "筛选条件" : "Bộ lọc"} {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>
          </div>

          {/* Sidebar Filter Component */}
          <aside
            className={`bg-white border border-vanich-line-soft border-t-4 border-t-vanich-red p-6 shadow-sm sticky top-24 ${
              mobileFilterOpen ? "block" : "hidden lg:block"
            }`}
          >
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-vanich-line-soft">
              <h3 className="font-serif font-bold text-xl text-vanich-navy">
                {isZh ? "筛选条件" : "Bộ lọc"}
              </h3>
              {(activeFiltersCount > 0 || searchQuery) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-xs text-vanich-red hover:underline font-semibold"
                >
                  {isZh ? "清空全部" : "Xóa lọc"}
                </button>
              )}
            </div>

            {/* Filter Group: Lĩnh vực */}
            {areaOptions.length > 0 && (
              <div className="py-4 border-b border-vanich-line-soft">
                <h4 className="text-[11px] font-bold text-vanich-red uppercase tracking-[2px] mb-3">
                  {isZh ? "执业领域" : "Lĩnh vực chuyên môn"}
                </h4>
                <div className="space-y-2">
                  {areaOptions.map(({ name, count }) => {
                    const isChecked = selectedAreas.includes(name);
                    return (
                      <label
                        key={name}
                        className="flex items-center justify-between text-sm text-vanich-ink-soft cursor-pointer hover:text-vanich-red gap-2"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleItem(selectedAreas, name, setSelectedAreas)}
                            className="w-4 h-4 shrink-0 accent-vanich-red rounded-none cursor-pointer"
                          />
                          <span className="truncate">{name}</span>
                        </div>
                        <span className="text-xs text-vanich-mute-light shrink-0">({count})</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Filter Group: Ngôn ngữ */}
            {langOptions.length > 0 && (
              <div className="py-4 border-b border-vanich-line-soft">
                <h4 className="text-[11px] font-bold text-vanich-red uppercase tracking-[2px] mb-3">
                  {isZh ? "工作语言" : "Ngôn ngữ làm việc"}
                </h4>
                <div className="space-y-2">
                  {langOptions.map(({ code, count }) => {
                    const info = getLangDisplay(code);
                    const isChecked = selectedLangs.includes(code);
                    return (
                      <label
                        key={code}
                        className="flex items-center justify-between text-sm text-vanich-ink-soft cursor-pointer hover:text-vanich-red"
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleItem(selectedLangs, code, setSelectedLangs)}
                            className="w-4 h-4 accent-vanich-red rounded-none cursor-pointer"
                          />
                          <span>{isZh ? info.zh : info.vi}</span>
                        </div>
                        <span className="text-xs text-vanich-mute-light">({count})</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Filter Group: Văn phòng */}
            {officeOptions.length > 0 && (
              <div className="py-4 border-b border-vanich-line-soft">
                <h4 className="text-[11px] font-bold text-vanich-red uppercase tracking-[2px] mb-3">
                  {isZh ? "所属分所" : "Văn phòng làm việc"}
                </h4>
                <div className="space-y-2">
                  {officeOptions.map(({ name, count }) => {
                    const isChecked = selectedOffices.includes(name);
                    return (
                      <label
                        key={name}
                        className="flex items-center justify-between text-sm text-vanich-ink-soft cursor-pointer hover:text-vanich-red gap-2"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleItem(selectedOffices, name, setSelectedOffices)}
                            className="w-4 h-4 shrink-0 accent-vanich-red rounded-none cursor-pointer"
                          />
                          <span className="truncate">{name}</span>
                        </div>
                        <span className="text-xs text-vanich-mute-light shrink-0">({count})</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Filter Group: Nhóm đội ngũ */}
            {groupOptions.length > 0 && (
              <div className="pt-4">
                <h4 className="text-[11px] font-bold text-vanich-red uppercase tracking-[2px] mb-3">
                  {isZh ? "团队分组" : "Nhóm đội ngũ"}
                </h4>
                <div className="space-y-2">
                  {groupOptions.map(({ key, count }) => {
                    const isChecked = selectedGroups.includes(key);
                    return (
                      <label
                        key={key}
                        className="flex items-center justify-between text-sm text-vanich-ink-soft cursor-pointer hover:text-vanich-red"
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleItem(selectedGroups, key, setSelectedGroups)}
                            className="w-4 h-4 accent-vanich-red rounded-none cursor-pointer"
                          />
                          <span>{isZh ? GROUP_LABELS[key].zh : GROUP_LABELS[key].vi}</span>
                        </div>
                        <span className="text-xs text-vanich-mute-light">({count})</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>

          {/* Result Content */}
          <div ref={directoryRef} id="danh-sach-luat-su" className="flex-1 min-w-0 scroll-mt-28">
            {/* Top Bar: Counter, Sorting, Layout switch */}
            <div className="flex flex-wrap justify-between items-center gap-4 bg-white p-4 border border-vanich-line-soft mb-4">
              <span className="text-sm text-vanich-mute-mid">
                {isZh ? (
                  <>
                    显示 <b>{totalItems === 0 ? 0 : (safeCurrentPage - 1) * pageSize + 1}–{Math.min(safeCurrentPage * pageSize, totalItems)}</b> / 共 <b>{totalItems}</b> 位律师 (第 <b>{safeCurrentPage}</b>/{totalPages} 页)
                  </>
                ) : (
                  <>
                    Hiển thị <b>{totalItems === 0 ? 0 : (safeCurrentPage - 1) * pageSize + 1}–{Math.min(safeCurrentPage * pageSize, totalItems)}</b> trên <b>{totalItems}</b> luật sư (Trang <b>{safeCurrentPage}</b>/{totalPages})
                  </>
                )}
              </span>

              <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                {/* Page Size */}
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-vanich-mute-mid">
                  <span>{isZh ? "每页" : "Trang"}</span>
                  <select
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                    className="border border-vanich-line-soft bg-white px-2 py-1.5 text-xs text-[#121c2d] focus:outline-none cursor-pointer"
                  >
                    <option value={12}>12</option>
                    <option value={24}>24</option>
                    <option value={48}>48</option>
                  </select>
                </div>

                {/* Sort */}
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-vanich-mute-mid">
                  <span>{isZh ? "排序" : "Sắp xếp"}</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as "default" | "az" | "exp")}
                    className="border border-vanich-line-soft bg-white px-2.5 py-1.5 text-xs text-[#121c2d] focus:outline-none cursor-pointer"
                  >
                    <option value="default">{isZh ? "默认排序" : "Thứ tự sắp xếp"}</option>
                    <option value="az">{isZh ? "姓名 A–Z" : "Tên A–Z"}</option>
                    <option value="exp">{isZh ? "从业经验" : "Số năm kinh nghiệm"}</option>
                  </select>
                </div>

                {/* View Mode */}
                <div className="flex border border-vanich-line-soft">
                  <button
                    type="button"
                    aria-label="Dạng lưới"
                    onClick={() => setViewMode("grid")}
                    className={`p-1.5 ${
                      viewMode === "grid"
                        ? "bg-vanich-navy text-vanich-gold-light"
                        : "bg-white text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Dạng danh sách"
                    onClick={() => setViewMode("list")}
                    className={`p-1.5 ${
                      viewMode === "list"
                        ? "bg-vanich-navy text-vanich-gold-light"
                        : "bg-white text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* A-Z Initial Letter Filter Bar */}
            <div className="bg-white border border-vanich-line-soft px-4 py-3 mb-6 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-vanich-red uppercase tracking-[1.5px] mr-2">
                {isZh ? "首字母" : "Chữ cái"}
              </span>
              <button
                type="button"
                onClick={() => setSelectedLetter("")}
                className={`px-2.5 py-1 text-xs font-semibold transition-colors ${
                  selectedLetter === ""
                    ? "bg-vanich-navy text-vanich-gold-light"
                    : "bg-[#fbf9f4] text-vanich-ink-soft hover:bg-vanich-line-soft/50"
                }`}
              >
                {isZh ? "全部" : "Tất cả"}
              </button>
              {ALPHABET.map((letter) => {
                const hasAny = availableLetters.has(letter);
                const isSelected = selectedLetter === letter;
                return (
                  <button
                    key={letter}
                    type="button"
                    disabled={!hasAny}
                    onClick={() => setSelectedLetter(isSelected ? "" : letter)}
                    className={`w-7 h-7 text-xs font-semibold transition-colors ${
                      isSelected
                        ? "bg-vanich-navy text-vanich-gold-light"
                        : hasAny
                        ? "bg-[#fbf9f4] text-vanich-navy hover:bg-vanich-red hover:text-white"
                        : "text-gray-300 cursor-not-allowed"
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>

            {/* Loading State */}
            {isLoading && (
              <CardGridSkeleton count={6} cols={3} />
            )}

            {/* Error State */}
            {!isLoading && isError && (
              <EmptyState
                title={isZh ? "暂时无法加载律师名录" : "Không thể tải danh bạ luật sư"}
                description={
                  isZh
                    ? "网络连接不稳定或服务暂时受限。请检查您的网络并点击重试。"
                    : "Kết nối mạng hoặc hệ thống tạm thời gián đoạn. Vui lòng nhấn thử lại để tải lại dữ liệu."
                }
                actionText={isZh ? "重新加载" : "Thử lại ngay"}
                onAction={() => refetch()}
                hanziSeal="师"
              />
            )}

            {/* Empty State */}
            {!isLoading && !isError && filteredLawyers.length === 0 && (
              <EmptyState
                title={
                  lawyers.length === 0
                    ? isZh
                      ? "暂无公开的律师资料"
                      : "Chưa có hồ sơ luật sư công khai"
                    : isZh
                    ? "未找到匹配条件的律师"
                    : "Không tìm thấy luật sư phù hợp"
                }
                description={
                  lawyers.length === 0
                    ? isZh
                      ? "律师名录正在编撰录入中，敬请期待。"
                      : "Hồ sơ các luật sư thành viên đang được cập nhật đầy đủ."
                    : isZh
                    ? "未找到匹配您当前筛选条件的律师。请尝试清除或放宽筛选条件。"
                    : "Không tìm thấy luật sư phù hợp với tiêu chí lọc hiện tại. Vui lòng xóa bớt điều kiện lọc hoặc tìm kiếm lại."
                }
                actionText={
                  activeFiltersCount > 0 || searchQuery
                    ? isZh
                      ? "重置所有条件"
                      : "Xóa tất cả bộ lọc"
                    : undefined
                }
                onAction={
                  activeFiltersCount > 0 || searchQuery
                    ? handleResetFilters
                    : undefined
                }
                hanziSeal="师"
              />
            )}

            {/* Grid / List Cards */}
            {!isLoading && !isError && filteredLawyers.length > 0 && (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                    : "space-y-4"
                }
              >
                {paginatedLawyers.map((lawyer, idx) => {
                  const detailHref = `/${lang}/lawyers/${lawyer.slug}`;
                  const sealChar = (
                    lawyer.fullName?.trim()?.[0] ||
                    lawyer.latinName?.trim()?.[0] ||
                    "L"
                  ).toUpperCase();
                  const uniqueLangs = Array.from(
                    new Set((lawyer.languages || []).map(normalizeLangCode))
                  );

                  if (viewMode === "list") {
                    return (
                      <article
                        key={lawyer.id}
                        className="bg-white border border-vanich-line-soft flex flex-col sm:flex-row hover:border-vanich-gold hover:shadow-lg transition-all"
                      >
                        <Link
                          href={detailHref}
                          className="w-full sm:w-44 h-48 sm:h-auto shrink-0 relative overflow-hidden bg-vanich-navy border-b sm:border-b-0 sm:border-r-2 border-r-vanich-gold block group"
                        >
                          <LawyerDirectoryAvatar lawyer={lawyer} index={idx} />
                          <span className="absolute right-2 bottom-2 w-7 h-7 bg-vanich-red text-vanich-gold-wash font-chinese text-sm leading-7 text-center shadow-md">
                            {sealChar}
                          </span>
                        </Link>

                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3 className="font-serif text-2xl font-bold text-vanich-navy">
                                <Link
                                  href={detailHref}
                                  className="hover:text-vanich-red transition-colors"
                                >
                                  {lawyer.fullName}
                                </Link>
                              </h3>
                              {lawyer.latinName && lawyer.latinName !== lawyer.fullName && (
                                <span className="font-chinese text-sm font-bold text-vanich-red tracking-wider">
                                  {lawyer.latinName}
                                </span>
                              )}
                            </div>
                            <p className="text-xs font-semibold text-vanich-mute-light uppercase tracking-wider mt-0.5">
                              {[
                                lawyer.title ||
                                  GROUP_LABELS[lawyer.teamGroup]?.[isZh ? "zh" : "vi"],
                                lawyer.officeName,
                                lawyer.experienceYears
                                  ? `${lawyer.experienceYears} ${isZh ? "年经验" : "năm kinh nghiệm"}`
                                  : null,
                              ]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>

                            {/* Badges */}
                            {uniqueLangs.length > 0 && (
                              <div className="flex gap-1.5 my-2.5">
                                {uniqueLangs.map((c) => (
                                  <span
                                    key={c}
                                    className="border border-vanich-gold text-vanich-gold-bronze text-[10px] font-bold px-1.5 py-0.5 tracking-wider uppercase"
                                  >
                                    {getLangDisplay(c).badge}
                                  </span>
                                ))}
                              </div>
                            )}

                            {lawyer.primaryArea && (
                              <p className="text-sm text-[#4b5563] italic">
                                {isZh
                                  ? `专长领域：${lawyer.primaryArea}`
                                  : `Lĩnh vực: ${lawyer.primaryArea}`}
                              </p>
                            )}
                          </div>

                          <div className="flex gap-2.5 mt-4 pt-3 border-t border-vanich-paper-pale">
                            <Link
                              href={detailHref}
                              className="bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white text-xs font-semibold uppercase tracking-wider px-4 py-2 hover:brightness-110 transition-all text-center flex-1"
                            >
                              {isZh ? "查看详情" : "Xem hồ sơ"}
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleOpenBooking(lawyer)}
                              className="border border-vanich-red text-vanich-red hover:bg-vanich-red hover:text-white text-xs font-semibold uppercase tracking-wider px-3 py-2 transition-all text-center cursor-pointer"
                            >
                              {isZh ? "预约咨询" : "Đặt lịch"}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  }

                  // Grid Card
                  return (
                    <article
                      key={lawyer.id}
                      className="bg-white border border-vanich-line-soft flex flex-col hover:border-vanich-gold hover:shadow-xl hover:-translate-y-1 transition-all"
                    >
                      <Link
                        href={detailHref}
                        className="relative block aspect-[3/4] overflow-hidden bg-vanich-navy border-b-2 border-b-vanich-gold group"
                      >
                        <LawyerDirectoryAvatar lawyer={lawyer} index={idx} />
                        <span className="absolute right-3 bottom-3 w-8 h-8 bg-vanich-red text-vanich-gold-wash font-chinese font-bold text-base leading-8 text-center shadow-md">
                          {sealChar}
                        </span>
                      </Link>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-serif text-xl font-bold text-vanich-navy">
                              <Link
                                href={detailHref}
                                className="hover:text-vanich-red transition-colors"
                              >
                                {lawyer.fullName}
                              </Link>
                            </h3>
                            {lawyer.latinName && lawyer.latinName !== lawyer.fullName && (
                              <span className="font-chinese text-xs font-bold text-vanich-red tracking-widest">
                                {lawyer.latinName}
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-semibold text-vanich-mute-light uppercase tracking-wider mt-0.5 line-clamp-1">
                            {lawyer.title ||
                              GROUP_LABELS[lawyer.teamGroup]?.[isZh ? "zh" : "vi"]}
                          </p>

                          {/* Badges */}
                          {uniqueLangs.length > 0 && (
                            <div className="flex gap-1.5 my-3">
                              {uniqueLangs.map((c) => (
                                <span
                                  key={c}
                                  className="border border-vanich-gold text-vanich-gold-bronze text-[10px] font-bold px-1.5 py-0.5 tracking-wider uppercase"
                                >
                                  {getLangDisplay(c).badge}
                                </span>
                              ))}
                            </div>
                          )}

                          {lawyer.primaryArea && (
                            <p className="text-xs text-[#4b5563] italic line-clamp-2">
                              {lawyer.primaryArea}
                            </p>
                          )}
                          {(lawyer.officeName || lawyer.experienceYears) && (
                            <p className="text-[11px] text-vanich-mute-light mt-2">
                              {[
                                lawyer.officeName,
                                lawyer.experienceYears
                                  ? `${lawyer.experienceYears} ${isZh ? "年经验" : "năm kinh nghiệm"}`
                                  : null,
                              ]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          )}
                        </div>

                        <div className="flex gap-2 mt-5 pt-3 border-t border-vanich-paper-pale">
                          <Link
                            href={detailHref}
                            className="bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-2 hover:brightness-110 transition-all text-center flex-1"
                          >
                            {isZh ? "查看详情" : "Xem hồ sơ"}
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleOpenBooking(lawyer)}
                            className="border border-vanich-red text-vanich-red hover:bg-vanich-red hover:text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-2 transition-all text-center cursor-pointer"
                          >
                            {isZh ? "预约咨询" : "Đặt lịch"}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Pagination Controls */}
            {!isLoading && !isError && totalPages > 1 && (
              <nav
                aria-label="Phân trang danh bạ luật sư"
                className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-vanich-line-soft font-serif"
              >
                <div className="text-xs text-vanich-mute-mid">
                  {isZh ? (
                    <>
                      正在显示第 <b>{safeCurrentPage}</b> / <b>{totalPages}</b> 页 (共 <b>{totalItems}</b> 位律师)
                    </>
                  ) : (
                    <>
                      Trang <b>{safeCurrentPage}</b> / <b>{totalPages}</b> (Tổng số <b>{totalItems}</b> luật sư)
                    </>
                  )}
                </div>

                <div className="flex items-center gap-1.5 flex-wrap justify-center">
                  {/* First Page */}
                  <button
                    type="button"
                    disabled={safeCurrentPage === 1}
                    onClick={() => handlePageChange(1)}
                    title={isZh ? "第一页" : "Trang đầu"}
                    className="w-9 h-9 flex items-center justify-center border text-xs transition-colors disabled:opacity-30 disabled:cursor-not-allowed bg-white border-vanich-line-soft text-vanich-navy hover:bg-vanich-navy hover:text-vanich-gold-light hover:border-vanich-navy"
                  >
                    <ChevronsLeft className="w-4 h-4" />
                  </button>

                  {/* Previous Page */}
                  <button
                    type="button"
                    disabled={safeCurrentPage === 1}
                    onClick={() => handlePageChange(safeCurrentPage - 1)}
                    title={isZh ? "上一页" : "Trang trước"}
                    className="w-9 h-9 flex items-center justify-center border text-xs transition-colors disabled:opacity-30 disabled:cursor-not-allowed bg-white border-vanich-line-soft text-vanich-navy hover:bg-vanich-navy hover:text-vanich-gold-light hover:border-vanich-navy"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {/* Page Numbers */}
                  {pageNumbers.map((p, pIdx) => {
                    if (p === "...") {
                      return (
                        <span
                          key={`ellipsis-${pIdx}`}
                          className="w-9 h-9 flex items-center justify-center text-xs text-vanich-mute-mid font-sans select-none"
                        >
                          …
                        </span>
                      );
                    }
                    const pageNum = p as number;
                    const isActive = pageNum === safeCurrentPage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-9 h-9 flex items-center justify-center border text-xs font-semibold transition-all ${
                          isActive
                            ? "bg-vanich-navy text-vanich-gold-light border-vanich-navy shadow-sm"
                            : "bg-white border-vanich-line-soft text-vanich-ink-mid hover:bg-vanich-line-soft/40 hover:text-vanich-navy"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  {/* Next Page */}
                  <button
                    type="button"
                    disabled={safeCurrentPage === totalPages}
                    onClick={() => handlePageChange(safeCurrentPage + 1)}
                    title={isZh ? "下一页" : "Trang sau"}
                    className="w-9 h-9 flex items-center justify-center border text-xs transition-colors disabled:opacity-30 disabled:cursor-not-allowed bg-white border-vanich-line-soft text-vanich-navy hover:bg-vanich-navy hover:text-vanich-gold-light hover:border-vanich-navy"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Last Page */}
                  <button
                    type="button"
                    disabled={safeCurrentPage === totalPages}
                    onClick={() => handlePageChange(totalPages)}
                    title={isZh ? "最后一页" : "Trang cuối"}
                    className="w-9 h-9 flex items-center justify-center border text-xs transition-colors disabled:opacity-30 disabled:cursor-not-allowed bg-white border-vanich-line-soft text-vanich-navy hover:bg-vanich-navy hover:text-vanich-gold-light hover:border-vanich-navy"
                  >
                    <ChevronsRight className="w-4 h-4" />
                  </button>
                </div>
              </nav>
            )}
          </div>
        </div>

        {/* Section Ghép luật sư phù hợp (matchmaker box) */}
        <div className="mt-20 bg-white border border-vanich-line-soft border-l-4 border-l-vanich-gold p-8 md:p-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-vanich-red text-xs font-bold uppercase tracking-[2px]">
              {isZh ? "智能匹配 · 法律咨询" : "Tư vấn nhanh · Chưa biết chọn ai?"}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-vanich-navy mt-1 mb-2">
              {isZh ? "让我们为您推荐最合适的专案律师" : "Để chúng tôi ghép luật sư phù hợp với bạn"}
            </h3>
            <p className="text-sm text-vanich-mute-mid">
              {isZh
                ? "简要描述您的案件需求，我们将在24个工作小时内为您指派主办律师及双语支持团队。"
                : "Mô tả ngắn gọn vụ việc hoặc nhu cầu pháp lý, Vạn Ích sẽ sắp xếp luật sư am hiểu sâu nhất phụ trách và phản hồi trong 24 giờ làm việc."}
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => handleOpenBooking(null)}
              className="inline-flex items-center gap-2 bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 shadow-md hover:brightness-110 transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              {isZh ? "预约咨询" : "Đặt lịch tư vấn"}
            </button>
            <Link
              href={`/${lang}/offices`}
              className="inline-flex items-center gap-2 border border-vanich-navy text-vanich-navy hover:bg-vanich-navy hover:text-vanich-gold-light text-xs font-semibold uppercase tracking-wider px-6 py-3.5 transition-all"
            >
              <PhoneCall className="w-4 h-4" />
              {isZh ? "查看各地分所" : "Xem văn phòng"}
            </Link>
          </div>
        </div>
      </div>

      {/* Modal Dialog Đặt lịch hẹn luật sư */}
      <LawyerBookingDialog
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        lawyer={bookingLawyer}
        lang={lang}
      />
    </section>
  );
}
