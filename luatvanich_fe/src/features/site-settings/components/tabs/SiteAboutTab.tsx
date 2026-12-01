"use client";

import React, { useState } from "react";
import { useSiteSettingsContext } from "../../context/SiteSettingsContext";
import { DEFAULT_SITE_SETTINGS, SiteSettingKey } from "../../types/site-settings.types";
import type { AboutOrgKey } from "@/constants";
import { BilingualInput } from "../form/BilingualInput";
import { BilingualTextarea } from "../form/BilingualTextarea";
import { ImagePickerField } from "../form/ImagePickerField";
import { SectionAccordion } from "../form/SectionAccordion";
import { ArrayListEditor } from "../form/ArrayListEditor";
import { StringListEditor } from "../form/StringListEditor";

const MILESTONE_KEYS = ["m2005", "m2008", "m2011", "m2019", "m2020", "m2023"] as const;
const ORG_NODE_KEYS: { key: AboutOrgKey; label: string }[] = [
  { key: "hq", label: "Trụ sở chính Nam Ninh" },
  { key: "st", label: "Chi nhánh Sùng Tả" },
  { key: "hn", label: "Văn phòng Hà Nội" },
  { key: "lt", label: "Luật sư phía Trung Quốc" },
  { key: "lv", label: "Luật sư phía Việt Nam" },
  { key: "dn", label: "Bộ phận đối ngoại" },
];

