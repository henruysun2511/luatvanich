"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { User, LogOut, Loader2, ExternalLink, Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useLogout, useMe } from "@/features/auth";
import { NotificationBellDropdown } from "./NotificationBellDropdown";
import { useAdminSidebar } from "./AdminSidebarContext";
import { cn } from "@/lib/utils";

export function AdminHeader() {
  const { data: user } = useMe();
  const logoutMutation = useLogout();
  const { isVisible, toggleVisibility, toggleMobileSidebar } = useAdminSidebar();
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  const handleLogout = () => {
    setIsOpen(false);
    logoutMutation.mutate();
  };

  return (
    <header className="relative h-16 bg-white border-b border-vanich-line px-6 flex items-center justify-between z-30 shadow-[0_1px_0_rgba(201,162,74,0.35)]">
      {/* Dải gradient đỉnh hoàng gia 4px đồng bộ Header trang chủ */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-vanich-red-deep via-vanich-red to-vanich-gold" />

      <div className="flex items-center gap-2.5 text-xs text-vanich-navy-deep/80 font-sans">
        {/* Nút mở Drawer trên Mobile */}
        <button
          type="button"
          onClick={toggleMobileSidebar}
          className="lg:hidden p-1.5 -ml-1.5 text-vanich-navy-deep hover:text-vanich-red hover:bg-vanich-paper border border-transparent hover:border-vanich-line transition-colors cursor-pointer select-none"
          title="Mở menu điều hướng"
          aria-label="Mở menu điều hướng"
        >
          <Menu className="size-4.5 text-vanich-gold hover:text-vanich-red transition-colors" />
        </button>

        {/* Nút Toggle Ẩn / Hiện Sidebar trên Desktop */}
        <button
          type="button"
          onClick={toggleVisibility}
          className="hidden lg:inline-flex items-center gap-1.5 px-2 py-1.5 -ml-1.5 text-vanich-navy-deep hover:text-vanich-red hover:bg-vanich-paper border border-vanich-line/60 hover:border-vanich-gold/60 rounded transition-colors cursor-pointer select-none"
          title={isVisible ? "Ẩn thanh điều hướng" : "Hiện thanh điều hướng"}
          aria-label={isVisible ? "Ẩn thanh điều hướng" : "Hiện thanh điều hướng"}
        >
          {isVisible ? (
            <PanelLeftClose className="size-4 text-vanich-navy-deep" />
          ) : (
            <PanelLeftOpen className="size-4 text-vanich-red-deep" />
          )}
          <span className="text-[11px] font-semibold hidden sm:inline">
            {isVisible ? "Ẩn menu" : "Hiện menu"}
          </span>
        </button>
        <span className="font-semibold tracking-wide">
          Hệ thống Quản trị & Điều hành Nội dung
        </span>
        <span className="text-vanich-gold font-hanzi font-bold hidden md:inline">
          &bull; 万益律师事务所
        </span>
      </div>

      <div className="flex items-center gap-4">
        {/* Dropdown thông báo */}
        <NotificationBellDropdown />

        {/* User Profile Avatar Dropdown (Chuẩn phong cách .dd trang chủ) */}
        <div
          className="relative"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex items-center gap-2.5 pl-3 border-l border-vanich-line cursor-pointer py-1.5 select-none group"
          >
            {/* Avatar viền kép vàng kim hoàng gia */}
            <div className="size-9 min-w-[36px] min-h-[36px] rounded-full bg-vanich-navy-deep text-vanich-gold-light flex items-center justify-center text-xs font-bold ring-2 ring-vanich-gold/50 overflow-hidden shrink-0 relative group-hover:ring-vanich-gold transition-all shadow-xs">
              <User className="size-4.5 text-vanich-gold-light" />
              {user?.avatarUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.avatarUrl}
                  alt={user.fullName || user.username}
                  className="absolute inset-0 w-full h-full size-full object-cover rounded-full block"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
              )}
            </div>

            <div className="flex flex-col text-left">
              <span className="font-royal text-sm font-bold text-vanich-navy-deep leading-tight group-hover:text-vanich-red transition-colors">
                {user?.fullName || user?.username || "Admin"}
              </span>
              <span className="text-[10px] text-vanich-mute-slate capitalize leading-tight font-sans">
                {user?.role || "Quản trị viên"}
              </span>
            </div>

            {/* Mũi tên chevron .cv xoay ngược chuẩn trang chủ */}
            <span
              className={cn(
                "inline-block w-[6px] h-[6px] border-r-2 border-b-2 border-vanich-mute-slate transition-transform duration-200 ml-1.5",
                isOpen
                  ? "-rotate-135 translate-y-0.5 border-vanich-red"
                  : "rotate-45 -translate-y-0.5 group-hover:border-vanich-navy-deep",
              )}
            />
          </div>

          {/* Menu Dropdown Chuẩn mẫu .dd từ trang chủ (vanich-hanh-lang) */}
          {isOpen && (
            <div className="absolute right-0 top-full pt-1 z-50 animate-in fade-in-0 zoom-in-95 duration-150">
              <div className="w-64 bg-white border border-vanich-line border-t-[3px] border-t-vanich-gold shadow-[0_22px_44px_rgba(10,26,58,0.2)] py-1 text-vanich-navy-deep">
                {/* Header thông tin tóm tắt */}
                <div className="px-5 py-3 border-b border-vanich-line bg-vanich-paper-ivory">
                  <p className="font-royal text-base font-bold text-vanich-navy-deep truncate leading-tight">
                    {user?.fullName || user?.username || "Admin"}
                  </p>
                  <p className="text-[11px] text-vanich-mute-slate truncate font-sans mt-0.5">
                    {user?.email || "admin@luatvanich.vn"}
                  </p>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="inline-block size-1.5 rounded-full bg-emerald-500" />
                    <em className="font-hanzi text-[11px] font-bold not-italic text-vanich-gold">
                      万益律师 &bull; {user?.role || "Super Admin"}
                    </em>
                  </div>
                </div>

                {/* Các mục điều hướng kiểu .dd a song ngữ */}
                <div className="py-1">
                  <Link
                    href="/admin/settings"
                    onClick={() => setIsOpen(false)}
                    className="flex justify-between items-center px-5 py-2.5 font-sans font-medium text-xs text-vanich-navy-deep hover:bg-vanich-paper hover:text-vanich-red transition-colors border-b border-vanich-line/40"
                  >
                    <span>Cài đặt & Hồ sơ cá nhân</span>
                    <em className="font-hanzi font-bold text-xs not-italic text-vanich-gold">个人中心</em>
                  </Link>

                  <Link
                    href="/"
                    target="_blank"
                    onClick={() => setIsOpen(false)}
                    className="flex justify-between items-center px-5 py-2.5 font-sans font-medium text-xs text-vanich-navy-deep hover:bg-vanich-paper hover:text-vanich-red transition-colors border-b border-vanich-line/40"
                  >
                    <span className="flex items-center gap-1.5">
                      <span>Xem website công khai</span>
                      <ExternalLink className="size-3 text-vanich-mute-slate" />
                    </span>
                    <em className="font-hanzi font-bold text-xs not-italic text-vanich-gold">官网</em>
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={logoutMutation.isPending}
                    className="w-full flex justify-between items-center px-5 py-2.5 font-sans font-medium text-xs text-vanich-red hover:bg-vanich-red/10 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      {logoutMutation.isPending ? (
                        <Loader2 className="size-3.5 animate-spin text-vanich-red" />
                      ) : (
                        <LogOut className="size-3.5 text-vanich-red" />
                      )}
                      <span>Đăng xuất khỏi hệ thống</span>
                    </span>
                    <em className="font-hanzi font-bold text-xs not-italic text-vanich-red">退出</em>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
