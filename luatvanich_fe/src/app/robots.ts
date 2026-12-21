import type { MetadataRoute } from "next";
import { getPublicSeoServer } from "@/features/seo/services/seo.server";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const seo = await getPublicSeoServer();
  const robotsCfg = seo.configs.robots;
  const siteUrl = (seo.configs.global.siteUrl || "https://vanichlawhanoi.vn").replace(
    /\/$/,
    "",
  );

  if (!robotsCfg.allowIndexing) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: robotsCfg.disallowPaths?.length
        ? robotsCfg.disallowPaths
        : ["/admin", "/admin/*", "/api/*"],
    },
    ...(robotsCfg.sitemapEnabled ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