export function SiteAboutTab() {
  const { settings, updateDraft, resetDraft, removeSettingImage } = useSiteSettingsContext();
  const [openSection, setOpenSection] = useState<string>("hero");
  const [selectedOrgNode, setSelectedOrgNode] = useState<AboutOrgKey>("hn");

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

  const orgViNode = (settings.about_org?.dataVi?.[selectedOrgNode] || [
    "",
    "",
    "",
    [],
  ]) as [string, string, string, string[]];
  const orgZhNode = (settings.about_org?.dataZh?.[selectedOrgNode] || [
    "",
    "",
    "",
    [],
  ]) as [string, string, string, string[]];

  return (
    <div className="space-y-3">
      {/* 01. About Hero */}
      <SectionAccordion
        stepCode="01"
        title="Banner chính & Ảnh ghép Giới thiệu"
        subtitle="Tiêu đề, mô tả, 2 ảnh ghép Cloudinary & thẻ số liệu"
        isOpen={openSection === "hero"}
        onToggle={() => toggle("hero")}
        previewAnchorId="top"
        onResetSection={() => resetDraft?.("about_hero")}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Chữ Hán chìm</label>
            <input
              type="text"
              value={settings.about_hero?.watermarkHanzi || "万益"}
              onChange={(e) => updatePath("about_hero", "watermarkHanzi", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Eyebrow Hanzi</label>
            <input
              type="text"
              value={settings.about_hero?.eyebrow?.hanzi || "关于我们"}
              onChange={(e) => updatePath("about_hero", "eyebrow.hanzi", e.target.value)}
              className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-md">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-600">🇻🇳 Tiêu đề VI:</span>
            <input
              type="text"
              value={settings.about_hero?.title?.vi?.prefix || ""}
              onChange={(e) => updatePath("about_hero", "title.vi.prefix", e.target.value)}
              placeholder="Tiền tố"
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
            />
            <input
              type="text"
              value={settings.about_hero?.title?.vi?.highlight || ""}
              onChange={(e) => updatePath("about_hero", "title.vi.highlight", e.target.value)}
              placeholder="Từ khóa nổi bật"
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-bold text-vanich-red-deep"
            />
          </div>
          <div className="space-y-1.5 font-hanzi">
            <span className="text-[11px] font-bold text-slate-600 font-sans">🇨🇳 Tiêu đề ZH:</span>
            <input
              type="text"
              value={settings.about_hero?.title?.zh?.prefix || ""}
              onChange={(e) => updatePath("about_hero", "title.zh.prefix", e.target.value)}
              placeholder="Tiền tố"
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
            />
            <input
              type="text"
              value={settings.about_hero?.title?.zh?.highlight || ""}
              onChange={(e) => updatePath("about_hero", "title.zh.highlight", e.target.value)}
              placeholder="Từ khóa nổi bật"
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-bold text-vanich-red-deep"
            />
          </div>
        </div>

        <BilingualTextarea
          label="Mô tả mở đầu (Description)"
          value={settings.about_hero?.description}
          onChange={(val) => updatePath("about_hero", "description", val)}
          rows={3}
        />

        <div className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-3">
          <h4 className="text-xs font-bold text-vanich-navy-deep">Ảnh ghép Banner (Collage)</h4>
          <ImagePickerField
            label="Ảnh chính (Văn phòng Hà Nội)"
            value={settings.about_hero?.collage?.primaryImage?.src || ""}
            defaultValue={DEFAULT_SITE_SETTINGS.about_hero.collage.primaryImage.src}
            folder="settings"
            onChange={(url) => updatePath("about_hero", "collage.primaryImage.src", url)}
          />
          <ImagePickerField
            label="Ảnh phụ góc dưới (Tập thể luật sư)"
            value={settings.about_hero?.collage?.secondaryImage?.src || ""}
            defaultValue={DEFAULT_SITE_SETTINGS.about_hero.collage.secondaryImage.src}
            folder="settings"
            onChange={(url) => updatePath("about_hero", "collage.secondaryImage.src", url)}
          />
        </div>

        <ArrayListEditor
          label="Thẻ số liệu nổi bật trên Banner"
          items={settings.about_hero?.stats || []}
          onChange={(next) => updatePath("about_hero", "stats", next)}
          createNewItem={() => ({
            num: "100+",
            label: { vi: "Số liệu mới", zh: "新数据" },
          })}
          getItemTitle={(s) => `${s.num} — ${s.label?.vi}`}
          addButtonLabel="Thêm thẻ"
          renderItem={(stat, _, updateStat) => (
            <div className="space-y-2">
              <input
                type="text"
                value={stat.num}
                onChange={(e) => updateStat({ ...stat, num: e.target.value })}
                placeholder="Con số"
                className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-bold text-vanich-red-deep"
              />
              <BilingualInput
                label="Mô tả"
                value={stat.label}
                onChange={(val) => updateStat({ ...stat, label: val })}
              />
            </div>
          )}
        />
      </SectionAccordion>

      {/* 02. Tên gọi & Biểu trưng */}
      <SectionAccordion
        stepCode="02"
        title="Tên gọi & Biểu trưng (#ten-goi)"
        subtitle="Ý nghĩa hai chữ Vạn - Ích & Ảnh biểu trưng"
        isOpen={openSection === "meaning"}
        onToggle={() => toggle("meaning")}
        previewAnchorId="ten-goi"
        onResetSection={() => resetDraft?.("about_name_meaning")}
      >
        <BilingualInput
          label="Tiêu đề khối"
          value={settings.about_name_meaning?.title}
          onChange={(val) => updatePath("about_name_meaning", "title", val)}
        />
        <BilingualTextarea
          label="Phụ đề triết lý"
          value={settings.about_name_meaning?.subtitle}
          onChange={(val) => updatePath("about_name_meaning", "subtitle", val)}
          rows={2}
        />

        {settings.about_name_meaning?.characters?.map((charItem: any, idx: number) => (
          <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-2">
            <div className="grid grid-cols-4 gap-2 items-center">
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Chữ Hán #{idx + 1}</label>
                <input
                  type="text"
                  value={charItem.hanzi}
                  onChange={(e) => {
                    const next = [...settings.about_name_meaning.characters];
                    next[idx] = { ...charItem, hanzi: e.target.value };
                    updatePath("about_name_meaning", "characters", next);
                  }}
                  className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi text-center"
                />
              </div>
              <div className="col-span-3">
                <BilingualInput
                  label="Tên chữ"
                  value={charItem.title}
                  onChange={(val) => {
                    const next = [...settings.about_name_meaning.characters];
                    next[idx] = { ...charItem, title: val };
                    updatePath("about_name_meaning", "characters", next);
                  }}
                />
              </div>
            </div>
            <BilingualTextarea
              label="Giải nghĩa"
              value={charItem.desc}
              onChange={(val) => {
                const next = [...settings.about_name_meaning.characters];
                next[idx] = { ...charItem, desc: val };
                updatePath("about_name_meaning", "characters", next);
              }}
              rows={2}
            />
          </div>
        ))}

        <div className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-3">
          <ImagePickerField
            label="Ảnh Biểu trưng / Logo Card (Cloudinary)"
            value={settings.about_name_meaning?.logoCard?.src || ""}
            defaultValue={DEFAULT_SITE_SETTINGS.about_name_meaning.logoCard.src}
            folder="settings"
            onChange={(url) => updatePath("about_name_meaning", "logoCard.src", url)}
          />
          <BilingualInput
            label="Tiêu đề thẻ Logo"
            value={settings.about_name_meaning?.logoCard?.title}
            onChange={(val) => updatePath("about_name_meaning", "logoCard.title", val)}
          />
          <BilingualTextarea
            label="Mô tả thẻ Logo"
            value={settings.about_name_meaning?.logoCard?.desc}
            onChange={(val) => updatePath("about_name_meaning", "logoCard.desc", val)}
            rows={2}
          />
        </div>
      </SectionAccordion>

      {/* 03. Sứ mệnh & Tầm nhìn */}
      <SectionAccordion
        stepCode="03"
        title="Sứ mệnh & Tầm nhìn (#su-menh)"
        subtitle="Ảnh nền & Thêm/Sửa/Xóa các thẻ bậc thang"
        isOpen={openSection === "mission"}
        onToggle={() => toggle("mission")}
        previewAnchorId="su-menh"
        onResetSection={() => resetDraft?.("about_mission")}
      >
        <ImagePickerField
          label="Ảnh nền khối Sứ mệnh (Cloudinary)"
          value={settings.about_mission?.bgImage || ""}
          defaultValue={DEFAULT_SITE_SETTINGS.about_mission.bgImage}
          folder="settings"
          onChange={(url) => updatePath("about_mission", "bgImage", url)}
        />
        <BilingualInput
          label="Tiêu đề Sứ mệnh & Tầm nhìn"
          value={settings.about_mission?.title}
          onChange={(val) => updatePath("about_mission", "title", val)}
        />
        <BilingualTextarea
          label="Phụ đề"
          value={settings.about_mission?.subtitle}
          onChange={(val) => updatePath("about_mission", "subtitle", val)}
          rows={2}
        />

        <ArrayListEditor
          label="Các thẻ Sứ mệnh / Tầm nhìn / Phương pháp"
          items={settings.about_mission?.cards || []}
          onChange={(next) => updatePath("about_mission", "cards", next)}
          createNewItem={() => ({
            hanzi: "道",
            title: { vi: "Giá trị mới", zh: "新理念" },
            desc: { vi: "Mô tả chi tiết...", zh: "详细说明..." },
          })}
          getItemTitle={(c) => `[${c.hanzi}] ${c.title?.vi}`}
          addButtonLabel="Thêm thẻ"
          renderItem={(card, _, updateCard) => (
            <div className="space-y-2">
              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Chữ Hán</label>
                  <input
                    type="text"
                    value={card.hanzi}
                    onChange={(e) => updateCard({ ...card, hanzi: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi text-center"
                  />
                </div>
                <div className="col-span-3">
                  <BilingualInput
                    label="Tiêu đề"
                    value={card.title}
                    onChange={(val) => updateCard({ ...card, title: val })}
                  />
                </div>
              </div>
              <BilingualTextarea
                label="Nội dung"
                value={card.desc}
                onChange={(val) => updateCard({ ...card, desc: val })}
                rows={2}
              />
            </div>
          )}
        />
      </SectionAccordion>

      {/* 04. Chặng đường & Bằng khen */}
      <SectionAccordion
        stepCode="04"
        title="Chặng đường & Giải thưởng (#chang-duong)"
        subtitle="Chỉnh sửa các mốc lịch sử & Thêm/Xóa mốc bằng khen bổ sung"
        isOpen={openSection === "timeline"}
        onToggle={() => toggle("timeline")}
        previewAnchorId="chang-duong"
        onResetSection={() => resetDraft?.("about_timeline")}
      >
        <BilingualInput
          label="Tiêu đề Chặng đường"
          value={settings.about_timeline?.title}
          onChange={(val) => updatePath("about_timeline", "title", val)}
        />
        <BilingualTextarea
          label="Phụ đề"
          value={settings.about_timeline?.subtitle}
          onChange={(val) => updatePath("about_timeline", "subtitle", val)}
          rows={2}
        />

        {/* Các mốc giải thưởng chuẩn */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-700 block">
            Các mốc Danh hiệu chuẩn (1996 – 2023 & Hà Nội)
          </label>
          {MILESTONE_KEYS.map((mKey) => {
            const milestone = (settings.about_timeline?.milestones as any)?.[mKey];
            const defaultMilestone = (DEFAULT_SITE_SETTINGS.about_timeline.milestones as any)?.[mKey];
            if (!milestone) return null;
            return (
              <div key={mKey} className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-vanich-navy-deep">
                    Mốc {milestone.year}: {milestone.title?.vi}
                  </span>
                </div>
                <BilingualInput
                  label="Tiêu đề mốc"
                  value={milestone.title}
                  onChange={(val) => updatePath("about_timeline", `milestones.${mKey}.title`, val)}
                />
                <BilingualTextarea
                  label="Mô tả"
                  value={milestone.desc}
                  onChange={(val) => updatePath("about_timeline", `milestones.${mKey}.desc`, val)}
                  rows={2}
                />
                <ImagePickerField
                  label="Ảnh bằng khen (Cloudinary)"
                  value={milestone.image || ""}
                  defaultValue={defaultMilestone?.image}
                  folder="settings"
                  onChange={(url) => updatePath("about_timeline", `milestones.${mKey}.image`, url)}
                />
              </div>
            );
          })}

          {settings.about_timeline?.milestones?.hanoi && (
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-2.5">
              <span className="text-xs font-bold text-vanich-navy-deep block">
                Mốc Hà Nội: {settings.about_timeline.milestones.hanoi.title?.vi}
              </span>
              <BilingualInput
                label="Tiêu đề mốc"
                value={settings.about_timeline.milestones.hanoi.title}
                onChange={(val) => updatePath("about_timeline", "milestones.hanoi.title", val)}
              />
              <BilingualTextarea
                label="Mô tả"
                value={settings.about_timeline.milestones.hanoi.desc}
                onChange={(val) => updatePath("about_timeline", "milestones.hanoi.desc", val)}
                rows={2}
              />
              <ImagePickerField
                label="Ảnh văn phòng Hà Nội (Cloudinary)"
                value={settings.about_timeline.milestones.hanoi.image || ""}
                defaultValue={DEFAULT_SITE_SETTINGS.about_timeline.milestones.hanoi.image}
                folder="settings"
                onChange={(url) => updatePath("about_timeline", "milestones.hanoi.image", url)}
              />
            </div>
          )}
        </div>

        {/* Mốc giải thưởng mở rộng (Thêm/Sửa/Xóa) */}
        <div className="pt-2 border-t border-slate-200">
          <ArrayListEditor
            label="Các mốc Bằng khen / Chặng đường Bổ sung"
            description="Thêm mới mốc sự kiện hoặc bằng khen hiển thị tiếp nối trên dòng thời gian."
            items={settings.about_timeline?.extraMilestones || []}
            onChange={(next) => updatePath("about_timeline", "extraMilestones", next)}
            onBeforeRemove={async (item) => {
              if (item.image && removeSettingImage) await removeSettingImage(item.image);
            }}
            createNewItem={() => ({
              id: `extra_${Date.now()}`,
              year: { vi: "2026", zh: "2026" },
              title: { vi: "Danh hiệu mới", zh: "新荣誉里程碑" },
              desc: { vi: "Mô tả cột mốc mới...", zh: "新里程碑说明..." },
              image: "",
              caption: { vi: "Danh hiệu · 2026", zh: "荣誉资质 · 2026" },
            })}
            getItemTitle={(m) => `${m.year?.vi} — ${m.title?.vi}`}
            addButtonLabel="Thêm mốc mới"
            renderItem={(item, _, updateItem) => (
              <div className="space-y-2.5">
                <BilingualInput
                  label="Năm / Nhãn mốc"
                  value={item.year}
                  onChange={(val) => updateItem({ ...item, year: val })}
                />
                <BilingualInput
                  label="Tiêu đề mốc"
                  value={item.title}
                  onChange={(val) => updateItem({ ...item, title: val })}
                />
                <BilingualTextarea
                  label="Mô tả"
                  value={item.desc}
                  onChange={(val) => updateItem({ ...item, desc: val })}
                  rows={2}
                />
                <ImagePickerField
                  label="Ảnh minh họa / Bằng khen (Cloudinary)"
                  value={item.image}
                  folder="settings"
                  onChange={(url) => updateItem({ ...item, image: url })}
                />
                <BilingualInput
                  label="Chú thích ảnh (Caption)"
                  value={item.caption}
                  onChange={(val) => updateItem({ ...item, caption: val })}
                />
              </div>
            )}
          />
        </div>
      </SectionAccordion>

      {/* 05. Cơ cấu tổ chức */}
      <SectionAccordion
        stepCode="05"
        title="Cơ cấu Tổ chức (#co-cau)"
        subtitle="Chỉnh 6 điểm trên bản đồ tổ chức & danh sách văn phòng liên kết"
        isOpen={openSection === "org"}
        onToggle={() => toggle("org")}
        previewAnchorId="co-cau"
        onResetSection={() => resetDraft?.("about_org")}
      >
        <BilingualInput
          label="Tiêu đề Cơ cấu tổ chức"
          value={settings.about_org?.title}
          onChange={(val) => updatePath("about_org", "title", val)}
        />
        <BilingualTextarea
          label="Phụ đề"
          value={settings.about_org?.subtitle}
          onChange={(val) => updatePath("about_org", "subtitle", val)}
          rows={2}
        />

        <div className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-3">
          <div>
            <label className="text-[11px] font-bold text-vanich-navy-deep block mb-1">
              Chọn điểm tổ chức cần sửa
            </label>
            <select
              value={selectedOrgNode}
              onChange={(e) => setSelectedOrgNode(e.target.value as AboutOrgKey)}
              className="w-full text-xs px-2.5 py-2 border border-slate-200 rounded bg-white font-semibold"
            >
              {ORG_NODE_KEYS.map((n) => (
                <option key={n.key} value={n.key}>
                  {n.label} ({n.key.toUpperCase()})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2 border-t border-slate-200 pt-2">
            <span className="text-[11px] font-bold text-slate-700 block">🇻🇳 Nội dung Tiếng Việt</span>
            <input
              type="text"
              value={orgViNode[0] || ""}
              onChange={(e) => {
                const next = [...orgViNode];
                next[0] = e.target.value;
                updatePath("about_org", `dataVi.${selectedOrgNode}`, next);
              }}
              placeholder="Nhãn nhóm"
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
            />
            <input
              type="text"
              value={orgViNode[1] || ""}
              onChange={(e) => {
                const next = [...orgViNode];
                next[1] = e.target.value;
                updatePath("about_org", `dataVi.${selectedOrgNode}`, next);
              }}
              placeholder="Tên điểm"
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-bold"
            />
            <textarea
              rows={2}
              value={orgViNode[2] || ""}
              onChange={(e) => {
                const next = [...orgViNode];
                next[2] = e.target.value;
                updatePath("about_org", `dataVi.${selectedOrgNode}`, next);
              }}
              placeholder="Mô tả"
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
            />
            <StringListEditor
              label="Gạch đầu dòng chi tiết (VI)"
              items={orgViNode[3] || []}
              onChange={(bullets) => {
                const next = [...orgViNode];
                next[3] = bullets;
                updatePath("about_org", `dataVi.${selectedOrgNode}`, next);
              }}
              addButtonLabel="Thêm dòng VI"
            />
          </div>

          <div className="space-y-2 border-t border-slate-200 pt-2">
            <span className="text-[11px] font-bold text-slate-700 block">🇨🇳 Nội dung Tiếng Trung</span>
            <input
              type="text"
              value={orgZhNode[0] || ""}
              onChange={(e) => {
                const next = [...orgZhNode];
                next[0] = e.target.value;
                updatePath("about_org", `dataZh.${selectedOrgNode}`, next);
              }}
              placeholder="Nhãn nhóm (ZH)"
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
            />
            <input
              type="text"
              value={orgZhNode[1] || ""}
              onChange={(e) => {
                const next = [...orgZhNode];
                next[1] = e.target.value;
                updatePath("about_org", `dataZh.${selectedOrgNode}`, next);
              }}
              placeholder="Tên điểm (ZH)"
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-bold font-hanzi"
            />
            <textarea
              rows={2}
              value={orgZhNode[2] || ""}
              onChange={(e) => {
                const next = [...orgZhNode];
                next[2] = e.target.value;
                updatePath("about_org", `dataZh.${selectedOrgNode}`, next);
              }}
              placeholder="Mô tả (ZH)"
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
            />
            <StringListEditor
              label="Gạch đầu dòng chi tiết (ZH)"
              items={orgZhNode[3] || []}
              onChange={(bullets) => {
                const next = [...orgZhNode];
                next[3] = bullets;
                updatePath("about_org", `dataZh.${selectedOrgNode}`, next);
              }}
              isHanzi
              addButtonLabel="Thêm dòng ZH"
            />
          </div>
        </div>

        <ArrayListEditor
          label="Văn phòng Liên kết"
          items={settings.about_org?.partnerOffices || []}
          onChange={(next) => updatePath("about_org", "partnerOffices", next)}
          createNewItem={() => ({ vi: "Thành phố mới", zh: "新城市" })}
          getItemTitle={(o) => `${o.vi} (${o.zh})`}
          addButtonLabel="Thêm văn phòng"
          renderItem={(office, _, updateOffice) => (
            <BilingualInput
              label="Tên địa điểm"
              value={office}
              onChange={updateOffice}
            />
          )}
        />
      </SectionAccordion>

      {/* 06. Quy trình làm việc */}
      <SectionAccordion
        stepCode="06"
        title="Quy trình Làm việc (#cach-lam)"
        subtitle="Thêm, sửa, xóa các bước quy trình thực hiện dự án"
        isOpen={openSection === "workflow"}
        onToggle={() => toggle("workflow")}
        previewAnchorId="cach-lam"
        onResetSection={() => resetDraft?.("about_workflow")}
      >
        <BilingualInput
          label="Tiêu đề Quy trình"
          value={settings.about_workflow?.title}
          onChange={(val) => updatePath("about_workflow", "title", val)}
        />
        <BilingualTextarea
          label="Phụ đề"
          value={settings.about_workflow?.subtitle}
          onChange={(val) => updatePath("about_workflow", "subtitle", val)}
          rows={2}
        />

        <ArrayListEditor
          label="Các bước Quy trình"
          items={settings.about_workflow?.steps || []}
          onChange={(next) => updatePath("about_workflow", "steps", next)}
          createNewItem={() => ({
            num: String((settings.about_workflow?.steps?.length || 0) + 1).padStart(2, "0"),
            hanzi: "行",
            title: { vi: "Bước mới", zh: "新步骤" },
            desc: { vi: "Mô tả bước...", zh: "步骤说明..." },
          })}
          getItemTitle={(s) => `${s.num}. [${s.hanzi}] ${s.title?.vi}`}
          addButtonLabel="Thêm bước"
          renderItem={(step, _, updateStep) => (
            <div className="space-y-2">
              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Số</label>
                  <input
                    type="text"
                    value={step.num}
                    onChange={(e) => updateStep({ ...step, num: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Chữ Hán</label>
                  <input
                    type="text"
                    value={step.hanzi}
                    onChange={(e) => updateStep({ ...step, hanzi: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi text-center"
                  />
                </div>
                <div className="col-span-2">
                  <BilingualInput
                    label="Tiêu đề bước"
                    value={step.title}
                    onChange={(val) => updateStep({ ...step, title: val })}
                  />
                </div>
              </div>
              <BilingualTextarea
                label="Mô tả bước"
                value={step.desc}
                onChange={(val) => updateStep({ ...step, desc: val })}
                rows={2}
              />
            </div>
          )}
        />
      </SectionAccordion>

      {/* 07. Nguyên tắc hành nghề */}
      <SectionAccordion
        stepCode="07"
        title="Nguyên tắc Hành nghề (#nguyen-tac)"
        subtitle="Thêm, sửa, xóa các nguyên tắc vàng"
        isOpen={openSection === "principles"}
        onToggle={() => toggle("principles")}
        previewAnchorId="nguyen-tac"
        onResetSection={() => resetDraft?.("about_principles")}
      >
        <BilingualInput
          label="Tiêu đề Nguyên tắc"
          value={settings.about_principles?.title}
          onChange={(val) => updatePath("about_principles", "title", val)}
        />
        <BilingualTextarea
          label="Phụ đề"
          value={settings.about_principles?.subtitle}
          onChange={(val) => updatePath("about_principles", "subtitle", val)}
          rows={2}
        />

        <ArrayListEditor
          label="Danh sách Nguyên tắc"
          items={settings.about_principles?.items || []}
          onChange={(next) => updatePath("about_principles", "items", next)}
          createNewItem={() => ({
            hz: "德",
            tagVi: `Điều ${(settings.about_principles?.items?.length || 0) + 1}`,
            tagZh: "新准则",
            vi: "Nguyên tắc mới",
            zh: "新执业原则",
            descVi: "Mô tả nguyên tắc...",
            descZh: "原则详细说明...",
          })}
          getItemTitle={(p) => `[${p.hz}] ${p.tagVi}: ${p.vi}`}
          addButtonLabel="Thêm nguyên tắc"
          renderItem={(item, _, updateItem) => (
            <div className="space-y-2">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Chữ Hán</label>
                  <input
                    type="text"
                    value={item.hz}
                    onChange={(e) => updateItem({ ...item, hz: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi text-center"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Nhãn (VI)</label>
                  <input
                    type="text"
                    value={item.tagVi}
                    onChange={(e) => updateItem({ ...item, tagVi: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Nhãn (ZH)</label>
                  <input
                    type="text"
                    value={item.tagZh}
                    onChange={(e) => updateItem({ ...item, tagZh: e.target.value })}
                    className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={item.vi}
                  onChange={(e) => updateItem({ ...item, vi: e.target.value })}
                  placeholder="Tiêu đề VI"
                  className="text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                />
                <input
                  type="text"
                  value={item.zh}
                  onChange={(e) => updateItem({ ...item, zh: e.target.value })}
                  placeholder="Tiêu đề ZH"
                  className="text-xs px-2 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
                />
              </div>
              <textarea
                rows={2}
                value={item.descVi}
                onChange={(e) => updateItem({ ...item, descVi: e.target.value })}
                placeholder="Mô tả VI"
                className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
              <textarea
                rows={2}
                value={item.descZh}
                onChange={(e) => updateItem({ ...item, descZh: e.target.value })}
                placeholder="Mô tả ZH"
                className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-hanzi"
              />
            </div>
          )}
        />
      </SectionAccordion>

      {/* 08. Hình ảnh hoạt động */}
      <SectionAccordion
        stepCode="08"
        title="Thư viện Hình ảnh Hoạt động (#hinh-anh)"
        subtitle="Thêm, sửa, xóa ảnh hoạt động văn phòng (Cloudinary)"
        isOpen={openSection === "gallery"}
        onToggle={() => toggle("gallery")}
        previewAnchorId="hinh-anh"
        onResetSection={() => resetDraft?.("about_gallery")}
      >
        <BilingualInput
          label="Tiêu đề Thư viện Hình ảnh"
          value={settings.about_gallery?.title}
          onChange={(val) => updatePath("about_gallery", "title", val)}
        />
        <BilingualTextarea
          label="Phụ đề"
          value={settings.about_gallery?.subtitle}
          onChange={(val) => updatePath("about_gallery", "subtitle", val)}
          rows={2}
        />

        <ArrayListEditor
          label="Ảnh hoạt động"
          items={settings.about_gallery?.items || []}
          onChange={(next) => updatePath("about_gallery", "items", next)}
          onBeforeRemove={async (item) => {
            if (item.src && removeSettingImage) await removeSettingImage(item.src);
          }}
          createNewItem={() => ({
            className: "gb",
            src: "",
            alt: { vi: "Hoạt động mới", zh: "新活动" },
            modalCaption: { vi: "Hoạt động mới", zh: "新活动" },
            caption: { vi: "Hoạt động mới", zh: "新活动" },
          })}
          getItemTitle={(item) => item.caption?.vi || "Ảnh hoạt động"}
          addButtonLabel="Thêm ảnh"
          renderItem={(item, idx, updateItem) => (
            <div className="space-y-2.5">
              <ImagePickerField
                label="Ảnh (Cloudinary)"
                value={item.src || ""}
                defaultValue={DEFAULT_SITE_SETTINGS.about_gallery.items[idx]?.src}
                folder="settings"
                onChange={(url) => updateItem({ ...item, src: url })}
              />
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Kiểu khung lưới (Grid Class)</label>
                <select
                  value={item.className || "gb"}
                  onChange={(e) => updateItem({ ...item, className: e.target.value })}
                  className="mt-1 w-full text-xs px-2 py-1.5 border border-slate-200 rounded bg-white"
                >
                  <option value="ga">Ô lớn nổi bật (ga)</option>
                  <option value="gb">Ô vừa (gb)</option>
                  <option value="gcw">Ô ngang toàn chiều rộng (gcw)</option>
                </select>
              </div>
              <BilingualInput
                label="Chú thích ảnh"
                value={item.caption}
                onChange={(val) =>
                  updateItem({ ...item, caption: val, alt: val, modalCaption: val })
                }
              />
            </div>
          )}
        />
      </SectionAccordion>

      {/* 09. Câu hỏi thường gặp (FAQs) */}
      <SectionAccordion
        stepCode="09"
        title="Hỏi đáp về Văn phòng (#hoi-dap)"
        subtitle="Thêm, sửa, xóa câu hỏi thường gặp trang Giới thiệu"
        isOpen={openSection === "faqs"}
        onToggle={() => toggle("faqs")}
        previewAnchorId="hoi-dap"
        onResetSection={() => resetDraft?.("about_faqs")}
      >
        <BilingualInput
          label="Tiêu đề Hỏi đáp"
          value={settings.about_faqs?.title}
          onChange={(val) => updatePath("about_faqs", "title", val)}
        />
        <BilingualTextarea
          label="Phụ đề"
          value={settings.about_faqs?.subtitle}
          onChange={(val) => updatePath("about_faqs", "subtitle", val)}
          rows={2}
        />

        <ArrayListEditor
          label="Câu hỏi Tiếng Việt"
          items={settings.about_faqs?.listVi || []}
          onChange={(next) => updatePath("about_faqs", "listVi", next)}
          createNewItem={() => ({ q: "Câu hỏi mới?", a: "Câu trả lời chi tiết..." })}
          getItemTitle={(f) => f.q}
          addButtonLabel="Thêm FAQ (VI)"
          renderItem={(faq, _, updateFaq) => (
            <div className="space-y-2">
              <input
                type="text"
                value={faq.q}
                onChange={(e) => updateFaq({ ...faq, q: e.target.value })}
                placeholder="Câu hỏi"
                className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-semibold"
              />
              <textarea
                rows={3}
                value={faq.a}
                onChange={(e) => updateFaq({ ...faq, a: e.target.value })}
                placeholder="Câu trả lời"
                className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
          )}
        />

        <ArrayListEditor
          label="Câu hỏi Tiếng Trung (ZH)"
          items={settings.about_faqs?.listZh || []}
          onChange={(next) => updatePath("about_faqs", "listZh", next)}
          createNewItem={() => ({ q: "新问题？", a: "详细解答..." })}
          getItemTitle={(f) => f.q}
          addButtonLabel="Thêm FAQ (ZH)"
          renderItem={(faq, _, updateFaq) => (
            <div className="space-y-2 font-hanzi">
              <input
                type="text"
                value={faq.q}
                onChange={(e) => updateFaq({ ...faq, q: e.target.value })}
                placeholder="问题"
                className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-semibold"
              />
              <textarea
                rows={3}
                value={faq.a}
                onChange={(e) => updateFaq({ ...faq, a: e.target.value })}
                placeholder="解答"
                className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
          )}
        />
      </SectionAccordion>

      {/* 10. CTA Band Cuối trang */}
      <SectionAccordion
        stepCode="10"
        title="Dải Kêu gọi Hành động Cuối trang (#lienhe-cta)"
        subtitle="Tiêu đề, mô tả & nút Gọi điện / Gửi Email"
        isOpen={openSection === "cta"}
        onToggle={() => toggle("cta")}
        previewAnchorId="lienhe-cta"
        onResetSection={() => resetDraft?.("about_cta")}
      >
        <BilingualTextarea
          label="Phụ đề CTA"
          value={settings.about_cta?.subtitle}
          onChange={(val) => updatePath("about_cta", "subtitle", val)}
          rows={2}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-2 p-2.5 bg-slate-50 border border-slate-200 rounded">
            <BilingualInput
              label="Nhãn nút Gọi điện"
              value={settings.about_cta?.phoneButton?.label}
              onChange={(val) => updatePath("about_cta", "phoneButton.label", val)}
            />
            <input
              type="text"
              value={settings.about_cta?.phoneButton?.href || ""}
              onChange={(e) => updatePath("about_cta", "phoneButton.href", e.target.value)}
              placeholder="tel:..."
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-mono"
            />
          </div>

          <div className="space-y-2 p-2.5 bg-slate-50 border border-slate-200 rounded">
            <BilingualInput
              label="Nhãn nút Gửi Email"
              value={settings.about_cta?.emailButton?.label}
              onChange={(val) => updatePath("about_cta", "emailButton.label", val)}
            />
            <input
              type="text"
              value={settings.about_cta?.emailButton?.href || ""}
              onChange={(e) => updatePath("about_cta", "emailButton.href", e.target.value)}
              placeholder="mailto:..."
              className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-mono"
            />
          </div>
        </div>
      </SectionAccordion>
    </div>
  );
}
