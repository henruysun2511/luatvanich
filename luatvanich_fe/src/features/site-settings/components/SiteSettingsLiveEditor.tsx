"use client";

import React, { useState } from "react";
import {
  Globe,
  Home,
  BookOpen,
  Save,
  RotateCcw,
  Undo2,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  SiteSettingsProvider,
  useSiteSettingsContext,
} from "../context/SiteSettingsContext";
import {
  useAdminSiteSettings,
  useBatchUpdateSiteSettings,
} from "../queries/useSiteSettingsQuery";
import { SiteCoreTab } from "./tabs/SiteCoreTab";
import { SiteHomeTab } from "./tabs/SiteHomeTab";
import { SiteAboutTab } from "./tabs/SiteAboutTab";
import {
  SitePreviewCanvas,
  PreviewPage,
} from "./preview/SitePreviewCanvas";
import { toast } from "sonner";

type EditorTab = "site" | "home" | "about";

interface EditorContentProps {
  previewLang: "vi" | "zh-CN";
  onLangChange: (lang: "vi" | "zh-CN") => void;
}

function EditorContent({ previewLang, onLangChange }: EditorContentProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>("site");
  const [previewPage, setPreviewPage] = useState<PreviewPage>("home");
  const [isCleaning, setIsCleaning] = useState(false);

  const { settings, resetDraft, discardDraft, commitDraft, isDirty } =
    useSiteSettingsContext();
  const batchUpdateMutation = useBatchUpdateSiteSettings();

  const handleSaveAll = async () => {
    try {
      await batchUpdateMutation.mutateAsync(settings);
      commitDraft?.();
    } catch {
      // error handled in mutation
    }
  };

  const handleDiscard = async () => {
    if (
      !confirm(
        "Hoàn tác toàn bộ thay đổi chưa lưu (các ảnh tạm vừa tải lên sẽ bị xóa khỏi Cloudinary)?",
      )
    ) {
      return;
    }
    try {
      setIsCleaning(true);
      await discardDraft?.();
      toast.info("Đã hoàn tác về phiên bản đã lưu và dọn dẹp ảnh tạm.");
    } finally {
      setIsCleaning(false);
    }
  };

  const handleReset = async () => {
    if (
      !confirm(
        "Bạn có chắc chắn muốn khôi phục toàn bộ cấu hình về mặc định gốc của hệ thống?",
      )
    ) {
      return;
    }
    try {
      setIsCleaning(true);
      await resetDraft?.();
      toast.info(
        "Đã khôi phục bản nháp về cấu hình mặc định gốc. Nhấn 'Lưu tất cả thay đổi' để áp dụng.",
      );
    } finally {
      setIsCleaning(false);
    }
  };

  // Tự động đồng bộ trang Preview khi chuyển giữa Trang chủ & Trang giới thiệu
  const handleTabChange = (tab: EditorTab) => {
    setActiveTab(tab);
    if (tab === "about") {
      setPreviewPage("about");
    } else if (tab === "home") {
      setPreviewPage("home");
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] min-h-[750px] w-full font-sans">
      {/* 1. Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-white border border-slate-200 rounded-xl mb-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-vanich-red-deep/10 text-vanich-red-deep flex items-center justify-center font-bold">
            <Globe className="size-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-vanich-navy-deep leading-tight">
              Cấu hình Website & Trình xem trước Trực tiếp (Live Preview)
            </h2>
            <p className="text-[11px] text-slate-500">
              Chỉnh sửa từng Section bên trái (hỗ trợ upload/xóa ảnh Cloudinary & thêm/xóa phần tử) — xem trước tức thì bên phải.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isDirty && (
            <>
              <span className="text-[11px] text-amber-600 font-semibold bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 animate-pulse">
                Có thay đổi chưa lưu
              </span>
              <button
                type="button"
                onClick={handleDiscard}
                disabled={isCleaning || batchUpdateMutation.isPending}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
              >
                <Undo2 className="size-3.5" />
                <span>Hoàn tác</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={handleReset}
            disabled={isCleaning || batchUpdateMutation.isPending}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
          >
            <RotateCcw className="size-3.5" />
            <span>Khôi phục mặc định</span>
          </button>

          <button
            type="button"
            onClick={handleSaveAll}
            disabled={batchUpdateMutation.isPending || isCleaning}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white bg-vanich-red-deep hover:bg-vanich-red-dark disabled:opacity-50 rounded-lg transition-colors shadow-xs cursor-pointer"
          >
            {batchUpdateMutation.isPending ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <Save className="size-3.5" />
            )}
            <span>Lưu tất cả thay đổi</span>
          </button>
        </div>
      </div>

      {/* 2. Main Two-Column Split Screen */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 min-h-0">
        {/* CỘT TRÁI: FORM CẤU HÌNH (5 / 12 ~ 42%) — ĐÚNG 3 TAB */}
        <div className="lg:col-span-5 flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs min-h-0">
          {/* 3 Tabs Navigation */}
          <div className="flex items-center border-b border-slate-200 bg-slate-50 px-2 pt-2 gap-1 shrink-0 overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={() => handleTabChange("site")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-t-lg border-t border-x transition-all cursor-pointer whitespace-nowrap",
                activeTab === "site"
                  ? "bg-white border-slate-200 text-vanich-red-deep -mb-px shadow-2xs"
                  : "border-transparent text-slate-600 hover:text-slate-900",
              )}
            >
              <Globe className="size-3.5" />
              <span>Thông tin chung toàn site</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabChange("home")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-t-lg border-t border-x transition-all cursor-pointer whitespace-nowrap",
                activeTab === "home"
                  ? "bg-white border-slate-200 text-vanich-red-deep -mb-px shadow-2xs"
                  : "border-transparent text-slate-600 hover:text-slate-900",
              )}
            >
              <Home className="size-3.5" />
              <span>Trang chủ</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabChange("about")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-t-lg border-t border-x transition-all cursor-pointer whitespace-nowrap",
                activeTab === "about"
                  ? "bg-white border-slate-200 text-vanich-red-deep -mb-px shadow-2xs"
                  : "border-transparent text-slate-600 hover:text-slate-900",
              )}
            >
              <BookOpen className="size-3.5" />
              <span>Trang giới thiệu</span>
            </button>
          </div>

          {/* Form Scroll Area */}
          <div className="flex-1 overflow-y-auto p-3.5 scrollbar-thin bg-slate-50/40">
            {activeTab === "site" && <SiteCoreTab />}
            {activeTab === "home" && <SiteHomeTab />}
            {activeTab === "about" && <SiteAboutTab />}
          </div>
        </div>

        {/* CỘT PHẢI: LIVE PREVIEW (7 / 12 ~ 58%) */}
        <div className="lg:col-span-7 flex flex-col min-h-0">
          <SitePreviewCanvas
            previewPage={previewPage}
            onPageChange={setPreviewPage}
            previewLang={previewLang}
            onLangChange={onLangChange}
          />
        </div>
      </div>
    </div>
  );
}

export function SiteSettingsLiveEditor() {
  const { data: initialSettings, isLoading } = useAdminSiteSettings();
  const [previewLang, setPreviewLang] = useState<"vi" | "zh-CN">("vi");

  if (isLoading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center gap-3">
        <Loader2 className="size-8 text-vanich-red-deep animate-spin" />
        <p className="text-xs text-slate-500 font-medium">Đang tải cấu hình website...</p>
      </div>
    );
  }

  return (
    <SiteSettingsProvider
      initialSettings={initialSettings}
      customLang={previewLang}
      isDraftMode={true}
    >
      <EditorContent previewLang={previewLang} onLangChange={setPreviewLang} />
    </SiteSettingsProvider>
  );
}
