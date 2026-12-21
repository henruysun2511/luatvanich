"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { postCategoriesService } from "../services/post-categories.service";
import { useAdminPostCategories } from "../queries/usePostCategoriesQuery";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SingleImageUpload, useMediaLifecycle } from "@/features/media";
import { mediaService } from "@/features/media/services/media.service";
import { extractCloudinaryKey } from "@/features/media/utils/cloudinary.util";
import { extractCloudinaryKeysFromHtml } from "../utils/html-image-parser.util";
import { RichTextEditor } from "./editor";
import { useAdminLawyers } from "@/features/lawyers";
import { useAdminLegalServices } from "@/features/legal-services";
import {
  useCreatePost,
  useUpdatePost,
  useUpdatePostStatus,
  useAdminPostDetail,
} from "../queries/usePostsQuery";
import { postFormSchema } from "../schemas/post.schema";
import {
  PostBlocksRenderer,
  compileBlocksToHtml,
  extractTocFromBlocks,
  estimateReadingMinutes,
} from "./PostBlocksRenderer";
import { toast } from "sonner";
import type {
  PostCategoryItem,
  CreatePostInput,
  PostStatus,
  PostContentBlock,
  LangCode,
} from "../types/posts.types";
import {
  ArrowLeft,
  Loader2,
  Globe,
  Sparkles,
  Save,
  Send,
  Copy,
  ArrowUp,
  ArrowDown,
  X,
  Plus,
  Eye,
  Code2,
} from "lucide-react";

interface PostEditorFormProps {
  postIdToEdit?: string | null;
  categories: PostCategoryItem[];
  onSuccess?: () => void;
}

interface LangPostState {
  title: string;
  slug: string;
  slugEdited: boolean;
  summary: string;
  blocks: PostContentBlock[];
  fallbackHtml: string;
  metaTitle: string;
  metaDescription: string;
  isComplete: boolean;
}

const emptyLangPostState = (): LangPostState => ({
  title: "",
  slug: "",
  slugEdited: false,
  summary: "",
  blocks: [],
  fallbackHtml: "",
  metaTitle: "",
  metaDescription: "",
  isComplete: true,
});

function slugifyVi(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 100);
}

const BLOCK_DEFS: { type: PostContentBlock["type"]; label: string }[] = [
  { type: "heading", label: "Tiêu đề mục" },
  { type: "paragraph", label: "Đoạn văn" },
  { type: "richtext", label: "Văn bản (Rich Text)" },
  { type: "image", label: "Hình ảnh" },
  { type: "checklist", label: "Danh sách" },
  { type: "pullquote", label: "Trích dẫn" },
  { type: "callout", label: "Hộp lưu ý" },
  { type: "bilingual", label: "Đối chiếu song ngữ" },
  { type: "table", label: "Bảng" },
  { type: "steps", label: "Các bước" },
];

const BLOCK_LABEL_MAP: Record<PostContentBlock["type"], string> = {
  heading: "Tiêu đề mục",
  paragraph: "Đoạn văn",
  richtext: "Văn bản chi tiết (Rich Text)",
  image: "Hình ảnh minh họa",
  checklist: "Danh sách gạch đầu dòng",
  pullquote: "Trích dẫn nổi bật",
  callout: "Hộp lưu ý",
  bilingual: "Đối chiếu song ngữ",
  table: "Bảng so sánh",
  steps: "Các bước",
};

function createEmptyBlock(type: PostContentBlock["type"]): PostContentBlock {
  switch (type) {
    case "heading":
      return { type: "heading", text: "" };
    case "paragraph":
      return { type: "paragraph", text: "" };
    case "richtext":
      return { type: "richtext", html: "" };
    case "image":
      return { type: "image", url: "", caption: "" };
    case "checklist":
      return { type: "checklist", items: [""] };
    case "pullquote":
      return { type: "pullquote", text: "" };
    case "callout":
      return { type: "callout", variant: "legal", title: "Lưu ý pháp lý", text: "" };
    case "bilingual":
      return {
        type: "bilingual",
        vi: { no: "", title: "", text: "" },
        zh: { no: "", title: "", text: "" },
        flag: "",
      };
    case "table":
      return { type: "table", columns: ["Tiêu chí", "Phương án A", "Phương án B"], rows: [["", "", ""]] };
    case "steps":
      return { type: "steps", items: [{ title: "", desc: "" }] };
  }
}

