"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import {
  useAdminLegalServiceDetail,
  useCreateLegalService,
  useUpdateLegalService,
} from "../queries/useServiceQuery";
import { useAdminPracticeAreas } from "@/features/practice-areas";
import { serviceFormSchema } from "../schemas/service.schema";
import type {
  LegalServiceItem,
  CreateLegalServiceInput,
  ServicePublishStatus,
  ScopeItem,
  ProcessStep,
  PricingPackage,
  ComparisonExample,
  ServiceFaqItem,
} from "../types/service.types";
import {
  Briefcase,
  Loader2,
  Globe,
  Settings2,
  Sparkles,
  Plus,
  Trash2,
  ChevronDown,
} from "lucide-react";
import { SingleImageUpload, useMediaLifecycle } from "@/features/media";

interface ServiceFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  serviceToEdit?: LegalServiceItem | null;
}

interface LangFormState {
  title: string;
  slug: string;
  excerpt: string;
  contentHtml: string;
  tagsText: string;
  whenNeededCases: string[];
  scopeItems: ScopeItem[];
  processSteps: ProcessStep[];
  pricingPackages: PricingPackage[];
  comparisonExample: ComparisonExample | null;
  faqItems: ServiceFaqItem[];
}

const emptyLangState = (): LangFormState => ({
  title: "",
  slug: "",
  excerpt: "",
  contentHtml: "",
  tagsText: "",
  whenNeededCases: [],
  scopeItems: [],
  processSteps: [],
  pricingPackages: [],
  comparisonExample: null,
  faqItems: [],
});

const emptyComparison = (): ComparisonExample => ({
  title: "",
  desc: "",
  viTerm: "",
  viClause: "",
  viContent: "",
  zhTerm: "",
  zhClause: "",
  zhContent: "",
  flagLabel: "",
  flagContent: "",
  note: "",
});

/** Chuyển tiếng Việt có dấu sang slug URL */
function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

// ─── Reusable Section Accordion ─────────────────────────────────────────────
function FormSection({
  title,
  count,
  defaultOpen = false,
  children,
}: {
  title: string;
  count?: number;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details
      open={defaultOpen}
      className="border border-vanich-line bg-vanich-paper/40 group"
    >
      <summary className="cursor-pointer list-none flex items-center justify-between px-4 py-3 text-xs font-semibold uppercase tracking-wider text-foreground hover:bg-vanich-paper transition-colors [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">
          {title}
          {count !== undefined && count > 0 && (
            <span className="bg-primary/10 text-primary px-1.5 py-0.5 text-[10px] font-mono">
              {count}
            </span>
          )}
        </span>
        <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="p-4 pt-2 border-t border-vanich-line bg-white space-y-3">
        {children}
      </div>
    </details>
  );
}

