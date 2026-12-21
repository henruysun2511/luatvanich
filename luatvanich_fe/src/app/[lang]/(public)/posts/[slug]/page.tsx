import React from "react";
import type { Metadata } from "next";
import { PostDetailView } from "@/features/posts";
import {
  fetchEntityMetaServer,
  getPublicSeoServer,
} from "@/features/seo/services/seo.server";
import { buildPageMetadata } from "@/features/seo/utils/metadata.util";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
} from "@/features/seo/utils/jsonld.util";

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const post = await fetchEntityMetaServer<any>(
    `/posts/${encodeURIComponent(slug)}?lang=${encodeURIComponent(lang)}`,
  );

  return buildPageMetadata({
    lang,
    pageKey: "posts",
    pathSuffix: `/posts/${slug}`,
    override: post
      ? {
          title: post.metaTitle || post.title,
          description: post.metaDescription || post.excerpt,
          ogImage: post.coverImageUrl,
          ogType: "article",
          publishedTime: post.publishedAt,
          modifiedTime: post.updatedAt,
        }
      : undefined,
  });
}

export default async function PostDetailPage({ params }: Props) {
  const { lang, slug } = await params;
  const [seo, post] = await Promise.all([
    getPublicSeoServer(),
    fetchEntityMetaServer<any>(
      `/posts/${encodeURIComponent(slug)}?lang=${encodeURIComponent(lang)}`,
    ),
  ]);

  const isZh = lang === "zh-CN" || lang === "zh";
  const baseUrl = (seo.configs.global.siteUrl || "https://vanichlawhanoi.vn").replace(/\/$/, "");
  const pageUrl = `${baseUrl}/${lang}/posts/${slug}`;
  const publisherName = isZh
    ? seo.configs.global.siteName.zh
    : seo.configs.global.siteName.vi;

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: isZh ? "首页" : "Trang chủ", url: `${baseUrl}/${lang}` },
    { name: isZh ? "法律实务" : "Cẩm nang pháp lý", url: `${baseUrl}/${lang}/posts` },
    { name: post?.title || slug, url: pageUrl },
  ]);

  const articleLd = post
    ? buildArticleJsonLd({
        title: post.title,
        description: post.metaDescription || post.excerpt,
        url: pageUrl,
        imageUrl: post.coverImageUrl,
        publishedAt: post.publishedAt,
        updatedAt: post.updatedAt,
        authorName: post.author?.fullName,
        publisherName,
        publisherLogoUrl: `${baseUrl}/icon.png`,
      })
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {articleLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
        />
      )}
      <PostDetailView lang={lang} slug={slug} />
    </>
  );
}
