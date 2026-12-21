import React from "react";
import type { Metadata } from "next";
import { LegalServiceDetailView } from "@/features/legal-services";
import {
  fetchEntityMetaServer,
  getPublicSeoServer,
} from "@/features/seo/services/seo.server";
import { buildPageMetadata } from "@/features/seo/utils/metadata.util";
import {
  buildBreadcrumbJsonLd,
  buildServiceJsonLd,
} from "@/features/seo/utils/jsonld.util";

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const service = await fetchEntityMetaServer<any>(
    `/legal-services/${encodeURIComponent(slug)}?lang=${encodeURIComponent(lang)}`,
  );

  return buildPageMetadata({
    lang,
    pageKey: "legal-services",
    pathSuffix: `/legal-services/${slug}`,
    override: service
      ? {
          title: service.metaTitle || service.title,
          description: service.metaDescription || service.shortDesc,
          ogImage: service.coverImageUrl,
        }
      : undefined,
  });
}

export default async function LegalServiceDetailPage({ params }: Props) {
  const { lang, slug } = await params;
  const [seo, service] = await Promise.all([
    getPublicSeoServer(),
    fetchEntityMetaServer<any>(
      `/legal-services/${encodeURIComponent(slug)}?lang=${encodeURIComponent(lang)}`,
    ),
  ]);

  const isZh = lang === "zh-CN" || lang === "zh";
  const baseUrl = (seo.configs.global.siteUrl || "https://vanichlawhanoi.vn").replace(/\/$/, "");
  const pageUrl = `${baseUrl}/${lang}/legal-services/${slug}`;
  const providerName = isZh
    ? seo.configs.global.siteName.zh
    : seo.configs.global.siteName.vi;

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: isZh ? "首页" : "Trang chủ", url: `${baseUrl}/${lang}` },
    {
      name: isZh ? "法律服务" : "Dịch vụ pháp lý",
      url: `${baseUrl}/${lang}/legal-services`,
    },
    { name: service?.title || slug, url: pageUrl },
  ]);

  const serviceLd = service
    ? buildServiceJsonLd({
        name: service.title,
        description: service.metaDescription || service.shortDesc,
        url: pageUrl,
        providerName,
      })
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {serviceLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
        />
      )}
      <LegalServiceDetailView lang={lang} slug={slug} />
    </>
  );
}
