"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PostStatusBadge } from "./PostStatusBadge";
import { PostBlocksRenderer, extractTocFromBlocks } from "./PostBlocksRenderer";
import { useAdminPostDetail } from "../queries/usePostsQuery";
import {
  Eye,
  Calendar,
  CalendarClock,
  Tag as TagIcon,
  Globe,
  Edit2,
  Loader2,
  Star,
  ExternalLink,
  ImageIcon,
} from "lucide-react";

interface PostDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  postId?: string | null;
  categoryName?: string;
  onEdit?: () => void;
}

export function PostDetailDialog({
  open,
  onOpenChange,
  postId,
  categoryName,
  onEdit,
}: PostDetailDialogProps) {
  const [activeTab, setActiveTab] = useState<"vi" | "zh-CN">("vi");
  const { data: post, isLoading } = useAdminPostDetail(open ? postId : null);

  const vi = post?.translations?.find((t) => t.languageCode === "vi");
  const zh = post?.translations?.find((t) => t.languageCode === "zh-CN");
  const currentTrans = activeTab === "vi" ? vi : zh;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] sm:max-w-4xl lg:max-w-5xl max-h-[90vh] flex flex-col p-0 gap-0 overflow-hidden">
        {/* Header */}
        <DialogHeader className="p-6 pb-4 border-b border-vanich-line bg-vanich-paper shrink-0">
          <div className="flex items-center justify-between gap-3 mr-6">
            <div className="flex items-center gap-2 flex-wrap">
              <DialogTitle className="text-base font-semibold">
                Chi tiết bài viết
              </DialogTitle>
              {post && <PostStatusBadge status={post.status} />}
              {post?.isFeatured && (
                <Badge variant="outline" className="gap-1 bg-amber-500/10 text-amber-600 border-amber-300 text-xs">
                  <Star className="size-3 fill-amber-500 text-amber-500" /> Nổi bật
                </Badge>
              )}
            </div>

            {post && (
              <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                <span className="flex items-center gap-1">
                  <Eye className="size-3.5" /> {post.viewsCount} lượt xem
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="size-3.5" />{" "}
                  {new Date(post.createdAt).toLocaleDateString("vi-VN")}
                </span>
              </div>
            )}
          </div>

          {categoryName && (
            <p className="text-xs text-muted-foreground mt-1">
              Chuyên mục: <strong className="text-foreground">{categoryName}</strong>
            </p>
          )}
        </DialogHeader>

        {/* Nội dung chi tiết cuộn được */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {isLoading ? (
            <div className="py-12 flex flex-col items-center justify-center text-muted-foreground gap-2 text-sm">
              <Loader2 className="size-6 animate-spin text-primary" />
              Đang tải nội dung bài viết...
            </div>
          ) : !post ? (
            <div className="py-12 text-center text-muted-foreground text-sm">
              Không tìm thấy thông tin bài viết.
            </div>
          ) : (
            <>
              {/* Thông tin lên lịch đăng bài */}
              {post.status === "scheduled" && post.publishAt && (
                <div className="flex items-center gap-2.5 p-3 rounded-none border border-purple-200 bg-purple-50 dark:bg-purple-950/30 text-purple-900 dark:text-purple-200 text-xs">
                  <CalendarClock className="size-4 text-purple-600 shrink-0" />
                  <span>
                    Bài viết đã được <strong>lên lịch tự động xuất bản</strong> vào lúc{" "}
                    <strong className="font-mono">
                      {new Date(post.publishAt).toLocaleString("vi-VN", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </strong>
                  </span>
                </div>
              )}

              {/* Ảnh bìa */}
              {post.thumbnailUrl ? (
                <div className="relative aspect-video w-full rounded-none overflow-hidden border border-vanich-line bg-vanich-paper">
                  <Image
                    src={post.thumbnailUrl}
                    alt={vi?.title || "Thumbnail"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 768px"
                  />
                </div>
              ) : (
                <div className="aspect-video w-full rounded-none border border-dashed border-vanich-line flex flex-col items-center justify-center text-muted-foreground/60 gap-1 bg-vanich-paper">
                  <ImageIcon className="size-8" />
                  <span className="text-xs">Chưa có ảnh bìa</span>
                </div>
              )}

              {/* Tab song ngữ */}
              <Tabs
                value={activeTab}
                onValueChange={(val) => setActiveTab(val as "vi" | "zh-CN")}
                className="w-full"
              >
                <div className="flex items-center justify-between border-b border-vanich-line pb-2 mb-4">
                  <TabsList className="h-8">
                    <TabsTrigger value="vi" className="text-xs gap-1.5 px-3">
                      <Globe className="size-3.5 text-blue-500" /> Tiếng Việt
                      {vi?.isComplete && (
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                      )}
                    </TabsTrigger>
                    <TabsTrigger value="zh-CN" className="text-xs gap-1.5 px-3 font-serif">
                      <Globe className="size-3.5 text-red-500" /> 中文 (Tiếng Trung)
                      {zh?.isComplete && (
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                      )}
                    </TabsTrigger>
                  </TabsList>

                  {currentTrans?.slug && (
                    <span className="text-xs font-mono text-muted-foreground truncate max-w-[280px]">
                      /{currentTrans.slug}
                    </span>
                  )}
                </div>

                <TabsContent value={activeTab} className="space-y-5 m-0">
                  {currentTrans ? (
                    <div className="bg-[#fffdf8] border border-vanich-line text-[#0f1b33]">
                      {/* Editorial Hero */}
                      <div className="relative bg-gradient-to-br from-[#071530] via-[#0f2a58] to-[#0b1d3f] text-white p-6 sm:p-8 overflow-hidden">
                        <div className="relative z-10">
                          {categoryName && (
                            <span className="inline-block bg-vanich-red text-vanich-gold-light text-[11px] font-sans font-semibold tracking-wider uppercase px-3 py-1 border border-vanich-gold/45">
                              {categoryName}
                            </span>
                          )}
                          <h2 className="font-royal font-bold text-[28px] sm:text-[34px] leading-[1.15] text-white mt-3 mb-3">
                            {currentTrans.title}
                          </h2>
                          <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#b6c0d6]">
                            <span>{new Date(post.publishAt || post.createdAt).toLocaleDateString(activeTab === "zh-CN" ? "zh-CN" : "vi-VN")}</span>
                            {currentTrans.readingTimeMinutes && (
                              <span>
                                {currentTrans.readingTimeMinutes} {activeTab === "zh-CN" ? "分钟阅读" : "phút đọc"}
                              </span>
                            )}
                            <span>
                              {post.viewsCount.toLocaleString()} {activeTab === "zh-CN" ? "次浏览" : "lượt xem"}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Editorial Body */}
                      <div className="p-6 sm:p-8 space-y-6">
                        {/* Mục lục */}
                        {currentTrans.contentBlocks && currentTrans.contentBlocks.length > 0 && (() => {
                          const toc = extractTocFromBlocks(currentTrans.contentBlocks);
                          if (toc.length === 0) return null;
                          return (
                            <div className="border border-vanich-line bg-white p-4 text-xs">
                              <b className="text-vanich-red uppercase tracking-wider block mb-2">
                                {activeTab === "zh-CN" ? "文章目录" : "Mục lục"}
                              </b>
                              {toc.map((item) => (
                                <div key={item.id} className="py-1 pl-3 border-l-2 border-vanich-line text-vanich-mute">
                                  {item.num}. {item.title}
                                </div>
                              ))}
                            </div>
                          );
                        })()}

                        {/* Tóm tắt (.lead) */}
                        {currentTrans.summary && (
                          <p className="font-royal italic font-medium text-[22px] leading-[1.45] text-vanich-navy border-l-[3px] border-vanich-gold pl-5 m-0">
                            {currentTrans.summary}
                          </p>
                        )}

                        {/* Blocks or Fallback HTML */}
                        {currentTrans.contentBlocks && currentTrans.contentBlocks.length > 0 ? (
                          <PostBlocksRenderer
                            blocks={currentTrans.contentBlocks}
                            isZh={activeTab === "zh-CN"}
                            compact
                          />
                        ) : currentTrans.contentHtml ? (
                          <div
                            className="prose prose-sm max-w-none font-sans text-[#27324a] leading-[1.85]"
                            dangerouslySetInnerHTML={{ __html: currentTrans.contentHtml }}
                          />
                        ) : (
                          <div className="p-4 text-center text-xs text-muted-foreground border border-dashed">
                            Chưa có nội dung chi tiết cho ngôn ngữ này.
                          </div>
                        )}
                      </div>

                      {/* Hộp SEO Meta */}
                      {(currentTrans.metaTitle || currentTrans.metaDescription) && (
                        <div className="border-t border-vanich-line p-4 bg-vanich-paper space-y-1.5">
                          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                            <ExternalLink className="size-3.5" /> Thẻ SEO Meta
                          </h4>
                          {currentTrans.metaTitle && (
                            <div className="text-xs">
                              <span className="text-muted-foreground">SEO Title: </span>
                              <span className="font-medium text-foreground">{currentTrans.metaTitle}</span>
                            </div>
                          )}
                          {currentTrans.metaDescription && (
                            <div className="text-xs">
                              <span className="text-muted-foreground">SEO Description: </span>
                              <span className="text-foreground">{currentTrans.metaDescription}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="py-6 text-center text-xs text-muted-foreground">
                      Chưa có bản dịch cho ngôn ngữ này.
                    </div>
                  )}
                </TabsContent>
              </Tabs>

              {/* Danh sách Thẻ Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-vanich-line">
                  <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                    <TagIcon className="size-3" /> Thẻ từ khóa (Tags):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <Badge
                        key={tag.id}
                        variant="secondary"
                        className="text-[11px] font-normal"
                        style={{
                          backgroundColor: tag.colorHex ? `${tag.colorHex}15` : undefined,
                          color: tag.colorHex || undefined,
                          borderColor: tag.colorHex ? `${tag.colorHex}30` : undefined,
                        }}
                      >
                        #{tag.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <DialogFooter className="p-4 border-t border-vanich-line bg-muted/10 shrink-0 flex items-center justify-between sm:justify-between">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenChange(false)}
          >
            Đóng
          </Button>

          {onEdit && post && (
            <Button
              type="button"
              size="sm"
              className="gap-1.5"
              onClick={() => {
                onOpenChange(false);
                onEdit();
              }}
            >
              <Edit2 className="size-3.5" /> Chỉnh sửa bài viết
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
