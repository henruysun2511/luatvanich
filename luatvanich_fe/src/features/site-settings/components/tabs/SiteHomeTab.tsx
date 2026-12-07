"use client";

import React, { useState } from "react";
import { Users, RefreshCw, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { useSiteSettingsContext } from "../../context/SiteSettingsContext";
import { DEFAULT_SITE_SETTINGS, SiteSettingKey } from "../../types/site-settings.types";
import { BilingualInput } from "../form/BilingualInput";
import { BilingualTextarea } from "../form/BilingualTextarea";
import { ImagePickerField } from "../form/ImagePickerField";
import { SectionAccordion } from "../form/SectionAccordion";
import { ArrayListEditor } from "../form/ArrayListEditor";
import { StringListEditor } from "../form/StringListEditor";
import { LawyerPickerDialog } from "../form/LawyerPickerDialog";
import { extractLawyerIdentity } from "../../utils/lawyer-mapper.util";
import type {
  HomeTeamGroup,
  HomeTeamMember,
  HomeLicenseTier,
  HomeLicenseItem,
} from "@/constants";
import type { LawyerItem } from "@/features/lawyers/types/lawyers.types";

type LawyerPickerTarget =
  | { mode: "leader" }
  | { mode: "add_member"; groupIndex: number }
  | { mode: "replace_member"; groupIndex: number; memberIndex: number }
  | null;

export function SiteHomeTab() {
  const { settings, updateDraft, resetDraft, removeSettingImage } = useSiteSettingsContext();
  const [openSection, setOpenSection] = useState<string>("hero");
  const [pickerTarget, setPickerTarget] = useState<LawyerPickerTarget>(null);

  const toggle = (id: string) => setOpenSection((p) => (p === id ? "" : id));

  const updatePath = (settingKey: SiteSettingKey, path: string, val: any) => {
    if (!updateDraft) return;
    const parts = path.split(".");
    const copy: any = JSON.parse(JSON.stringify(settings[settingKey]));
    let cur = copy;
    for (let i = 0; i < parts.length - 1; i++) {
      if (!cur[parts[i]]) cur[parts[i]] = {};
      cur = cur[parts[i]];
    }
    cur[parts[parts.length - 1]] = val;
    updateDraft(settingKey, copy);
  };

  const handleSelectLawyerFromDialog = (lawyer: LawyerItem) => {
    if (!pickerTarget || !updateDraft) return;
    const identity = extractLawyerIdentity(lawyer);
    const copy = JSON.parse(JSON.stringify(settings.home_team));

    if (pickerTarget.mode === "leader") {
      copy.leader = {
        ...copy.leader,
        lawyerId: identity.lawyerId,
        slug: identity.slug,
        name: identity.name,
        zhTitle: identity.zhName || copy.leader.zhTitle,
        portrait: identity.portrait || copy.leader.portrait,
      };
      updateDraft("home_team", copy);
      toast.success(`Đã chọn luật sư "${identity.name}" làm Nhân vật Tiêu điểm!`);
    } else if (pickerTarget.mode === "add_member") {
      const targetGroup = copy.groups?.[pickerTarget.groupIndex];
      if (!targetGroup) return;
      targetGroup.members = [
        ...(targetGroup.members || []),
        {
          id: `m_${identity.lawyerId}_${Date.now()}`,
          lawyerId: identity.lawyerId,
          slug: identity.slug,
          name: identity.name,
          zhName: identity.zhName,
          portrait: identity.portrait,
          role: { vi: "", zh: "" },
          bio: { vi: "", zh: "" },
        },
      ];
      updateDraft("home_team", copy);
      toast.success(`Đã thêm "${identity.name}" vào nhóm ${targetGroup.labelVi}. Hãy nhập Chức danh & Mô tả bên dưới!`);
    } else if (pickerTarget.mode === "replace_member") {
      const targetMember =
        copy.groups?.[pickerTarget.groupIndex]?.members?.[pickerTarget.memberIndex];
      if (!targetMember) return;
      copy.groups[pickerTarget.groupIndex].members[pickerTarget.memberIndex] = {
        ...targetMember,
        lawyerId: identity.lawyerId,
        slug: identity.slug,
        name: identity.name,
        zhName: identity.zhName,
        portrait: identity.portrait,
      };
      updateDraft("home_team", copy);
      toast.success(`Đã thay thế vị trí bằng luật sư "${identity.name}"!`);
    }
  };

  const getCurrentPickerLawyerId = (): string | undefined => {
    if (!pickerTarget) return undefined;
    if (pickerTarget.mode === "leader") {
      return settings.home_team?.leader?.lawyerId;
    }
    if (pickerTarget.mode === "replace_member") {
      return settings.home_team?.groups?.[pickerTarget.groupIndex]?.members?.[
        pickerTarget.memberIndex
      ]?.lawyerId;
    }
    return undefined;
  };

  const getExistingGroupLawyerIds = (): string[] => {
    if (!pickerTarget) return [];
    if (pickerTarget.mode === "add_member" || pickerTarget.mode === "replace_member") {
      const members = settings.home_team?.groups?.[pickerTarget.groupIndex]?.members || [];
      return members.map((m) => m.lawyerId).filter((id): id is string => Boolean(id));
    }
    return [];
  };

  return (
    <div className="space-y-3">
      {/* 00a. Hero Banner */}
      <SectionAccordion
        stepCode="00a"
        title="Hero Banner chính"
        subtitle="Ảnh tòa tháp Cửu Châu, tiêu đề H1, mô tả & nút CTA"
        isOpen={openSection === "hero"}
        onToggle={() => toggle("hero")}
        previewAnchorId="top"
        onResetSection={() => resetDraft?.("home_hero")}
      >
        <ImagePickerField
          label="Ảnh nền Hero Banner"
          value={settings.home_hero?.image || ""}
          defaultValue={DEFAULT_SITE_SETTINGS.home_hero.image}
          folder="settings"
          onChange={(url) => updatePath("home_hero", "image", url)}
        />

        <BilingualInput
          label="Mô tả ảnh (Alt)"
          value={settings.home_hero?.imageAlt}
          onChange={(val) => updatePath("home_hero", "imageAlt", val)}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Chữ Hán chìm</label>
            <input
              type="text"
              value={settings.home_hero?.watermarkHanzi || ""}
              onChange={(e) => updatePath("home_hero", "watermarkHanzi", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Tag nổi góc trên</label>
            <input
              type="text"
              value={settings.home_hero?.tag || ""}
              onChange={(e) => updatePath("home_hero", "tag", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Thư pháp dọc bên phải</label>
            <input
              type="text"
              value={settings.home_hero?.verticalCalligraphy || ""}
              onChange={(e) => updatePath("home_hero", "verticalCalligraphy", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 block">Tiêu đề lớn H1</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-md">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-slate-600">🇻🇳 Tiếng Việt:</span>
              <input
                type="text"
                placeholder="Tiền tố"
                value={settings.home_hero?.title?.vi?.prefix || ""}
                onChange={(e) => updatePath("home_hero", "title.vi.prefix", e.target.value)}
                className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
              <input
                type="text"
                placeholder="Từ khóa nổi bật"
                value={settings.home_hero?.title?.vi?.highlight || ""}
                onChange={(e) => updatePath("home_hero", "title.vi.highlight", e.target.value)}
                className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-bold text-vanich-red-deep"
              />
              <input
                type="text"
                placeholder="Hậu tố"
                value={settings.home_hero?.title?.vi?.suffix || ""}
                onChange={(e) => updatePath("home_hero", "title.vi.suffix", e.target.value)}
                className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>

            <div className="space-y-1.5 font-hanzi">
              <span className="text-[11px] font-bold text-slate-600 font-sans">🇨🇳 Tiếng Trung:</span>
              <input
                type="text"
                placeholder="Tiền tố"
                value={settings.home_hero?.title?.zh?.prefix || ""}
                onChange={(e) => updatePath("home_hero", "title.zh.prefix", e.target.value)}
                className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
              <input
                type="text"
                placeholder="Từ khóa nổi bật"
                value={settings.home_hero?.title?.zh?.highlight || ""}
                onChange={(e) => updatePath("home_hero", "title.zh.highlight", e.target.value)}
                className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-bold text-vanich-red-deep"
              />
            </div>
          </div>
        </div>

        <BilingualTextarea
          label="Mô tả Hero (Description)"
          value={settings.home_hero?.description}
          onChange={(val) => updatePath("home_hero", "description", val)}
          rows={2}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <BilingualInput
            label="Nút CTA chính (Primary)"
            value={settings.home_hero?.ctas?.primary}
            onChange={(val) =>
              updatePath("home_hero", "ctas.primary", {
                ...settings.home_hero.ctas.primary,
                ...val,
              })
            }
          />
          <BilingualInput
            label="Nút CTA phụ (Secondary)"
            value={settings.home_hero?.ctas?.secondary}
            onChange={(val) =>
              updatePath("home_hero", "ctas.secondary", {
                ...settings.home_hero.ctas.secondary,
                ...val,
              })
            }
          />
        </div>
      </SectionAccordion>

      {/* 00b. Dải Ticker */}
      <SectionAccordion
        stepCode="00b"
        title="Dải chữ chạy (Marquee Ticker)"
        subtitle="Thêm, sửa, xóa các từ khóa chạy ngang dưới Banner"
        isOpen={openSection === "ticker"}
        onToggle={() => toggle("ticker")}
        previewAnchorId="top"
        onResetSection={() => resetDraft?.("home_ticker")}
      >
        <ArrayListEditor
          label="Từ khóa Ticker"
          items={settings.home_ticker || []}
          onChange={(next) => updateDraft?.("home_ticker", next)}
          createNewItem={() => ({ vi: "Từ khóa mới", zh: "新关键词" })}
          getItemTitle={(item) => `${item.vi} / ${item.zh}`}
          addButtonLabel="Thêm từ khóa"
          renderItem={(item, _, updateItem) => (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Tiếng Việt</label>
                <input
                  type="text"
                  value={item.vi}
                  onChange={(e) => updateItem({ ...item, vi: e.target.value })}
                  className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Tiếng Trung</label>
                <input
                  type="text"
                  value={item.zh}
                  onChange={(e) => updateItem({ ...item, zh: e.target.value })}
                  className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                />
              </div>
            </div>
          )}
        />
      </SectionAccordion>

      {/* 00c. Con số thống kê */}
      <SectionAccordion
        stepCode="00c"
        title="Dãy Con số thống kê (Home Stats)"
        subtitle="Thêm, sửa, xóa các thẻ thống kê con số nổi bật"
        isOpen={openSection === "stats"}
        onToggle={() => toggle("stats")}
        previewAnchorId="top"
        onResetSection={() => resetDraft?.("home_stats")}
      >
        <ArrayListEditor
          label="Khối thống kê"
          items={settings.home_stats || []}
          onChange={(next) => updateDraft?.("home_stats", next)}
          createNewItem={() => ({
            num: "10+",
            hz: "年",
            label: "Chỉ số mới",
            labelZh: "新指标",
          })}
          getItemTitle={(item) => `${item.num} ${item.hz || ""} — ${item.label}`}
          addButtonLabel="Thêm chỉ số"
          renderItem={(item, _, updateItem) => (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Con số</label>
                <input
                  type="text"
                  value={item.num}
                  onChange={(e) => updateItem({ ...item, num: e.target.value })}
                  className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Ký tự Hán</label>
                <input
                  type="text"
                  value={item.hz || ""}
                  onChange={(e) => updateItem({ ...item, hz: e.target.value })}
                  className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Mô tả (VI)</label>
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => updateItem({ ...item, label: e.target.value })}
                  className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Mô tả (ZH)</label>
                <input
                  type="text"
                  value={item.labelZh || ""}
                  onChange={(e) => updateItem({ ...item, labelZh: e.target.value })}
                  className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                />
              </div>
            </div>
          )}
        />
      </SectionAccordion>

      {/* 01. Giới thiệu */}
      <SectionAccordion
        stepCode="01"
        title="Giới thiệu Chi nhánh (#gioithieu)"
        subtitle="Tiêu đề & quản lý các Tab nội dung giới thiệu"
        isOpen={openSection === "intro"}
        onToggle={() => toggle("intro")}
        previewAnchorId="gioithieu"
        onResetSection={() => resetDraft?.("home_intro")}
      >
        <div className="grid grid-cols-4 gap-2">
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Số mục</label>
            <input
              type="text"
              value={settings.home_intro?.eyebrowNum || "01"}
              onChange={(e) => updatePath("home_intro", "eyebrowNum", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-2 border border-slate-200 rounded bg-white font-mono"
            />
          </div>
          <div className="col-span-3">
            <BilingualInput
              label="Nhãn nhỏ (Eyebrow)"
              value={settings.home_intro?.eyebrowText}
              onChange={(val) => updatePath("home_intro", "eyebrowText", val)}
            />
          </div>
        </div>

        <BilingualInput
          label="Tiêu đề chính"
          value={settings.home_intro?.title}
          onChange={(val) => updatePath("home_intro", "title", val)}
        />

        <BilingualTextarea
          label="Phụ đề"
          value={settings.home_intro?.subtitle}
          onChange={(val) => updatePath("home_intro", "subtitle", val)}
          rows={2}
        />

        <ArrayListEditor
          label="Các Tab Giới thiệu"
          items={settings.home_intro?.tabs || []}
          onChange={(next) => updatePath("home_intro", "tabs", next)}
          createNewItem={() => ({
            zh: "新标签",
            vi: "Tab giới thiệu mới",
            paragraphsVi: ["Đoạn văn tiếng Việt..."],
            paragraphsZh: ["中文段落..."],
          })}
          getItemTitle={(item) => item.vi || "Tab"}
          addButtonLabel="Thêm Tab"
          minItems={1}
          renderItem={(tab, _, updateTab) => (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Tên Tab (VI)</label>
                  <input
                    type="text"
                    value={tab.vi}
                    onChange={(e) => updateTab({ ...tab, vi: e.target.value })}
                    className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Tên Tab (ZH)</label>
                  <input
                    type="text"
                    value={tab.zh}
                    onChange={(e) => updateTab({ ...tab, zh: e.target.value })}
                    className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                  />
                </div>
              </div>

              <StringListEditor
                label="Đoạn văn tiếng Việt"
                items={tab.paragraphsVi || []}
                onChange={(next) => updateTab({ ...tab, paragraphsVi: next })}
                multiline
                addButtonLabel="Thêm đoạn VI"
              />

              <StringListEditor
                label="Đoạn văn tiếng Trung"
                items={tab.paragraphsZh || []}
                onChange={(next) => updateTab({ ...tab, paragraphsZh: next })}
                multiline
                isHanzi
                addButtonLabel="Thêm đoạn ZH"
              />
            </div>
          )}
        />
      </SectionAccordion>

      {/* 02. Danh hiệu & Chứng chỉ */}
      <SectionAccordion
        stepCode="02"
        title="Danh hiệu, Chứng chỉ & Giấy phép (#nentang)"
        subtitle="Ảnh tập thể + Thêm/Sửa/Xóa Chứng chỉ & Giấy phép"
        isOpen={openSection === "honors"}
        onToggle={() => toggle("honors")}
        previewAnchorId="nentang"
        onResetSection={() => resetDraft?.("home_honors")}
      >
        <div className="grid grid-cols-4 gap-2">
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Số mục</label>
            <input
              type="text"
              value={settings.home_honors?.eyebrowNum || "02"}
              onChange={(e) => updatePath("home_honors", "eyebrowNum", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-2 border border-slate-200 rounded bg-white font-mono"
            />
          </div>
          <div className="col-span-3">
            <BilingualInput
              label="Nhãn nhỏ (Eyebrow)"
              value={settings.home_honors?.eyebrowText}
              onChange={(val) => updatePath("home_honors", "eyebrowText", val)}
            />
          </div>
        </div>

        <BilingualInput
          label="Tiêu đề chính"
          value={settings.home_honors?.title}
          onChange={(val) => updatePath("home_honors", "title", val)}
        />

        <BilingualTextarea
          label="Phụ đề"
          value={settings.home_honors?.subtitlePrefix}
          onChange={(val) => updatePath("home_honors", "subtitlePrefix", val)}
          rows={2}
        />

        <div className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-3">
          <h4 className="text-xs font-bold text-vanich-navy-deep">Khối Ảnh Tập thể</h4>
          <ImagePickerField
            label="Ảnh tập thể luật sư trụ sở chính"
            value={settings.home_honors?.groupPhoto?.src || ""}
            defaultValue={DEFAULT_SITE_SETTINGS.home_honors.groupPhoto.src}
            folder="settings"
            onChange={(url) => updatePath("home_honors", "groupPhoto.src", url)}
          />
          <BilingualInput
            label="Tiêu đề trên ảnh tập thể"
            value={settings.home_honors?.groupPhoto?.title}
            onChange={(val) => updatePath("home_honors", "groupPhoto.title", val)}
          />
          <ArrayListEditor
            label="Số liệu trên ảnh tập thể"
            items={settings.home_honors?.groupPhoto?.stats || []}
            onChange={(next) => updatePath("home_honors", "groupPhoto.stats", next)}
            createNewItem={() => ({
              num: "100%",
              label: { vi: "Số liệu mới", zh: "新数据" },
            })}
            getItemTitle={(item) => `${item.num} — ${item.label?.vi}`}
            addButtonLabel="Thêm số liệu"
            renderItem={(stat, _, updateStat) => (
              <div className="space-y-2">
                <input
                  type="text"
                  value={stat.num}
                  onChange={(e) => updateStat({ ...stat, num: e.target.value })}
                  placeholder="Con số"
                  className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
                />
                <BilingualInput
                  label="Nhãn mô tả"
                  value={stat.label}
                  onChange={(val) => updateStat({ ...stat, label: val })}
                />
              </div>
            )}
          />
        </div>

        <BilingualInput
          label="Tiêu đề dãy Chứng chỉ & Bằng khen"
          value={settings.home_honors?.honorsHeading?.title}
          onChange={(val) => updatePath("home_honors", "honorsHeading.title", val)}
        />

        <ArrayListEditor
          label="Danh sách Chứng chỉ / Bằng khen"
          description="Thêm, sửa, xóa hoặc đổi thứ tự các chứng chỉ hiển thị trên băng trượt."
          items={settings.home_honors?.honorsList || []}
          onChange={(next) => updatePath("home_honors", "honorsList", next)}
          onBeforeRemove={async (item) => {
            if (item.src && removeSettingImage) await removeSettingImage(item.src);
          }}
          createNewItem={() => ({
            id: `h_${Date.now()}`,
            year: "2026",
            zh: "新荣誉证书",
            vi: "Chứng chỉ mới",
            src: "",
          })}
          getItemTitle={(item) => `${item.year} — ${item.vi}`}
          addButtonLabel="Thêm chứng chỉ"
          renderItem={(item, _, updateItem) => (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Năm</label>
                  <input
                    type="text"
                    value={item.year}
                    onChange={(e) => updateItem({ ...item, year: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Tên (VI)</label>
                  <input
                    type="text"
                    value={item.vi}
                    onChange={(e) => updateItem({ ...item, vi: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Tên (ZH)</label>
                  <input
                    type="text"
                    value={item.zh}
                    onChange={(e) => updateItem({ ...item, zh: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                  />
                </div>
              </div>
              <ImagePickerField
                label="Ảnh bằng khen / chứng chỉ (Cloudinary)"
                value={item.src || ""}
                folder="settings"
                onChange={(url) => updateItem({ ...item, src: url })}
              />
            </div>
          )}
        />

        <div className="pt-2 border-t border-slate-200 space-y-3">
          <BilingualInput
            label="Tiêu đề Giấy phép hành nghề"
            value={settings.home_honors?.licensesHeading?.title}
            onChange={(val) => updatePath("home_honors", "licensesHeading.title", val)}
          />

          <ArrayListEditor
            label="Danh sách Giấy phép hành nghề"
            items={settings.home_honors?.licensesList || []}
            onChange={(next) => updatePath("home_honors", "licensesList", next)}
            createNewItem={() => ({
              char: "证",
              zh: "执业许可证",
              vi: "Giấy phép mới",
            })}
            getItemTitle={(item) => `[${item.char}] ${item.vi}`}
            addButtonLabel="Thêm giấy phép"
            renderItem={(item, _, updateItem) => (
              <div className="grid grid-cols-5 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Hán tự</label>
                  <input
                    type="text"
                    value={item.char}
                    onChange={(e) => updateItem({ ...item, char: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi text-center"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-[11px] font-semibold text-slate-600">Tên (VI)</label>
                  <input
                    type="text"
                    value={item.vi}
                    onChange={(e) => updateItem({ ...item, vi: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-[11px] font-semibold text-slate-600">Tên (ZH)</label>
                  <input
                    type="text"
                    value={item.zh}
                    onChange={(e) => updateItem({ ...item, zh: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                  />
                </div>
              </div>
            )}
          />
        </div>
      </SectionAccordion>

      {/* 03. Giấy phép & Hồ sơ pháp lý */}
      <SectionAccordion
        stepCode="03"
        title="Giấy phép & Hồ sơ pháp lý (#giayphep)"
        subtitle="Quản lý các kệ trưng bày & bản scan giấy phép, chứng chỉ hành nghề"
        isOpen={openSection === "licenses"}
        onToggle={() => toggle("licenses")}
        previewAnchorId="giayphep"
        onResetSection={() => resetDraft?.("home_licenses")}
      >
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] font-semibold text-slate-600">Số thứ tự (Eyebrow Num)</label>
            <input
              type="text"
              value={settings.home_licenses?.eyebrowNum || "03"}
              onChange={(e) => updatePath("home_licenses", "eyebrowNum", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-slate-600">Chữ Hán nền (Watermark)</label>
            <input
              type="text"
              value={settings.home_licenses?.watermarkChar || "证"}
              onChange={(e) => updatePath("home_licenses", "watermarkChar", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
            />
          </div>
        </div>

        <BilingualInput
          label="Nhãn mục (Eyebrow)"
          value={settings.home_licenses?.eyebrowText || { vi: "", zh: "" }}
          onChange={(v) => updatePath("home_licenses", "eyebrowText", v)}
        />
        <BilingualInput
          label="Tiêu đề lớn (Heading)"
          value={settings.home_licenses?.title || { vi: "", zh: "" }}
          onChange={(v) => updatePath("home_licenses", "title", v)}
        />
        <BilingualTextarea
          label="Mô tả (Subtitle)"
          value={settings.home_licenses?.subtitle || { vi: "", zh: "" }}
          onChange={(v) => updatePath("home_licenses", "subtitle", v)}
          rows={2}
        />
        <BilingualInput
          label="Ghi chú cuối section"
          value={settings.home_licenses?.footerNote || { vi: "", zh: "" }}
          onChange={(v) => updatePath("home_licenses", "footerNote", v)}
        />

        <div className="pt-2 border-t border-slate-100">
          <ArrayListEditor<HomeLicenseTier>
            label="Các kệ nhóm văn bản (Tiers)"
            items={settings.home_licenses?.tiers || []}
            onChange={(next) => updatePath("home_licenses", "tiers", next)}
            addButtonLabel="Thêm kệ nhóm"
            createNewItem={() => ({
              id: `tier_${Date.now()}`,
              badgeChar: "证",
              title: { vi: "Nhóm mới", zh: "新分类" },
            })}
            getItemTitle={(item) => `[${item.badgeChar}] ${item.title?.vi || item.id}`}
            renderItem={(item, _idx, updateItem) => (
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600">Chữ Hán (1 ký tự)</label>
                    <input
                      type="text"
                      value={item.badgeChar}
                      onChange={(e) => updateItem({ ...item, badgeChar: e.target.value })}
                      className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-[11px] font-semibold text-slate-600">Mã nhóm (ID)</label>
                    <input
                      type="text"
                      value={item.id}
                      onChange={(e) => updateItem({ ...item, id: e.target.value })}
                      className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-slate-50 font-mono"
                    />
                  </div>
                </div>
                <BilingualInput
                  label="Tên kệ nhóm"
                  value={item.title}
                  onChange={(v) => updateItem({ ...item, title: v })}
                />
              </div>
            )}
          />
        </div>

        <div className="pt-2 border-t border-slate-100">
          <ArrayListEditor<HomeLicenseItem>
            label="Danh sách Giấy phép & Chứng chỉ"
            items={settings.home_licenses?.items || []}
            onChange={(next) => updatePath("home_licenses", "items", next)}
            addButtonLabel="Thêm giấy phép mới"
            createNewItem={() => ({
              id: `lic_${Date.now()}`,
              tierId: settings.home_licenses?.tiers?.[0]?.id || "org",
              image: "/images/licenses/giay-phep-bo-tu-phap-van-ich-ha-noi.png",
              docNumber: "Số hiệu",
              title: { vi: "Văn bản pháp lý mới", zh: "新执业文件" },
              zhTitle: "执业文件",
              issuedBy: { vi: "Cơ quan cấp", zh: "签发机关" },
              details: [{ vi: "Thông tin chi tiết...", zh: "详细信息..." }],
              redacted: false,
            })}
            getItemTitle={(item) => `[${item.docNumber}] ${item.title?.vi || "Văn bản"}`}
            renderItem={(item, _idx, updateItem) => (
              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600">Thuộc kệ nhóm</label>
                    <select
                      value={item.tierId}
                      onChange={(e) => updateItem({ ...item, tierId: e.target.value })}
                      className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                    >
                      {(settings.home_licenses?.tiers || []).map((t) => (
                        <option key={t.id} value={t.id}>
                          [{t.badgeChar}] {t.title?.vi}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600">Số hiệu / Nhãn đỏ (.tg)</label>
                    <input
                      type="text"
                      value={item.docNumber}
                      onChange={(e) => updateItem({ ...item, docNumber: e.target.value })}
                      className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                    />
                  </div>
                </div>

                <ImagePickerField
                  label="Ảnh scan giấy phép"
                  value={item.image}
                  onChange={(url) => updateItem({ ...item, image: url })}
                  folder="licenses"
                />

                <BilingualInput
                  label="Tiêu đề văn bản"
                  value={item.title}
                  onChange={(v) => updateItem({ ...item, title: v })}
                />

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600">Tên chữ Hán (phụ đề thẻ)</label>
                    <input
                      type="text"
                      value={item.zhTitle}
                      onChange={(e) => updateItem({ ...item, zhTitle: e.target.value })}
                      className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                    />
                  </div>
                  <div className="flex items-end pb-1">
                    <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(item.redacted)}
                        onChange={(e) => updateItem({ ...item, redacted: e.target.checked })}
                        className="rounded border-slate-300"
                      />
                      Đã che số CCCD / hộ chiếu
                    </label>
                  </div>
                </div>

                <BilingualInput
                  label="Cơ quan cấp & Ngày cấp"
                  value={item.issuedBy}
                  onChange={(v) => updateItem({ ...item, issuedBy: v })}
                />

                <ArrayListEditor<{ vi: string; zh: string }>
                  label="Các gạch đầu dòng chi tiết"
                  items={item.details || []}
                  onChange={(nextDetails) => updateItem({ ...item, details: nextDetails })}
                  addButtonLabel="Thêm dòng chi tiết"
                  createNewItem={() => ({ vi: "", zh: "" })}
                  getItemTitle={(d) => d.vi || d.zh || "(Trống)"}
                  renderItem={(d, _dIdx, updateDetail) => (
                    <BilingualInput
                      label="Nội dung"
                      value={d}
                      onChange={(v) => updateDetail(v)}
                    />
                  )}
                />
              </div>
            )}
          />
        </div>
      </SectionAccordion>

      {/* 04. Đội ngũ */}
      <SectionAccordion
        stepCode="04"
        title="Đội ngũ Nòng cốt (#doingu)"
        subtitle="Trưởng chi nhánh & Thêm/Sửa/Xóa luật sư trong các nhóm"
        isOpen={openSection === "team"}
        onToggle={() => toggle("team")}
        previewAnchorId="doingu"
        onResetSection={() => resetDraft?.("home_team")}
      >
        <div className="grid grid-cols-4 gap-2">
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Số mục</label>
            <input
              type="text"
              value={settings.home_team?.eyebrowNum || "03"}
              onChange={(e) => updatePath("home_team", "eyebrowNum", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-2 border border-slate-200 rounded bg-white font-mono"
            />
          </div>
          <div className="col-span-3">
            <BilingualInput
              label="Nhãn nhỏ (Eyebrow)"
              value={settings.home_team?.eyebrowText}
              onChange={(val) => updatePath("home_team", "eyebrowText", val)}
            />
          </div>
        </div>

        <BilingualInput
          label="Tiêu đề khối Đội ngũ"
          value={settings.home_team?.title}
          onChange={(val) => updatePath("home_team", "title", val)}
        />

        {/* Trưởng chi nhánh */}
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-bold text-vanich-navy-deep">
              Nhân vật Tiêu điểm (Trưởng chi nhánh)
            </h4>
            <button
              type="button"
              onClick={() => setPickerTarget({ mode: "leader" })}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold text-vanich-red-deep bg-red-50 hover:bg-red-100 border border-red-200 rounded-md transition-colors cursor-pointer"
            >
              <Users className="size-3.5" />
              <span>Chọn / Thay thế từ Danh bạ Luật sư</span>
            </button>
          </div>
          <ImagePickerField
            label="Ảnh chân dung Trưởng chi nhánh"
            value={settings.home_team?.leader?.portrait || ""}
            defaultValue={DEFAULT_SITE_SETTINGS.home_team.leader.portrait}
            folder="settings"
            onChange={(url) => updatePath("home_team", "leader.portrait", url)}
          />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-semibold text-slate-600">Tên hiển thị</label>
              <input
                type="text"
                value={settings.home_team?.leader?.name || ""}
                onChange={(e) => updatePath("home_team", "leader.name", e.target.value)}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-600">Chức danh Hán</label>
              <input
                type="text"
                value={settings.home_team?.leader?.zhTitle || ""}
                onChange={(e) => updatePath("home_team", "leader.zhTitle", e.target.value)}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
              />
            </div>
          </div>

          <BilingualInput
            label="Huy hiệu trên ảnh (Badge)"
            value={settings.home_team?.leader?.badge}
            onChange={(val) => updatePath("home_team", "leader.badge", val)}
          />

          <BilingualInput
            label="Vai trò / Chức vụ"
            value={settings.home_team?.leader?.role}
            onChange={(val) => updatePath("home_team", "leader.role", val)}
          />

          <ArrayListEditor
            label="Thẻ nổi bật (Chips)"
            items={settings.home_team?.leader?.chips || []}
            onChange={(next) => updatePath("home_team", "leader.chips", next)}
            createNewItem={() => ({ vi: "Thẻ mới", zh: "新标签" })}
            getItemTitle={(item) => item.vi}
            addButtonLabel="Thêm thẻ"
            renderItem={(chip, _, updateChip) => (
              <BilingualInput
                label="Nội dung thẻ"
                value={chip}
                onChange={updateChip}
              />
            )}
          />

          <StringListEditor
            label="Đoạn tiểu sử tiếng Việt"
            items={settings.home_team?.leader?.paragraphsVi || []}
            onChange={(next) => updatePath("home_team", "leader.paragraphsVi", next)}
            multiline
            addButtonLabel="Thêm đoạn VI"
          />

          <StringListEditor
            label="Đoạn tiểu sử tiếng Trung"
            items={settings.home_team?.leader?.paragraphsZh || []}
            onChange={(next) => updatePath("home_team", "leader.paragraphsZh", next)}
            multiline
            isHanzi
            addButtonLabel="Thêm đoạn ZH"
          />

          <BilingualTextarea
            label="Giới thiệu năng lực & chuyên môn"
            value={settings.home_team?.leader?.professionalIntro}
            onChange={(value) => updatePath("home_team", "leader.professionalIntro", value)}
          />

          <div className="pt-2 border-t border-amber-200/70">
            <label className="text-[11px] font-semibold text-slate-600">
              Slug trang hồ sơ chi tiết (nút Xem hồ sơ chi tiết)
            </label>
            <input
              type="text"
              value={settings.home_team?.leader?.profileSlug || "ling-chen"}
              onChange={(e) => updatePath("home_team", "leader.profileSlug", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-mono"
            />
          </div>

          <ArrayListEditor<{ label: { vi: string; zh: string }; value: { vi: string; zh: string } }>
            label="Thông tin nhanh dưới chân dung (Văn phòng, Email, SĐT, Học vấn...)"
            items={settings.home_team?.leader?.quickInfo || []}
            onChange={(next) => updatePath("home_team", "leader.quickInfo", next)}
            addButtonLabel="Thêm dòng thông tin"
            createNewItem={() => ({
              label: { vi: "Nhãn", zh: "标签" },
              value: { vi: "Nội dung", zh: "内容" },
            })}
            getItemTitle={(item) => `${item.label?.vi || "Thông tin"}: ${item.value?.vi || ""}`}
            renderItem={(item, _idx, updateItem) => (
              <div className="space-y-2">
                <BilingualInput
                  label="Nhãn mục"
                  value={item.label}
                  onChange={(v) => updateItem({ ...item, label: v })}
                />
                <BilingualInput
                  label="Giá trị"
                  value={item.value}
                  onChange={(v) => updateItem({ ...item, value: v })}
                />
              </div>
            )}
          />

          <ArrayListEditor<{ vi: string; zh: string }>
            label="Lĩnh vực chuyên môn trọng tâm (4 pills)"
            items={settings.home_team?.leader?.fields || []}
            onChange={(next) => updatePath("home_team", "leader.fields", next)}
            addButtonLabel="Thêm lĩnh vực"
            createNewItem={() => ({ vi: "", zh: "" })}
            getItemTitle={(item) => item.vi || item.zh || "(Trống)"}
            renderItem={(item, _idx, updateItem) => (
              <BilingualInput
                label="Tên lĩnh vực"
                value={item}
                onChange={(v) => updateItem(v)}
              />
            )}
          />

          <ArrayListEditor<{ year: string; text: { vi: string; zh: string } }>
            label="Danh hiệu cá nhân (Ling Chen)"
            items={settings.home_team?.leader?.honors || []}
            onChange={(next) => updatePath("home_team", "leader.honors", next)}
            addButtonLabel="Thêm danh hiệu"
            createNewItem={() => ({
              year: "2024",
              text: { vi: "", zh: "" },
            })}
            getItemTitle={(item) => `[${item.year}] ${item.text?.vi || item.text?.zh || "(Trống)"}`}
            renderItem={(item, _idx, updateItem) => (
              <div className="space-y-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Năm / Ký hiệu</label>
                  <input
                    type="text"
                    value={item.year}
                    onChange={(e) => updateItem({ ...item, year: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                  />
                </div>
                <BilingualInput
                  label="Nội dung danh hiệu"
                  value={item.text}
                  onChange={(v) => updateItem({ ...item, text: v })}
                />
              </div>
            )}
          />

          <ArrayListEditor<{ vi: string; zh: string }>
            label="Chức vụ xã hội (Ling Chen)"
            items={settings.home_team?.leader?.socialFunctions || []}
            onChange={(next) => updatePath("home_team", "leader.socialFunctions", next)}
            addButtonLabel="Thêm chức vụ xã hội"
            createNewItem={() => ({ vi: "", zh: "" })}
            getItemTitle={(item) => item.vi || item.zh || "(Trống)"}
            renderItem={(item, _idx, updateItem) => (
              <BilingualInput
                label="Chức vụ"
                value={item}
                onChange={(v) => updateItem(v)}
              />
            )}
          />

          <ArrayListEditor<{
            num: string;
            tag: { vi: string; zh: string };
            title: { vi: string; zh: string };
            summary: { vi: string; zh: string };
            items: { vi: string; zh: string }[];
          }>
            label="3 trụ cột Hồ sơ Kinh nghiệm Thực chiến (Tầng 2)"
            items={settings.home_team?.leader?.experiencePillars || []}
            onChange={(next) => updatePath("home_team", "leader.experiencePillars", next)}
            addButtonLabel="Thêm trụ cột kinh nghiệm"
            createNewItem={() => ({
              num: "04",
              tag: { vi: "Nhãn", zh: "标签" },
              title: { vi: "Tiêu đề trụ cột", zh: "板块标题" },
              summary: { vi: "Tóm tắt...", zh: "摘要..." },
              items: [{ vi: "Chi tiết...", zh: "详情..." }],
            })}
            getItemTitle={(p) => `[${p.num}] ${p.title?.vi || "Trụ cột"}`}
            renderItem={(pillar, _idx, updatePillar) => (
              <div className="space-y-2.5">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Số thứ tự (01, 02, 03)</label>
                  <input
                    type="text"
                    value={pillar.num}
                    onChange={(e) => updatePillar({ ...pillar, num: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                  />
                </div>
                <BilingualInput
                  label="Nhãn nhỏ góc phải"
                  value={pillar.tag}
                  onChange={(v) => updatePillar({ ...pillar, tag: v })}
                />
                <BilingualInput
                  label="Tiêu đề trụ cột"
                  value={pillar.title}
                  onChange={(v) => updatePillar({ ...pillar, title: v })}
                />
                <BilingualTextarea
                  label="Tóm tắt ngắn"
                  value={pillar.summary}
                  onChange={(v) => updatePillar({ ...pillar, summary: v })}
                  rows={2}
                />
                <ArrayListEditor<{ vi: string; zh: string }>
                  label="Các gạch đầu dòng chi tiết"
                  items={pillar.items || []}
                  onChange={(nextItems) => updatePillar({ ...pillar, items: nextItems })}
                  addButtonLabel="Thêm gạch đầu dòng"
                  createNewItem={() => ({ vi: "", zh: "" })}
                  getItemTitle={(it) => it.vi || it.zh || "(Trống)"}
                  renderItem={(it, _iIdx, updateIt) => (
                    <BilingualInput
                      label="Nội dung"
                      value={it}
                      onChange={(v) => updateIt(v)}
                    />
                  )}
                />
              </div>
            )}
          />
        </div>

        {/* Các nhóm luật sư */}
        <ArrayListEditor<HomeTeamGroup>
          label="Các Nhóm thành viên (Phía TQ / Phía VN / Đối ngoại)"
          items={settings.home_team?.groups || []}
          onChange={(next) => updatePath("home_team", "groups", next)}
          onBeforeRemove={async (group) => {
            if (removeSettingImage) {
              for (const m of group.members || []) {
                if (m.portrait) await removeSettingImage(m.portrait);
              }
            }
          }}
          createNewItem={() => ({
            labelVi: "Nhóm chuyên môn mới",
            labelZh: "新专业团队",
            gridClass: "tg",
            members: [],
          })}
          getItemTitle={(g) => `${g.labelVi} (${g.members?.length || 0} thành viên)`}
          addButtonLabel="Thêm nhóm"
          renderItem={(group, groupIdx, updateGroup) => (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Tên nhóm (VI)</label>
                  <input
                    type="text"
                    value={group.labelVi}
                    onChange={(e) => updateGroup({ ...group, labelVi: e.target.value })}
                    className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Tên nhóm (ZH)</label>
                  <input
                    type="text"
                    value={group.labelZh}
                    onChange={(e) => updateGroup({ ...group, labelZh: e.target.value })}
                    className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/80">
                <span className="text-[11px] text-slate-500">
                  Chọn từ Danh bạ để lấy sẵn Tên, Tên Hán & Ảnh:
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setPickerTarget({ mode: "add_member", groupIndex: groupIdx })
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-bold text-white bg-vanich-red-deep hover:bg-vanich-red-dark rounded-md shadow-2xs transition-colors cursor-pointer shrink-0"
                >
                  <UserPlus className="size-3.5" />
                  <span>Chọn từ Danh bạ Luật sư</span>
                </button>
              </div>

              <ArrayListEditor<HomeTeamMember>
                label="Thành viên trong nhóm"
                items={group.members || []}
                onChange={(nextMembers) => updateGroup({ ...group, members: nextMembers })}
                onBeforeRemove={async (m) => {
                  if (m.portrait && removeSettingImage) await removeSettingImage(m.portrait);
                }}
                createNewItem={() => ({
                  id: `m_${Date.now()}`,
                  name: "Luật sư mới",
                  zhName: "新律师",
                  role: { vi: "", zh: "" },
                  bio: { vi: "", zh: "" },
                  portrait: "",
                })}
                getItemTitle={(m) => `${m.name}${m.zhName ? ` (${m.zhName})` : ""}`}
                addButtonLabel="Thêm thủ công"
                renderItem={(member, memberIdx, updateMember) => (
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
                      <span className="text-[11px] font-medium text-slate-500">
                        {member.lawyerId
                          ? "Đã liên kết với hồ sơ trong bảng Luật sư"
                          : "Thành viên nhập thủ công"}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPickerTarget({
                            mode: "replace_member",
                            groupIndex: groupIdx,
                            memberIndex: memberIdx,
                          })
                        }
                        className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold text-vanich-navy-deep bg-white border border-slate-300 hover:border-vanich-red-deep hover:text-vanich-red-deep rounded transition-colors cursor-pointer"
                      >
                        <RefreshCw className="size-3" />
                        <span>Đổi luật sư khác</span>
                      </button>
                    </div>

                    <ImagePickerField
                      label="Ảnh chân dung (Cloudinary)"
                      value={member.portrait || ""}
                      folder="settings"
                      onChange={(url) => updateMember({ ...member, portrait: url })}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] font-semibold text-slate-600">Họ tên</label>
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) => updateMember({ ...member, name: e.target.value })}
                          className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-slate-600">Tên Hán</label>
                        <input
                          type="text"
                          value={member.zhName}
                          onChange={(e) => updateMember({ ...member, zhName: e.target.value })}
                          className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                        />
                      </div>
                    </div>
                    <BilingualInput
                      label="Chức danh (tự nhập)"
                      value={member.role}
                      onChange={(val) => updateMember({ ...member, role: val })}
                    />
                    <BilingualTextarea
                      label="Mô tả ngắn (tự nhập)"
                      value={member.bio}
                      onChange={(val) => updateMember({ ...member, bio: val })}
                      rows={3}
                    />
                  </div>
                )}
              />
            </div>
          )}
        />
      </SectionAccordion>

      {/* 04. Năm Lợi thế */}
      <SectionAccordion
        stepCode="04"
        title="Các Lợi thế Cốt lõi (#uuthe)"
        subtitle="Thêm, sửa, xóa các lợi thế cạnh tranh (mặc định 5 lợi thế)"
        isOpen={openSection === "advantages"}
        onToggle={() => toggle("advantages")}
        previewAnchorId="uuthe"
        onResetSection={() => resetDraft?.("home_advantages")}
      >
        <div className="grid grid-cols-4 gap-2">
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Số mục</label>
            <input
              type="text"
              value={settings.home_advantages?.eyebrowNum || "04"}
              onChange={(e) => updatePath("home_advantages", "eyebrowNum", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-2 border border-slate-200 rounded bg-white font-mono"
            />
          </div>
          <div className="col-span-3">
            <BilingualInput
              label="Nhãn nhỏ (Eyebrow)"
              value={settings.home_advantages?.eyebrowText}
              onChange={(val) => updatePath("home_advantages", "eyebrowText", val)}
            />
          </div>
        </div>

        <BilingualInput
          label="Tiêu đề chính"
          value={settings.home_advantages?.title}
          onChange={(val) => updatePath("home_advantages", "title", val)}
        />

        <ArrayListEditor
          label="Danh sách Lợi thế"
          items={settings.home_advantages?.items || []}
          onChange={(next) => updatePath("home_advantages", "items", next)}
          createNewItem={() => ({
            zh: "核心优势",
            vi: "Lợi thế mới",
            descVi: "Mô tả lợi thế bằng tiếng Việt...",
            descZh: "优势详情描述...",
          })}
          getItemTitle={(item) => `${item.vi} · ${item.zh}`}
          addButtonLabel="Thêm lợi thế"
          renderItem={(item, _, updateItem) => (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Tiêu đề (VI)</label>
                  <input
                    type="text"
                    value={item.vi}
                    onChange={(e) => updateItem({ ...item, vi: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Tiêu đề (ZH)</label>
                  <input
                    type="text"
                    value={item.zh}
                    onChange={(e) => updateItem({ ...item, zh: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Mô tả chi tiết (VI)</label>
                <textarea
                  rows={2}
                  value={item.descVi}
                  onChange={(e) => updateItem({ ...item, descVi: e.target.value })}
                  className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Mô tả chi tiết (ZH)</label>
                <textarea
                  rows={2}
                  value={item.descZh}
                  onChange={(e) => updateItem({ ...item, descZh: e.target.value })}
                  className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                />
              </div>
            </div>
          )}
        />
      </SectionAccordion>

      {/* 05. Dịch vụ */}
      <SectionAccordion
        stepCode="05"
        title="Dịch vụ & Ngành trọng điểm (#dichvu)"
        subtitle="Thẻ ảnh dịch vụ, Sơ đồ ngành trọng tâm & Hạng mục chi tiết"
        isOpen={openSection === "services"}
        onToggle={() => toggle("services")}
        previewAnchorId="dichvu"
        onResetSection={() => resetDraft?.("home_services")}
      >
        <div className="grid grid-cols-4 gap-2">
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Số mục</label>
            <input
              type="text"
              value={settings.home_services?.eyebrowNum || "05"}
              onChange={(e) => updatePath("home_services", "eyebrowNum", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-2 border border-slate-200 rounded bg-white font-mono"
            />
          </div>
          <div className="col-span-3">
            <BilingualInput
              label="Nhãn nhỏ (Eyebrow)"
              value={settings.home_services?.eyebrowText}
              onChange={(val) => updatePath("home_services", "eyebrowText", val)}
            />
          </div>
        </div>

        <BilingualInput
          label="Tiêu đề chính"
          value={settings.home_services?.title}
          onChange={(val) => updatePath("home_services", "title", val)}
        />

        <BilingualTextarea
          label="Phụ đề"
          value={settings.home_services?.subtitle}
          onChange={(val) => updatePath("home_services", "subtitle", val)}
          rows={2}
        />

        {/* Thẻ dịch vụ có ảnh */}
        <ArrayListEditor
          label="Các thẻ Dịch vụ có ảnh (Cards)"
          items={settings.home_services?.cards || []}
          onChange={(next) => updatePath("home_services", "cards", next)}
          onBeforeRemove={async (card) => {
            if (card.img && removeSettingImage) await removeSettingImage(card.img);
          }}
          createNewItem={() => ({
            no: String((settings.home_services?.cards?.length || 0) + 1).padStart(2, "0"),
            img: "",
            alt: { vi: "Dịch vụ mới", zh: "新业务" },
            zh: "新业务",
            title: { vi: "Dịch vụ mới", zh: "新业务" },
            tags: { vi: ["Tư vấn pháp lý"], zh: ["法律咨询"] },
            cell: "lg:col-span-6 min-h-[260px]",
          })}
          getItemTitle={(c) => `${c.no}. ${c.title?.vi}`}
          addButtonLabel="Thêm thẻ"
          renderItem={(card, idx, updateCard) => (
            <div className="space-y-2.5">
              <ImagePickerField
                label="Ảnh thẻ dịch vụ (Cloudinary)"
                value={card.img || ""}
                defaultValue={DEFAULT_SITE_SETTINGS.home_services.cards[idx]?.img}
                folder="settings"
                onChange={(url) => updateCard({ ...card, img: url })}
              />
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Số thứ tự</label>
                  <input
                    type="text"
                    value={card.no}
                    onChange={(e) => updateCard({ ...card, no: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-mono"
                  />
                </div>
                <div className="col-span-2">
                  <BilingualInput
                    label="Tiêu đề thẻ"
                    value={card.title}
                    onChange={(val) => updateCard({ ...card, title: val, zh: val.zh, alt: val })}
                  />
                </div>
              </div>
              <StringListEditor
                label="Tags tiếng Việt"
                items={card.tags?.vi || []}
                onChange={(next) =>
                  updateCard({ ...card, tags: { ...card.tags, vi: next } })
                }
                addButtonLabel="Thêm tag VI"
              />
              <StringListEditor
                label="Tags tiếng Trung"
                items={card.tags?.zh || []}
                onChange={(next) =>
                  updateCard({ ...card, tags: { ...card.tags, zh: next } })
                }
                isHanzi
                addButtonLabel="Thêm tag ZH"
              />
            </div>
          )}
        />

        {/* Sơ đồ 5 lĩnh vực trọng tâm */}
        <div className="pt-2 border-t border-slate-200 space-y-3">
          <BilingualInput
            label="Tiêu đề Sơ đồ Ngành trọng điểm"
            value={settings.home_services?.tracksHeading?.title}
            onChange={(val) => updatePath("home_services", "tracksHeading.title", val)}
          />

          <ArrayListEditor
            label="Các Ngành trên Sơ đồ tròn (Tracks)"
            items={settings.home_services?.tracks || []}
            onChange={(next) => updatePath("home_services", "tracks", next)}
            createNewItem={() => ({
              no: String((settings.home_services?.tracks?.length || 0) + 1).padStart(2, "0"),
              hz: "业",
              zh: "重点赛道",
              title: { vi: "Ngành mới", zh: "新行业赛道" },
              desc: { vi: "Mô tả dịch vụ ngành...", zh: "行业法律服务说明..." },
              tags: { vi: ["Tư vấn đầu tư"], zh: ["投资咨询"] },
            })}
            getItemTitle={(t) => `[${t.hz}] ${t.title?.vi}`}
            addButtonLabel="Thêm ngành"
            minItems={1}
            renderItem={(track, _, updateTrack) => (
              <div className="space-y-2.5">
                <div className="grid grid-cols-4 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600">Số</label>
                    <input
                      type="text"
                      value={track.no}
                      onChange={(e) => updateTrack({ ...track, no: e.target.value })}
                      className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600">Chữ Hán</label>
                    <input
                      type="text"
                      value={track.hz}
                      onChange={(e) => updateTrack({ ...track, hz: e.target.value })}
                      className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi text-center"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-[11px] font-semibold text-slate-600">Nhãn ngắn ZH</label>
                    <input
                      type="text"
                      value={track.zh}
                      onChange={(e) => updateTrack({ ...track, zh: e.target.value })}
                      className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                    />
                  </div>
                </div>
                <BilingualInput
                  label="Tiêu đề ngành"
                  value={track.title}
                  onChange={(val) => updateTrack({ ...track, title: val })}
                />
                <BilingualTextarea
                  label="Mô tả ngành"
                  value={track.desc}
                  onChange={(val) => updateTrack({ ...track, desc: val })}
                  rows={2}
                />
                <StringListEditor
                  label="Tags (VI)"
                  items={track.tags?.vi || []}
                  onChange={(next) =>
                    updateTrack({ ...track, tags: { ...track.tags, vi: next } })
                  }
                  addButtonLabel="Thêm tag"
                />
                <StringListEditor
                  label="Tags (ZH)"
                  items={track.tags?.zh || []}
                  onChange={(next) =>
                    updateTrack({ ...track, tags: { ...track.tags, zh: next } })
                  }
                  isHanzi
                  addButtonLabel="Thêm tag"
                />
              </div>
            )}
          />
        </div>

        {/* Phạm vi dịch vụ chi tiết */}
        <div className="pt-2 border-t border-slate-200 space-y-3">
          <BilingualInput
            label="Tiêu đề Hạng mục dịch vụ chi tiết"
            value={settings.home_services?.scopeHeading?.title}
            onChange={(val) => updatePath("home_services", "scopeHeading.title", val)}
          />
          <StringListEditor
            label="Danh sách Hạng mục (Tiếng Việt)"
            items={settings.home_services?.scope?.vi || []}
            onChange={(next) => updatePath("home_services", "scope.vi", next)}
            addButtonLabel="Thêm hạng mục VI"
          />
          <StringListEditor
            label="Danh sách Hạng mục (Tiếng Trung)"
            items={settings.home_services?.scope?.zh || []}
            onChange={(next) => updatePath("home_services", "scope.zh", next)}
            isHanzi
            addButtonLabel="Thêm hạng mục ZH"
          />
        </div>
      </SectionAccordion>

      {/* 06. Mạng lưới */}
      <SectionAccordion
        stepCode="06"
        title="Mạng lưới Xuyên biên giới (#mangluoi)"
        subtitle="3 đầu mối, 3 miền Việt Nam, tỉnh thành phủ sóng & Banner"
        isOpen={openSection === "network"}
        onToggle={() => toggle("network")}
        previewAnchorId="mangluoi"
        onResetSection={() => resetDraft?.("home_network")}
      >
        <div className="grid grid-cols-4 gap-2">
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Số mục</label>
            <input
              type="text"
              value={settings.home_network?.eyebrowNum || "06"}
              onChange={(e) => updatePath("home_network", "eyebrowNum", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-2 border border-slate-200 rounded bg-white font-mono"
            />
          </div>
          <div className="col-span-3">
            <BilingualInput
              label="Nhãn nhỏ (Eyebrow)"
              value={settings.home_network?.eyebrowText}
              onChange={(val) => updatePath("home_network", "eyebrowText", val)}
            />
          </div>
        </div>

        <BilingualInput
          label="Tiêu đề mạng lưới"
          value={settings.home_network?.title}
          onChange={(val) => updatePath("home_network", "title", val)}
        />

        <BilingualTextarea
          label="Phụ đề mạng lưới"
          value={settings.home_network?.subtitle}
          onChange={(val) => updatePath("home_network", "subtitle", val)}
          rows={2}
        />

        <ArrayListEditor
          label="3 Đầu mối Phối hợp (Hubs)"
          items={settings.home_network?.hubs || []}
          onChange={(next) => updatePath("home_network", "hubs", next)}
          createNewItem={() => ({
            key: `hub_${Date.now()}`,
            vi: "Đầu mối mới",
            zh: "新枢纽",
            role: { vi: "Chi nhánh", zh: "分所" },
            country: { vi: "Việt Nam", zh: "越南" },
            desc: { vi: "Mô tả vai trò...", zh: "节点说明..." },
          })}
          getItemTitle={(h) => `${h.vi} (${h.zh})`}
          addButtonLabel="Thêm đầu mối"
          renderItem={(hub, _, updateHub) => (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={hub.vi}
                  onChange={(e) => updateHub({ ...hub, vi: e.target.value })}
                  placeholder="Tên VI"
                  className="text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                />
                <input
                  type="text"
                  value={hub.zh}
                  onChange={(e) => updateHub({ ...hub, zh: e.target.value })}
                  placeholder="Tên ZH"
                  className="text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                />
              </div>
              <BilingualInput
                label="Vai trò"
                value={hub.role}
                onChange={(val) => updateHub({ ...hub, role: val })}
              />
              <BilingualTextarea
                label="Mô tả"
                value={hub.desc}
                onChange={(val) => updateHub({ ...hub, desc: val })}
                rows={2}
              />
            </div>
          )}
        />

        <ArrayListEditor
          label="Tỉnh thành dọc dải bản đồ (Spine)"
          items={settings.home_network?.spine || []}
          onChange={(next) => updatePath("home_network", "spine", next)}
          createNewItem={() => ({
            region: "bac" as const,
            name: "Tỉnh mới",
            nameZh: "新省市",
          })}
          getItemTitle={(s) => `[${s.region.toUpperCase()}] ${s.name} / ${s.nameZh}`}
          addButtonLabel="Thêm tỉnh thành"
          minItems={2}
          renderItem={(sp, _, updateSp) => (
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Miền</label>
                <select
                  value={sp.region}
                  onChange={(e) =>
                    updateSp({ ...sp, region: e.target.value as "bac" | "trung" | "nam" })
                  }
                  className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                >
                  <option value="bac">Miền Bắc</option>
                  <option value="trung">Miền Trung</option>
                  <option value="nam">Miền Nam</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Tên (VI)</label>
                <input
                  type="text"
                  value={sp.name}
                  onChange={(e) => updateSp({ ...sp, name: e.target.value })}
                  className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Tên (ZH)</label>
                <input
                  type="text"
                  value={sp.nameZh}
                  onChange={(e) => updateSp({ ...sp, nameZh: e.target.value })}
                  className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                />
              </div>
            </div>
          )}
        />

        <div className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-3">
          <h4 className="text-xs font-bold text-vanich-navy-deep">Banner Cuối Mạng lưới</h4>
          <ImagePickerField
            label="Ảnh Banner hoạt động giao lưu (Cloudinary)"
            value={settings.home_network?.banner?.image || ""}
            defaultValue={DEFAULT_SITE_SETTINGS.home_network.banner.image}
            folder="settings"
            onChange={(url) => updatePath("home_network", "banner.image", url)}
          />
          <BilingualInput
            label="Tiêu đề Banner"
            value={settings.home_network?.banner?.title}
            onChange={(val) => updatePath("home_network", "banner.title", val)}
          />
          <BilingualTextarea
            label="Trích dẫn Banner"
            value={settings.home_network?.banner?.quote}
            onChange={(val) => updatePath("home_network", "banner.quote", val)}
            rows={2}
          />
        </div>
      </SectionAccordion>

      {/* Khối chuyển tiếp: Tại sao chọn chúng tôi */}
      <SectionAccordion
        stepCode="★"
        title="Tại sao chọn Luật Vạn Ích (#taisao)"
        subtitle="Ảnh nền, tiêu đề căn giữa & nội dung cam kết 2 cột trước khối Liên hệ"
        isOpen={openSection === "why_choose"}
        onToggle={() => toggle("why_choose")}
        previewAnchorId="taisao"
        onResetSection={() => resetDraft?.("home_why_choose")}
      >
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <ImagePickerField
              label="Ảnh nền section"
              value={settings.home_why_choose?.backgroundImage || ""}
              defaultValue={DEFAULT_SITE_SETTINGS.home_why_choose.backgroundImage}
              onChange={(url) => updatePath("home_why_choose", "backgroundImage", url)}
              folder="settings"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-slate-600">Chữ Hán nền</label>
            <input
              type="text"
              value={settings.home_why_choose?.watermarkChar || "信"}
              onChange={(e) => updatePath("home_why_choose", "watermarkChar", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
            />
          </div>
        </div>

        <BilingualInput
          label="Nhãn trên (Eyebrow)"
          value={settings.home_why_choose?.eyebrow || { vi: "", zh: "" }}
          onChange={(val) => updatePath("home_why_choose", "eyebrow", val)}
        />
        <BilingualInput
          label="Tiêu đề chính"
          value={settings.home_why_choose?.title || { vi: "", zh: "" }}
          onChange={(val) => updatePath("home_why_choose", "title", val)}
        />

        <div className="pt-2 border-t border-slate-100">
          <ArrayListEditor<{ vi: string; zh: string }>
            label="Đoạn văn cột trái"
            items={settings.home_why_choose?.leftParagraphs || []}
            onChange={(next) => updatePath("home_why_choose", "leftParagraphs", next)}
            addButtonLabel="Thêm đoạn cột trái"
            createNewItem={() => ({ vi: "", zh: "" })}
            getItemTitle={(item) => item.vi || item.zh || "(Đoạn mới)"}
            renderItem={(item, _idx, updateItem) => (
              <BilingualTextarea
                label="Nội dung đoạn văn"
                value={item}
                onChange={(v) => updateItem(v)}
                rows={3}
              />
            )}
          />
        </div>

        <div className="pt-2 border-t border-slate-100">
          <ArrayListEditor<{ vi: string; zh: string }>
            label="Đoạn văn cột phải"
            items={settings.home_why_choose?.rightParagraphs || []}
            onChange={(next) => updatePath("home_why_choose", "rightParagraphs", next)}
            addButtonLabel="Thêm đoạn cột phải"
            createNewItem={() => ({ vi: "", zh: "" })}
            getItemTitle={(item) => item.vi || item.zh || "(Đoạn mới)"}
            renderItem={(item, _idx, updateItem) => (
              <BilingualTextarea
                label="Nội dung đoạn văn"
                value={item}
                onChange={(v) => updateItem(v)}
                rows={3}
              />
            )}
          />
        </div>

        <BilingualInput
          label="Nút CTA cuộn xuống Liên hệ (để trống nếu ẩn)"
          value={settings.home_why_choose?.ctaLabel || { vi: "", zh: "" }}
          onChange={(val) => updatePath("home_why_choose", "ctaLabel", val)}
        />
      </SectionAccordion>

      {/* 07. Liên hệ */}
      <SectionAccordion
        stepCode="07"
        title="Khối Liên hệ & Tư vấn (#lienhe)"
        subtitle="Poster, thông tin liên hệ, mã QR & danh sách dịch vụ tóm tắt"
        isOpen={openSection === "contact"}
        onToggle={() => toggle("contact")}
        previewAnchorId="lienhe"
        onResetSection={() => resetDraft?.("home_contact")}
      >
        <ImagePickerField
          label="Poster khối Liên hệ (Cloudinary)"
          value={settings.home_contact?.poster?.src || ""}
          defaultValue={DEFAULT_SITE_SETTINGS.home_contact.poster.src}
          folder="settings"
          onChange={(url) => updatePath("home_contact", "poster.src", url)}
        />

        <BilingualInput
          label="Tiêu đề phần nhấn mạnh (Italic)"
          value={settings.home_contact?.headingItalic}
          onChange={(val) => updatePath("home_contact", "headingItalic", val)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div>
            <label className="text-[11px] font-semibold text-slate-600">Địa chỉ Hà Nội (VI)</label>
            <input
              type="text"
              value={settings.home_contact?.hanoiAddressVi || ""}
              onChange={(e) => updatePath("home_contact", "hanoiAddressVi", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-slate-600">Địa chỉ Hà Nội (ZH)</label>
            <input
              type="text"
              value={settings.home_contact?.hanoiAddressZh || ""}
              onChange={(e) => updatePath("home_contact", "hanoiAddressZh", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
            />
          </div>
        </div>

        <ArrayListEditor
          label="Mã QR WeChat"
          items={settings.home_contact?.qrCodes || []}
          onChange={(next) => updatePath("home_contact", "qrCodes", next)}
          onBeforeRemove={async (qr) => {
            if (qr.src && removeSettingImage) await removeSettingImage(qr.src);
          }}
          createNewItem={() => ({
            src: "",
            alt: { vi: "QR WeChat", zh: "微信二维码" },
            caption: { vi: "QR WeChat mới", zh: "新微信二维码" },
          })}
          getItemTitle={(qr) => qr.caption?.vi || "Mã QR"}
          addButtonLabel="Thêm mã QR"
          renderItem={(qr, idx, updateQr) => (
            <div className="space-y-2">
              <ImagePickerField
                label="Ảnh QR Code (Cloudinary)"
                value={qr.src || ""}
                defaultValue={DEFAULT_SITE_SETTINGS.home_contact.qrCodes[idx]?.src}
                folder="settings"
                onChange={(url) => updateQr({ ...qr, src: url })}
              />
              <BilingualInput
                label="Chú thích dưới QR"
                value={qr.caption}
                onChange={(val) => updateQr({ ...qr, caption: val, alt: val })}
              />
            </div>
          )}
        />

        <ArrayListEditor
          label="Các dòng giới thiệu dịch vụ (Service Bullets)"
          items={settings.home_contact?.serviceBullets || []}
          onChange={(next) => updatePath("home_contact", "serviceBullets", next)}
          createNewItem={() => ({ vi: "Dịch vụ tư vấn mới", zh: "新咨询服务" })}
          getItemTitle={(b) => b.vi}
          addButtonLabel="Thêm dòng"
          renderItem={(bullet, _, updateBullet) => (
            <BilingualInput
              label="Nội dung"
              value={bullet}
              onChange={updateBullet}
            />
          )}
        />

        <BilingualInput
          label="Chữ trên nút CTA"
          value={settings.home_contact?.ctaButton}
          onChange={(val) => updatePath("home_contact", "ctaButton", val)}
        />
      </SectionAccordion>

      {/* Dialog Chọn / Thay thế Luật sư từ Danh bạ */}
      <LawyerPickerDialog
        open={Boolean(pickerTarget)}
        onOpenChange={(open) => !open && setPickerTarget(null)}
        title={
          pickerTarget?.mode === "leader"
            ? "Chọn / Thay thế Nhân vật Tiêu điểm (Trưởng chi nhánh)"
            : pickerTarget?.mode === "replace_member"
              ? "Thay thế Luật sư vào vị trí này"
              : "Thêm Luật sư từ Danh bạ vào Nhóm"
        }
        description={
          pickerTarget?.mode === "replace_member"
            ? "Sẽ thay thế Tên, Tên Trung Quốc và Ảnh đại diện bằng luật sư mới; Chức danh & Mô tả bạn đã nhập sẽ được giữ nguyên."
            : "Tự động lấy Tên, Tên Trung Quốc và Ảnh đại diện từ bảng Lawyers; Chức danh & Mô tả để bạn tự nhập."
        }
        currentLawyerId={getCurrentPickerLawyerId()}
        existingLawyerIds={getExistingGroupLawyerIds()}
        onSelect={handleSelectLawyerFromDialog}
      />
    </div>
  );
}
