"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePublicPostBySlug, useRelatedPosts } from "../../queries/usePostsQuery";
import { postsService } from "../../services/posts.service";
import { PostBlocksRenderer, extractTocFromBlocks } from "../PostBlocksRenderer";
import { useSiteSetting } from "@/features/site-settings";
import { EmptyState } from "@/components/ui/empty-state";
import { DetailPageSkeleton } from "@/components/ui/loading-skeleton";
import { POSTS_PAGE } from "@/constants/posts.constants";

interface PostDetailViewProps {
  lang: string;
  slug?: string;
}

function SkeletonPostDetail() {
  return (
    <section className="relative bg-[linear-gradient(135deg,#071530,#0f2a58_60%,#0b1d3f)] text-white py-24 animate-pulse">
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <div className="h-4 w-56 bg-white/20 rounded mb-8" />
        <div className="h-14 w-3/4 bg-white/20 rounded mb-5" />
        <div className="h-5 w-1/2 bg-white/10 rounded" />
      </div>
    </section>
  );
}

const RELATED_COVER_GRADIENTS = [
  "linear-gradient(135deg,#2a1a3a,#7a2418)",
  "linear-gradient(135deg,#06122b,#122650)",
  "linear-gradient(135deg,#2a1210,#0a1a3a)",
];

