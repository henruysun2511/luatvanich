import { cache } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { apiUrl } from "@/features/seo/services/seo.server";
import type { LangCode, PostDetailPublicItem, PostPublicItem } from "../types/posts.types";

async function fetchPost(lang: LangCode, slug: string): Promise<PostDetailPublicItem | null> {
  const response = await fetch(apiUrl(`/posts/${encodeURIComponent(slug)}?lang=${lang}`), {
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Post lookup failed (${response.status})`);
  return (await response.json()).data;
}

// The public detail API exposes one translation. The public lists share the post ID.
const findTranslation = cache(async (id: string, lang: LangCode) => {
  for (let page = 1; ; page++) {
    const response = await fetch(apiUrl(`/posts?lang=${lang}&page=${page}&limit=100`), {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`Translation lookup failed (${response.status})`);
    const { data } = await response.json();
    const match = (data.items as PostPublicItem[]).find(item => item.id === id);
    if (match) return match.languageCode === lang ? match.slug : null;
    if (!data.pagination.hasNext) return null;
  }
});

export const getPostForPage = cache(async (lang: string, slug: string) => {
  if (lang === "zh") permanentRedirect(`/zh-CN/posts/${encodeURIComponent(slug)}`);
  if (lang !== "vi" && lang !== "zh-CN") notFound();
  const post = await fetchPost(lang, slug);
  if (!post) {
    const source = await fetchPost(lang === "vi" ? "zh-CN" : "vi", slug);
    if (source) {
      const translated = await findTranslation(source.id, lang);
      if (translated && translated !== slug) {
        permanentRedirect(`/${lang}/posts/${encodeURIComponent(translated)}`);
      }
    }
    notFound();
  }
  if (post.languageCode !== lang || post.slug !== slug) {
    permanentRedirect(`/${post.languageCode}/posts/${encodeURIComponent(post.slug)}`);
  }
  return post;
});

export async function getPostLanguagePaths(post: PostDetailPublicItem) {
  const paths: Partial<Record<LangCode, string>> = {
    [post.languageCode]: `/posts/${encodeURIComponent(post.slug)}`,
  };
  const other = post.languageCode === "vi" ? "zh-CN" : "vi";
  try {
    const slug = await findTranslation(post.id, other);
    if (slug) paths[other] = `/posts/${encodeURIComponent(slug)}`;
  } catch {
    // Keep the published page available if the alternate-language list is unavailable.
  }
  return paths;
}
