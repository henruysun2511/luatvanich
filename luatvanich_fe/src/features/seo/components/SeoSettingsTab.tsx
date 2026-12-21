"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Save,
  RotateCcw,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import {
  DEFAULT_SEO_STATE,
  SEO_PAGE_LABELS,
  type SeoPageKey,
  type SeoState,
} from "@/constants";
import { SectionAccordion } from "@/features/site-settings/components/form/SectionAccordion";
import { BilingualInput } from "@/features/site-settings/components/form/BilingualInput";
import { BilingualTextarea } from "@/features/site-settings/components/form/BilingualTextarea";
import { ImagePickerField } from "@/features/site-settings/components/form/ImagePickerField";
import { StringListEditor } from "@/features/site-settings/components/form/StringListEditor";
import { SiteSettingsProvider } from "@/features/site-settings/context/SiteSettingsContext";
import { useAdminSeoQuery, useBatchUpdateSeoMutation } from "../queries/useSeoQuery";
import { SeoSerpPreview } from "./SeoSerpPreview";

function SeoSettingsEditorInner() {
  const { data: remoteSeo, isLoading } = useAdminSeoQuery();
  const batchSaveMutation = useBatchUpdateSeoMutation();

  const [draft, setDraft] = useState<SeoState>(DEFAULT_SEO_STATE);
  const [isDirty, setIsDirty] = useState(false);
  const [openSection, setOpenSection] = useState<string>("pages");
  const [selectedPage, setSelectedPage] = useState<SeoPageKey>("home");

  useEffect(() => {
    if (remoteSeo && !isDirty) {
      setDraft(remoteSeo);
    }
  }, [remoteSeo, isDirty]);

  const toggle = (id: string) => setOpenSection((prev) => (prev === id ? "" : id));

  const updateGlobal = (patch: Partial<SeoState["configs"]["global"]>) => {
    setDraft((prev) => ({
      ...prev,
      configs: {
        ...prev.configs,
        global: { ...prev.configs.global, ...patch },
      },
    }));
    setIsDirty(true);
  };

  const updateSchema = (patch: Partial<SeoState["configs"]["schema"]>) => {
    setDraft((prev) => ({
      ...prev,
      configs: {
        ...prev.configs,
        schema: { ...prev.configs.schema, ...patch },
      },
    }));
    setIsDirty(true);
  };

  const updateRobots = (patch: Partial<SeoState["configs"]["robots"]>) => {
    setDraft((prev) => ({
      ...prev,
      configs: {
        ...prev.configs,
        robots: { ...prev.configs.robots, ...patch },
      },
    }));
    setIsDirty(true);
  };

  const updatePage = (
    pageKey: SeoPageKey,
    patch: Partial<SeoState["pages"][SeoPageKey]>,
  ) => {
    setDraft((prev) => ({
      ...prev,
      pages: {
        ...prev.pages,
        [pageKey]: {
          ...prev.pages[pageKey],
          ...patch,
          pageKey,
        },
      },
    }));
    setIsDirty(true);
  };

  const handleSave = async () => {
    await batchSaveMutation.mutateAsync(draft);
    setIsDirty(false);
  };

  const handleResetAll = () => {
    setDraft(DEFAULT_SEO_STATE);
    setIsDirty(true);
    toast.info("Đã khôi phục cấu hình SEO mặc định (bấm Lưu để áp dụng lên server).");
  };

  const activePage = draft.pages[selectedPage];
  const globalCfg = draft.configs.global;
  const schemaCfg = draft.configs.schema;
  const robotsCfg = draft.configs.robots;

  const generatedRobotsPreview = useMemo(() => {
    const base = (globalCfg.siteUrl || "https://vanichlawhanoi.vn").replace(/\/$/, "");
    if (!robotsCfg.allowIndexing) {
      return `User-agent: *\nDisallow: /`;
    }
    const disallows = (robotsCfg.disallowPaths || [])
      .map((p) => `Disallow: ${p}`)
      .join("\n");
    return `User-agent: *\nAllow: /\n${disallows}\n\n${
      robotsCfg.sitemapEnabled ? `Sitemap: ${base}/sitemap.xml` : "# Sitemap disabled"
    }`;
  }, [globalCfg.siteUrl, robotsCfg]);

  if (isLoading && !remoteSeo) {
    return (
      <div className="bg-white border border-vanich-line rounded-xl p-10 flex items-center justify-center gap-3 text-sm text-slate-500">
        <Loader2 className="size-5 animate-spin text-vanich-red-deep" />
        <span>Đang tải cấu hình SEO...</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Action Header Bar */}
      <div className="bg-white border border-vanich-line rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div>
          <h2 className="text-sm font-bold text-vanich-navy-deep flex items-center gap-2">
            <span>Quản trị SEO Nâng cao (Song ngữ Việt – Trung)</span>
            {isDirty && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                Chưa lưu thay đổi
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Tùy chỉnh Meta Title, Description, Open Graph, Schema.org JSON-LD, robots.txt & sitemap.xml. Tự động fallback về constants nếu backend lỗi.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleResetAll}
            disabled={batchSaveMutation.isPending}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
          >
            <RotateCcw className="size-3.5" />
            <span>Khôi phục mặc định</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={batchSaveMutation.isPending}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-vanich-red-deep hover:bg-vanich-red-dark rounded-lg shadow-xs transition-colors cursor-pointer disabled:opacity-60"
          >
            {batchSaveMutation.isPending ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <Save className="size-3.5" />
            )}
            <span>Lưu cấu hình SEO</span>
          </button>
        </div>
      </div>

      {/* 01. SEO TỪNG TRANG + SERP LIVE PREVIEW */}
      <SectionAccordion
        title="01. SEO từng Trang & Xem trước Google SERP / Social"
        subtitle="Tùy chỉnh Meta Title, Description, Keywords, ảnh OG và chỉ mục (noindex/nofollow) cho từng trang"
        isOpen={openSection === "pages"}
        onToggle={() => toggle("pages")}
      >
        <div className="space-y-4">
          {/* Page selector pills */}
          <div className="flex flex-wrap gap-1.5 pb-2 border-b border-slate-100">
            {(Object.keys(SEO_PAGE_LABELS) as SeoPageKey[]).map((key) => {
              const active = selectedPage === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedPage(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? "bg-vanich-navy-deep text-vanich-gold-light border-vanich-navy-deep shadow-2xs"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:border-vanich-gold"
                  }`}
                >
                  {SEO_PAGE_LABELS[key].label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Left: Form */}
            <div className="xl:col-span-7 space-y-3">
              <BilingualInput
                label={`Meta Title — ${SEO_PAGE_LABELS[selectedPage].label}`}
                value={{ vi: activePage.titleVi, zh: activePage.titleZh }}
                onChange={(val) =>
                  updatePage(selectedPage, { titleVi: val.vi, titleZh: val.zh })
                }
              />

              <BilingualTextarea
                label="Meta Description (Khuyến nghị 120–160 ký tự)"
                rows={3}
                value={{ vi: activePage.descriptionVi, zh: activePage.descriptionZh }}
                onChange={(val) =>
                  updatePage(selectedPage, {
                    descriptionVi: val.vi,
                    descriptionZh: val.zh,
                  })
                }
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <StringListEditor
                  label="Từ khóa SEO (VI)"
                  items={activePage.keywordsVi || []}
                  onChange={(next) => updatePage(selectedPage, { keywordsVi: next })}
                  placeholder="Nhập từ khóa tiếng Việt..."
                  addButtonLabel="Thêm từ khóa"
                />
                <StringListEditor
                  label="Từ khóa SEO (ZH)"
                  items={activePage.keywordsZh || []}
                  onChange={(next) => updatePage(selectedPage, { keywordsZh: next })}
                  placeholder="输入中文关键词..."
                  addButtonLabel="添加关键词"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <ImagePickerField
                  label="Ảnh Open Graph riêng (1200×630)"
                  value={activePage.ogImage || ""}
                  folder="seo"
                  onChange={(url) => updatePage(selectedPage, { ogImage: url })}
                />

                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600">
                      Canonical URL tùy chỉnh (để trống = tự động)
                    </label>
                    <input
                      type="text"
                      value={activePage.canonicalUrl || ""}
                      onChange={(e) =>
                        updatePage(selectedPage, { canonicalUrl: e.target.value })
                      }
                      placeholder={`${globalCfg.siteUrl.replace(/\/$/, "")}/vi${SEO_PAGE_LABELS[selectedPage].path}`}
                      className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={activePage.noIndex}
                        onChange={(e) =>
                          updatePage(selectedPage, { noIndex: e.target.checked })
                        }
                        className="rounded border-slate-300 text-vanich-red-deep"
                      />
                      <span>Chặn index (noindex)</span>
                    </label>

                    <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={activePage.noFollow}
                        onChange={(e) =>
                          updatePage(selectedPage, { noFollow: e.target.checked })
                        }
                        className="rounded border-slate-300 text-vanich-red-deep"
                      />
                      <span>Chặn follow (nofollow)</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Live SERP & Social Preview */}
            <div className="xl:col-span-5">
              <SeoSerpPreview
                siteUrl={globalCfg.siteUrl}
                siteNameVi={globalCfg.siteName.vi}
                siteNameZh={globalCfg.siteName.zh}
                titleVi={activePage.titleVi}
                titleZh={activePage.titleZh}
                descriptionVi={activePage.descriptionVi}
                descriptionZh={activePage.descriptionZh}
                ogImage={activePage.ogImage || globalCfg.defaultOgImage}
                pathSuffix={SEO_PAGE_LABELS[selectedPage].path}
              />
            </div>
          </div>
        </div>
      </SectionAccordion>

      {/* 02. SEO TOÀN TRANG & VERIFICATION */}
      <SectionAccordion
        title="02. SEO Toàn trang, Xác minh Webmaster & Analytics"
        subtitle="Tên miền chuẩn, Title Template (%s | ...), OG Image mặc định, Google/Bing/Baidu Verification & GA4"
        isOpen={openSection === "global"}
        onToggle={() => toggle("global")}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-600">
                Domain chính thức (Canonical Base URL)
              </label>
              <input
                type="text"
                value={globalCfg.siteUrl}
                onChange={(e) => updateGlobal({ siteUrl: e.target.value })}
                placeholder="https://vanichlawhanoi.vn"
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>

            <ImagePickerField
              label="Ảnh Open Graph mặc định toàn site (1200×630)"
              value={globalCfg.defaultOgImage}
              folder="seo"
              onChange={(url) => updateGlobal({ defaultOgImage: url })}
            />
          </div>

          <BilingualInput
            label="Tên website (og:site_name)"
            value={globalCfg.siteName}
            onChange={(val) => updateGlobal({ siteName: val })}
          />

          <BilingualInput
            label="Mẫu tiêu đề trang con (Title Template — dùng %s cho tên trang)"
            value={globalCfg.titleTemplate}
            onChange={(val) => updateGlobal({ titleTemplate: val })}
          />

          <BilingualInput
            label="Tiêu đề mặc định (Fallback Title)"
            value={globalCfg.defaultTitle}
            onChange={(val) => updateGlobal({ defaultTitle: val })}
          />

          <BilingualTextarea
            label="Mô tả mặc định (Fallback Description)"
            rows={2}
            value={globalCfg.defaultDescription}
            onChange={(val) => updateGlobal({ defaultDescription: val })}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <StringListEditor
              label="Từ khóa mặc định (VI)"
              items={globalCfg.defaultKeywords.vi}
              onChange={(vi) =>
                updateGlobal({
                  defaultKeywords: { ...globalCfg.defaultKeywords, vi },
                })
              }
              addButtonLabel="Thêm từ khóa"
            />
            <StringListEditor
              label="Từ khóa mặc định (ZH)"
              items={globalCfg.defaultKeywords.zh}
              onChange={(zh) =>
                updateGlobal({
                  defaultKeywords: { ...globalCfg.defaultKeywords, zh },
                })
              }
              addButtonLabel="添加关键词"
            />
          </div>

          {/* Search Console & Analytics */}
          <div className="pt-3 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-600">
                Google Site Verification
              </label>
              <input
                type="text"
                value={globalCfg.verification.google}
                onChange={(e) =>
                  updateGlobal({
                    verification: { ...globalCfg.verification, google: e.target.value },
                  })
                }
                placeholder="Mã xác minh Google Search Console"
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-600">
                Bing Webmaster Verification
              </label>
              <input
                type="text"
                value={globalCfg.verification.bing}
                onChange={(e) =>
                  updateGlobal({
                    verification: { ...globalCfg.verification, bing: e.target.value },
                  })
                }
                placeholder="Mã xác minh Bing"
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-600">
                Baidu Site Verification
              </label>
              <input
                type="text"
                value={globalCfg.verification.baidu}
                onChange={(e) =>
                  updateGlobal({
                    verification: { ...globalCfg.verification, baidu: e.target.value },
                  })
                }
                placeholder="百度站长验证码"
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-600">
                Google Analytics 4 ID (G-XXXXXXXXXX)
              </label>
              <input
                type="text"
                value={globalCfg.analytics.ga4Id}
                onChange={(e) =>
                  updateGlobal({
                    analytics: { ...globalCfg.analytics, ga4Id: e.target.value },
                  })
                }
                placeholder="G-XXXXXXXXXX"
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-600">
                Google Tag Manager ID (GTM-XXXXXXX)
              </label>
              <input
                type="text"
                value={globalCfg.analytics.gtmId}
                onChange={(e) =>
                  updateGlobal({
                    analytics: { ...globalCfg.analytics, gtmId: e.target.value },
                  })
                }
                placeholder="GTM-XXXXXXX"
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
          </div>
        </div>
      </SectionAccordion>

      {/* 03. STRUCTURED DATA (SCHEMA.ORG JSON-LD) */}
      <SectionAccordion
        title="03. Dữ liệu có cấu trúc (Schema.org JSON-LD)"
        subtitle="Giúp Google hiểu đúng pháp nhân Văn phòng Luật sư, địa chỉ, hotline và giờ làm việc"
        isOpen={openSection === "schema"}
        onToggle={() => toggle("schema")}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={schemaCfg.enabled}
                onChange={(e) => updateSchema({ enabled: e.target.checked })}
                className="rounded border-slate-300 text-vanich-red-deep"
              />
              <span>Kích hoạt xuất Schema.org JSON-LD trên các trang public</span>
            </label>

            <select
              value={schemaCfg.type}
              onChange={(e) =>
                updateSchema({
                  type: e.target.value as SeoState["configs"]["schema"]["type"],
                })
              }
              className="text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-semibold"
            >
              <option value="LegalService">LegalService (Văn phòng Luật)</option>
              <option value="Organization">Organization (Tổ chức)</option>
              <option value="Attorney">Attorney (Luật sư)</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-600">Tên pháp nhân (legalName)</label>
              <input
                type="text"
                value={schemaCfg.legalName}
                onChange={(e) => updateSchema({ legalName: e.target.value })}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-600">Tên gọi khác (alternateName)</label>
              <input
                type="text"
                value={schemaCfg.alternateName}
                onChange={(e) => updateSchema({ alternateName: e.target.value })}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-600">Điện thoại (telephone)</label>
              <input
                type="text"
                value={schemaCfg.telephone}
                onChange={(e) => updateSchema({ telephone: e.target.value })}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-600">Email liên hệ</label>
              <input
                type="text"
                value={schemaCfg.email}
                onChange={(e) => updateSchema({ email: e.target.value })}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-600">Mã số thuế (taxID)</label>
              <input
                type="text"
                value={schemaCfg.taxID}
                onChange={(e) => updateSchema({ taxID: e.target.value })}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-600">Giờ mở cửa (openingHours)</label>
              <input
                type="text"
                value={schemaCfg.openingHours}
                onChange={(e) => updateSchema({ openingHours: e.target.value })}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-[11px] font-semibold text-slate-600">Địa chỉ đường (streetAddress)</label>
              <input
                type="text"
                value={schemaCfg.streetAddress}
                onChange={(e) => updateSchema({ streetAddress: e.target.value })}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-600">Quận/Huyện (addressLocality)</label>
              <input
                type="text"
                value={schemaCfg.addressLocality}
                onChange={(e) => updateSchema({ addressLocality: e.target.value })}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-600">Thành phố/Tỉnh (addressRegion)</label>
              <input
                type="text"
                value={schemaCfg.addressRegion}
                onChange={(e) => updateSchema({ addressRegion: e.target.value })}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
          </div>

          <StringListEditor
            label="Liên kết mạng xã hội chính thức (sameAs)"
            items={schemaCfg.sameAs || []}
            onChange={(sameAs) => updateSchema({ sameAs })}
            placeholder="https://www.facebook.com/..."
            addButtonLabel="Thêm liên kết"
          />
        </div>
      </SectionAccordion>

      {/* 04. ROBOTS.TXT & SITEMAP.XML */}
      <SectionAccordion
        title="04. Technical SEO (robots.txt & sitemap.xml)"
        subtitle="Kiểm soát quyền thu thập dữ liệu của Googlebot / Baiduspider và các nhóm URL trong Sitemap"
        isOpen={openSection === "robots"}
        onToggle={() => toggle("robots")}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap gap-4">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={robotsCfg.allowIndexing}
                  onChange={(e) => updateRobots({ allowIndexing: e.target.checked })}
                  className="rounded border-slate-300 text-vanich-red-deep"
                />
                <span>Cho phép công cụ tìm kiếm lập chỉ mục website</span>
              </label>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={robotsCfg.sitemapEnabled}
                  onChange={(e) => updateRobots({ sitemapEnabled: e.target.checked })}
                  className="rounded border-slate-300 text-vanich-red-deep"
                />
                <span>Xuất Sitemap XML tự động (/sitemap.xml)</span>
              </label>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Các nhóm nội dung đưa vào Sitemap
              </div>
              <div className="flex flex-wrap gap-4">
                <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={robotsCfg.includePosts}
                    onChange={(e) => updateRobots({ includePosts: e.target.checked })}
                  />
                  <span>Bài viết & Cẩm nang (/posts/[slug])</span>
                </label>
                <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={robotsCfg.includeLawyers}
                    onChange={(e) => updateRobots({ includeLawyers: e.target.checked })}
                  />
                  <span>Hồ sơ Luật sư (/lawyers/[slug])</span>
                </label>
                <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={robotsCfg.includeServices}
                    onChange={(e) => updateRobots({ includeServices: e.target.checked })}
                  />
                  <span>Dịch vụ Pháp lý (/legal-services/[slug])</span>
                </label>
              </div>
            </div>

            <StringListEditor
              label="Đường dẫn chặn bot (Disallow Paths)"
              items={robotsCfg.disallowPaths || []}
              onChange={(disallowPaths) => updateRobots({ disallowPaths })}
              placeholder="/admin"
              addButtonLabel="Thêm đường dẫn"
            />
          </div>

          <div className="lg:col-span-5">
            <div className="bg-slate-900 text-slate-100 rounded-xl p-4 font-mono text-xs space-y-2 h-full">
              <div className="text-[10px] uppercase tracking-wider text-vanich-gold-light font-sans font-bold">
                Xem trước /robots.txt
              </div>
              <pre className="whitespace-pre-wrap leading-relaxed text-emerald-300 m-0">
                {generatedRobotsPreview}
              </pre>
            </div>
          </div>
        </div>
      </SectionAccordion>
    </div>
  );
}

/**
 * Bọc SiteSettingsProvider ở chế độ draft để ImagePickerField upload ảnh SEO trực tiếp lên Cloudinary
 * và tự dọn ảnh tạm nếu thoát trang mà chưa lưu.
 */
export function SeoSettingsTab() {
  return (
    <SiteSettingsProvider isDraftMode={true}>
      <SeoSettingsEditorInner />
    </SiteSettingsProvider>
  );
}
