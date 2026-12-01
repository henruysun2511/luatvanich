import {
  DEFAULT_SEO_STATE,
  type SeoGlobalConfig,
  type SeoPageKey,
  type SeoPageMetaItem,
  type SeoRobotsConfig,
  type SeoSchemaConfig,
  type SeoState,
} from "@/constants";
import { deepMergeFallback } from "@/features/site-settings/utils/fallback.util";

/**
 * Chuẩn hóa response từ /seo/public hoặc /admin/seo thành SeoState đầy đủ,
 * luôn fallback về DEFAULT_SEO_STATE trong src/constants/seo.constants.ts nếu thiếu hoặc lỗi.
 */
export function resolveSeoState(apiResponse: any): SeoState {
  if (!apiResponse || typeof apiResponse !== "object") {
    return DEFAULT_SEO_STATE;
  }

  const payload =
    "data" in apiResponse && apiResponse.data && typeof apiResponse.data === "object"
      ? apiResponse.data
      : apiResponse;

  const rawConfigs = payload.configs && typeof payload.configs === "object" ? payload.configs : {};
  const rawPages = payload.pages && typeof payload.pages === "object" ? payload.pages : {};

  const configs: {
    global: SeoGlobalConfig;
    schema: SeoSchemaConfig;
    robots: SeoRobotsConfig;
  } = {
    global: deepMergeFallback(rawConfigs.global, DEFAULT_SEO_STATE.configs.global),
    schema: deepMergeFallback(rawConfigs.schema, DEFAULT_SEO_STATE.configs.schema),
    robots: deepMergeFallback(rawConfigs.robots, DEFAULT_SEO_STATE.configs.robots),
  };

  const pages = { ...DEFAULT_SEO_STATE.pages } as Record<SeoPageKey, SeoPageMetaItem>;
  for (const key of Object.keys(DEFAULT_SEO_STATE.pages) as SeoPageKey[]) {
    if (rawPages[key] && typeof rawPages[key] === "object") {
      pages[key] = {
        ...DEFAULT_SEO_STATE.pages[key],
        ...rawPages[key],
        pageKey: key,
        keywordsVi: Array.isArray(rawPages[key].keywordsVi)
          ? rawPages[key].keywordsVi
          : DEFAULT_SEO_STATE.pages[key].keywordsVi,
        keywordsZh: Array.isArray(rawPages[key].keywordsZh)
          ? rawPages[key].keywordsZh
          : DEFAULT_SEO_STATE.pages[key].keywordsZh,
        noIndex:
          typeof rawPages[key].noIndex === "boolean"
            ? rawPages[key].noIndex
            : DEFAULT_SEO_STATE.pages[key].noIndex,
        noFollow:
          typeof rawPages[key].noFollow === "boolean"
            ? rawPages[key].noFollow
            : DEFAULT_SEO_STATE.pages[key].noFollow,
      };
    }
  }

  return { configs, pages };
}