export function PostDetailView({ lang, slug }: PostDetailViewProps) {
  const isZh = lang === "zh-CN";
  const SITE_INFO = useSiteSetting("site_info");
  const [activeSpy, setActiveSpy] = useState<string>("s1");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { data: post, isLoading, isError } = usePublicPostBySlug(slug ?? "", lang);
  const { data: relatedPosts = [] } = useRelatedPosts(slug ?? "", lang, 3);

  // Ghi nhận lượt xem 1 lần khi mở bài
  useEffect(() => {
    if (!slug) return;
    postsService.incrementPostView(slug, lang).catch(() => {});
  }, [slug, lang]);

  const hasBlocks = Boolean(post?.contentBlocks && post.contentBlocks.length > 0);
  const tocItems = hasBlocks
    ? extractTocFromBlocks(post!.contentBlocks!)
    : (post?.tableOfContents || []).map((t, i) => ({
        id: t.id,
        num: String(i + 1).padStart(2, "0"),
        title: t.title,
      }));

  // ScrollSpy cho mục lục
  useEffect(() => {
    if (tocItems.length === 0) return;
    const handleScroll = () => {
      for (const item of tocItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSpy(item.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tocItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() =>
          showToast(
            isZh
              ? POSTS_PAGE.detail.copySuccess.zh
              : POSTS_PAGE.detail.copySuccess.vi
          )
        )
        .catch(() =>
          showToast(
            isZh
              ? POSTS_PAGE.detail.copyError.zh
              : POSTS_PAGE.detail.copyError.vi
          )
        );
    }
  };

  if (isLoading) return <DetailPageSkeleton />;

  if (isError || !post) {
    return (
      <EmptyState
        variant="fullpage"
        title={isZh ? "未找到该文章" : "Không tìm thấy bài viết"}
        description={
          isZh
            ? "该文章可能已被移除、修改了链接或尚未公开发布。请返回实务指南查看其他深度解读。"
            : "Bài viết này có thể đã thay đổi đường dẫn hoặc đang được cập nhật. Vui lòng quay lại danh sách bài viết để tìm đọc các nội dung khác."
        }
        actionText={isZh ? "返回文章列表" : "Quay lại danh mục bài viết"}
        actionHref={`/${lang}/posts`}
        hanziSeal="篇"
      />
    );
  }

  const formattedDate = post.publishAt
    ? new Date(post.publishAt).toLocaleDateString(isZh ? "zh-CN" : "vi-VN")
    : "";

  return (
    <>
      {/* 1. Page Hero Banner (.ph) */}
      <section className="relative bg-[radial-gradient(800px_420px_at_85%_10%,rgba(194,154,69,0.2),transparent_60%),radial-gradient(600px_400px_at_0%_100%,rgba(163,23,30,0.3),transparent_60%),linear-gradient(135deg,#071530,#0f2a58_60%,#0b1d3f)] text-white overflow-hidden">
        <div
          className="absolute right-[30px] -bottom-[130px] font-chinese font-bold text-[260px] sm:text-[380px] lg:text-[480px] leading-none text-transparent select-none pointer-events-none z-0"
          style={{ WebkitTextStroke: "1px rgba(194,154,69,0.22)" }}
          aria-hidden="true"
        >
          {post.category.hanziBadge || "法"}
        </div>

        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 relative z-10 pt-11 pb-16 lg:pb-[70px]">
          {/* Breadcrumb */}
          <nav
            className="flex items-center gap-2.5 flex-wrap text-[13px] text-vanich-mute-ice-soft mb-[34px] font-sans"
            aria-label="Breadcrumb"
          >
            <Link href={`/${lang}`} className="hover:text-vanich-gold-light transition-colors">
              {isZh ? "首页" : "Trang chủ"}
            </Link>
            <span className="opacity-50">/</span>
            <Link href={`/${lang}/posts`} className="hover:text-vanich-gold-light transition-colors">
              {isZh ? "法务指南" : "Cẩm nang"}
            </Link>
            <span className="opacity-50">/</span>
            <b className="font-normal text-vanich-gold-light">{post.category.name}</b>
          </nav>

          <div className="max-w-[860px]">
            {/* Category tag */}
            <span className="inline-block bg-gradient-to-r from-vanich-red to-vanich-red-dark text-vanich-gold-light font-sans font-semibold text-[11.5px] tracking-[2px] uppercase px-4 py-1.5 border border-vanich-gold-light/45">
              {post.category.name}
            </span>

            {/* H1 Title */}
            <h1 className="font-royal font-bold text-[36px] sm:text-[50px] lg:text-[64px] leading-[1.1] mt-5 mb-0 text-white">
              {post.title}
            </h1>

            {/* Meta row */}
            <div className="flex flex-wrap gap-x-7 gap-y-4 items-center text-vanich-mute-ice text-[13.5px] mt-[26px] font-sans">
              {post.author && (
                <div className="flex gap-3 items-center">
                  <i className="w-10 h-10 bg-vanich-red text-[#fbeed0] flex items-center justify-center font-chinese font-bold text-[20px] not-italic flex-shrink-0">
                    {post.author.fullName.charAt(0)}
                  </i>
                  <div>
                    <b className="block text-white text-sm font-semibold">{post.author.fullName}</b>
                    {post.author.title && <span>{post.author.title}</span>}
                  </div>
                </div>
              )}
              {formattedDate && <span>{formattedDate}</span>}
              <span>
                {post.readingTimeMinutes} {isZh ? "分钟阅读" : "phút đọc"}
              </span>
              <span>
                {post.viewsCount.toLocaleString()} {isZh ? "次浏览" : "lượt xem"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Article Layout + Sticky Aside */}
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-12 lg:gap-[70px] pt-12 lg:pt-[70px] pb-20 lg:pb-[90px]">
          {/* LEFT: Article Body */}
          <article>
            {post.thumbnailUrl && (
              <div className="relative aspect-video w-full mb-8 border border-vanich-line overflow-hidden">
                <Image
                  src={post.thumbnailUrl}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 760px"
                />
              </div>
            )}

            {post.summary && (
              <p className="font-royal italic font-medium text-[24px] sm:text-[28px] leading-[1.45] text-vanich-navy border-l-[3px] border-vanich-gold pl-6 mb-9">
                {post.summary}
              </p>
            )}

            {hasBlocks ? (
              <PostBlocksRenderer blocks={post.contentBlocks!} isZh={isZh} />
            ) : (
              <div
                className="prose prose-lg max-w-none font-sans text-[#27324a] leading-[1.9] [&_h2]:font-royal [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-vanich-navy [&_h2]:mt-10 [&_h2]:mb-4"
                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
              />
            )}

            {/* Tags (.tags) */}
            {post.tags.length > 0 && (
              <div className="flex gap-2 flex-wrap my-9 items-center font-sans">
                {post.tags.map((tag) => (
                  <Link
                    key={tag.id}
                    href={`/${lang}/posts?tag=${tag.slug}`}
                    className="border border-vanich-line px-3.5 py-1.5 text-[13px] text-vanich-mute bg-white hover:border-vanich-red hover:text-vanich-red transition-colors"
                  >
                    {tag.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Author Bio Card (.ab) */}
            {post.author && (
              <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-start sm:items-center bg-[#fbf7ee] border border-vanich-line p-6 sm:p-7 mt-5 mb-10">
                <i className="flex-none w-[72px] h-[72px] bg-vanich-red text-[#fbeed0] flex items-center justify-center font-chinese font-bold text-[36px] not-italic shadow-[0_0_0_4px_#f4dedc]">
                  {post.author.fullName.charAt(0)}
                </i>
                <div>
                  <b className="font-royal font-bold text-[24px] text-vanich-navy block">
                    {post.author.fullName}
                  </b>
                  <p className="font-sans text-[14.5px] text-vanich-mute mt-1 mb-0 leading-relaxed">
                    {post.author.title ? `${post.author.title}. ` : ""}
                    {post.author.bio ? `${post.author.bio} ` : ""}
                    <Link
                      href={`/${lang}/luat-su/${post.author.slug}`}
                      className="text-vanich-red font-semibold hover:underline"
                    >
                      {isZh ? "查看律师档案 →" : "Xem hồ sơ →"}
                    </Link>
                  </p>
                </div>
              </div>
            )}

            {/* Prev / Next Navigation (.pn2) */}
            {relatedPosts.length >= 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Link
                  href={`/${lang}/posts/${relatedPosts[0].slug}`}
                  className="border border-vanich-line p-5 sm:p-6 bg-white hover:border-vanich-gold hover:shadow-[0_12px_28px_rgba(11,29,63,0.1)] transition-all"
                >
                  <small className="font-sans font-semibold text-[11px] tracking-[2px] uppercase text-vanich-red">
                    {isZh ? "← 上一篇" : "← Bài trước"}
                  </small>
                  <b className="block font-royal font-bold text-[21px] leading-[1.2] text-vanich-navy mt-1">
                    {relatedPosts[0].title}
                  </b>
                </Link>
                <Link
                  href={`/${lang}/posts/${relatedPosts[1].slug}`}
                  className="border border-vanich-line p-5 sm:p-6 bg-white hover:border-vanich-gold hover:shadow-[0_12px_28px_rgba(11,29,63,0.1)] transition-all sm:text-right"
                >
                  <small className="font-sans font-semibold text-[11px] tracking-[2px] uppercase text-vanich-red">
                    {isZh ? "下一篇 →" : "Bài sau →"}
                  </small>
                  <b className="block font-royal font-bold text-[21px] leading-[1.2] text-vanich-navy mt-1">
                    {relatedPosts[1].title}
                  </b>
                </Link>
              </div>
            )}
          </article>

          {/* RIGHT: Sticky Aside (.aside) */}
          <aside className="lg:sticky lg:top-[112px] self-start flex flex-col gap-[22px]">
            {/* 1. Mục lục (.box.toc) */}
            {tocItems.length > 0 && (
              <div className="bg-white border border-vanich-line p-6">
                <h4 className="font-sans font-semibold text-[11.5px] tracking-[2.5px] uppercase text-vanich-red mb-3.5">
                  {isZh ? "文章目录" : "Mục lục"}
                </h4>
                {tocItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`block py-2 pl-4 border-l-2 font-sans text-sm transition-colors ${
                      activeSpy === item.id
                        ? "border-l-vanich-red text-vanich-navy font-semibold"
                        : "border-l-vanich-line text-vanich-mute hover:border-l-vanich-red hover:text-vanich-navy"
                    }`}
                  >
                    {item.num}. {item.title}
                  </a>
                ))}
              </div>
            )}

            {/* 2. Hộp tư vấn (.cb) */}
            <div className="bg-gradient-to-br from-vanich-navy to-[#16336a] text-white p-7 border-t-[3px] border-vanich-gold">
              <b className="block font-royal font-bold text-[28px] leading-[1.1] mb-2">
                {isZh ? "需要法律咨询？" : "Cần tư vấn pháp lý?"}
              </b>
              <p className="m-0 mb-3.5 text-[#b6c0d6] font-sans text-sm">
                {isZh
                  ? "万益律师为您提供越中双语专业解答。"
                  : "Luật sư Vạn Ích hỗ trợ trực tiếp bằng tiếng Việt và 中文."}
              </p>
              <span className="block font-royal font-bold text-[32px] text-vanich-gold-light mb-3.5">
                {SITE_INFO.contact.hanoiHotlines[0].label}
              </span>
              <a
                href="#lienhe-cta"
                className="inline-flex items-center justify-center bg-gradient-to-b from-vanich-gold-light to-vanich-gold text-[#06122b] font-sans font-semibold text-[12px] tracking-[1.3px] uppercase px-5 py-3 hover:brightness-105 transition-all"
              >
                {isZh ? "预约咨询" : "Đặt lịch tư vấn"}
              </a>
            </div>

            {/* 3. Dịch vụ liên quan (.box.ll) */}
            {post.services.length > 0 && (
              <div className="bg-white border border-vanich-line p-6">
                <h4 className="font-sans font-semibold text-[11.5px] tracking-[2.5px] uppercase text-vanich-red mb-2">
                  {isZh ? "相关法律服务" : "Dịch vụ liên quan"}
                </h4>
                {post.services.map((svc) => (
                  <Link
                    key={svc.id}
                    href={`/${lang}/legal-services/${svc.slug}`}
                    className="flex justify-between gap-3 py-2.5 border-t border-vanich-line font-sans text-[14.5px] hover:text-vanich-red transition-colors first:border-t-0"
                  >
                    <span>{svc.title}</span>
                    {svc.hanziBadge && (
                      <em className="font-chinese font-bold text-[15px] not-italic text-vanich-gold">
                        {svc.hanziBadge}
                      </em>
                    )}
                  </Link>
                ))}
              </div>
            )}

            {/* 4. Chia sẻ (.box) */}
            <div className="bg-white border border-vanich-line p-6">
              <h4 className="font-sans font-semibold text-[11.5px] tracking-[2.5px] uppercase text-vanich-red mb-3.5">
                {isZh ? "分享文章" : "Chia sẻ"}
              </h4>
              <div className="flex gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="bg-vanich-navy text-white font-sans font-semibold text-[12px] tracking-[1.2px] uppercase px-4 py-2.5 hover:brightness-110 transition-all cursor-pointer"
                >
                  {isZh ? "复制链接" : "Sao chép liên kết"}
                </button>
                <a
                  href={SITE_INFO.contact.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-b from-vanich-gold-light to-vanich-gold text-[#06122b] font-sans font-semibold text-[12px] tracking-[1.2px] uppercase px-4 py-2.5 hover:brightness-105 transition-all"
                >
                  Zalo
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* 3. Related Posts (.sec.g + .hd + .rc3) */}
      {relatedPosts.length > 0 && (
        <section className="py-20 bg-[#fbf7ee] border-t border-vanich-line">
          <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-11">
              <div>
                <div className="font-sans font-medium text-[12px] tracking-[3px] uppercase text-vanich-red flex items-center">
                  <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">相关</b>
                  {isZh ? "延伸阅读" : "Đọc thêm"}
                </div>
                <h2 className="font-royal font-bold text-[36px] sm:text-[48px] text-vanich-navy mt-3 mb-0 after:block after:w-14 after:h-[3px] after:bg-vanich-red after:mt-4">
                  {isZh ? "相关文章" : "Bài viết liên quan"}
                </h2>
              </div>
              <p className="font-sans text-vanich-mute m-0">
                {isZh
                  ? "更多关于跨境合同、外商投资与商事争议解决的专业分析。"
                  : "Các phân tích khác về hợp đồng, đầu tư và tranh chấp thương mại."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rp, idx) => (
                <Link
                  key={rp.id}
                  href={`/${lang}/posts/${rp.slug}`}
                  className="group bg-white border border-vanich-line flex flex-col shadow-[0_10px_28px_rgba(11,29,63,0.07)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(11,29,63,0.14)]"
                >
                  {/* Cover (.cvr) */}
                  <div
                    className="relative aspect-[3/2] flex items-center justify-center overflow-hidden"
                    style={{
                      background: RELATED_COVER_GRADIENTS[idx % RELATED_COVER_GRADIENTS.length],
                    }}
                  >
                    <span className="absolute left-0 top-[18px] bg-vanich-red text-white font-sans font-semibold text-[11px] tracking-[1.5px] uppercase px-3.5 py-1 z-10">
                      {rp.category?.name || post.category.name}
                    </span>
                    {rp.thumbnailUrl ? (
                      <Image
                        src={rp.thumbnailUrl}
                        alt={rp.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 360px"
                      />
                    ) : (
                      <>
                        <i className="font-chinese not-italic font-bold text-[84px] leading-none text-vanich-gold-light/90">
                          {rp.category?.hanziBadge || post.category.hanziBadge || "法"}
                        </i>
                        <span className="absolute inset-3 border border-vanich-gold/40 pointer-events-none" />
                      </>
                    )}
                  </div>
                  {/* Body (.bd) */}
                  <div className="p-5 sm:p-[20px_22px_24px] flex flex-col flex-1">
                    <h3 className="font-royal font-bold text-[24px] text-vanich-navy group-hover:text-vanich-red transition-colors mb-2 line-clamp-2 leading-[1.15]">
                      {rp.title}
                    </h3>
                    {rp.summary && (
                      <p className="font-sans text-[14px] text-vanich-mute line-clamp-2 flex-1 m-0 mb-3">
                        {rp.summary}
                      </p>
                    )}
                    <span className="font-sans font-semibold text-[14px] text-vanich-red">
                      {isZh ? "查看详情 →" : "Xem chi tiết →"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. CTA Band (.band) */}
      <section
        id="lienhe-cta"
        className="relative bg-[radial-gradient(700px_400px_at_90%_0,rgba(194,154,69,0.2),transparent_60%),linear-gradient(135deg,#071530,#102a58)] text-white border-t-[4px] border-vanich-red py-[70px] overflow-hidden"
      >
        <div
          className="absolute -left-[30px] -bottom-[150px] font-chinese font-bold text-[520px] leading-none text-transparent select-none pointer-events-none"
          style={{ WebkitTextStroke: "1px rgba(194,154,69,0.18)" }}
          aria-hidden="true"
        >
          律
        </div>
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 relative z-10 flex justify-between items-center gap-7 flex-wrap">
          <div>
            <div className="font-sans font-medium text-[12px] tracking-[3px] uppercase text-vanich-gold-light flex items-center">
              <b className="font-chinese font-bold text-[15px] tracking-[4px] mr-3">委</b>
              {isZh ? "委托律师" : "Liên hệ luật sư"}
            </div>
            <h2 className="font-royal font-bold text-[36px] sm:text-[46px] text-white mt-3 max-w-[620px] leading-[1.1]">
              {isZh ? (
                <>
                  用越南语或 <i className="text-vanich-gold-light font-medium">中文</i> 与律师沟通
                </>
              ) : (
                <>
                  Nói chuyện với <i className="text-vanich-gold-light font-medium">luật sư</i> bằng
                  tiếng Việt hoặc 中文
                </>
              )}
            </h2>
            <p className="font-sans text-[#b6c0d6] mt-2.5">
              {isZh
                ? "工作日24小时内回复 · 接案前先报价"
                : "Phản hồi trong 24 giờ làm việc · Báo phí trước khi nhận vụ việc"}
            </p>
          </div>
          <div className="flex gap-3.5 flex-wrap">
            <a
              href={SITE_INFO.contact.hanoiHotlines[0].href}
              className="inline-flex items-center gap-2.5 bg-gradient-to-b from-vanich-gold-light to-vanich-gold text-[#06122b] font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 hover:brightness-105 transition-all"
            >
              {isZh
                ? `致电 ${SITE_INFO.contact.hanoiHotlines[0].label}`
                : `Gọi ${SITE_INFO.contact.hanoiHotlines[0].label}`}
            </a>
            <a
              href={`mailto:${SITE_INFO.contact.email}`}
              className="inline-flex items-center gap-2.5 bg-transparent text-white font-sans font-semibold text-[13px] tracking-[1.3px] uppercase px-7 py-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)] hover:bg-white/10 transition-all"
            >
              {isZh ? "发送邮件" : "Gửi email"}
            </a>
          </div>
        </div>
      </section>

      {/* Toast */}
      {toastMessage && (
        <div
          className="fixed left-1/2 bottom-8 -translate-x-1/2 bg-vanich-navy text-vanich-gold-light px-6 py-3 font-sans text-sm border border-vanich-gold z-50 shadow-lg"
          role="status"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
}
