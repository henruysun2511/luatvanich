"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  CheckCheck,
  MessageSquareText,
  Clock,
  Loader2,
  Inbox,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  useAdminNotificationFeed,
  useMarkNotificationAsRead,
  useMarkAllNotificationsAsRead,
  NotificationItem,
} from "@/features/notifications";
import { cn } from "@/lib/utils";

/**
 * Format thời gian hiển thị thân thiện tiếng Việt
 */
function formatRelativeTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return "Vừa xong";
    if (diffMins < 60) return `${diffMins} phút trước`;
    if (diffHours < 24) return `${diffHours} giờ trước`;
    if (diffDays === 1) return "Hôm qua";
    if (diffDays < 7) return `${diffDays} ngày trước`;

    return date.toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
}

export function NotificationBellDropdown() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { data, isLoading } = useAdminNotificationFeed(15);
  const markReadMutation = useMarkNotificationAsRead();
  const markAllReadMutation = useMarkAllNotificationsAsRead();

  const unreadCount = data?.unreadCount ?? 0;
  const items = data?.items ?? [];

  // Đóng dropdown khi click bên ngoài
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleItemClick = (item: NotificationItem) => {
    if (!item.isRead) {
      markReadMutation.mutate(item.id);
    }
    setIsOpen(false);
    if (item.link) {
      router.push(item.link);
    }
  };

  const handleMarkAllAsRead = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (unreadCount > 0 && !markAllReadMutation.isPending) {
      markAllReadMutation.mutate();
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      {/* Nút bấm Quả chuông */}
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "relative size-9 transition-colors hover:bg-vanich-paper text-vanich-navy-deep rounded-none",
          isOpen && "bg-vanich-paper text-vanich-red",
        )}
        aria-label="Thông báo"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <Bell className="size-4.5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[16px] px-1 text-[9.5px] font-royal font-bold text-white bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson border border-white shadow-xs">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </Button>

      {/* Popover Dropdown Container chuẩn phong cách .dd trang chủ */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-vanich-line border-t-[3px] border-t-vanich-gold shadow-[0_22px_44px_rgba(10,26,58,0.2)] z-50 overflow-hidden text-vanich-navy-deep animate-in fade-in-0 zoom-in-95 duration-150">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-vanich-line bg-vanich-paper-ivory">
            <div className="flex items-center gap-2">
              <span className="font-royal text-base font-bold text-vanich-navy-deep">Thông báo</span>
              <em className="font-hanzi text-xs font-bold not-italic text-vanich-gold">
                消息中心
              </em>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-vanich-red text-white rounded-full">
                  {unreadCount} mới
                </span>
              )}
            </div>

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllAsRead}
                disabled={markAllReadMutation.isPending}
                className="text-xs text-vanich-navy-deep hover:text-vanich-red transition-colors flex items-center gap-1 font-semibold disabled:opacity-50"
              >
                {markAllReadMutation.isPending ? (
                  <Loader2 className="size-3 animate-spin text-vanich-gold" />
                ) : (
                  <CheckCheck className="size-3.5 text-vanich-gold" />
                )}
                <span>Đã đọc tất cả</span>
              </button>
            )}
          </div>

          {/* Body: Danh sách thông báo */}
          <div className="max-h-[380px] overflow-y-auto divide-y divide-vanich-line/50">
            {isLoading ? (
              <div className="py-12 flex flex-col items-center justify-center text-muted-foreground gap-2">
                <Loader2 className="size-5 animate-spin text-vanich-gold" />
                <span className="text-xs font-sans">Đang tải thông báo...</span>
              </div>
            ) : items.length === 0 ? (
              <div className="py-12 flex flex-col items-center justify-center text-muted-foreground text-center px-4">
                <div className="size-10 rounded-full bg-vanich-paper flex items-center justify-center mb-2 border border-vanich-line">
                  <Inbox className="size-5 text-vanich-gold" />
                </div>
                <p className="text-xs font-semibold text-vanich-navy-deep">Không có thông báo mới nào</p>
                <p className="text-[11px] text-vanich-mute-slate mt-0.5">
                  Các yêu cầu tư vấn mới từ khách hàng sẽ hiển thị tại đây.
                </p>
              </div>
            ) : (
              items.map((item) => {
                const isUnread = !item.isRead;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleItemClick(item)}
                    className={cn(
                      "p-3.5 flex items-start gap-3 transition-colors cursor-pointer text-left select-none",
                      isUnread
                        ? "bg-vanich-paper/70 hover:bg-vanich-paper"
                        : "hover:bg-vanich-paper/40 opacity-80 hover:opacity-100",
                    )}
                  >
                    {/* Icon loại thông báo */}
                    <div
                      className={cn(
                        "size-8 flex items-center justify-center shrink-0 mt-0.5",
                        isUnread
                          ? "bg-vanich-navy-deep text-vanich-gold-light"
                          : "bg-vanich-line/40 text-vanich-mute-slate",
                      )}
                    >
                      <MessageSquareText className="size-4" />
                    </div>

                    {/* Nội dung thông báo */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p
                          className={cn(
                            "text-xs truncate",
                            isUnread
                              ? "font-semibold text-vanich-navy-deep"
                              : "font-medium text-vanich-mute-slate",
                          )}
                        >
                          {item.title}
                        </p>
                        {isUnread && (
                          <span className="size-1.5 bg-vanich-red shrink-0" />
                        )}
                      </div>

                      <p className="text-xs text-vanich-mute-slate mt-0.5 line-clamp-2 leading-relaxed">
                        {item.message}
                      </p>

                      <div className="flex items-center gap-1 mt-1 text-[10px] text-vanich-mute-slate">
                        <Clock className="size-3 text-vanich-gold" />
                        <span>{formatRelativeTime(item.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="p-2.5 border-t border-vanich-line bg-vanich-paper-ivory text-center">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                router.push("/admin/consultations");
              }}
              className="w-full py-1.5 text-xs text-vanich-navy-deep hover:text-vanich-red font-semibold flex items-center justify-center gap-1.5 transition-colors font-sans"
            >
              <span>Xem tất cả yêu cầu tư vấn</span>
              <ArrowRight className="size-3" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
