"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Pagination, PageHeader } from "@/components/common";
import {
  PostListTable,
  PostDetailDialog,
  DeletePostDialog,
  useAdminPosts,
  useAdminPostCategories,
  type PostItem,
  type PostStatus,
  type PostSection,
} from "@/features/posts";
import { FileText, Plus, Search, RotateCcw } from "lucide-react";

export default function PostsManagementPage() {
  const router = useRouter();
  const [postPage, setPostPage] = useState(1);
  const [postLimit, setPostLimit] = useState(15);
  const [postSearch, setPostSearch] = useState("");
  const [postStatus, setPostStatus] = useState<string>("all");
  const [postCategoryId, setPostCategoryId] = useState<string>("all");
  const [postSection, setPostSection] = useState<string>("all");

  const [postToDelete, setPostToDelete] = useState<PostItem | null>(null);
  const [postToView, setPostToView] = useState<PostItem | null>(null);

  const { data: categoriesData } = useAdminPostCategories({ page: 1, limit: 100 });
  const categories = categoriesData?.items || [];

  const postQueryParams = {
    page: postPage,
    limit: postLimit,
    q: postSearch.trim() || undefined,
    status: postStatus !== "all" ? (postStatus as PostStatus) : undefined,
    categoryId: postCategoryId !== "all" ? postCategoryId : undefined,
    section: postSection !== "all" ? (postSection as PostSection) : undefined,
  };
  const { data: postsData, isLoading: isLoadingPosts } = useAdminPosts(postQueryParams);
  const posts = postsData?.items || [];
  const totalPosts = postsData?.total || 0;
  const totalPostPages = Math.ceil(totalPosts / postLimit) || 1;

  // ==========================================
  // HANDLERS TAB POSTS
  // ==========================================
  const handleOpenEditPost = (post: PostItem) => {
    router.push(`/admin/posts/${post.id}/edit`);
  };

  const handleResetPostFilters = () => {
    setPostSearch("");
    setPostStatus("all");
    setPostCategoryId("all");
    setPostSection("all");
    setPostPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Header trang & Nút thêm mới */}
      <PageHeader
        icon={FileText}
        title="Cẩm nang & Bài viết"
        description={
          <>
            Quản lý kho bài viết kiến thức, cẩm nang pháp lý và danh mục phân loại bài viết{" "}
            <span className="font-hanzi text-vanich-gold font-semibold hidden md:inline">
              &bull; 文章资讯
            </span>
          </>
        }
        actions={
          <Button asChild className="btn-royal !text-xs !h-9 !px-4 gap-1.5">
            <Link href="/admin/posts/new"><Plus className="size-4" />{'\u0054h\u00eam b\u00e0i vi\u1ebft m\u1edbi'}</Link>
          </Button>
        }
      />

      {(
        <div className="space-y-4">
          {/* Thanh công cụ tìm kiếm và bộ lọc */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-3 rounded-none border border-border bg-card shadow-xs flex-wrap">
            {/* Tìm kiếm */}
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <Input
                placeholder="Tìm theo tiêu đề bài viết, slug..."
                value={postSearch}
                onChange={(e) => {
                  setPostSearch(e.target.value);
                  setPostPage(1);
                }}
                className="pl-9 h-9 text-sm"
              />
            </div>

            {/* Lọc Chuyên mục */}
            <div className="w-full sm:w-48">
              <Select
                value={postCategoryId}
                onValueChange={(val) => {
                  setPostCategoryId(val);
                  setPostPage(1);
                }}
              >
                <SelectTrigger className="text-xs h-9">
                  <SelectValue placeholder="Tất cả chuyên mục" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả chuyên mục</SelectItem>
                  {categories.map((c) => {
                    const name =
                      c.translations.find((t) => t.languageCode === "vi")?.name ||
                      c.translations[0]?.name ||
                      "Chuyên mục";
                    return (
                      <SelectItem key={c.id} value={c.id}>
                        {c.parentId ? `— ${name}` : name}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            {/* Lọc Trạng thái */}
            <div className="w-full sm:w-40">
              <Select
                value={postStatus}
                onValueChange={(val) => {
                  setPostStatus(val);
                  setPostPage(1);
                }}
              >
                <SelectTrigger className="text-xs h-9">
                  <SelectValue placeholder="Trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả trạng thái</SelectItem>
                  <SelectItem value="draft">Bản nháp</SelectItem>
                  <SelectItem value="scheduled">Đã lên lịch</SelectItem>
                  <SelectItem value="published">Đã xuất bản</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Lọc Phân vùng */}
            <div className="w-full sm:w-36">
              <Select
                value={postSection}
                onValueChange={(val) => {
                  setPostSection(val);
                  setPostPage(1);
                }}
              >
                <SelectTrigger className="text-xs h-9">
                  <SelectValue placeholder="Phân vùng" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả phân vùng</SelectItem>
                  <SelectItem value="news">Tin tức</SelectItem>
                  <SelectItem value="handbook">Cẩm nang</SelectItem>
                  <SelectItem value="knowledge_base">Kiến thức</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Nút đặt lại bộ lọc */}
            {(postSearch || postStatus !== "all" || postCategoryId !== "all" || postSection !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleResetPostFilters}
                className="gap-1.5 text-xs text-muted-foreground hover:text-foreground h-9"
              >
                <RotateCcw className="size-3.5" />
                Đặt lại
              </Button>
            )}
          </div>

          {/* Bảng danh sách bài viết */}
          <PostListTable
            posts={posts}
            categories={categories}
            isLoading={isLoadingPosts}
            onViewDetail={setPostToView}
            onEdit={handleOpenEditPost}
            onDelete={setPostToDelete}
          />

          {/* Phân trang bài viết */}
          {totalPosts > 0 && (
            <div className="pt-1">
              <Pagination
                pagination={{
                  page: postPage,
                  limit: postLimit,
                  total: totalPosts,
                  totalPages: totalPostPages,
                }}
                onPageChange={setPostPage}
                onLimitChange={(lim) => {
                  setPostLimit(lim);
                  setPostPage(1);
                }}
              />
            </div>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* NỘI DUNG TAB 2: CHUYÊN MỤC (CATEGORIES) */}
      {/* ========================================================= */}
      {/* MODALS VÀ DIALOGS */}
      {/* ========================================================= */}

      {/* Dialog Xem chi tiết Bài viết */}
      <PostDetailDialog
        open={Boolean(postToView)}
        onOpenChange={(open) => !open && setPostToView(null)}
        postId={postToView?.id}
        categoryName={
          postToView
            ? categories.find((c) => c.id === postToView.categoryId)?.translations.find((t) => t.languageCode === "vi")?.name || ""
            : ""
        }
        onEdit={() => {
          if (postToView) {
            handleOpenEditPost(postToView);
          }
        }}
      />

      {/* Dialog Xác nhận Xóa Bài viết */}
      <DeletePostDialog
        open={Boolean(postToDelete)}
        onOpenChange={(open) => !open && setPostToDelete(null)}
        post={postToDelete}
      />

    </div>
  );
}
