"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Search, Clock, Calendar, ArrowRight, BookOpen } from "lucide-react";
import { usePublicPosts } from "../../queries/usePostsQuery";
import { useSiteSetting } from "@/features/site-settings";
import type { PostPublicItem } from "../../types/posts.types";
import { EmptyState } from "@/components/ui/empty-state";
import { CardGridSkeleton } from "@/components/ui/loading-skeleton";
import { POSTS_PAGE } from "@/constants/posts.constants";

interface PostsDirectorySectionProps {
  lang: string;
}

const GRADIENTS = [
  "linear-gradient(135deg,#071530,#16336a)",
  "linear-gradient(135deg,#2a1a3a,#7a2418)",
  "linear-gradient(135deg,#06122b,#122650)",
  "linear-gradient(135deg,#2a1210,#0a1a3a)",
  "linear-gradient(135deg,#0b1d3f,#2c4a88)",
];

function PostsSkeleton() {
  return (
    <div className="space-y-8">
      {/* Featured placeholder */}
      <div className="h-64 bg-white border border-vanich-line animate-pulse flex flex-col md:flex-row overflow-hidden">
        <div className="w-full md:w-80 h-48 md:h-full bg-vanich-navy/15 shrink-0" />
        <div className="p-6 flex-1 space-y-4">
          <div className="h-4 w-28 bg-vanich-gold/20" />
          <div className="h-7 w-3/4 bg-vanich-ink/10" />
          <div className="h-4 w-full bg-vanich-ink/5" />
          <div className="h-4 w-2/3 bg-vanich-ink/5" />
        </div>
      </div>
      {/* Grid placeholder */}
      <CardGridSkeleton count={4} cols={2} />
    </div>
  );
}

