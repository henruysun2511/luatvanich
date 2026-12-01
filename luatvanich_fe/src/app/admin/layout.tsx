"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "@/components/layout/AdminSidebar";
import { AdminHeader } from "@/components/layout/AdminHeader";
import { AdminSidebarProvider } from "@/components/layout/AdminSidebarContext";
import { AuthInitializer, AuthGuard, isAuthPath } from "@/features/auth";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isPublicAuthPage = isAuthPath(pathname);

  if (isPublicAuthPage) {
    return (
      <>
        <AuthInitializer />
        {children}
      </>
    );
  }

  return (
    <>
      <AuthInitializer />
      <AuthGuard>
        <AdminSidebarProvider>
          <div className="flex min-h-screen bg-vanich-paper-cream">
            <AdminSidebar />
            <div className="flex-1 flex flex-col min-w-0">
              <AdminHeader />
              <main className="flex-1 p-6 md:p-8 overflow-y-auto">{children}</main>
            </div>
          </div>
        </AdminSidebarProvider>
      </AuthGuard>
    </>
  );
}
