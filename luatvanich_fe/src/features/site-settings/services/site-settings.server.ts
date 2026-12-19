import { DEFAULT_SITE_SETTINGS, SiteSettingsState } from "../types/site-settings.types";
import { resolveSiteSettings } from "../utils/fallback.util";

const SERVER_API_BASE_URL =
  process.env.API_INTERNAL_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  `http://localhost:${process.env.PORT || 4000}/api/v1`;

/**
 * Fetch cấu hình công khai trên Server (SSR / RSC).
 * Nếu backend lỗi, timeout hoặc chưa seed dữ liệu -> fallback ngay lập tức về DEFAULT_SITE_SETTINGS trong folder constants.
 */
export async function getPublicSiteSettingsServer(group?: string): Promise<SiteSettingsState> {
  const path = group ? `/site-settings/public/${group}` : "/site-settings/public";
  const url = `${SERVER_API_BASE_URL.replace(/\/$/, "")}${path}`;

  try {
    const res = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });

    if (!res.ok) {
      return DEFAULT_SITE_SETTINGS;
    }

    const json = await res.json();
    return resolveSiteSettings(json?.data ?? json);
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}
