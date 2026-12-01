"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface SkeletonProps {
  className?: string;
}

/** Thanh Shimmer cơ bản đồng bộ màu sắc brand Vạn Ích */
export function SkeletonLine({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse bg-gradient-to-r from-vanich-ink/5 via-vanich-gold/10 to-vanich-ink/5 rounded-none",
        className
      )}
    />
  );
}

/** Skeleton dạng Lưới Card (Dịch vụ, Bài viết, Luật sư) */
export function CardGridSkeleton({
  count = 6,
  cols = 3,
  className,
}: {
  count?: number;
  cols?: 2 | 3 | 4;
  className?: string;
}) {
  const colClasses = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={cn("grid gap-6", colClasses[cols], className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white border border-vanich-line shadow-[0_4px_16px_rgba(11,29,63,0.04)] p-0 overflow-hidden flex flex-col"
        >
          {/* Cover placeholder */}
          <div className="relative aspect-[16/10] bg-vanich-navy/10 animate-pulse flex items-center justify-center border-b border-vanich-line/60">
            <div className="w-16 h-16 rounded-full border border-vanich-gold/20 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-vanich-gold/15" />
            </div>
            <span className="absolute top-3 left-0 w-20 h-5 bg-vanich-red/30" />
          </div>

          {/* Body placeholder */}
          <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <SkeletonLine className="h-4 w-28 bg-vanich-gold/20" />
              <SkeletonLine className="h-6 w-5/6" />
              <SkeletonLine className="h-4 w-full" />
              <SkeletonLine className="h-4 w-4/6" />
            </div>

            <div className="pt-4 border-t border-vanich-line/50 flex justify-between items-center">
              <SkeletonLine className="h-4 w-20" />
              <SkeletonLine className="h-4 w-24 bg-vanich-red/20" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Skeleton dạng Danh sách Hàng ngang (List rows cho Dịch vụ pháp lý) */
export function ListRowSkeleton({
  count = 5,
  className,
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div className={cn("border-t-2 border-vanich-red divide-y divide-vanich-line", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white py-6 px-6 sm:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
        >
          <div className="flex items-center gap-6 flex-1">
            {/* Hanzi stamp placeholder */}
            <div className="w-14 h-14 shrink-0 bg-vanich-navy/10 border border-vanich-gold/30 animate-pulse hidden sm:flex items-center justify-center">
              <div className="w-8 h-8 bg-vanich-gold/20" />
            </div>

            {/* Info */}
            <div className="space-y-2 flex-1">
              <SkeletonLine className="h-6 w-3/4 sm:w-1/2" />
              <SkeletonLine className="h-4 w-full sm:w-2/3" />
              <div className="flex gap-2 pt-1">
                <SkeletonLine className="h-5 w-16 bg-vanich-gold/15" />
                <SkeletonLine className="h-5 w-20 bg-vanich-gold/15" />
              </div>
            </div>
          </div>

          {/* Duration & arrow */}
          <div className="flex items-center gap-8 shrink-0 w-full md:w-auto justify-between md:justify-end pt-3 md:pt-0 border-t md:border-t-0 border-vanich-line/40">
            <div className="space-y-1">
              <SkeletonLine className="h-3 w-16" />
              <SkeletonLine className="h-5 w-24" />
            </div>
            <div className="w-8 h-8 rounded-full bg-vanich-navy/10 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Skeleton cho Header Banner chi tiết (Legal Service Detail & Post Detail) */
export function DetailHeroSkeleton({
  hasBackButton = true,
  className,
}: {
  hasBackButton?: boolean;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative bg-[linear-gradient(135deg,#071530,#0f2a58_60%,#0b1d3f)] text-white py-20 lg:py-24 overflow-hidden animate-pulse",
        className
      )}
    >
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10 relative z-10">
        {hasBackButton && (
          <div className="h-4 w-36 bg-white/20 rounded-none mb-8" />
        )}
        <div className="h-4 w-28 bg-vanich-gold/30 rounded-none mb-4" />
        <div className="h-12 sm:h-14 w-4/5 sm:w-2/3 bg-white/25 rounded-none mb-5" />
        <div className="h-5 w-3/4 sm:w-1/2 bg-white/15 rounded-none mb-8" />
        <div className="flex gap-4">
          <div className="h-11 w-36 bg-gradient-to-r from-vanich-gold to-vanich-gold-light opacity-80" />
          <div className="h-11 w-32 border border-white/30 bg-white/5" />
        </div>
      </div>
    </section>
  );
}

/** Skeleton trang chi tiết hoàn chỉnh (Hero + Body 2 cột) */
export function DetailPageSkeleton() {
  return (
    <>
      <DetailHeroSkeleton />
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">
          {/* Main content */}
          <div className="space-y-6">
            <SkeletonLine className="h-6 w-1/3 bg-vanich-navy/15" />
            <SkeletonLine className="h-4 w-full" />
            <SkeletonLine className="h-4 w-full" />
            <SkeletonLine className="h-4 w-4/5" />
            <div className="py-6 space-y-4">
              <SkeletonLine className="h-40 w-full bg-vanich-navy/5" />
            </div>
            <SkeletonLine className="h-6 w-1/4 bg-vanich-navy/15" />
            <SkeletonLine className="h-4 w-full" />
            <SkeletonLine className="h-4 w-3/4" />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white border border-vanich-line p-6 space-y-4 shadow-sm">
              <SkeletonLine className="h-5 w-1/2 bg-vanich-gold/20" />
              <SkeletonLine className="h-4 w-full" />
              <SkeletonLine className="h-4 w-full" />
              <SkeletonLine className="h-10 w-full bg-vanich-navy/20" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
