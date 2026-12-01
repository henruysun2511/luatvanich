"use client";

import React from "react";
import { SiteSettingsProvider } from "../context/SiteSettingsContext";
import { useSiteSettings } from "../queries/useSiteSettingsQuery";
import { DEFAULT_SITE_SETTINGS, SiteSettingsState } from "../types/site-settings.types";

interface PublicSiteSettingsProviderProps {
  children: React.ReactNode;
  initialSettings?: SiteSettingsState;
}

export function PublicSiteSettingsProvider({
  children,
  initialSettings,
}: PublicSiteSettingsProviderProps) {
  const { data: remoteSettings } = useSiteSettings(undefined, initialSettings);

  return (
    <SiteSettingsProvider initialSettings={remoteSettings ?? initialSettings ?? DEFAULT_SITE_SETTINGS}>
      {children}
    </SiteSettingsProvider>
  );
}
