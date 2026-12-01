"use client";

import React from "react";
import { ChevronDown, ChevronRight, Eye, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionAccordionProps {
  stepCode?: string;
  title: string;
  subtitle?: string;
  isOpen: boolean;
  onToggle: () => void;
  previewAnchorId?: string;
  onResetSection?: () => void;
  children: React.ReactNode;
}

export function scrollToPreviewSection(anchorId: string) {
  if (typeof document === "undefined") return;
  const container = document.getElementById("preview-scroll-container");
  if (!container) return;

  if (anchorId === "top") {
    container.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const target = container.querySelector(`#${CSS.escape(anchorId)}`) as HTMLElement | null;
  if (target) {
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const offsetTop = targetRect.top - containerRect.top + container.scrollTop - 16;
    container.scrollTo({ top: Math.max(0, offsetTop), behavior: "smooth" });
  }
}

export function SectionAccordion({
  stepCode,
  title,
  subtitle,
  isOpen,
  onToggle,
  previewAnchorId,
  onResetSection,
  children,
}: SectionAccordionProps) {
  const handleToggle = () => {
    const willOpen = !isOpen;
    onToggle();
    if (willOpen && previewAnchorId) {
      setTimeout(() => {
        scrollToPreviewSection(previewAnchorId);
      }, 60);
    }
  };

  return (
    <div
      className={cn(
        "bg-white rounded-lg border overflow-hidden shadow-2xs transition-colors",
        isOpen ? "border-vanich-navy-deep/30" : "border-slate-200",
      )}
    >
      <div
        className={cn(
          "px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors",
          isOpen ? "bg-slate-100/80 border-b border-slate-200" : "bg-slate-50 hover:bg-slate-100/70",
        )}
      >
        <button
          type="button"
          onClick={handleToggle}
          className="flex-1 flex items-center gap-2 text-left cursor-pointer min-w-0"
        >
          {stepCode && (
            <span className="shrink-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-mono font-bold bg-vanich-navy-deep text-white rounded">
              {stepCode}
            </span>
          )}
          <div className="min-w-0">
            <div className="text-xs font-bold text-vanich-navy-deep truncate">{title}</div>
            {subtitle && (
              <div className="text-[10px] text-slate-500 truncate">{subtitle}</div>
            )}
          </div>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          {previewAnchorId && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                scrollToPreviewSection(previewAnchorId);
              }}
              title="Cuộn khung Preview tới mục này"
              className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-semibold text-vanich-navy-deep bg-white border border-slate-200 hover:border-vanich-navy-deep rounded transition-colors cursor-pointer"
            >
              <Eye className="size-3" />
              <span className="hidden sm:inline">Preview</span>
            </button>
          )}

          {onResetSection && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onResetSection();
              }}
              title="Khôi phục mục này về mặc định"
              className="p-1 text-slate-400 hover:text-vanich-red-deep hover:bg-white rounded transition-colors cursor-pointer"
            >
              <RotateCcw className="size-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={handleToggle}
            className="p-1 text-slate-500 hover:text-slate-800 cursor-pointer"
            aria-label={isOpen ? "Thu gọn" : "Mở rộng"}
          >
            {isOpen ? (
              <ChevronDown className="size-4" />
            ) : (
              <ChevronRight className="size-4" />
            )}
          </button>
        </div>
      </div>

      {isOpen && <div className="p-4 space-y-4">{children}</div>}
    </div>
  );
}
