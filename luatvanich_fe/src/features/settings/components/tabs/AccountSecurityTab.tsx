"use client";

import React, { useState } from "react";
import { User, Shield } from "lucide-react";
import { ProfileForm, ChangePasswordForm } from "@/features/auth";

export function AccountSecurityTab() {
  const [subTab, setSubTab] = useState<"profile" | "password">("profile");

  return (
    <div className="space-y-6">
      {/* Sub tabs */}
      <div className="flex border-b border-vanich-line gap-2">
        <button
          type="button"
          onClick={() => setSubTab("profile")}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold border-b-2 transition-all -mb-px ${
            subTab === "profile"
              ? "border-vanich-red-deep text-vanich-red-deep"
              : "border-transparent text-vanich-mute-slate hover:text-vanich-navy-deep"
          }`}
        >
          <User className="size-3.5" />
          Hồ sơ cá nhân
        </button>

        <button
          type="button"
          onClick={() => setSubTab("password")}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold border-b-2 transition-all -mb-px ${
            subTab === "password"
              ? "border-vanich-red-deep text-vanich-red-deep"
              : "border-transparent text-vanich-mute-slate hover:text-vanich-navy-deep"
          }`}
        >
          <Shield className="size-3.5" />
          Đổi mật khẩu tài khoản
        </button>
      </div>

      {/* Sub Tab Content */}
      <div className="border border-vanich-line bg-white p-6 rounded-none shadow-xs">
        {subTab === "profile" ? (
          <div>
            <div className="mb-5 pb-3 border-b border-vanich-line/60">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-vanich-navy-deep flex items-center gap-2">
                <User className="size-4 text-vanich-red-deep" />
                Hồ sơ thông tin cá nhân
              </h3>
              <p className="text-xs text-vanich-mute-slate mt-0.5">
                Cập nhật họ tên, email, số điện thoại và ảnh đại diện hiển thị trong hệ thống.
              </p>
            </div>
            <ProfileForm />
          </div>
        ) : (
          <div>
            <div className="mb-5 pb-3 border-b border-vanich-line/60">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-vanich-navy-deep flex items-center gap-2">
                <Shield className="size-4 text-vanich-red-deep" />
                Đổi mật khẩu tài khoản
              </h3>
              <p className="text-xs text-vanich-mute-slate mt-0.5">
                Thiết lập mật khẩu mới an toàn để bảo vệ tài khoản quản trị viên.
              </p>
            </div>
            <ChangePasswordForm />
          </div>
        )}
      </div>
    </div>
  );
}
