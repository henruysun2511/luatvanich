"use client";

import React, { Suspense } from "react";
import { GuestOnly, ForgotPasswordForm } from "@/features/auth";
import { PageLoader } from "@/components/common";

export default function AdminForgotPasswordPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <GuestOnly>
        <div className="relative min-h-screen flex items-center justify-center bg-vanich-navy-deep overflow-hidden p-4">
          {/* Họa tiết thủy ấn khổng lồ chữ Hán nền */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-12 -bottom-20 font-hanzi text-[380px] font-bold text-transparent select-none leading-none [-webkit-text-stroke:1px_rgba(201,162,74,0.08)] z-0 hidden md:block"
          >
            万益
          </div>

          {/* Vầng sáng hoàng gia trung tâm */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[500px] h-[500px] rounded-full bg-radial from-vanich-gold/10 via-transparent to-transparent blur-3xl -top-24 -right-24 z-0"
          />

          {/* Hộp khôi phục mật khẩu */}
          <div className="relative z-10 w-full max-w-md">
            <ForgotPasswordForm />
          </div>
        </div>
      </GuestOnly>
    </Suspense>
  );
}
