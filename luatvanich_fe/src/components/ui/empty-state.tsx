"use client";

import React from "react";
import Link from "next/link";
import { SealStamp } from "@/components/ui/seal-stamp";
import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  /** Tiêu đề chính trạng thái rỗng */
  title?: string;
  /** Mô tả chi tiết hoặc gợi ý khắc phục */
  description?: string;
  /** Chữ Hán triện con dấu (mặc định: "益") */
  hanziSeal?: string;
  /** Nhãn nút thao tác (ví dụ: "Xem tất cả", "Thử lại", "Xóa bộ lọc") */
  actionText?: string;
  /** Đường link nếu nút hành động là Link */
  actionHref?: string;
  /** Hàm callback nếu nút hành động là onClick */
  onAction?: () => void;
  /** Icon tùy biến thay thế con dấu triện */
  icon?: React.ReactNode;
  /** Phong cách hiển thị: card (khung sang trọng), minimal (nhỏ gọn), fullpage (cho trang chi tiết) */
  variant?: "card" | "minimal" | "fullpage";
  /** Class bổ sung */
  className?: string;
}

export function EmptyState({
  title = "Không tìm thấy dữ liệu",
  description = "Dữ liệu đang được cập nhật hoặc không có mục nào phù hợp với điều kiện tìm kiếm.",
  hanziSeal = "益",
  actionText,
  actionHref,
  onAction,
  icon,
  variant = "card",
  className,
}: EmptyStateProps) {
  const containerClasses = {
    card: "bg-white border border-vanich-line shadow-[0_12px_32px_rgba(11,29,63,0.06)] p-8 sm:p-12 text-center my-6 relative overflow-hidden",
    minimal: "py-12 px-4 text-center my-4",
    fullpage: "min-h-[55vh] flex flex-col items-center justify-center py-16 px-6 text-center my-8",
  };

  return (
    <div className={cn(containerClasses[variant], className)}>
      {/* Nền hoa văn Hán tự mờ nhẹ phong cách Vạn Ích (cho card & fullpage) */}
      {variant !== "minimal" && (
        <span
          className="absolute -right-6 -bottom-8 font-chinese font-bold text-[140px] text-vanich-navy/[0.03] select-none pointer-events-none"
          aria-hidden="true"
        >
          {hanziSeal}
        </span>
      )}

      {/* Biểu tượng / Con dấu triện */}
      <div className="flex justify-center mb-4">
        {icon ? (
          <div className="p-3 bg-vanich-gold/10 border border-vanich-gold/30 text-vanich-gold">
            {icon}
          </div>
        ) : (
          <div className="relative p-2 border border-vanich-gold/40 bg-vanich-paper">
            <SealStamp char={hanziSeal} size="lg" variant="gold" />
          </div>
        )}
      </div>

      {/* Tiêu đề */}
      <h3 className="font-royal font-bold text-xl sm:text-2xl text-vanich-navy mb-2 tracking-wide leading-tight">
        {title}
      </h3>

      {/* Vạch kẻ nhấn mạ vàng đỏ */}
      <div className="w-12 h-[2px] bg-gradient-to-r from-vanich-red to-vanich-gold mx-auto my-3" />

      {/* Mô tả */}
      {description && (
        <p className="font-sans text-sm sm:text-[14.5px] text-vanich-mute max-w-lg mx-auto leading-relaxed mb-6">
          {description}
        </p>
      )}

      {/* Nút hành động */}
      {(actionText && (actionHref || onAction)) && (
        <div className="mt-2 flex justify-center">
          {actionHref ? (
            <Link
              href={actionHref}
              className="inline-flex items-center gap-2 bg-vanich-navy text-vanich-gold-light hover:bg-vanich-red hover:text-white px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-sm"
            >
              <span>{actionText}</span>
              <span className="text-[13px]">→</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={onAction}
              className="inline-flex items-center gap-2 bg-vanich-navy text-vanich-gold-light hover:bg-vanich-red hover:text-white px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-sm cursor-pointer"
            >
              <span>{actionText}</span>
              <span className="text-[13px]">↻</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