export function PostEditorForm({
  postIdToEdit,
  categories: initialCategories,
  onSuccess,
}: PostEditorFormProps) {
  const router = useRouter();
  const isEdit = Boolean(postIdToEdit);
  const savedPostIdRef = useRef<string | null>(postIdToEdit ?? null);
  const savingRef = useRef(false);

  const [langTab, setLangTab] = useState<LangCode>("vi");
  const [leftTab, setLeftTab] = useState<"general" | "content" | "links">("general");
  const [rightTab, setRightTab] = useState<"preview" | "json">("preview");

  const { data: postDetail, isLoading: isLoadingDetail } = useAdminPostDetail(postIdToEdit);
  const { data: lawyersData } = useAdminLawyers({ page: 1, limit: 100 });
  const lawyers = lawyersData?.items || [];
  const { data: servicesData } = useAdminLegalServices({ page: 1, limit: 100 });
  const services = servicesData?.items || [];

  // Shared metadata
  const [categoryId, setCategoryId] = useState<string>("");
  const [categorySearch, setCategorySearch] = useState("");
  const [categoryPage, setCategoryPage] = useState(1);
  const [debouncedCategorySearch, setDebouncedCategorySearch] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedCategorySearch(categorySearch), 250);
    return () => clearTimeout(timer);
  }, [categorySearch]);
  const [categoryPickerOpen, setCategoryPickerOpen] = useState(false);
  const { data: categoryResults, isFetching: categoriesLoading, isError: categoriesError } = useAdminPostCategories({ page: categoryPage, limit: 20, q: debouncedCategorySearch.trim() || undefined });
  const { data: loadedCategory } = useQuery({
    queryKey: ["postCategories", "detail", categoryId],
    queryFn: () => postCategoriesService.getAdminCategory(categoryId),
    enabled: Boolean(categoryId),
  });
  const categories = [...initialCategories, ...(loadedCategory ? [loadedCategory] : []), ...(categoryResults?.items || [])];

  const [authorLawyerId, setAuthorLawyerId] = useState<string>("none");
  const [thumbnailUrl, setThumbnailUrl] = useState<string>("");
  const [isFeatured, setIsFeatured] = useState<boolean>(false);
  const [status, setStatus] = useState<PostStatus>("draft");
  const [publishAt, setPublishAt] = useState<string>("");
  const [tagsText, setTagsText] = useState<string>("");
  const [serviceIds, setServiceIds] = useState<string[]>([]);

  // Bilingual states
  const [viState, setViState] = useState<LangPostState>(emptyLangPostState);
  const [zhState, setZhState] = useState<LangPostState>(emptyLangPostState);

  const createMutation = useCreatePost();
  const updateMutation = useUpdatePost();
  const updateStatusMutation = useUpdatePostStatus();

  const coverController = useMediaLifecycle({
    initialUrl: postDetail?.thumbnailUrl ?? undefined,
    onUrlChange: setThumbnailUrl,
    folder: "posts",
  });

  // Track Cloudinary keys for inline richtext & image blocks
  const initialContentKeysRef = useRef<Set<string>>(new Set());
  const uploadedContentKeysRef = useRef<Set<string>>(new Set());

  const collectKeysFromLangState = (s: LangPostState): string[] => {
    const keys: string[] = [];
    for (const b of s.blocks) {
      if (b.type === "image" && b.url) {
        const k = extractCloudinaryKey(b.url);
        if (k) keys.push(k);
      } else if (b.type === "richtext" && b.html) {
        keys.push(...extractCloudinaryKeysFromHtml(b.html));
      }
    }
    if (s.blocks.length === 0 && s.fallbackHtml) {
      keys.push(...extractCloudinaryKeysFromHtml(s.fallbackHtml));
    }
    return keys;
  };

  // Cleanup unsaved uploaded block images on unmount
  useEffect(() => {
    return () => {
      if (uploadedContentKeysRef.current.size > 0) {
        uploadedContentKeysRef.current.forEach((key) => {
          mediaService.delete(key).catch(() => {});
        });
        uploadedContentKeysRef.current.clear();
      }
    };
  }, []);

  // Populate when editing
  useEffect(() => {
    if (!postDetail) return;
    setCategoryId(postDetail.categoryId || "");
    setAuthorLawyerId(postDetail.authorLawyerId || "none");
    setThumbnailUrl(postDetail.thumbnailUrl || "");
    setIsFeatured(postDetail.isFeatured || false);
    setStatus(postDetail.status || "draft");
    if (postDetail.publishAt) {
      const d = new Date(postDetail.publishAt);
      const pad = (n: number) => String(n).padStart(2, "0");
      setPublishAt(
        `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`,
      );
    } else {
      setPublishAt("");
    }
    setTagsText((postDetail.tags || []).map((t) => t.name).join(", "));
    setServiceIds(postDetail.serviceIds || []);

    const initialKeys = new Set<string>();
    const vi = postDetail.translations.find((t) => t.languageCode === "vi");
    if (vi) {
      const nextVi: LangPostState = {
        title: vi.title || "",
        slug: vi.slug || "",
        slugEdited: true,
        summary: vi.summary || "",
        blocks: vi.contentBlocks || [],
        fallbackHtml: vi.contentHtml || "",
        metaTitle: vi.metaTitle || "",
        metaDescription: vi.metaDescription || "",
        isComplete: vi.isComplete,
      };
      setViState(nextVi);
      collectKeysFromLangState(nextVi).forEach((k) => initialKeys.add(k));
    }

    const zh = postDetail.translations.find((t) => t.languageCode === "zh-CN");
    if (zh) {
      const nextZh: LangPostState = {
        title: zh.title || "",
        slug: zh.slug || "",
        slugEdited: true,
        summary: zh.summary || "",
        blocks: zh.contentBlocks || [],
        fallbackHtml: zh.contentHtml || "",
        metaTitle: zh.metaTitle || "",
        metaDescription: zh.metaDescription || "",
        isComplete: zh.isComplete,
      };
      setZhState(nextZh);
      collectKeysFromLangState(nextZh).forEach((k) => initialKeys.add(k));
    }
    initialContentKeysRef.current = initialKeys;
    uploadedContentKeysRef.current.clear();
  }, [postDetail]);

  // Default category on create
  useEffect(() => {
    if (!isEdit && !categoryId && categories.length > 0) {
      setCategoryId(categories[0].id);
    }
  }, [isEdit, categoryId, categories]);

  const currentLangState = langTab === "vi" ? viState : zhState;
  const setCurrentLangState = (updater: (prev: LangPostState) => LangPostState) => {
    if (langTab === "vi") setViState(updater);
    else setZhState(updater);
  };

  const handleTitleChange = (val: string) => {
    setCurrentLangState((prev) => ({
      ...prev,
      title: val,
      slug: !prev.slugEdited && langTab === "vi" ? slugifyVi(val) : prev.slug,
    }));
  };

  // Block operations
  const addBlock = (type: PostContentBlock["type"]) => {
    setCurrentLangState((prev) => ({
      ...prev,
      blocks: [...prev.blocks, createEmptyBlock(type)],
    }));
  };

  const updateBlock = (index: number, nextBlock: PostContentBlock) => {
    setCurrentLangState((prev) => {
      const next = [...prev.blocks];
      next[index] = nextBlock;
      return { ...prev, blocks: next };
    });
  };

  const moveBlock = (index: number, dir: -1 | 1) => {
    setCurrentLangState((prev) => {
      const target = index + dir;
      if (target < 0 || target >= prev.blocks.length) return prev;
      const next = [...prev.blocks];
      [next[index], next[target]] = [next[target], next[index]];
      return { ...prev, blocks: next };
    });
  };

  const removeBlock = (index: number) => {
    setCurrentLangState((prev) => ({
      ...prev,
      blocks: prev.blocks.filter((_, i) => i !== index),
    }));
  };

  const parsedTags = tagsText
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  // Build submission payload
  const buildTranslationsPayload = () => {
    const list: CreatePostInput["translations"] = [];

    const compileOne = (lang: LangCode, s: LangPostState) => {
      if (!s.title.trim()) return;
      const html =
        s.blocks.length > 0
          ? compileBlocksToHtml(s.blocks)
          : s.fallbackHtml.trim() || `<p>${s.summary.trim() || s.title.trim()}</p>`;
      list.push({
        languageCode: lang,
        title: s.title.trim(),
        slug: s.slug.trim() || undefined,
        summary: s.summary.trim() || null,
        contentHtml: html,
        contentBlocks: s.blocks.length > 0 ? s.blocks : null,
        metaTitle: s.metaTitle.trim() || null,
        metaDescription: s.metaDescription.trim() || null,
        isComplete: s.isComplete,
      });
    };

    compileOne("vi", viState);
    compileOne("zh-CN", zhState);
    return list;
  };

  const handleSave = async (publishNow: boolean) => {
    const translations = buildTranslationsPayload();
    if (translations.length === 0) {
      toast.error("Vui lòng nhập ít nhất tiêu đề Tiếng Việt");
      setLangTab("vi");
      setLeftTab("general");
      return;
    }

    const payload: CreatePostInput = {
      categoryId,
      authorLawyerId: authorLawyerId !== "none" ? authorLawyerId : null,
      thumbnailUrl: thumbnailUrl.trim() || null,
      isFeatured,
      tags: parsedTags,
      serviceIds,
      translations,
    };

    const parsed = postFormSchema.safeParse(payload);
    if (!parsed.success) {
      const firstErr = parsed.error.errors[0];
      toast.error(firstErr ? `${firstErr.path.join(".")}: ${firstErr.message}` : "Dữ liệu chưa hợp lệ");
      return;
    }

    if (publishNow && !translations.some((t) => t.isComplete)) {
      toast.error("Cần ít nhất một bản dịch hoàn thiện trước khi xuất bản");
      return;
    }
    if (savingRef.current) return;
    savingRef.current = true;
    try {
      let savedId = savedPostIdRef.current || "";
      if (savedId) {
        const res = await updateMutation.mutateAsync({ id: savedId, payload });
        savedId = res.id;
      } else {
        const res = await createMutation.mutateAsync(payload);
        savedId = res.id;
      }

      savedPostIdRef.current = savedId;

      // Xóa các ảnh Cloudinary đã bị gỡ khỏi bài viết hoặc upload rồi bỏ
      const currentKeys = new Set<string>([
        ...collectKeysFromLangState(viState),
        ...collectKeysFromLangState(zhState),
      ]);
      const allTracked = new Set<string>([
        ...initialContentKeysRef.current,
        ...uploadedContentKeysRef.current,
      ]);
      const keysToDelete = [...allTracked].filter((k) => !currentKeys.has(k));
      if (keysToDelete.length > 0) {
        await Promise.allSettled(keysToDelete.map((k) => mediaService.delete(k)));
      }
      uploadedContentKeysRef.current.clear();
      initialContentKeysRef.current = currentKeys;

      await coverController.commit();

      if (publishNow && savedId) {
        const scheduledDate = publishAt ? new Date(publishAt) : null;
        const isFutureSchedule =
          scheduledDate && Number.isFinite(scheduledDate.getTime()) && scheduledDate > new Date();
        await updateStatusMutation.mutateAsync({
          id: savedId,
          payload: isFutureSchedule
            ? { status: "scheduled", publishAt: scheduledDate.toISOString() }
            : { status: "published" },
        });
      }

      if (onSuccess) onSuccess();
      else router.push("/admin/posts");
    } catch {
      // Handled by mutation onError toast
    } finally {
      savingRef.current = false;
    }
  };

  // Preview helpers
  const selectedCategory = categories.find((c) => c.id === categoryId);
  const catVi = selectedCategory?.translations.find((t) => t.languageCode === "vi");
  const catZh = selectedCategory?.translations.find((t) => t.languageCode === "zh-CN");
  const selectedLawyer = lawyers.find((l) => l.id === authorLawyerId);
  const lawyerVi = selectedLawyer?.translations.find((t) => t.languageCode === "vi");
  const lawyerZh = selectedLawyer?.translations.find((t) => t.languageCode === "zh-CN");

  const previewToc = extractTocFromBlocks(currentLangState.blocks);
  const previewMinutes = estimateReadingMinutes(currentLangState.summary, currentLangState.blocks);
  const selectedServicesPreview = services.filter((s) => serviceIds.includes(s.id));

  const jsonPreview = JSON.stringify(
    {
      categoryId,
      authorLawyerId: authorLawyerId !== "none" ? authorLawyerId : null,
      thumbnailUrl: thumbnailUrl || null,
      isFeatured,
      tags: parsedTags,
      serviceIds,
      languageCode: langTab,
      title: currentLangState.title,
      slug: currentLangState.slug,
      summary: currentLangState.summary,
      readingTimeMinutes: previewMinutes,
      blocks: currentLangState.blocks,
    },
    null,
    2,
  );

  const isBusy =
    createMutation.isPending || updateMutation.isPending || updateStatusMutation.isPending;

  if (isEdit && isLoadingDetail) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-3 text-muted-foreground">
        <Loader2 className="size-6 animate-spin text-primary" />
        <span className="text-sm">Đang tải dữ liệu bài viết...</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Top sticky header bar */}
      <div className="sticky top-0 z-30 bg-white border border-vanich-line px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/posts"
            className="p-2 border border-vanich-line hover:bg-vanich-paper transition-colors"
            aria-label="Quay lại danh sách"
          >
            <ArrowLeft className="size-4" />
          </Link>
          <div>
            <h1 className="font-royal font-bold text-2xl text-vanich-navy leading-none">
              {isEdit ? "Chỉnh sửa bài đăng" : "Thêm bài đăng mới"}
            </h1>
            <p className="text-xs text-muted-foreground mt-1 mb-0">
              Cẩm nang &rsaquo; Tiêu điểm luật &bull;{" "}
              {status === "published" ? "Đang xuất bản" : "Bản nháp"} &bull; Xem trước trực tiếp
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Language Switcher */}
          <div className="flex border border-vanich-line bg-vanich-paper/50 p-0.5 mr-2">
            <button
              type="button"
              onClick={() => setLangTab("vi")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-colors ${
                langTab === "vi"
                  ? "bg-vanich-navy text-vanich-gold-light"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Globe className="size-3.5" /> Tiếng Việt
            </button>
            <button
              type="button"
              onClick={() => setLangTab("zh-CN")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-colors ${
                langTab === "zh-CN"
                  ? "bg-vanich-navy text-vanich-gold-light"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Globe className="size-3.5" /> 中文
            </button>
          </div>

          <Button
            type="button"
            variant="outline"
            disabled={isBusy}
            onClick={() => void handleSave(false)}
            className="gap-1.5 text-xs h-9"
          >
            {isBusy ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
            Lưu nháp
          </Button>
          <Button
            type="button"
            disabled={isBusy}
            onClick={() => void handleSave(true)}
            className="bg-vanich-navy text-vanich-gold-light hover:bg-vanich-navy/90 gap-1.5 text-xs h-9 px-5"
          >
            {isBusy ? <Loader2 className="size-3.5 animate-spin" /> : <Send className="size-3.5" />}
            {status === "published" ? "Cập nhật & Xuất bản" : "Đăng bài"}
          </Button>
        </div>
      </div>

      {/* Main Split-Pane Wrap */}
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] gap-5 items-start">
        {/* ━━━ LEFT PANE: FORM & BLOCK BUILDER ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div className="bg-white border border-vanich-line">
          <div className="flex border-b border-vanich-line overflow-x-auto">
            {[
              { id: "general" as const, label: "Thông tin chung" },
              { id: "content" as const, label: `Nội dung (${currentLangState.blocks.length} block)` },
              { id: "links" as const, label: "Liên kết & SEO" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setLeftTab(t.id)}
                className={`flex-1 whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wider border-b-[3px] transition-colors ${
                  leftTab === t.id
                    ? "border-b-vanich-red text-vanich-navy bg-vanich-paper/30"
                    : "border-b-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-5 space-y-4">
            {/* TAB A: THÔNG TIN CHUNG */}
            {leftTab === "general" && (
              <>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">
                    Tiêu đề ({langTab === "vi" ? "Tiếng Việt" : "Tiếng Trung"}){" "}
                    {langTab === "vi" && <span className="text-destructive">*</span>}
                  </label>
                  <Input
                    value={currentLangState.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder={
                      langTab === "vi"
                        ? "VD: Mất tiền đặt cọc thuê nhà xưởng: sai lầm cần tránh"
                        : "VD: 2026年中资企业赴越南投资建厂合规指南"
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Đường dẫn (Slug)
                      </label>
                      {!currentLangState.slugEdited && currentLangState.title && langTab === "vi" && (
                        <span className="text-[10px] text-amber-600 flex items-center gap-0.5">
                          <Sparkles className="size-3" /> Tự sinh
                        </span>
                      )}
                    </div>
                    <Input
                      value={currentLangState.slug}
                      onChange={(e) =>
                        setCurrentLangState((p) => ({
                          ...p,
                          slug: e.target.value,
                          slugEdited: true,
                        }))
                      }
                      className="font-mono text-xs"
                      placeholder="duong-dan-bai-viet"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">
                      Chuyên mục
                    </label>
                    <div className="relative">
                      <Button type="button" variant="outline" className="w-full justify-between" aria-expanded={categoryPickerOpen} onClick={() => setCategoryPickerOpen(!categoryPickerOpen)}>
                        {categories.find((item) => item.id === categoryId)?.translations.find((t) => t.languageCode === "vi")?.name || "Chọn chuyên mục"}
                      </Button>
                      {categoryPickerOpen && <div className="absolute z-50 mt-1 w-full border bg-popover p-2 shadow-md">
                        <Input autoFocus placeholder="Tìm chuyên mục..." value={categorySearch} onChange={(e) => { setCategorySearch(e.target.value); setCategoryPage(1); }} />
                        <div className="max-h-52 overflow-y-auto mt-1">
                          {categoriesLoading && <p className="p-2 text-sm">Đang tải...</p>}
                          {categoriesError && <p className="p-2 text-sm text-destructive">Không thể tải chuyên mục.</p>}
                          {!categoriesLoading && !categoriesError && !categoryResults?.items.length && <p className="p-2 text-sm">Không tìm thấy chuyên mục.</p>}
                          {!categoriesError && categoryResults?.items.map((cat) => <button type="button" key={cat.id} className="block w-full text-left p-2 text-sm hover:bg-muted" onClick={() => { setCategoryId(cat.id); setCategoryPickerOpen(false); }}>
                            {cat.translations.find((t) => t.languageCode === "vi")?.name || cat.translations[0]?.name || "Chưa đặt tên"}
                          </button>)}
                        </div>
                        <div className="flex items-center justify-between mt-2 text-xs">
                          <button type="button" disabled={categoryPage <= 1} onClick={() => setCategoryPage(categoryPage - 1)}>Trước</button>
                          <span>Trang {categoryPage}</span>
                          <button type="button" disabled={categoryPage * 20 >= (categoryResults?.total || 0)} onClick={() => setCategoryPage(categoryPage + 1)}>Sau</button>
                        </div>
                        <Link className="block mt-2 text-xs underline" href="/admin/post-categories" target="_blank">Quản lý chuyên mục</Link>
                      </div>}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">
                      Tác giả (Luật sư)
                    </label>
                    <Select value={authorLawyerId} onValueChange={setAuthorLawyerId}>
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn luật sư tác giả" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">-- Không gán tác giả --</SelectItem>
                        {lawyers.map((l) => {
                          const name =
                            l.translations.find((t) => t.languageCode === "vi")?.fullName || "Luật sư";
                          return (
                            <SelectItem key={l.id} value={l.id}>
                              {name}
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between px-3 py-2 border border-vanich-line bg-vanich-paper/50">
                    <div>
                      <span className="text-xs font-semibold text-foreground block">Bài nổi bật</span>
                      <span className="text-[11px] text-muted-foreground">Ghim trang chủ</span>
                    </div>
                    <Switch checked={isFeatured} onCheckedChange={setIsFeatured} />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">
                      Ngày / Giờ xuất bản (Để trống = đăng ngay khi bấm Đăng bài, chọn tương lai = hẹn giờ)
                    </label>
                    <Input
                      type="datetime-local"
                      value={publishAt}
                      onChange={(e) => setPublishAt(e.target.value)}
                      className="text-xs font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">
                    Tóm tắt (Đoạn mở đầu Lead &amp; Meta Description)
                  </label>
                  <Textarea
                    rows={3}
                    value={currentLangState.summary}
                    onChange={(e) =>
                      setCurrentLangState((p) => ({ ...p, summary: e.target.value }))
                    }
                    placeholder="Tóm tắt ngắn gọn súc tích nội dung cốt lõi của bài viết..."
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">
                    Thẻ (cách nhau bằng dấu phẩy)
                  </label>
                  <Input
                    value={tagsText}
                    onChange={(e) => setTagsText(e.target.value)}
                    placeholder="VD: Đặt cọc, Thuê nhà xưởng, Hợp đồng song ngữ"
                  />
                </div>

                <SingleImageUpload
                  label="Ảnh bìa bài viết (tùy chọn)"
                  value={thumbnailUrl}
                  controller={coverController}
                  aspectRatio="video"
                  recommendedSize="1200x675px"
                />

                {/* Hộp tự sinh */}
                <div className="border border-dashed border-vanich-gold p-3.5 text-xs text-muted-foreground bg-vanich-paper/30">
                  <strong className="text-foreground">Tự sinh, không cần nhập:</strong> thời gian đọc (
                  {previewMinutes} phút), mục lục ({previewToc.length} mục), chữ Hán nền &ldquo;
                  {selectedCategory?.hanziBadge || "法"}&rdquo; theo chuyên mục, thông tin tác giả, lượt xem.
                </div>
              </>
            )}

            {/* TAB B: NỘI DUNG (BLOCK BUILDER) */}
            {leftTab === "content" && (
              <>
                <p className="text-xs text-muted-foreground m-0">
                  Dùng <b className="text-vanich-red">[[chữ]]</b> để đánh dấu đỏ trong đoạn văn. Mục lục và
                  số thứ tự mục được tạo tự động từ các block Tiêu đề mục.
                </p>

                <div className="space-y-3">
                  {currentLangState.blocks.length === 0 ? (
                    <div className="p-6 border border-dashed border-vanich-line text-center text-xs text-muted-foreground italic">
                      {currentLangState.fallbackHtml
                        ? "Bài viết này đang dùng HTML cũ. Bạn có thể thêm các block bên dưới để chuyển sang bố cục chuẩn."
                        : "Chưa có block nào. Hãy bấm nút bên dưới để thêm block nội dung."}
                    </div>
                  ) : (
                    currentLangState.blocks.map((block, idx) => (
                      <div key={idx} className="border border-vanich-line bg-[#fffdf8]">
                        {/* Block Header */}
                        <div className="flex items-center justify-between px-3 py-2 border-b border-vanich-line bg-vanich-paper/60 text-xs font-semibold">
                          <span>
                            {idx + 1}. {BLOCK_LABEL_MAP[block.type]}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => moveBlock(idx, -1)}
                              disabled={idx === 0}
                              className="w-7 h-7 border border-vanich-line bg-white flex items-center justify-center hover:bg-vanich-paper disabled:opacity-40"
                              aria-label="Lên"
                            >
                              <ArrowUp className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveBlock(idx, 1)}
                              disabled={idx === currentLangState.blocks.length - 1}
                              className="w-7 h-7 border border-vanich-line bg-white flex items-center justify-center hover:bg-vanich-paper disabled:opacity-40"
                              aria-label="Xuống"
                            >
                              <ArrowDown className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeBlock(idx)}
                              className="w-7 h-7 border border-vanich-line bg-white text-destructive flex items-center justify-center hover:bg-red-50"
                              aria-label="Xóa"
                            >
                              <X className="size-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Block Fields */}
                        <div className="p-3 space-y-2">
                          {block.type === "heading" && (
                            <Input
                              value={block.text}
                              onChange={(e) => updateBlock(idx, { ...block, text: e.target.value })}
                              placeholder="Nhập tiêu đề mục..."
                            />
                          )}

                          {(block.type === "paragraph" || block.type === "pullquote") && (
                            <>
                              {block.type === "paragraph" && (
                                <p className="text-[11px] text-muted-foreground m-0">
                                  Dùng [[chữ]] để đánh dấu đỏ.
                                </p>
                              )}
                              <Textarea
                                rows={3}
                                value={block.text}
                                onChange={(e) => updateBlock(idx, { ...block, text: e.target.value })}
                                placeholder={
                                  block.type === "pullquote"
                                    ? "Nhập câu trích dẫn nổi bật..."
                                    : "Nhập nội dung đoạn văn..."
                                }
                              />
                            </>
                          )}

                          {block.type === "richtext" && (
                            <RichTextEditor
                              content={block.html}
                              onChange={(html) => updateBlock(idx, { ...block, html })}
                              onImageUploaded={(key) => {
                                uploadedContentKeysRef.current.add(key);
                              }}
                              minHeight="220px"
                            />
                          )}

                          {block.type === "image" && (
                            <div className="space-y-2">
                              <div className="flex flex-wrap gap-2 items-center">
                                <Input
                                  value={block.url}
                                  placeholder="Dán URL hình ảnh hoặc tải ảnh lên..."
                                  onChange={(e) =>
                                    updateBlock(idx, { ...block, url: e.target.value })
                                  }
                                  className="flex-1 text-xs font-mono"
                                />
                                <label className="cursor-pointer inline-flex items-center gap-1.5 bg-vanich-navy text-vanich-gold-light px-3 py-2 text-xs font-semibold hover:brightness-110">
                                  Tải ảnh lên
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={async (e) => {
                                      const file = e.target.files?.[0];
                                      if (!file) return;
                                      const tId = toast.loading("Đang tải ảnh lên...");
                                      try {
                                        const res = await mediaService.upload(file, "posts");
                                        uploadedContentKeysRef.current.add(res.key);
                                        updateBlock(idx, { ...block, url: res.url });
                                        toast.success("Đã tải ảnh lên!", { id: tId });
                                      } catch {
                                        toast.error("Tải ảnh thất bại", { id: tId });
                                      }
                                    }}
                                  />
                                </label>
                              </div>
                              {block.url && (
                                <img
                                  src={block.url}
                                  alt={block.caption || "Preview"}
                                  className="max-h-40 border border-vanich-line object-cover"
                                />
                              )}
                              <Input
                                value={block.caption || ""}
                                placeholder="Chú thích ảnh (tùy chọn)..."
                                onChange={(e) =>
                                  updateBlock(idx, { ...block, caption: e.target.value })
                                }
                                className="text-xs"
                              />
                            </div>
                          )}

                          {block.type === "checklist" && (
                            <div>
                              <span className="text-[11px] text-muted-foreground block mb-1">
                                Mỗi dòng là một mục gạch đầu dòng
                              </span>
                              <Textarea
                                rows={4}
                                value={block.items.join("\n")}
                                onChange={(e) =>
                                  updateBlock(idx, {
                                    ...block,
                                    items: e.target.value.split("\n"),
                                  })
                                }
                                placeholder="Mục 1&#10;Mục 2&#10;Mục 3"
                              />
                            </div>
                          )}

                          {block.type === "callout" && (
                            <div className="space-y-2">
                              <Select
                                value={block.variant}
                                onValueChange={(v) =>
                                  updateBlock(idx, {
                                    ...block,
                                    variant: v as "legal" | "disclaimer",
                                    title: v === "disclaimer" ? "Miễn trừ trách nhiệm" : "Lưu ý pháp lý",
                                  })
                                }
                              >
                                <SelectTrigger className="h-8 text-xs">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="legal">Lưu ý pháp lý</SelectItem>
                                  <SelectItem value="disclaimer">Miễn trừ trách nhiệm</SelectItem>
                                </SelectContent>
                              </Select>
                              <Textarea
                                rows={3}
                                value={block.text}
                                onChange={(e) => updateBlock(idx, { ...block, text: e.target.value })}
                                placeholder="Nội dung hộp lưu ý..."
                              />
                            </div>
                          )}

                          {block.type === "bilingual" && (
                            <div className="space-y-2">
                              <p className="text-[11px] text-muted-foreground m-0">
                                Dùng [[chữ]] để đánh dấu đỏ điểm lệch giữa 2 bản.
                              </p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <Input
                                  value={block.vi.no}
                                  placeholder="Số điều (Việt, VD: Điều 5)"
                                  onChange={(e) =>
                                    updateBlock(idx, { ...block, vi: { ...block.vi, no: e.target.value } })
                                  }
                                  className="text-xs"
                                />
                                <Input
                                  value={block.zh.no}
                                  placeholder="Số điều (中文, VD: 第五条)"
                                  onChange={(e) =>
                                    updateBlock(idx, { ...block, zh: { ...block.zh, no: e.target.value } })
                                  }
                                  className="text-xs"
                                />
                                <Input
                                  value={block.vi.title}
                                  placeholder="Tiêu đề điều khoản (Việt)"
                                  onChange={(e) =>
                                    updateBlock(idx, { ...block, vi: { ...block.vi, title: e.target.value } })
                                  }
                                  className="text-xs"
                                />
                                <Input
                                  value={block.zh.title}
                                  placeholder="Tiêu đề điều khoản (中文)"
                                  onChange={(e) =>
                                    updateBlock(idx, { ...block, zh: { ...block.zh, title: e.target.value } })
                                  }
                                  className="text-xs"
                                />
                                <Textarea
                                  rows={3}
                                  value={block.vi.text}
                                  placeholder="Nội dung tiếng Việt..."
                                  onChange={(e) =>
                                    updateBlock(idx, { ...block, vi: { ...block.vi, text: e.target.value } })
                                  }
                                  className="text-xs"
                                />
                                <Textarea
                                  rows={3}
                                  value={block.zh.text}
                                  placeholder="Nội dung tiếng Trung..."
                                  onChange={(e) =>
                                    updateBlock(idx, { ...block, zh: { ...block.zh, text: e.target.value } })
                                  }
                                  className="text-xs"
                                />
                              </div>
                              <Textarea
                                rows={2}
                                value={block.flag || ""}
                                placeholder="Ghi chú kiểm tra / cảnh báo lệch (tùy chọn)"
                                onChange={(e) => updateBlock(idx, { ...block, flag: e.target.value })}
                                className="text-xs"
                              />
                            </div>
                          )}

                          {block.type === "table" && (
                            <div>
                              <span className="text-[11px] text-muted-foreground block mb-1">
                                Dòng đầu là tên cột. Các ô cách nhau bằng dấu |
                              </span>
                              <Textarea
                                rows={4}
                                value={[block.columns.join(" | "), ...block.rows.map((r) => r.join(" | "))].join("\n")}
                                onChange={(e) => {
                                  const rawLines = e.target.value.split("\n").map((l) =>
                                    l.split("|").map((c) => c.trim()),
                                  );
                                  updateBlock(idx, {
                                    type: "table",
                                    columns: rawLines[0] || [],
                                    rows: rawLines.slice(1),
                                  });
                                }}
                                className="font-mono text-xs"
                              />
                            </div>
                          )}

                          {block.type === "steps" && (
                            <div>
                              <span className="text-[11px] text-muted-foreground block mb-1">
                                Mỗi dòng: Tiêu đề bước | Mô tả chi tiết
                              </span>
                              <Textarea
                                rows={4}
                                value={block.items.map((s) => `${s.title} | ${s.desc}`).join("\n")}
                                onChange={(e) => {
                                  const items = e.target.value.split("\n").map((l) => {
                                    const parts = l.split("|");
                                    return {
                                      title: (parts[0] || "").trim(),
                                      desc: parts.slice(1).join("|").trim(),
                                    };
                                  });
                                  updateBlock(idx, { type: "steps", items });
                                }}
                                className="text-xs"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Add Block Buttons */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-vanich-line">
                  {BLOCK_DEFS.map((bd) => (
                    <button
                      key={bd.type}
                      type="button"
                      onClick={() => addBlock(bd.type)}
                      className="inline-flex items-center gap-1 bg-white border border-vanich-line px-2.5 py-1.5 text-xs font-medium hover:border-vanich-red hover:text-vanich-red transition-colors"
                    >
                      <Plus className="size-3" /> {bd.label}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* TAB C: LIÊN KẾT & SEO */}
            {leftTab === "links" && (
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-2">
                    Dịch vụ pháp lý liên quan (hiển thị ở cột phải trang bài viết)
                  </span>
                  <div className="space-y-1.5 max-h-56 overflow-y-auto border border-vanich-line p-3 bg-vanich-paper/20">
                    {services.map((svc) => {
                      const title =
                        svc.translations.find((t) => t.languageCode === "vi")?.title || "Dịch vụ";
                      const checked = serviceIds.includes(svc.id);
                      return (
                        <label key={svc.id} className="flex items-center gap-2 text-xs cursor-pointer py-1">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              setServiceIds((prev) =>
                                e.target.checked
                                  ? [...prev, svc.id]
                                  : prev.filter((id) => id !== svc.id),
                              );
                            }}
                            className="accent-vanich-red"
                          />
                          <span>{title}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 pt-2 border-t border-vanich-line">
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">
                      SEO Meta Title ({langTab})
                    </label>
                    <Input
                      maxLength={70}
                      value={currentLangState.metaTitle}
                      onChange={(e) =>
                        setCurrentLangState((p) => ({ ...p, metaTitle: e.target.value }))
                      }
                      placeholder="Tiêu đề tối ưu SEO (tối đa 70 ký tự)"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">
                      SEO Meta Description ({langTab})
                    </label>
                    <Textarea
                      rows={2}
                      maxLength={160}
                      value={currentLangState.metaDescription}
                      onChange={(e) =>
                        setCurrentLangState((p) => ({ ...p, metaDescription: e.target.value }))
                      }
                      placeholder="Mô tả tối ưu SEO (tối đa 160 ký tự)"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 border border-vanich-line bg-vanich-paper/40">
                    <span className="text-xs font-semibold">Đánh dấu bản dịch {langTab} đã hoàn thiện</span>
                    <Switch
                      checked={currentLangState.isComplete}
                      onCheckedChange={(c) =>
                        setCurrentLangState((p) => ({ ...p, isComplete: c }))
                      }
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ━━━ RIGHT PANE: LIVE PREVIEW & JSON ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div className="bg-white border border-vanich-line xl:sticky xl:top-[76px]">
          <div className="flex items-center border-b border-vanich-line">
            <button
              type="button"
              onClick={() => setRightTab("preview")}
              className={`flex-1 flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-semibold uppercase tracking-wider border-b-[3px] transition-colors ${
                rightTab === "preview"
                  ? "border-b-vanich-red text-vanich-navy bg-vanich-paper/30"
                  : "border-b-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Eye className="size-3.5" /> Xem trước
            </button>
            <button
              type="button"
              onClick={() => setRightTab("json")}
              className={`flex-1 flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-semibold uppercase tracking-wider border-b-[3px] transition-colors ${
                rightTab === "json"
                  ? "border-b-vanich-red text-vanich-navy bg-vanich-paper/30"
                  : "border-b-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Code2 className="size-3.5" /> JSON lưu trữ
            </button>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard
                  .writeText(jsonPreview)
                  .then(() => toast.success("Đã sao chép JSON"))
                  .catch(() => toast.error("Không sao chép được"));
              }}
              className="px-4 py-3 text-xs font-semibold text-muted-foreground hover:text-vanich-navy border-l border-vanich-line flex items-center gap-1"
            >
              <Copy className="size-3.5" /> Sao chép JSON
            </button>
          </div>

          <div className="max-h-[calc(100vh-150px)] overflow-y-auto">
            {rightTab === "preview" ? (
              <div className="bg-[#fffdf8] text-[#0f1b33]">
                {/* Preview Hero */}
                <div className="relative bg-gradient-to-br from-[#071530] via-[#0f2a58] to-[#0b1d3f] text-white p-7 overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute right-2 -bottom-14 font-chinese font-bold text-[190px] leading-none text-transparent select-none pointer-events-none"
                    style={{ WebkitTextStroke: "1px rgba(194,154,69,0.25)" }}
                  >
                    {selectedCategory?.hanziBadge || "法"}
                  </div>
                  <div className="relative z-10">
                    <span className="inline-block bg-vanich-red text-vanich-gold-light text-[11px] font-sans font-semibold tracking-wider uppercase px-3 py-1 border border-vanich-gold/45">
                      {langTab === "zh-CN"
                        ? (catZh?.name || catVi?.name || "栏目")
                        : `${catVi?.name || "Chuyên mục"}${catZh?.name ? ` · ${catZh.name}` : ""}`}
                    </span>
                    <h2 className="font-royal font-bold text-[32px] leading-[1.12] text-white my-3.5">
                      {currentLangState.title || (
                        <span className="italic opacity-60">
                          {langTab === "zh-CN" ? "暂无标题" : "Chưa có tiêu đề"}
                        </span>
                      )}
                    </h2>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#b6c0d6] items-center">
                      {(langTab === "zh-CN" ? lawyerZh || lawyerVi : lawyerVi) && (
                        <span className="flex items-center gap-2">
                          <i className="not-italic font-chinese font-bold text-sm bg-vanich-red text-[#fbeed0] w-7 h-7 flex items-center justify-center">
                            {(langTab === "zh-CN" ? lawyerZh || lawyerVi : lawyerVi)!.fullName.charAt(0)}
                          </i>
                          {(langTab === "zh-CN" ? lawyerZh || lawyerVi : lawyerVi)!.fullName}
                        </span>
                      )}
                      {publishAt && (
                        <span>
                          {new Date(publishAt).toLocaleDateString(langTab === "zh-CN" ? "zh-CN" : "vi-VN")}
                        </span>
                      )}
                      <span>
                        {previewMinutes} {langTab === "zh-CN" ? "分钟阅读" : "phút đọc"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Preview Article Body */}
                <div className="p-6 space-y-5">
                  {previewToc.length > 0 && (
                    <div className="border border-vanich-line bg-white p-4 text-xs">
                      <b className="text-vanich-red uppercase tracking-wider block mb-2">
                        {langTab === "zh-CN" ? "目录（自动生成）" : "Mục lục (tự sinh)"}
                      </b>
                      {previewToc.map((t) => (
                        <div key={t.id} className="py-1 pl-3 border-l-2 border-vanich-line text-vanich-mute">
                          {t.num}. {t.title}
                        </div>
                      ))}
                    </div>
                  )}

                  {currentLangState.summary && (
                    <p className="font-royal italic font-medium text-[21px] leading-[1.45] text-vanich-navy border-l-[3px] border-vanich-gold pl-4 m-0">
                      {currentLangState.summary}
                    </p>
                  )}

                  {currentLangState.blocks.length > 0 ? (
                    <PostBlocksRenderer
                      blocks={currentLangState.blocks}
                      isZh={langTab === "zh-CN"}
                      compact
                    />
                  ) : currentLangState.fallbackHtml ? (
                    <div
                      className="prose prose-sm max-w-none"
                      dangerouslySetInnerHTML={{ __html: currentLangState.fallbackHtml }}
                    />
                  ) : (
                    <p className="text-xs text-muted-foreground italic">
                      Chưa có nội dung. Chuyển sang tab &ldquo;Nội dung&rdquo; để thêm các block.
                    </p>
                  )}

                  {parsedTags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {parsedTags.map((tag, ti) => (
                        <span
                          key={ti}
                          className="border border-vanich-line bg-white px-2.5 py-1 text-xs text-vanich-mute"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {(langTab === "zh-CN" ? lawyerZh || lawyerVi : lawyerVi) && (
                    <div className="flex gap-3.5 items-center bg-[#fbf7ee] border border-vanich-line p-4">
                      <i className="flex-none w-12 h-12 bg-vanich-red text-[#fbeed0] font-chinese font-bold text-2xl not-italic flex items-center justify-center">
                        {(langTab === "zh-CN" ? lawyerZh || lawyerVi : lawyerVi)!.fullName.charAt(0)}
                      </i>
                      <div>
                        <b className="font-royal font-bold text-[19px] text-vanich-navy block">
                          {lawyerVi?.fullName} {lawyerZh ? `· ${lawyerZh.fullName}` : ""}
                        </b>
                        <p className="text-xs text-vanich-mute m-0">
                          {(langTab === "zh-CN" ? lawyerZh?.title || lawyerVi?.title : lawyerVi?.title) ||
                            (langTab === "zh-CN" ? "万益律师" : "Luật sư Vạn Ích")}
                        </p>
                      </div>
                    </div>
                  )}

                  {selectedServicesPreview.length > 0 && (
                    <div className="pt-2 text-xs">
                      <b className="text-vanich-red uppercase tracking-wider block mb-1.5">
                        {langTab === "zh-CN" ? "相关法律服务" : "Dịch vụ liên quan"}
                      </b>
                      {selectedServicesPreview.map((s) => (
                        <div key={s.id} className="py-1.5 border-t border-vanich-line text-vanich-ink">
                          {s.translations.find((t) => t.languageCode === langTab)?.title ||
                            s.translations.find((t) => t.languageCode === "vi")?.title}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <pre className="p-4 text-xs font-mono whitespace-pre-wrap break-words m-0 bg-[#fffdf8] text-[#0f1b33]">
                {jsonPreview}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
