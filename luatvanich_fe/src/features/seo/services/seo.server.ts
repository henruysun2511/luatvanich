import { DEFAULT_SEO_STATE, type SeoState } from "@/constants";
import { resolveSeoState } from "../utils/seo-fallback.util";

const SERVER_API_BASE_URL =
  process.env.API_INTERNAL_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  `http://localhost:${process.env.PORT || 4000}/api/v1`;

export function apiUrl(path: string): string {
  return `${SERVER_API_BASE_URL.replace(/\/$/, "")}${path}`;
}

/**
 * Fetch toàn bộ cấu hình SEO công khai trên Server (SSR / generateMetadata / robots / sitemap).
 * Nếu backend lỗi hoặc timeout -> fallback ngay lập tức về DEFAULT_SEO_STATE trong src/constants/seo.constants.ts.
 */
export async function getPublicSeoServer(): Promise<SeoState> {
  try {
    const res = await fetch(apiUrl("/seo/public"), {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });

    if (!res.ok) return DEFAULT_SEO_STATE;
    const json = await res.json();
    return resolveSeoState(json?.data ?? json);
  } catch {
    return DEFAULT_SEO_STATE;
  }
}

export interface SitemapEntityItem {
  slug: string;
  updatedAt?: string;
}

async function fetchSlugsSafe(path: string): Promise<SitemapEntityItem[]> {
  try {
    const res = await fetch(apiUrl(path), {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return [];
    const json = await res.json();
    const raw = json?.data;
    const items = Array.isArray(raw) ? raw : Array.isArray(raw?.items) ? raw.items : [];
    return items
      .filter((it: any) => typeof it?.slug === "string" && it.slug.length > 0)
      .map((it: any) => ({
        slug: it.slug as string,
        updatedAt: typeof it.updatedAt === "string" ? it.updatedAt : undefined,
      }));
  } catch {
    return [];
  }
}

export async function getSitemapEntitiesServer(lang: "vi" | "zh-CN") {
  const [posts, lawyers, services] = await Promise.all([
    fetchSlugsSafe(`/posts?lang=${lang}&limit=200`),
    fetchSlugsSafe(`/lawyers?lang=${lang}&limit=200`),
    fetchSlugsSafe(`/legal-services?lang=${lang}`),
  ]);

  return { posts, lawyers, services };
}

export async function fetchEntityMetaServer<T = Record<string, any>>(
  endpoint: string,
): Promise<T | null> {
  try {
    const res = await fetch(apiUrl(endpoint), {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return (json?.data ?? null) as T | null;
  } catch {
    return null;
  }
}