function PostsDirectoryContent({ lang }: PostsDirectorySectionProps) {
  const isZh = lang === "zh-CN";
  const SITE_INFO = useSiteSetting("site_info");
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") || "";
  const urlTag = searchParams.get("tag") || "";
  const urlCategory = searchParams.get("category") || "all";

  const [selectedCatSlug, setSelectedCatSlug] = useState<string>(urlCategory);
  const [searchQuery, setSearchQuery] = useState<string>(urlQuery);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    setSearchQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    setSelectedCatSlug(urlCategory);
    setVisibleCount(6);
  }, [urlCategory]);

  // Fetch published posts (and filter by tag if ?tag= is present)
  const { data, isLoading } = usePublicPosts(
    {
      limit: 50,
      ...(urlTag ? { tagSlug: urlTag } : {}),
    },
    lang,
  );
  const posts: PostPublicItem[] = useMemo(() => data?.items ?? [], [data]);

  // Data-driven categories extracted from actual posts
  const categories = useMemo(() => {
    const map = new Map<string, { id: string; name: string; slug: string; hanzi: string; count: number }>();
    for (const p of posts) {
      if (p.category && p.category.name) {
        const existing = map.get(p.category.slug);
        if (existing) {
          existing.count += 1;
        } else {
          map.set(p.category.slug, {
            id: p.category.id,
            name: p.category.name,
            slug: p.category.slug,
            hanzi: p.category.hanziBadge || "法",
            count: 1,
          });
        }
      }
    }
    return Array.from(map.values());
  }, [posts]);

  // Filtered list
  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((p) => {
      const matchCat = selectedCatSlug === "all" || p.category?.slug === selectedCatSlug;
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.summary || "").toLowerCase().includes(q) ||
        (p.category?.name || "").toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [posts, selectedCatSlug, searchQuery]);

  // Top reads sorted by viewsCount desc
  const topReads = useMemo(() => {
    return [...posts].sort((a, b) => b.viewsCount - a.viewsCount).slice(0, 4);
  }, [posts]);

  const isFeatureMode = selectedCatSlug === "all" && !searchQuery.trim() && !urlTag;
  const featuredPost =
    isFeatureMode && filteredPosts.length > 0
      ? filteredPosts.find((p) => p.isFeatured) || filteredPosts[0]
      : null;
  const gridPosts = featuredPost
    ? filteredPosts.filter((p) => p.id !== featuredPost.id)
    : filteredPosts;

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString(isZh ? "zh-CN" : "vi-VN");
  };

  return (
    <div id="danh-sach-bai-viet" className="bg-[#fbf9f4] text-[#121c2d] py-14 lg:py-20 border-t border-vanich-line-soft">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        {/* Main 2-column layout: Articles (Left) + Sidebar (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start">
          {/* Left Column: Filter Pills + Featured Article + Grid + Pagination */}
          <div>
            {/* Category Filter Pills */}
            <div className="flex gap-2 flex-wrap mb-8">
              <button
                type="button"
                onClick={() => {
                  setSelectedCatSlug("all");
                  setVisibleCount(6);
                }}
                className={`border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCatSlug === "all"
                    ? "bg-vanich-navy text-vanich-gold-light border-vanich-navy"
                    : "bg-white text-vanich-mute-mid border-vanich-line-soft hover:border-vanich-red hover:text-vanich-red"
                }`}
              >
                {isZh ? POSTS_PAGE.directory.allFilter.zh : POSTS_PAGE.directory.allFilter.vi}
              </button>
              {categories.map((cat) => {
                const isSelected = selectedCatSlug === cat.slug;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCatSlug(cat.slug);
                      setVisibleCount(6);
                    }}
                    className={`border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      isSelected
                        ? "bg-vanich-navy text-vanich-gold-light border-vanich-navy"
                        : "bg-white text-vanich-mute-mid border-vanich-line-soft hover:border-vanich-red hover:text-vanich-red"
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>

            {isLoading ? (
              <PostsSkeleton />
            ) : (
              <>
                {/* Featured Article Card (.ft2) */}
                {featuredPost && (
                  <div className="mb-10">
                    <Link
                      href={`/${lang}/posts/${featuredPost.slug}`}
                      className="bg-white border border-vanich-line-soft flex flex-col md:flex-row hover:border-vanich-gold hover:shadow-xl transition-all group overflow-hidden"
                    >
                      {/* Cover */}
                      <div
                        style={{ background: GRADIENTS[0] }}
                        className="w-full md:w-80 h-56 md:h-auto shrink-0 relative flex items-center justify-center p-6 overflow-hidden"
                      >
                        {featuredPost.thumbnailUrl ? (
                          <Image
                            src={featuredPost.thumbnailUrl}
                            alt={featuredPost.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 768px) 100vw, 320px"
                          />
                        ) : (
                          <>
                            <div className="absolute inset-3 border border-vanich-gold-light/40" />
                            <span className="font-chinese text-8xl text-[#e6c984]/90 select-none drop-shadow">
                              {featuredPost.category?.hanziBadge || "法"}
                            </span>
                          </>
                        )}
                        <span className="absolute left-0 top-4 bg-vanich-red text-white text-[11px] font-semibold uppercase tracking-wider px-3.5 py-1 z-10">
                          {isZh
                            ? `精选 · ${featuredPost.category?.name || "法律焦点"}`
                            : `Nổi bật · ${featuredPost.category?.name || "Tiêu điểm"}`}
                        </span>
                      </div>

                      {/* Body */}
                      <div className="p-6 md:p-8 flex flex-col justify-between flex-1">
                        <div>
                          <div className="flex items-center gap-2 text-xs font-semibold text-vanich-mute-light uppercase tracking-wider mb-2">
                            {featuredPost.publishAt && (
                              <>
                                <Calendar className="w-3.5 h-3.5 text-vanich-red" />
                                <span>{formatDate(featuredPost.publishAt)}</span>
                                <span>·</span>
                              </>
                            )}
                            <Clock className="w-3.5 h-3.5 text-vanich-red" />
                            <span>
                              {featuredPost.readingTimeMinutes || 5}{" "}
                              {isZh ? "分钟阅读" : "phút đọc"}
                            </span>
                          </div>
                          <h2 className="font-serif text-2xl md:text-3xl font-bold text-vanich-navy group-hover:text-vanich-red transition-colors leading-tight mb-3">
                            {featuredPost.title}
                          </h2>
                          {featuredPost.summary && (
                            <p className="text-sm md:text-base text-vanich-mute-mid line-clamp-2 leading-relaxed">
                              {featuredPost.summary}
                            </p>
                          )}
                        </div>

                        <div className="mt-6 flex items-center gap-2 text-vanich-red text-xs font-bold uppercase tracking-wider group-hover:gap-3 transition-all">
                          <span>{isZh ? "阅读文章" : "Đọc bài viết"}</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </Link>
                  </div>
                )}

                {/* Articles Grid */}
                {gridPosts.length === 0 && !featuredPost ? (
                  <EmptyState
                    title={isZh ? POSTS_PAGE.directory.emptyTitle.zh : POSTS_PAGE.directory.emptyTitle.vi}
                    description={
                      searchQuery || selectedCatSlug !== "all"
                        ? isZh
                          ? POSTS_PAGE.directory.emptyFilterDesc.zh
                          : POSTS_PAGE.directory.emptyFilterDesc.vi
                        : isZh
                        ? POSTS_PAGE.directory.emptyAllDesc.zh
                        : POSTS_PAGE.directory.emptyAllDesc.vi
                    }
                    actionText={
                      searchQuery || selectedCatSlug !== "all"
                        ? isZh
                          ? POSTS_PAGE.directory.resetFilterBtn.zh
                          : POSTS_PAGE.directory.resetFilterBtn.vi
                        : undefined
                    }
                    onAction={
                      searchQuery || selectedCatSlug !== "all"
                        ? () => {
                            setSelectedCatSlug("all");
                            setSearchQuery("");
                          }
                        : undefined
                    }
                    hanziSeal="篇"
                  />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {gridPosts.slice(0, visibleCount).map((post, i) => (
                      <Link
                        key={post.id}
                        href={`/${lang}/posts/${post.slug}`}
                        className="bg-white border border-vanich-line-soft flex flex-col hover:border-vanich-gold hover:shadow-lg hover:-translate-y-1 transition-all group"
                      >
                        {/* Cover Header */}
                        <div
                          style={{ background: GRADIENTS[(i + 1) % GRADIENTS.length] }}
                          className="aspect-[3/2] relative flex items-center justify-center overflow-hidden"
                        >
                          {post.thumbnailUrl ? (
                            <Image
                              src={post.thumbnailUrl}
                              alt={post.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                              sizes="(max-width: 768px) 100vw, 400px"
                            />
                          ) : (
                            <>
                              <div className="absolute inset-3 border border-vanich-gold-light/40" />
                              <span className="font-chinese text-7xl text-[#e6c984]/90 select-none">
                                {post.category?.hanziBadge || "法"}
                              </span>
                            </>
                          )}
                          {post.category?.name && (
                            <span className="absolute left-0 top-3.5 bg-vanich-red text-white text-[10px] font-semibold uppercase tracking-wider px-3 py-1 z-10">
                              {post.category.name}
                            </span>
                          )}
                        </div>

                        {/* Content */}
                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-serif text-xl font-bold text-vanich-navy group-hover:text-vanich-red transition-colors leading-snug mb-2 line-clamp-2">
                              {post.title}
                            </h3>
                            {post.summary && (
                              <p className="text-xs text-vanich-mute-mid line-clamp-2 leading-relaxed mb-4">
                                {post.summary}
                              </p>
                            )}
                          </div>

                          <div>
                            <div className="flex items-center gap-3 text-[11px] text-vanich-mute-light mb-3">
                              {post.publishAt && (
                                <>
                                  <span>{formatDate(post.publishAt)}</span>
                                  <span>·</span>
                                </>
                              )}
                              <span>
                                {post.readingTimeMinutes || 5} {isZh ? "分钟" : "phút đọc"}
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1.5 text-vanich-red text-xs font-bold uppercase tracking-wider group-hover:gap-2.5 transition-all">
                              <span>{isZh ? "查看详情" : "Xem chi tiết"}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {/* Load More Button */}
                {visibleCount < gridPosts.length && (
                  <div className="text-center mt-10">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + 6)}
                      className="bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson text-white text-xs font-semibold uppercase tracking-widest px-8 py-3.5 shadow-md hover:brightness-110 transition-all cursor-pointer"
                    >
                      {isZh ? "加载更多文章" : "Xem thêm bài viết"} ({gridPosts.length - visibleCount})
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Right Column: Sticky Sidebar (.aside) */}
          <aside className="space-y-8 lg:sticky lg:top-24">
            {/* Search Box */}
            <div className="bg-white border border-vanich-line-soft p-6 shadow-sm">
              <h4 className="text-[11px] font-bold text-vanich-red uppercase tracking-[2.5px] mb-3">
                {isZh ? "文章搜索" : "Tìm kiếm bài viết"}
              </h4>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isZh ? "输入关键词..." : "Tìm bài viết, chủ đề..."}
                  className="w-full pl-9 pr-3 py-2.5 bg-[#fbf9f4] border border-[#d6cdbd] focus:border-vanich-red focus:outline-none text-xs text-[#121c2d]"
                />
                <Search className="w-3.5 h-3.5 text-vanich-mute-light absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Category Count Box */}
            {categories.length > 0 && (
              <div className="bg-white border border-vanich-line-soft p-6 shadow-sm">
                <h4 className="text-[11px] font-bold text-vanich-red uppercase tracking-[2.5px] mb-3">
                  {isZh ? "文章分类" : "Chuyên mục"}
                </h4>
                <div className="divide-y divide-vanich-line-soft">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCatSlug(cat.slug);
                        window.scrollTo({ top: 300, behavior: "smooth" });
                      }}
                      className="w-full py-2.5 flex justify-between items-center text-xs text-vanich-ink-soft hover:text-vanich-red transition-colors text-left"
                    >
                      <span className="font-semibold">{cat.name}</span>
                      <span className="font-serif font-bold text-vanich-gold">({cat.count})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Most Read Box (.box .ll.rd) */}
            {topReads.length > 0 && (
              <div className="bg-white border border-vanich-line-soft p-6 shadow-sm">
                <h4 className="text-[11px] font-bold text-vanich-red uppercase tracking-[2.5px] mb-3">
                  {isZh ? "热门阅读" : "Đọc nhiều"}
                </h4>
                <div className="divide-y divide-vanich-line-soft">
                  {topReads.map((top, idx) => (
                    <Link
                      key={top.id}
                      href={`/${lang}/posts/${top.slug}`}
                      className="py-3 flex justify-between items-center gap-3 text-xs text-vanich-ink-soft hover:text-vanich-red transition-colors group"
                    >
                      <span className="line-clamp-2 leading-relaxed flex-1 font-medium">
                        {top.title}
                      </span>
                      <em className="font-serif font-bold text-sm text-vanich-gold not-italic shrink-0 group-hover:text-vanich-red">
                        {String(idx + 1).padStart(2, "0")}
                      </em>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Bottom CTA Band (.band) — Bilingual + Catalogue Contact */}
        <div className="mt-20 relative overflow-hidden bg-gradient-to-r from-vanich-navy-dark via-vanich-navy to-[#102a58] text-white border-t-4 border-t-vanich-red p-8 md:p-12 shadow-xl">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-vanich-gold-light font-chinese text-xs font-bold tracking-[3px] uppercase">
                {isZh ? "委托 · 专业咨询" : "委托 · Liên hệ luật sư"}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mt-2">
                {isZh ? (
                  <>
                    用越南语或 <i className="text-vanich-gold-light not-italic font-normal">中文</i> 与万益律师直接沟通
                  </>
                ) : (
                  <>
                    Nói chuyện với <i className="text-vanich-gold-light not-italic font-normal">luật sư</i> bằng tiếng Việt hoặc 中文
                  </>
                )}
              </h2>
              <p className="text-vanich-mute-ice text-xs sm:text-sm mt-2">
                {isZh
                  ? "工作日24小时内回复 · 接案前先报价 · 万益河内办公室"
                  : "Phản hồi trong 24 giờ làm việc · Báo phí trước khi nhận vụ việc · Văn phòng Luật Vạn Ích Hà Nội"}
              </p>
            </div>

            <div className="flex gap-3 flex-wrap">
              <a
                href={SITE_INFO.contact.hanoiHotlines[0].href}
                className="bg-gradient-to-b from-vanich-gold-light to-vanich-gold text-vanich-navy font-semibold text-xs uppercase tracking-wider px-6 py-3.5 shadow-md hover:brightness-105 transition-all"
              >
                {isZh
                  ? `致电 ${SITE_INFO.contact.hanoiHotlines[0].label}`
                  : `Gọi ${SITE_INFO.contact.hanoiHotlines[0].label}`}
              </a>
              <a
                href={`mailto:${SITE_INFO.contact.email}`}
                className="border border-white/60 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider px-6 py-3.5 transition-all"
              >
                {isZh ? "发送邮件咨询" : "Gửi email tư vấn"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PostsDirectorySection({ lang }: PostsDirectorySectionProps) {
  return (
    <Suspense fallback={<div className="py-20 max-w-[1240px] mx-auto px-8"><PostsSkeleton /></div>}>
      <PostsDirectoryContent lang={lang} />
    </Suspense>
  );
}
