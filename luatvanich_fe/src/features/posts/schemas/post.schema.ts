import { z } from "zod";

const blockText = z.string().max(250000);
const blockStrings = z.array(blockText).max(500);
const bilingualText = z.object({ no: blockText, title: blockText, text: blockText });
export const postContentBlockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("heading"), text: blockText }),
  z.object({ type: z.literal("paragraph"), text: blockText }),
  z.object({ type: z.literal("pullquote"), text: blockText }),
  z.object({ type: z.literal("richtext"), html: blockText }),
  z.object({ type: z.literal("image"), url: z.string().regex(/^https?:\/\//i, "URL ảnh không hợp lệ").or(z.literal("")), caption: blockText.optional() }),
  z.object({ type: z.literal("checklist"), items: blockStrings }),
  z.object({ type: z.literal("callout"), variant: z.enum(["legal", "disclaimer"]), title: blockText, text: blockText }),
  z.object({ type: z.literal("bilingual"), vi: bilingualText, zh: bilingualText, flag: blockText.optional() }),
  z.object({ type: z.literal("table"), columns: blockStrings, rows: z.array(blockStrings).max(500) }),
  z.object({ type: z.literal("steps"), items: z.array(z.object({ title: blockText, desc: blockText })).max(500) }),
]);
const uuidV4 = z.string().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, "ID phải là UUID v4 hợp lệ");

/** Schema bản dịch bài viết */
export const postTranslationSchema = z.object({
  languageCode: z.enum(["vi", "zh-CN"], {
    required_error: "Vui lòng chọn ngôn ngữ",
  }),
  title: z
    .string()
    .trim()
    .min(3, "Tiêu đề tối thiểu 3 ký tự")
    .max(300, "Tiêu đề tối đa 300 ký tự"),
  slug: z
    .string()
    .trim()
    .max(320, "Slug tối đa 320 ký tự")
    .regex(/^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u, "Slug chỉ gồm chữ, số và dấu gạch nối")
    .optional()
    .or(z.literal("")),
  summary: z
    .string()
    .trim()
    .max(5000, "Tóm tắt tối đa 5000 ký tự")
    .optional()
    .nullable()
    .or(z.literal("")),
  contentHtml: z
    .string()
    .trim()
    .max(250000, "Nội dung HTML tối đa 250000 ký tự")
    .optional()
    .or(z.literal("")),
  contentBlocks: z.array(postContentBlockSchema).max(500).optional().nullable(),
  metaTitle: z
    .string()
    .trim()
    .max(70, "Tiêu đề SEO tối đa 70 ký tự")
    .optional()
    .nullable()
    .or(z.literal("")),
  metaDescription: z
    .string()
    .trim()
    .max(160, "Mô tả SEO tối đa 160 ký tự")
    .optional()
    .nullable()
    .or(z.literal("")),
  isComplete: z.boolean().default(false),
});

/** Schema form thêm/sửa bài viết */
export const postFormSchema = z.object({
  categoryId: uuidV4,
  authorLawyerId: uuidV4
    .optional()
    .nullable()
    .or(z.literal("")),
  thumbnailUrl: z
    .string()
    .trim()
    .max(500, "URL ảnh bìa tối đa 500 ký tự")
    .refine((value) => /^https?:\/\//i.test(value) && (() => { try { const url = new URL(value); return !url.username && !url.password && !url.hash; } catch { return false; } })(), "URL ảnh bìa không hợp lệ")
    .optional()
    .nullable()
    .or(z.literal("")),
  isFeatured: z.boolean().default(false),
  tags: z
    .array(z.string().trim().min(1, "Tên thẻ không được rỗng").max(100, "Tên thẻ tối đa 100 ký tự"))
    .max(50, "Tối đa 50 thẻ")
    .default([]),
  serviceIds: z.array(uuidV4).max(100).refine((ids) => new Set(ids.map((id) => id.toLowerCase())).size === ids.length, "Dịch vụ không được trùng").default([]),
  translations: z
    .array(postTranslationSchema)
    .min(1, "Cần ít nhất một bản dịch ngôn ngữ")
    .max(2, "Tối đa hai bản dịch song ngữ"),
});

export type PostFormValues = z.infer<typeof postFormSchema>;
export type PostTranslationFormValues = z.infer<typeof postTranslationSchema>;
