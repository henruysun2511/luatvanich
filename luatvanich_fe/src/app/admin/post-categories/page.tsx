"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pagination, PageHeader } from "@/components/common";
import { PostCategoryListTable, PostCategoryFormDialog, DeletePostCategoryDialog, useAdminPostCategories, type PostCategoryItem, type PostSection } from "@/features/posts";
import { FolderTree, Plus, Search, RotateCcw } from "lucide-react";

export default function PostCategoriesPage() {
  const [categoryPage, setCategoryPage] = useState(1);
  const [categoryLimit, setCategoryLimit] = useState(50);
  const [categorySearch, setCategorySearch] = useState("");
  const [categorySection, setCategorySection] = useState("all");
  const [isCategoryFormOpen, setIsCategoryFormOpen] = useState(false);
  const [categoryToEdit, setCategoryToEdit] = useState<PostCategoryItem | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<PostCategoryItem | null>(null);
  const { data: categoriesData, isLoading: isLoadingCategories } = useAdminPostCategories({ page: categoryPage, limit: categoryLimit, q: categorySearch.trim() || undefined, section: categorySection !== "all" ? categorySection as PostSection : undefined });
  const categories = categoriesData?.items || [];
  const totalCategories = categoriesData?.total || 0;
  const totalCategoryPages = Math.ceil(totalCategories / categoryLimit) || 1;
  const handleOpenEditCategory = (category: PostCategoryItem) => { setCategoryToEdit(category); setIsCategoryFormOpen(true); };
  const handleResetCategoryFilters = () => { setCategorySearch(""); setCategorySection("all"); setCategoryPage(1); };
  return <div className="space-y-6">
    <PageHeader icon={FolderTree} title="Chuyên mục bài viết" description="Quản lý chuyên mục bài viết" actions={<Button className="btn-royal" onClick={() => { setCategoryToEdit(null); setIsCategoryFormOpen(true); }}><Plus className="size-4" /> Thêm chuyên mục</Button>} />
      {(
        <div className="space-y-4">
          {/* Bộ lọc chuyên mục */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-3 rounded-none border border-border bg-card shadow-xs flex-wrap">
            {/* Tìm kiếm */}
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <Input
                placeholder="Tìm tên chuyên mục, slug..."
                value={categorySearch}
                onChange={(e) => {
                  setCategorySearch(e.target.value);
                  setCategoryPage(1);
                }}
                className="pl-9 h-9 text-sm"
              />
            </div>

            {/* Lọc Phân vùng */}
            <div className="w-full sm:w-48">
              <Select
                value={categorySection}
                onValueChange={(val) => {
                  setCategorySection(val);
                  setCategoryPage(1);
                }}
              >
                <SelectTrigger className="text-xs h-9">
                  <SelectValue placeholder="Phân vùng" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả phân vùng</SelectItem>
                  <SelectItem value="news">Tin tức (News)</SelectItem>
                  <SelectItem value="handbook">Cẩm nang (Handbook)</SelectItem>
                  <SelectItem value="knowledge_base">Kiến thức (Knowledge Base)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Nút đặt lại */}
            {(categorySearch || categorySection !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleResetCategoryFilters}
                className="gap-1.5 text-xs text-muted-foreground hover:text-foreground h-9"
              >
                <RotateCcw className="size-3.5" />
                Đặt lại
              </Button>
            )}
          </div>

          {/* Bảng cây chuyên mục */}
          <PostCategoryListTable
            categories={categories}
            isLoading={isLoadingCategories}
            onEdit={handleOpenEditCategory}
            onDelete={setCategoryToDelete}
          />

          {/* Phân trang chuyên mục */}
          {totalCategories > 0 && (
            <div className="pt-1">
              <Pagination
                pagination={{
                  page: categoryPage,
                  limit: categoryLimit,
                  total: totalCategories,
                  totalPages: totalCategoryPages,
                }}
                onPageChange={setCategoryPage}
                onLimitChange={(lim) => {
                  setCategoryLimit(lim);
                  setCategoryPage(1);
                }}
              />
            </div>
          )}
        </div>
      )}

    <PostCategoryFormDialog open={isCategoryFormOpen} onOpenChange={setIsCategoryFormOpen} categoryToEdit={categoryToEdit} categories={categories} />
    <DeletePostCategoryDialog open={Boolean(categoryToDelete)} onOpenChange={(open) => !open && setCategoryToDelete(null)} category={categoryToDelete} />
  </div>;
}
