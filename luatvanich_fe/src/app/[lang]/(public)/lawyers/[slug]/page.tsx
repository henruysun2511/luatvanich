import React from "react";
import type { Metadata } from "next";
import { LawyerDetailView } from "@/features/lawyers";
import {
  fetchEntityMetaServer,
  getPublicSeoServer,
} from "@/features/seo/services/seo.server";
import { buildPageMetadata } from "@/features/seo/utils/metadata.util";
import {
  buildBreadcrumbJsonLd,
  buildPersonJsonLd,
} from "@/features/seo/utils/jsonld.util";

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const lawyer = await fetchEntityMetaServer<any>(
    `/lawyers/${encodeURIComponent(slug)}?lang=${encodeURIComponent(lang)}`,
  );

  return buildPageMetadata({
    lang,
    pageKey: "lawyers",
    pathSuffix: `/lawyers/${slug}`,
    override: lawyer
      ? {
          title: lawyer.metaTitle || lawyer.fullName,
          description:
            lawyer.metaDescription ||
            [lawyer.title, lawyer.bio].filter(Boolean).join(" — "),
          ogImage: lawyer.avatarUrl,
          ogType: "profile",
        }
      : undefined,
  });
}

export default async function LawyerDetailPage({ params }: Props) {
  const { lang, slug } = await params;
  const [seo, lawyer] = await Promise.all([
    getPublicSeoServer(),
    fetchEntityMetaServer<any>(
      `/lawyers/${encodeURIComponent(slug)}?lang=${encodeURIComponent(lang)}`,
    ),
  ]);

  const isZh = lang === "zh-CN" || lang === "zh";
  const baseUrl = (seo.configs.global.siteUrl || "https://vanichlawhanoi.vn").replace(/\/$/, "");
  const pageUrl = `${baseUrl}/${lang}/lawyers/${slug}`;
  const worksForName = isZh
    ? seo.configs.global.siteName.zh
    : seo.configs.global.siteName.vi;

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: isZh ? "首页" : "Trang chủ", url: `${baseUrl}/${lang}` },
    { name: isZh ? "律师团队" : "Đội ngũ luật sư", url: `${baseUrl}/${lang}/lawyers` },
    { name: lawyer?.fullName || slug, url: pageUrl },
  ]);

  const personLd = lawyer
    ? buildPersonJsonLd({
        name: lawyer.fullName,
        jobTitle: lawyer.title,
        description: lawyer.metaDescription || lawyer.bio,
        url: pageUrl,
        imageUrl: lawyer.avatarUrl,
        worksForName,
      })
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {personLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
      )}
      <LawyerDetailView lang={lang} slug={slug} />
    </>
  );
}
