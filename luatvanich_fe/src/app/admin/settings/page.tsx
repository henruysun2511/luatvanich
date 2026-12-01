"use client";

import React, { useState } from "react";
import {
  Globe,
  SearchCheck,
  ShieldCheck,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/common";
import { SiteSettingsLiveEditor } from "@/features/site-settings";
import { SeoSettingsTab } from "@/features/seo";
import { AccountSecurityTab } from "@/features/settings/components/tabs/AccountSecurityTab";

type SettingsTab = "site" | "seo" | "account";

const TABS: { id: SettingsTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "site", label: "Cấu hình Website & Live Preview", icon: Globe },
  { id: "seo", label: "SEO & Công cụ tìm kiếm", icon: SearchCheck },
  { id: "account", label: "Tài khoản & Bảo mật", icon: ShieldCheck },
];

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("site");

  return (
    <div className="space-y-4 w-full">
      {/* Page Header */}
      <PageHeader
        icon={Settings}
        title="Trung tâm Cài đặt Hệ thống"
        description="Quản trị cấu hình website với bộ xem trước trực tiếp và bảo mật tài khoản quản trị."
      />

      {/* Tabs Navigation (Royal Style) */}
      <div className="flex items-center gap-1 border-b border-vanich-line overflow-x-auto scrollbar-none font-sans">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-3 text-xs font-semibold border-b-2 transition-all whitespace-nowrap -mb-px select-none cursor-pointer",
                isActive
                  ? "border-vanich-red-deep text-vanich-red-deep bg-vanich-paper font-bold"
                  : "border-transparent text-vanich-mute-slate hover:text-vanich-navy-deep hover:bg-vanich-paper-bright",
              )}
            >
              <Icon
                className={cn(
                  "size-4 shrink-0 transition-colors",
                  isActive ? "text-vanich-red-deep" : "text-vanich-mute-slate",
                )}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Body */}
      <div className="pt-2 animate-in fade-in-50 duration-200">
        {activeTab === "site" && <SiteSettingsLiveEditor />}
        {activeTab === "seo" && <SeoSettingsTab />}
        {activeTab === "account" && <AccountSecurityTab />}
      </div>
    </div>
  );
}
