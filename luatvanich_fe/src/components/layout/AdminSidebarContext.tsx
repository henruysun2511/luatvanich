"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface AdminSidebarContextType {
  isCollapsed: boolean;
  isVisible: boolean;
  isMobileOpen: boolean;
  toggleSidebar: () => void;
  toggleVisibility: () => void;
  toggleMobileSidebar: () => void;
  setIsCollapsed: (val: boolean) => void;
  setIsVisible: (val: boolean) => void;
  setIsMobileOpen: (val: boolean) => void;
}

const AdminSidebarContext = createContext<AdminSidebarContextType | undefined>(undefined);

export function AdminSidebarProvider({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    try {
      const savedCollapsed = localStorage.getItem("admin_sidebar_collapsed");
      if (savedCollapsed !== null) {
        setIsCollapsed(savedCollapsed === "true");
      }
      const savedVisible = localStorage.getItem("admin_sidebar_visible");
      if (savedVisible !== null) {
        setIsVisible(savedVisible === "true");
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleSidebar = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("admin_sidebar_collapsed", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleVisibility = () => {
    setIsVisible((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("admin_sidebar_visible", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleMobileSidebar = () => {
    setIsMobileOpen((prev) => !prev);
  };

  const handleSetCollapsed = (val: boolean) => {
    setIsCollapsed(val);
    try {
      localStorage.setItem("admin_sidebar_collapsed", String(val));
    } catch {
      // ignore
    }
  };

  const handleSetVisible = (val: boolean) => {
    setIsVisible(val);
    try {
      localStorage.setItem("admin_sidebar_visible", String(val));
    } catch {
      // ignore
    }
  };

  return (
    <AdminSidebarContext.Provider
      value={{
        isCollapsed,
        isVisible,
        isMobileOpen,
        toggleSidebar,
        toggleVisibility,
        toggleMobileSidebar,
        setIsCollapsed: handleSetCollapsed,
        setIsVisible: handleSetVisible,
        setIsMobileOpen,
      }}
    >
      {children}
    </AdminSidebarContext.Provider>
  );
}

export function useAdminSidebar() {
  const context = useContext(AdminSidebarContext);
  if (!context) {
    throw new Error("useAdminSidebar must be used within an AdminSidebarProvider");
  }
  return context;
}
