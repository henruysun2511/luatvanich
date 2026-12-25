import type { Metadata } from "next";
import { SEO_PAGE_LABELS, type SeoPageKey, type SeoState } from "@/constants";
import { getPublicSeoServer } from "../services/seo.server";

function normalizeBaseUrl(siteUrl: string): string {
  const trimmed = (siteUrl || "https://vanichlawhanoi.vn").trim().replace(/\/$/, "");
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export interface BuildMetadataOptions {
  lang: string;
  pageKey?: SeoPageKey;
  /** Đường dẫn tương đối sau /{lang} (VD: "" cho Home, "/about", "/posts/abc") */
  pathSuffix?: string;
  languagePaths?: Partial<Record<"vi" | "zh-CN", string>>;
  /** Override cho trang chi tiết (bài viết, luật sư, dịch vụ) */
  override?: {
    title?: string;
    description?: string;
    keywords?: string[];
    ogImage?: string;
    ogType?: "website" | "article" | "profile";
    publishedTime?: string;
    modifiedTime?: string;
  };
  seoState?: SeoState;
}

/**
 * Sinh Next.js Metadata chuẩn SEO song ngữ (title, description, canonical, hreflang, OpenGraph, robots).
 */
export async function buildPageMetadata({
  lang,
  pageKey,
  pathSuffix,
  languagePaths,
  override,
  seoState,
}: BuildMetadataOptions): Promise<Metadata> {
  const seo = seoState ?? (await getPublicSeoServer());
  const isZh = lang === "zh-CN" || lang === "zh";
  const globalCfg = seo.configs.global;
  const robotsCfg = seo.configs.robots;
  const pageCfg = pageKey ? seo.pages[pageKey] : undefined;

  const baseUrl = normalizeBaseUrl(globalCfg.siteUrl);
  const resolvedSuffix =
    pathSuffix !== undefined
      ? pathSuffix
      : pageKey
        ? SEO_PAGE_LABELS[pageKey].path
        : "";

  const normalizedLang = isZh ? "zh-CN" : "vi";
  const paths = languagePaths ?? { vi: resolvedSuffix, "zh-CN": resolvedSuffix };
  const languages: Record<string, string> = {};
  for (const [locale, suffix] of Object.entries(paths)) {
    languages[locale] = `${baseUrl}/${locale}${suffix}`;
  }
  if (languages.vi) languages["x-default"] = languages.vi;
  const canonical =
    pathSuffix === undefined && pageCfg?.canonicalUrl?.trim()
      ? pageCfg.canonicalUrl.trim()
      : `${baseUrl}/${normalizedLang}${resolvedSuffix}`;

  const siteName = isZh ? globalCfg.siteName.zh : globalCfg.siteName.vi;
  const fallbackTitle = isZh ? globalCfg.defaultTitle.zh : globalCfg.defaultTitle.vi;
  const fallbackDesc = isZh
    ? globalCfg.defaultDescription.zh
    : globalCfg.defaultDescription.vi;
  const fallbackKeywords = isZh
    ? globalCfg.defaultKeywords.zh
    : globalCfg.defaultKeywords.vi;

  const pageTitle = pageCfg
    ? isZh
      ? pageCfg.titleZh || pageCfg.titleVi
      : pageCfg.titleVi || pageCfg.titleZh
    : undefined;
  const pageDesc = pageCfg
    ? isZh
      ? pageCfg.descriptionZh || pageCfg.descriptionVi
      : pageCfg.descriptionVi || pageCfg.descriptionZh
    : undefined;
  const pageKeywords = pageCfg
    ? isZh
      ? pageCfg.keywordsZh
      : pageCfg.keywordsVi
    : undefined;

  const finalTitle = override?.title || pageTitle || fallbackTitle;
  const finalDescription = override?.description || pageDesc || fallbackDesc;
  const finalKeywords =
    override?.keywords && override.keywords.length > 0
      ? override.keywords
      : pageKeywords && pageKeywords.length > 0
        ? pageKeywords
        : fallbackKeywords;

  const ogImageRaw =
    override?.ogImage || pageCfg?.ogImage || globalCfg.defaultOgImage || "/og-image.png";
  const ogImageUrl = /^https?:\/\//i.test(ogImageRaw)
    ? ogImageRaw
    : `${baseUrl}${ogImageRaw.startsWith("/") ? "" : "/"}${ogImageRaw}`;

  const allowIndex =
    robotsCfg.allowIndexing &&
    globalCfg.robotsDefault.index &&
    !(pageCfg?.noIndex ?? false);
  const allowFollow =
    robotsCfg.allowIndexing &&
    globalCfg.robotsDefault.follow &&
    !(pageCfg?.noFollow ?? false);

  return {
    title: finalTitle,
    description: finalDescription,
    keywords: finalKeywords,
    alternates: {
      canonical,
      languages,
    },
    robots: {
      index: allowIndex,
      follow: allowFollow,
      googleBot: {
        index: allowIndex,
        follow: allowFollow,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: finalTitle,
      description: finalDescription,
      url: canonical,
      siteName,
      locale: isZh ? "zh_CN" : "vi_VN",
      type: override?.ogType ?? "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: finalTitle,
        },
      ],
      ...(override?.publishedTime ? { publishedTime: override.publishedTime } : {}),
      ...(override?.modifiedTime ? { modifiedTime: override.modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: finalTitle,
      description: finalDescription,
      images: [ogImageUrl],
    },
  };
}