// ─── Reusable Language Fields Form ──────────────────────────────────────────
function ServiceLangFields({
  langLabel,
  isRequired,
  isZhTab,
  state,
  onChange,
  onTitleChange,
  isSlugCustom,
  onCustomSlug,
  errors,
}: {
  langLabel: string;
  isRequired?: boolean;
  isZhTab?: boolean;
  state: LangFormState;
  onChange: (next: LangFormState) => void;
  onTitleChange?: (val: string) => void;
  isSlugCustom?: boolean;
  onCustomSlug?: () => void;
  errors: { title?: string; slug?: string };
}) {
  const update = (patch: Partial<LangFormState>) => onChange({ ...state, ...patch });

  return (
    <div className="space-y-4">
      {/* 1. Thông tin cơ bản */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
            Tên dịch vụ ({langLabel}){" "}
            {isRequired && <span className="text-destructive">*</span>}
          </label>
          <Input
            placeholder={
              isZhTab
                ? "VD: 外商直接投资企业设立咨询 (FDI)"
                : "VD: Thành lập doanh nghiệp có vốn đầu tư nước ngoài (FDI)"
            }
            value={state.title}
            onChange={(e) =>
              onTitleChange ? onTitleChange(e.target.value) : update({ title: e.target.value })
            }
            className="mt-1"
          />
          {errors.title && (
            <p className="text-xs text-destructive mt-1">{errors.title}</p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
              Đường dẫn tĩnh SEO (Slug)
            </label>
            {!isZhTab && !isSlugCustom && state.title && (
              <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                <Sparkles className="size-3 text-amber-500" /> Tự động sinh
              </span>
            )}
          </div>
          <Input
            placeholder={isZhTab ? "VD: wai-shang-qi-ye-she-li" : "VD: thanh-lap-doanh-nghiep-fdi"}
            value={state.slug}
            onChange={(e) => {
              update({ slug: e.target.value });
              onCustomSlug?.();
            }}
            className="mt-1 font-mono text-xs"
          />
          {errors.slug && (
            <p className="text-xs text-destructive mt-1">{errors.slug}</p>
          )}
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
          Tóm tắt dịch vụ (Mô tả ngắn)
        </label>
        <Textarea
          placeholder="Tóm tắt ngắn gọn phạm vi và giá trị tư vấn của dịch vụ này..."
          value={state.excerpt}
          onChange={(e) => update({ excerpt: e.target.value })}
          className="mt-1"
          rows={2}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
            Chi tiết nội dung (HTML)
          </label>
          <Textarea
            placeholder="<p>Nội dung chi tiết giới thiệu dịch vụ...</p>"
            value={state.contentHtml}
            onChange={(e) => update({ contentHtml: e.target.value })}
            className="mt-1 font-mono text-xs"
            rows={3}
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
            Thẻ nhãn nghiệp vụ (Tags, cách nhau dấu phẩy)
          </label>
          <Textarea
            placeholder={isZhTab ? "VD: 双语比对, 优先效力, 补充协议" : "VD: Đối chiếu, Bản ưu tiên, Phụ lục"}
            value={state.tagsText}
            onChange={(e) => update({ tagsText: e.target.value })}
            className="mt-1 text-xs"
            rows={3}
          />
        </div>
      </div>

      {/* 2. Tình huống cần dịch vụ */}
      <FormSection
        title="Bạn cần dịch vụ này khi (Danh sách tình huống)"
        count={state.whenNeededCases.length}
      >
        {state.whenNeededCases.map((item, idx) => (
          <div key={idx} className="flex gap-2 items-center">
            <Input
              value={item}
              placeholder={`Tình huống ${idx + 1}...`}
              onChange={(e) => {
                const next = [...state.whenNeededCases];
                next[idx] = e.target.value;
                update({ whenNeededCases: next });
              }}
              className="text-xs"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() =>
                update({
                  whenNeededCases: state.whenNeededCases.filter((_, i) => i !== idx),
                })
              }
              className="text-destructive shrink-0"
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => update({ whenNeededCases: [...state.whenNeededCases, ""] })}
          className="text-xs gap-1"
        >
          <Plus className="size-3.5" /> Thêm tình huống
        </Button>
      </FormSection>

      {/* 3. Phạm vi công việc */}
      <FormSection
        title="Phạm vi công việc (Thẻ đầu việc)"
        count={state.scopeItems.length}
      >
        {state.scopeItems.map((item, idx) => (
          <div key={idx} className="p-3 border border-vanich-line space-y-2 relative bg-vanich-paper/20">
            <div className="flex gap-2">
              <Input
                value={item.hanzi || ""}
                placeholder="Hán tự (VD: 约)"
                maxLength={4}
                onChange={(e) => {
                  const next = [...state.scopeItems];
                  next[idx] = { ...item, hanzi: e.target.value };
                  update({ scopeItems: next });
                }}
                className="w-24 font-hanzi text-center text-sm"
              />
              <Input
                value={item.title}
                placeholder="Tiêu đề công việc..."
                onChange={(e) => {
                  const next = [...state.scopeItems];
                  next[idx] = { ...item, title: e.target.value };
                  update({ scopeItems: next });
                }}
                className="flex-1 text-xs"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() =>
                  update({ scopeItems: state.scopeItems.filter((_, i) => i !== idx) })
                }
                className="text-destructive shrink-0"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
            <Textarea
              value={item.desc}
              placeholder="Mô tả chi tiết đầu việc..."
              rows={2}
              onChange={(e) => {
                const next = [...state.scopeItems];
                next[idx] = { ...item, desc: e.target.value };
                update({ scopeItems: next });
              }}
              className="text-xs"
            />
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            update({ scopeItems: [...state.scopeItems, { hanzi: "", title: "", desc: "" }] })
          }
          className="text-xs gap-1"
        >
          <Plus className="size-3.5" /> Thêm đầu việc phạm vi
        </Button>
      </FormSection>

      {/* 4. Ví dụ đối chiếu song ngữ */}
      <FormSection
        title="Ví dụ đối chiếu điều khoản song ngữ"
        count={state.comparisonExample ? 1 : 0}
      >
        <div className="flex items-center justify-between pb-2 border-b border-vanich-line">
          <span className="text-xs text-muted-foreground">
            Hiển thị khối so sánh điều khoản Việt – Trung và cảnh báo chênh lệch
          </span>
          <Switch
            checked={Boolean(state.comparisonExample)}
            onCheckedChange={(checked) =>
              update({ comparisonExample: checked ? emptyComparison() : null })
            }
          />
        </div>

        {state.comparisonExample && (
          <div className="space-y-3 pt-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input
                value={state.comparisonExample.title || ""}
                placeholder="Tiêu đề khối ví dụ (tùy chọn)"
                onChange={(e) =>
                  update({
                    comparisonExample: {
                      ...state.comparisonExample!,
                      title: e.target.value,
                    },
                  })
                }
                className="text-xs"
              />
              <Input
                value={state.comparisonExample.desc || ""}
                placeholder="Mô tả ngắn khối ví dụ (tùy chọn)"
                onChange={(e) =>
                  update({
                    comparisonExample: {
                      ...state.comparisonExample!,
                      desc: e.target.value,
                    },
                  })
                }
                className="text-xs"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Cột Tiếng Việt */}
              <div className="p-3 border border-vanich-line space-y-2">
                <span className="text-[11px] font-semibold uppercase text-vanich-red">
                  Cột Tiếng Việt
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    value={state.comparisonExample.viTerm}
                    placeholder="Tên điều khoản (VD: Phạt vi phạm)"
                    onChange={(e) =>
                      update({
                        comparisonExample: {
                          ...state.comparisonExample!,
                          viTerm: e.target.value,
                        },
                      })
                    }
                    className="text-xs"
                  />
                  <Input
                    value={state.comparisonExample.viClause}
                    placeholder="Số điều (VD: Điều 12)"
                    onChange={(e) =>
                      update({
                        comparisonExample: {
                          ...state.comparisonExample!,
                          viClause: e.target.value,
                        },
                      })
                    }
                    className="text-xs"
                  />
                </div>
                <Textarea
                  value={state.comparisonExample.viContent}
                  placeholder="Nội dung tiếng Việt (dùng <mark>8%</mark> để tô đỏ điểm lệch)"
                  rows={3}
                  onChange={(e) =>
                    update({
                      comparisonExample: {
                        ...state.comparisonExample!,
                        viContent: e.target.value,
                      },
                    })
                  }
                  className="text-xs font-mono"
                />
              </div>

              {/* Cột Tiếng Trung */}
              <div className="p-3 border border-vanich-line space-y-2 bg-vanich-paper/30">
                <span className="text-[11px] font-semibold uppercase text-vanich-red">
                  Cột Tiếng Trung
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    value={state.comparisonExample.zhTerm}
                    placeholder="Tên điều khoản (VD: 违约金)"
                    onChange={(e) =>
                      update({
                        comparisonExample: {
                          ...state.comparisonExample!,
                          zhTerm: e.target.value,
                        },
                      })
                    }
                    className="text-xs"
                  />
                  <Input
                    value={state.comparisonExample.zhClause}
                    placeholder="Số điều (VD: 第十二条)"
                    onChange={(e) =>
                      update({
                        comparisonExample: {
                          ...state.comparisonExample!,
                          zhClause: e.target.value,
                        },
                      })
                    }
                    className="text-xs"
                  />
                </div>
                <Textarea
                  value={state.comparisonExample.zhContent}
                  placeholder="Nội dung tiếng Trung (dùng <mark>20%</mark> để tô đỏ điểm lệch)"
                  rows={3}
                  onChange={(e) =>
                    update({
                      comparisonExample: {
                        ...state.comparisonExample!,
                        zhContent: e.target.value,
                      },
                    })
                  }
                  className="text-xs font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2">
              <Input
                value={state.comparisonExample.flagLabel || ""}
                placeholder="Nhãn cờ (VD: Phát hiện lệch)"
                onChange={(e) =>
                  update({
                    comparisonExample: {
                      ...state.comparisonExample!,
                      flagLabel: e.target.value,
                    },
                  })
                }
                className="text-xs"
              />
              <Input
                value={state.comparisonExample.flagContent}
                placeholder="Nội dung phân tích cảnh báo rủi ro..."
                onChange={(e) =>
                  update({
                    comparisonExample: {
                      ...state.comparisonExample!,
                      flagContent: e.target.value,
                    },
                  })
                }
                className="text-xs"
              />
            </div>

            <Input
              value={state.comparisonExample.note || ""}
              placeholder="Ghi chú chân trang (VD: Ví dụ minh họa quy trình, không phải hồ sơ thật)"
              onChange={(e) =>
                update({
                  comparisonExample: {
                    ...state.comparisonExample!,
                    note: e.target.value,
                  },
                })
              }
              className="text-xs"
            />
          </div>
        )}
      </FormSection>

      {/* 5. Quy trình làm việc */}
      <FormSection
        title="Quy trình thực hiện (Các bước)"
        count={state.processSteps.length}
      >
        {state.processSteps.map((step, idx) => (
          <div key={idx} className="p-3 border border-vanich-line space-y-2 bg-vanich-paper/20">
            <div className="flex gap-2">
              <Input
                value={step.hanzi || ""}
                placeholder="Hán tự (受)"
                maxLength={4}
                onChange={(e) => {
                  const next = [...state.processSteps];
                  next[idx] = { ...step, hanzi: e.target.value };
                  update({ processSteps: next });
                }}
                className="w-20 font-hanzi text-center text-sm"
              />
              <Input
                value={step.timeline || ""}
                placeholder="Thời gian (Ngày 1)"
                onChange={(e) => {
                  const next = [...state.processSteps];
                  next[idx] = { ...step, timeline: e.target.value };
                  update({ processSteps: next });
                }}
                className="w-36 text-xs"
              />
              <Input
                value={step.title}
                placeholder="Tên bước..."
                onChange={(e) => {
                  const next = [...state.processSteps];
                  next[idx] = { ...step, title: e.target.value };
                  update({ processSteps: next });
                }}
                className="flex-1 text-xs"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() =>
                  update({ processSteps: state.processSteps.filter((_, i) => i !== idx) })
                }
                className="text-destructive shrink-0"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
            <Textarea
              value={step.desc}
              placeholder="Mô tả chi tiết bước này..."
              rows={2}
              onChange={(e) => {
                const next = [...state.processSteps];
                next[idx] = { ...step, desc: e.target.value };
                update({ processSteps: next });
              }}
              className="text-xs"
            />
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            update({
              processSteps: [
                ...state.processSteps,
                { step: state.processSteps.length + 1, timeline: "", hanzi: "", title: "", desc: "" },
              ],
            })
          }
          className="text-xs gap-1"
        >
          <Plus className="size-3.5" /> Thêm bước quy trình
        </Button>
      </FormSection>

      {/* 6. Gói dịch vụ / Biểu phí */}
      <FormSection
        title="Gói dịch vụ & Biểu phí"
        count={state.pricingPackages.length}
      >
        {state.pricingPackages.map((pkg, idx) => (
          <div key={idx} className="p-3 border border-vanich-line space-y-2 bg-vanich-paper/20">
            <div className="flex flex-wrap gap-2 items-center">
              <Input
                value={pkg.hanzi || ""}
                placeholder="Hán tự (起草)"
                maxLength={6}
                onChange={(e) => {
                  const next = [...state.pricingPackages];
                  next[idx] = { ...pkg, hanzi: e.target.value };
                  update({ pricingPackages: next });
                }}
                className="w-24 font-hanzi text-center text-sm"
              />
              <Input
                value={pkg.name}
                placeholder="Tên gói..."
                onChange={(e) => {
                  const next = [...state.pricingPackages];
                  next[idx] = { ...pkg, name: e.target.value };
                  update({ pricingPackages: next });
                }}
                className="flex-1 min-w-[140px] text-xs"
              />
              <Input
                value={pkg.price || ""}
                placeholder="Mức phí (tùy chọn)"
                onChange={(e) => {
                  const next = [...state.pricingPackages];
                  next[idx] = { ...pkg, price: e.target.value };
                  update({ pricingPackages: next });
                }}
                className="w-36 text-xs"
              />
              <div className="flex items-center gap-1.5 px-2">
                <Switch
                  checked={Boolean(pkg.isPopular)}
                  onCheckedChange={(checked) => {
                    const next = [...state.pricingPackages];
                    next[idx] = { ...pkg, isPopular: checked };
                    update({ pricingPackages: next });
                  }}
                />
                <span className="text-[11px] font-medium">Phổ biến</span>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() =>
                  update({ pricingPackages: state.pricingPackages.filter((_, i) => i !== idx) })
                }
                className="text-destructive shrink-0"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
            <Textarea
              value={pkg.features.join("\n")}
              placeholder="Mỗi dòng là một quyền lợi / đầu việc trong gói..."
              rows={3}
              onChange={(e) => {
                const next = [...state.pricingPackages];
                next[idx] = {
                  ...pkg,
                  features: e.target.value.split("\n"),
                };
                update({ pricingPackages: next });
              }}
              className="text-xs"
            />
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            update({
              pricingPackages: [
                ...state.pricingPackages,
                { name: "", hanzi: "", price: "", isPopular: false, features: [] },
              ],
            })
          }
          className="text-xs gap-1"
        >
          <Plus className="size-3.5" /> Thêm gói dịch vụ
        </Button>
      </FormSection>

      {/* 7. Hỏi đáp thường gặp (FAQ) */}
      <FormSection
        title="Câu hỏi thường gặp (FAQ)"
        count={state.faqItems.length}
      >
        {state.faqItems.map((faq, idx) => (
          <div key={idx} className="p-3 border border-vanich-line space-y-2 bg-vanich-paper/20">
            <div className="flex gap-2 items-center">
              <Input
                value={faq.question}
                placeholder={`Câu hỏi ${idx + 1}...`}
                onChange={(e) => {
                  const next = [...state.faqItems];
                  next[idx] = { ...faq, question: e.target.value };
                  update({ faqItems: next });
                }}
                className="flex-1 text-xs font-medium"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() =>
                  update({ faqItems: state.faqItems.filter((_, i) => i !== idx) })
                }
                className="text-destructive shrink-0"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
            <Textarea
              value={faq.answer}
              placeholder="Câu trả lời chi tiết..."
              rows={2}
              onChange={(e) => {
                const next = [...state.faqItems];
                next[idx] = { ...faq, answer: e.target.value };
                update({ faqItems: next });
              }}
              className="text-xs"
            />
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            update({ faqItems: [...state.faqItems, { question: "", answer: "" }] })
          }
          className="text-xs gap-1"
        >
          <Plus className="size-3.5" /> Thêm câu hỏi
        </Button>
      </FormSection>
    </div>
  );
}

// ─── Main Form Dialog ───────────────────────────────────────────────────────

export function ServiceFormDialog({
  open,
  onOpenChange,
  serviceToEdit,
}: ServiceFormDialogProps) {
  const isEdit = Boolean(serviceToEdit);
  const [activeTab, setActiveTab] = useState<"vi" | "zh" | "general">("vi");

  // Fetch full detail when editing so we get all translation JSONB fields
  const { data: fullServiceDetail } = useAdminLegalServiceDetail(
    open && serviceToEdit ? serviceToEdit.id : "",
  );
  const effectiveService = fullServiceDetail || serviceToEdit;

  // Common fields
  const [practiceAreaId, setPracticeAreaId] = useState<string>("none");
  const [coverImageUrl, setCoverImageUrl] = useState<string>("");
  const [displayOrder, setDisplayOrder] = useState<number>(0);
  const [status, setStatus] = useState<ServicePublishStatus>("published");
  const [isFeatured, setIsFeatured] = useState<boolean>(false);
  const [hanziBadge, setHanziBadge] = useState<string>("");
  const [durationEstimate, setDurationEstimate] = useState<string>("");
  const [billingType, setBillingType] = useState<string>("by_contract");
  const [supportedLanguages, setSupportedLanguages] = useState<string>("VI · 中文");
  const [keyIndustriesText, setKeyIndustriesText] = useState<string>("");

  // Translations
  const [viState, setViState] = useState<LangFormState>(emptyLangState);
  const [zhState, setZhState] = useState<LangFormState>(emptyLangState);
  const [isSlugCustom, setIsSlugCustom] = useState<boolean>(false);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const createMutation = useCreateLegalService();
  const updateMutation = useUpdateLegalService();

  const { data: practiceAreasData } = useAdminPracticeAreas({ limit: 100 });
  const practiceAreas = practiceAreasData?.items || [];

  const coverController = useMediaLifecycle({
    initialUrl: effectiveService?.coverImageUrl ?? undefined,
    onUrlChange: setCoverImageUrl,
    folder: "services",
  });

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      void coverController.rollback();
    }
    onOpenChange(nextOpen);
  };

  // Populate data when editing / resetting
  useEffect(() => {
    if (!open) return;

    if (effectiveService) {
      setPracticeAreaId(effectiveService.practiceAreaId || "none");
      setCoverImageUrl(effectiveService.coverImageUrl || "");
      setDisplayOrder(effectiveService.displayOrder || 0);
      setStatus(effectiveService.status || "published");
      setIsFeatured(effectiveService.isFeatured || false);
      setHanziBadge(effectiveService.hanziBadge || "");
      setDurationEstimate(effectiveService.durationEstimate || "");
      setBillingType(effectiveService.billingType || "by_contract");
      setSupportedLanguages(effectiveService.supportedLanguages || "VI · 中文");
      setKeyIndustriesText((effectiveService.keyIndustries || []).join(", "));

      const vi = effectiveService.translations?.find((t) => t.languageCode === "vi");
      if (vi) {
        setViState({
          title: vi.title || "",
          slug: vi.slug || "",
          excerpt: vi.excerpt || "",
          contentHtml: vi.contentHtml || "",
          tagsText: (vi.tags || []).join(", "),
          whenNeededCases: vi.whenNeededCases || [],
          scopeItems: vi.scopeItems || [],
          processSteps: vi.processSteps || [],
          pricingPackages: vi.pricingPackages || [],
          comparisonExample: vi.comparisonExample || null,
          faqItems: vi.faqItems || [],
        });
        setIsSlugCustom(true);
      } else {
        setViState(emptyLangState());
        setIsSlugCustom(false);
      }

      const zh = effectiveService.translations?.find((t) => t.languageCode === "zh-CN");
      if (zh) {
        setZhState({
          title: zh.title || "",
          slug: zh.slug || "",
          excerpt: zh.excerpt || "",
          contentHtml: zh.contentHtml || "",
          tagsText: (zh.tags || []).join(", "),
          whenNeededCases: zh.whenNeededCases || [],
          scopeItems: zh.scopeItems || [],
          processSteps: zh.processSteps || [],
          pricingPackages: zh.pricingPackages || [],
          comparisonExample: zh.comparisonExample || null,
          faqItems: zh.faqItems || [],
        });
      } else {
        setZhState(emptyLangState());
      }

      setErrors({});
    } else {
      setPracticeAreaId("none");
      setCoverImageUrl("");
      setDisplayOrder(0);
      setStatus("published");
      setIsFeatured(false);
      setHanziBadge("");
      setDurationEstimate("");
      setBillingType("by_contract");
      setSupportedLanguages("VI · 中文");
      setKeyIndustriesText("");
      setViState(emptyLangState());
      setZhState(emptyLangState());
      setIsSlugCustom(false);
      setErrors({});
      setActiveTab("vi");
    }
  }, [effectiveService, open]);

  const handleTitleViChange = (val: string) => {
    setViState((prev) => ({
      ...prev,
      title: val,
      ...(isSlugCustom ? {} : { slug: slugify(val) }),
    }));
  };

  const cleanTags = (text: string) =>
    text
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

  const cleanLangPayload = (s: LangFormState) => ({
    tags: cleanTags(s.tagsText),
    whenNeededCases: s.whenNeededCases.map((x) => x.trim()).filter(Boolean),
    scopeItems: s.scopeItems.filter((x) => x.title.trim() || x.desc.trim()),
    processSteps: s.processSteps.filter((x) => x.title.trim() || x.desc.trim()),
    pricingPackages: s.pricingPackages
      .filter((p) => p.name.trim())
      .map((p) => ({
        ...p,
        features: p.features.map((f) => f.trim()).filter(Boolean),
      })),
    comparisonExample: s.comparisonExample && (s.comparisonExample.viTerm.trim() || s.comparisonExample.zhTerm.trim())
      ? s.comparisonExample
      : null,
    faqItems: s.faqItems.filter((f) => f.question.trim() && f.answer.trim()),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const viClean = cleanLangPayload(viState);
    const zhClean = cleanLangPayload(zhState);

    const payload: CreateLegalServiceInput = {
      practiceAreaId: practiceAreaId !== "none" ? practiceAreaId : null,
      coverImageUrl: coverImageUrl?.trim() || null,
      displayOrder,
      isFeatured,
      hanziBadge: hanziBadge.trim() || null,
      durationEstimate: durationEstimate.trim() || null,
      billingType: billingType || null,
      supportedLanguages: supportedLanguages.trim() || null,
      keyIndustries: cleanTags(keyIndustriesText),
      titleVi: viState.title.trim(),
      slugVi: viState.slug.trim() || undefined,
      excerptVi: viState.excerpt.trim() || null,
      contentHtmlVi: viState.contentHtml.trim() || null,
      tagsVi: viClean.tags,
      whenNeededCasesVi: viClean.whenNeededCases,
      scopeItemsVi: viClean.scopeItems,
      processStepsVi: viClean.processSteps,
      pricingPackagesVi: viClean.pricingPackages,
      comparisonExampleVi: viClean.comparisonExample,
      faqItemsVi: viClean.faqItems,
      titleZh: zhState.title.trim() || null,
      slugZh: zhState.slug.trim() || null,
      excerptZh: zhState.excerpt.trim() || null,
      contentHtmlZh: zhState.contentHtml.trim() || null,
      tagsZh: zhClean.tags,
      whenNeededCasesZh: zhClean.whenNeededCases,
      scopeItemsZh: zhClean.scopeItems,
      processStepsZh: zhClean.processSteps,
      pricingPackagesZh: zhClean.pricingPackages,
      comparisonExampleZh: zhClean.comparisonExample,
      faqItemsZh: zhClean.faqItems,
    };

    const parseResult = serviceFormSchema.safeParse({
      ...payload,
      status,
    });

    if (!parseResult.success) {
      const fieldErrors: Record<string, string> = {};
      parseResult.error.errors.forEach((err) => {
        const path = err.path.join(".");
        fieldErrors[path] = err.message;
      });
      setErrors(fieldErrors);

      if (fieldErrors.titleVi || fieldErrors.slugVi) {
        setActiveTab("vi");
      } else if (fieldErrors.titleZh || fieldErrors.slugZh) {
        setActiveTab("zh");
      }
      return;
    }

    try {
      if (isEdit && serviceToEdit) {
        await updateMutation.mutateAsync({
          id: serviceToEdit.id,
          payload,
        });
      } else {
        await createMutation.mutateAsync(payload);
      }
      coverController.commit();
      onOpenChange(false);
    } catch {
      // Handled by onError toast
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="w-[95vw] sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-none bg-primary/10 text-primary">
              <Briefcase className="size-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-serif">
                {isEdit ? "Chỉnh sửa Dịch vụ Pháp lý" : "Thêm Dịch vụ Pháp lý Mới"}
              </DialogTitle>
              <DialogDescription className="text-xs">
                Quản lý thông tin dịch vụ, phạm vi, quy trình, gói phí, ví dụ đối chiếu và hỏi đáp song ngữ
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Tab Navigation */}
        <div className="flex border-b border-vanich-line my-2">
          <button
            type="button"
            onClick={() => setActiveTab("vi")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === "vi"
                ? "border-primary text-primary bg-primary/5"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <Globe className="size-3.5" />
            Tiếng Việt (Gốc)
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("zh")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === "zh"
                ? "border-primary text-primary bg-primary/5"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <Globe className="size-3.5" />
            Tiếng Trung (中文)
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("general")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === "general"
                ? "border-primary text-primary bg-primary/5"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <Settings2 className="size-3.5" />
            Cài đặt chung
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          {/* TAB 1: TIẾNG VIỆT */}
          {activeTab === "vi" && (
            <ServiceLangFields
              langLabel="Tiếng Việt"
              isRequired
              state={viState}
              onChange={setViState}
              onTitleChange={handleTitleViChange}
              isSlugCustom={isSlugCustom}
              onCustomSlug={() => setIsSlugCustom(true)}
              errors={{ title: errors.titleVi, slug: errors.slugVi }}
            />
          )}

          {/* TAB 2: TIẾNG TRUNG */}
          {activeTab === "zh" && (
            <ServiceLangFields
              langLabel="Tiếng Trung"
              isZhTab
              state={zhState}
              onChange={setZhState}
              errors={{ title: errors.titleZh, slug: errors.slugZh }}
            />
          )}

          {/* TAB 3: CÀI ĐẶT CHUNG */}
          {activeTab === "general" && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
                  Lĩnh vực chuyên môn trực thuộc
                </label>
                <Select
                  value={practiceAreaId}
                  onValueChange={setPracticeAreaId}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Chọn lĩnh vực chuyên môn" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">-- Không chọn lĩnh vực --</SelectItem>
                    {practiceAreas.map((pa) => {
                      const viName =
                        pa.translations?.find((t) => t.languageCode === "vi")?.name ||
                        "Chưa đặt tên";
                      return (
                        <SelectItem key={pa.id} value={pa.id}>
                          {viName}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
                    Thời gian ước tính
                  </label>
                  <Input
                    placeholder="VD: 3 – 7 ngày"
                    value={durationEstimate}
                    onChange={(e) => setDurationEstimate(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
                    Hình thức tính phí
                  </label>
                  <Select value={billingType} onValueChange={setBillingType}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Chọn hình thức" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fixed">Trọn gói (fixed)</SelectItem>
                      <SelectItem value="by_contract">Theo hợp đồng (by_contract)</SelectItem>
                      <SelectItem value="hourly">Theo giờ (hourly)</SelectItem>
                      <SelectItem value="contingency">Theo kết quả (contingency)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
                    Ngôn ngữ hỗ trợ
                  </label>
                  <Input
                    placeholder="VD: VI · 中文 · EN"
                    value={supportedLanguages}
                    onChange={(e) => setSupportedLanguages(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
                    Ngành trọng điểm (cách nhau dấu phẩy)
                  </label>
                  <Input
                    placeholder="VD: INFRASTRUCTURE, REAL_ESTATE"
                    value={keyIndustriesText}
                    onChange={(e) => setKeyIndustriesText(e.target.value)}
                    className="mt-1 font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
                    Chữ Hán đại diện đơn lẻ
                  </label>
                  <Input
                    type="text"
                    maxLength={10}
                    placeholder="VD: 投, 约, 诉, 债, 劳, 并"
                    value={hanziBadge}
                    onChange={(e) => setHanziBadge(e.target.value)}
                    className="mt-1 font-hanzi font-bold text-base text-vanich-red-deep"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-3 rounded-none border border-vanich-line bg-vanich-paper">
                  <div>
                    <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
                      Trạng thái công khai
                    </label>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {status === "published"
                        ? "Đang bật: Hiển thị công khai trên website"
                        : "Đang tắt: Lưu dạng bản nháp nội bộ"}
                    </p>
                  </div>
                  <Switch
                    checked={status === "published"}
                    onCheckedChange={(checked) =>
                      setStatus(checked ? "published" : "draft")
                    }
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
                    Thứ tự sắp xếp hiển thị
                  </label>
                  <Input
                    type="number"
                    value={displayOrder}
                    onChange={(e) =>
                      setDisplayOrder(parseInt(e.target.value) || 0)
                    }
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="pt-2">
                <SingleImageUpload
                  label="Ảnh bìa / Ảnh đại diện dịch vụ"
                  value={coverImageUrl}
                  controller={coverController}
                  aspectRatio="video"
                  recommendedSize="Ảnh ngang 16:9 (1200x675px), tối đa 5MB"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-none border border-vanich-line bg-vanich-paper">
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
                    Dịch vụ nổi bật trang chủ
                  </span>
                  <p className="text-xs text-muted-foreground">
                    Ghim dịch vụ này lên khối dịch vụ trọng điểm tại trang chủ
                  </p>
                </div>
                <Switch
                  checked={isFeatured}
                  onCheckedChange={setIsFeatured}
                />
              </div>
            </div>
          )}

          <DialogFooter className="pt-4 border-t border-vanich-line flex items-center justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={isPending}
            >
              Hủy bỏ
            </Button>
            <Button type="submit" disabled={isPending} className="btn-royal !h-8 !text-xs !py-0 !px-4">
              {isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
              {isEdit ? "Lưu thay đổi" : "Tạo dịch vụ mới"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
