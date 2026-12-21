import type { MetadataRoute } from "next";
import { SEO_PAGE_LABELS, type SeoPageKey } from "@/constants";
import {
  getPublicSeoServer,
  getSitemapEntitiesServer,
} from "@/features/seo/services/seo.server";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const seo = await getPublicSeoServer();
  const robotsCfg = seo.configs.robots;
  const siteUrl = (seo.configs.global.siteUrl || "https://vanichlawhanoi.vn").replace(
    /\/$/,
    "",
  );

  if (!robotsCfg.sitemapEnabled) {
    return [];
  }

  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  // 1. Các trang tĩnh song ngữ VI & ZH-CN (bỏ qua các trang bật noIndex)
  for (const key of Object.keys(SEO_PAGE_LABELS) as SeoPageKey[]) {
    if (seo.pages[key]?.noIndex) continue;
    const suffix = SEO_PAGE_LABELS[key].path;
    const priority = key === "home" ? 1.0 : 0.85;

    for (const lang of ["vi", "zh-CN"] as const) {
      entries.push({
        url: `${siteUrl}/${lang}${suffix}`,
        lastModified: now,
        changeFrequency: key === "home" || key === "posts" ? "daily" : "weekly",
        priority,
        alternates: {
          languages: {
            vi: `${siteUrl}/vi${suffix}`,
            "zh-CN": `${siteUrl}/zh-CN${suffix}`,
          },
        },
      });
    }
  }

  // 2. Các trang chi tiết động (bài viết, luật sư, dịch vụ)
  const [viData, zhData] = await Promise.all([
    getSitemapEntitiesServer("vi"),
    getSitemapEntitiesServer("zh-CN"),
  ]);

  const pushDynamic = (
    items: Array<{ slug: string; updatedAt?: string }>,
    lang: "vi" | "zh-CN",
    prefix: string,
    priority: number,
  ) => {
    for (const item of items) {
      entries.push({
        url: `${siteUrl}/${lang}${prefix}/${item.slug}`,
        lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
        changeFrequency: "weekly",
        priority,
      });
    }
  };

  if (robotsCfg.includePosts) {
    pushDynamic(viData.posts, "vi", "/posts", 0.75);
    pushDynamic(zhData.posts, "zh-CN", "/posts", 0.75);
  }
  if (robotsCfg.includeLawyers) {
    pushDynamic(viData.lawyers, "vi", "/lawyers", 0.7);
    pushDynamic(zhData.lawyers, "zh-CN", "/lawyers", 0.7);
  }
  if (robotsCfg.includeServices) {
    pushDynamic(viData.services, "vi", "/legal-services", 0.8);
    pushDynamic(zhData.services, "zh-CN", "/legal-services", 0.8);
  }

  return entries;
}
