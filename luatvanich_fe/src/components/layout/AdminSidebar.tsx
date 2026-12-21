"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  FolderTree,
  Briefcase,
  Users,
  MessageSquareText,
  Layers,
  ExternalLink,
  ShieldCheck,
  Settings,
  Building2,
  Scale,
  ChevronsLeft,
  ChevronsRight,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SealStamp } from "@/components/ui/seal-stamp";
import { useAdminSidebar } from "./AdminSidebarContext";

interface NavGroup {
  group: string;
  items: {
    href: string;
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    exact?: boolean;
    badge?: string;
  }[];
}

const navGroups: NavGroup[] = [
  {
    group: "VẬN HÀNH & NỘI DUNG",
    items: [
      { href: "/admin", title: "Tổng quan", icon: LayoutDashboard, exact: true },
      { href: "/admin/consultations", title: "Yêu cầu tư vấn", icon: MessageSquareText },
      { href: "/admin/posts", title: "Cẩm nang & Bài viết", icon: FileText },
      { href: "/admin/post-categories", title: "Chuyên mục bài viết", icon: FolderTree },
    ],
  },
  {
    group: "NGHIỆP VỤ PHÁP LÝ",
    items: [
      { href: "/admin/practice-areas", title: "Lĩnh vực chuyên môn", icon: Scale },
      { href: "/admin/services", title: "Dịch vụ pháp lý", icon: Briefcase },
      { href: "/admin/lawyers", title: "Đội ngũ luật sư", icon: Users },
      { href: "/admin/offices", title: "Văn phòng đại diện", icon: Building2 },
    ],
  },
  {
    group: "HỆ THỐNG & TÀI KHOẢN",
    items: [
      { href: "/admin/users", title: "Tài khoản quản trị", icon: ShieldCheck },
      { href: "/admin/settings", title: "Cài đặt hệ thống", icon: Settings },
    ],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const {
    isCollapsed,
    isVisible,
    isMobileOpen,
    toggleSidebar,
    setIsMobileOpen,
  } = useAdminSidebar();

  const renderSidebarContent = (compact: boolean, isMobileDrawer = false) => (
    <>
      {/* Brand Header */}
      <div
        className={cn(
          "h-16 border-b border-vanich-gold/25 flex items-center bg-[#040c1e] transition-all duration-300 shrink-0",
          compact ? "justify-center px-1" : "justify-between px-4 gap-2",
        )}
      >
        <Link
          href="/admin"
          onClick={() => isMobileDrawer && setIsMobileOpen(false)}
          className="flex items-center gap-2.5 group min-w-0"
          title="LUẬT VẠN ÍCH • 广西万益（河内）律师事务所"
        >
          <SealStamp
            char="W"
            size="sm"
            variant="gold"
            className="w-8 h-8 text-[17px] shadow-md shadow-vanich-gold/20 group-hover:scale-105 transition-transform shrink-0"
          />
          {!compact && (
            <div className="flex flex-col overflow-hidden whitespace-nowrap animate-in fade-in-50 duration-200">
              <span className="font-royal font-bold text-base text-vanich-gold-light tracking-[1.5px] uppercase leading-tight">
                LUẬT VẠN ÍCH
              </span>
              <span className="font-hanzi text-[10px] text-vanich-gold tracking-[1.5px] leading-tight">
                广西万益（河内）律师事务所 &bull; ADMIN
              </span>
            </div>
          )}
        </Link>

        {isMobileDrawer ? (
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            className="p-1 text-vanich-mute-ice-dim hover:text-white cursor-pointer"
            aria-label="Đóng menu"
          >
            <X className="size-4" />
          </button>
        ) : (
          !compact && (
            <button
              type="button"
              onClick={toggleSidebar}
              title="Thu gọn thành thanh biểu tượng"
              className="p-1 text-vanich-mute-ice-dim hover:text-vanich-gold-light hover:bg-white/10 rounded transition-colors cursor-pointer shrink-0"
            >
              <ChevronsLeft className="size-4" />
            </button>
          )
        )}
      </div>

      {/* Expand button when compact */}
      {compact && !isMobileDrawer && (
        <button
          type="button"
          onClick={toggleSidebar}
          title="Mở rộng thanh điều hướng"
          className="w-full py-2 flex items-center justify-center border-b border-vanich-gold/15 text-vanich-mute-ice-dim hover:text-vanich-gold-light hover:bg-white/[0.05] transition-colors cursor-pointer"
        >
          <ChevronsRight className="size-4" />
        </button>
      )}

      {/* Nav List with Categorized Groups */}
      <nav className="flex-1 px-2.5 py-4 space-y-5 overflow-y-auto overflow-x-hidden font-sans scrollbar-thin scrollbar-thumb-vanich-gold/20">
        {navGroups.map((group) => (
          <div key={group.group} className="space-y-1">
            {!compact ? (
              <div className="px-3 pb-1 text-[10px] font-semibold text-vanich-mute-ice-dim tracking-[1.5px] uppercase truncate">
                {group.group}
              </div>
            ) : (
              <div className="my-2 border-t border-vanich-gold/15 mx-2" />
            )}
            {group.items.map((item) => {
              const isActive = item.exact
                ? pathname === item.href
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
              const IconComponent = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => isMobileDrawer && setIsMobileOpen(false)}
                  title={item.title}
                  className={cn(
                    "flex items-center text-xs font-medium transition-all duration-150 group",
                    compact
                      ? "justify-center p-2.5 rounded-none"
                      : "justify-between px-3 py-2 border-l-2",
                    isActive
                      ? compact
                        ? "bg-vanich-gold/25 text-vanich-gold-light shadow-xs"
                        : "bg-gradient-to-r from-vanich-gold/25 to-vanich-gold/5 text-vanich-gold-light font-semibold border-vanich-gold shadow-xs"
                      : compact
                        ? "text-[#a0aec0] hover:text-vanich-gold-light hover:bg-white/[0.06]"
                        : "text-[#a0aec0] hover:text-vanich-gold-light hover:bg-white/[0.04] border-transparent",
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center min-w-0",
                      compact ? "justify-center" : "gap-2.5",
                    )}
                  >
                    <IconComponent
                      className={cn(
                        "size-4 shrink-0 transition-colors",
                        isActive
                          ? "text-vanich-gold-light"
                          : "text-vanich-mute-ice-dim group-hover:text-vanich-gold-light",
                      )}
                    />
                    {!compact && <span className="truncate">{item.title}</span>}
                  </div>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom Action: Xem website công khai */}
      <div
        className={cn(
          "border-t border-vanich-gold/20 bg-[#040c1e]/60 transition-all shrink-0",
          compact ? "p-2" : "p-3",
        )}
      >
        <Link
          href="/"
          target="_blank"
          title="Xem website công khai"
          className={cn(
            "flex items-center justify-center border border-vanich-gold/40 text-vanich-gold-light hover:bg-vanich-gold/15 hover:border-vanich-gold-light transition-all shadow-xs",
            compact ? "p-2.5" : "gap-2 w-full px-3 py-2 text-xs font-semibold",
          )}
        >
          <ExternalLink className="size-3.5 shrink-0" />
          {!compact && <span>Xem website công khai</span>}
        </Link>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar (Ẩn/hiện mượt mà với isVisible, thu gọn với isCollapsed) */}
      <aside
        aria-hidden={!isVisible}
        className={cn(
          "hidden lg:flex bg-vanich-navy-deep text-white flex-col shrink-0 min-h-screen z-30 select-none transition-all duration-300 ease-in-out overflow-hidden",
          !isVisible
            ? "w-0 border-r-0 opacity-0 pointer-events-none"
            : isCollapsed
              ? "w-[68px] border-r border-vanich-gold/30 shadow-xl opacity-100"
              : "w-64 border-r border-vanich-gold/30 shadow-xl opacity-100",
        )}
      >
        {renderSidebarContent(isCollapsed, false)}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs animate-in fade-in"
            onClick={() => setIsMobileOpen(false)}
          />
          <aside className="relative w-64 max-w-[80vw] bg-vanich-navy-deep text-white flex flex-col h-full border-r border-vanich-gold/30 shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            {renderSidebarContent(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
