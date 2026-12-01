"use client";

import React, { useState } from "react";
import { useSiteSettingsContext } from "../../context/SiteSettingsContext";
import { DEFAULT_SITE_SETTINGS, SiteSettingKey } from "../../types/site-settings.types";
import type { FooterLinkItem } from "@/constants";
import { BilingualInput } from "../form/BilingualInput";
import { BilingualTextarea } from "../form/BilingualTextarea";
import { ImagePickerField } from "../form/ImagePickerField";
import { SectionAccordion } from "../form/SectionAccordion";
import { ArrayListEditor } from "../form/ArrayListEditor";

export function SiteCoreTab() {
  const { settings, updateDraft, updateMultipleDraft, resetDraft, removeSettingImage } =
    useSiteSettingsContext();
  const [openSection, setOpenSection] = useState<string>("brand");

  const siteInfo = settings.site_info;
  const footerLinks = settings.layout_footer;
  const floatingContact = settings.layout_floating_contact;

  const toggle = (id: string) => setOpenSection((p) => (p === id ? "" : id));

  const updatePath = (key: SiteSettingKey, path: string, val: any) => {
    if (!updateDraft) return;
    const parts = path.split(".");
    const copy: any = JSON.parse(JSON.stringify(settings[key]));
    let cur = copy;
    for (let i = 0; i < parts.length - 1; i++) {
      if (!cur[parts[i]]) cur[parts[i]] = {};
      cur = cur[parts[i]];
    }
    cur[parts[parts.length - 1]] = val;
    updateDraft(key, copy);
  };

  /**
   * Đồng bộ ảnh dùng chung từ site_info.images.* sang các section Home/About đang trỏ cùng ảnh đó
   */
  const updateSharedImage = (
    field: "logoFull" | "officeMain" | "teamGroup" | "networkExchange" | "contactPoster" | "qrMain" | "qrLingChen",
    newUrl: string,
  ) => {
    if (!updateMultipleDraft) {
      updatePath("site_info", `images.${field}`, newUrl);
      return;
    }

    const oldUrl = siteInfo?.images?.[field];
    const nextSiteInfo = JSON.parse(JSON.stringify(siteInfo));
    nextSiteInfo.images[field] = newUrl;

    const patch: Partial<typeof settings> = {
      site_info: nextSiteInfo,
    };

    if (field === "officeMain") {
      if (settings.home_hero?.image === oldUrl) {
        patch.home_hero = { ...settings.home_hero, image: newUrl };
      }
      if (settings.about_hero?.collage?.primaryImage?.src === oldUrl) {
        const nextAboutHero = JSON.parse(JSON.stringify(settings.about_hero));
        nextAboutHero.collage.primaryImage.src = newUrl;
        patch.about_hero = nextAboutHero;
      }
      if (settings.about_timeline?.milestones?.hanoi?.image === oldUrl) {
        const nextTimeline = JSON.parse(JSON.stringify(settings.about_timeline));
        nextTimeline.milestones.hanoi.image = newUrl;
        patch.about_timeline = nextTimeline;
      }
      if (settings.about_gallery?.items?.[0]?.src === oldUrl) {
        const nextGallery = JSON.parse(JSON.stringify(settings.about_gallery));
        nextGallery.items[0].src = newUrl;
        patch.about_gallery = nextGallery;
      }
    } else if (field === "teamGroup") {
      if (settings.home_honors?.groupPhoto?.src === oldUrl) {
        const nextHonors = JSON.parse(JSON.stringify(settings.home_honors));
        nextHonors.groupPhoto.src = newUrl;
        patch.home_honors = nextHonors;
      }
      if (settings.about_hero?.collage?.secondaryImage?.src === oldUrl) {
        const nextAboutHero = JSON.parse(JSON.stringify(settings.about_hero));
        nextAboutHero.collage.secondaryImage.src = newUrl;
        patch.about_hero = nextAboutHero;
      }
      if (settings.about_gallery?.items?.[2]?.src === oldUrl) {
        const nextGallery = JSON.parse(JSON.stringify(settings.about_gallery));
        nextGallery.items[2].src = newUrl;
        patch.about_gallery = nextGallery;
      }
    } else if (field === "networkExchange") {
      if (settings.home_network?.banner?.image === oldUrl) {
        const nextNet = JSON.parse(JSON.stringify(settings.home_network));
        nextNet.banner.image = newUrl;
        patch.home_network = nextNet;
      }
      if (settings.about_mission?.bgImage === oldUrl) {
        patch.about_mission = { ...settings.about_mission, bgImage: newUrl };
      }
      if (settings.about_gallery?.items?.[1]?.src === oldUrl) {
        const nextGallery = JSON.parse(JSON.stringify(settings.about_gallery));
        nextGallery.items[1].src = newUrl;
        patch.about_gallery = nextGallery;
      }
    } else if (field === "logoFull") {
      if (settings.about_name_meaning?.logoCard?.src === oldUrl) {
        const nextMeaning = JSON.parse(JSON.stringify(settings.about_name_meaning));
        nextMeaning.logoCard.src = newUrl;
        patch.about_name_meaning = nextMeaning;
      }
    } else if (field === "contactPoster") {
      if (settings.home_contact?.poster?.src === oldUrl) {
        const nextContact = JSON.parse(JSON.stringify(settings.home_contact));
        nextContact.poster.src = newUrl;
        patch.home_contact = nextContact;
      }
    } else if (field === "qrMain") {
      if (settings.home_contact?.qrCodes?.[0]?.src === oldUrl) {
        const nextContact = JSON.parse(JSON.stringify(settings.home_contact));
        nextContact.qrCodes[0].src = newUrl;
        patch.home_contact = nextContact;
      }
    } else if (field === "qrLingChen") {
      if (settings.home_contact?.qrCodes?.[1]?.src === oldUrl) {
        const nextContact = JSON.parse(JSON.stringify(settings.home_contact));
        nextContact.qrCodes[1].src = newUrl;
        patch.home_contact = nextContact;
      }
    }

    updateMultipleDraft(patch);
  };

  return (
    <div className="space-y-3">
      {/* 1. Thương hiệu */}
      <SectionAccordion
        stepCode="01"
        title="Thương hiệu & Bản quyền (Brand Identity)"
        subtitle="Tên văn phòng, khẩu hiệu, con dấu & năm thành lập"
        isOpen={openSection === "brand"}
        onToggle={() => toggle("brand")}
        previewAnchorId="top"
        onResetSection={() =>
          updatePath("site_info", "brand", DEFAULT_SITE_SETTINGS.site_info.brand)
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <BilingualInput
            label="Tên rút gọn thương hiệu"
            value={siteInfo?.brand?.shortName}
            onChange={(val) => updatePath("site_info", "brand.shortName", val)}
          />
          <BilingualInput
            label="Tên phụ thương hiệu"
            value={siteInfo?.brand?.subName}
            onChange={(val) => updatePath("site_info", "brand.subName", val)}
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-vanich-navy-deep">
            Tên phụ Header khi chọn Tiếng Trung (ZH)
          </label>
          <input
            type="text"
            value={siteInfo?.brand?.subNameHeaderZh || ""}
            onChange={(e) => updatePath("site_info", "brand.subNameHeaderZh", e.target.value)}
            className="mt-1 w-full text-xs px-3 py-2 border border-slate-200 rounded-md bg-white"
          />
        </div>

        <BilingualInput
          label="Tên đầy đủ pháp nhân"
          value={siteInfo?.brand?.fullName}
          onChange={(val) => updatePath("site_info", "brand.fullName", val)}
        />

        <BilingualInput
          label="Khẩu hiệu / Slogan"
          value={siteInfo?.brand?.slogan}
          onChange={(val) => updatePath("site_info", "brand.slogan", val)}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Năm thành lập</label>
            <input
              type="number"
              value={siteInfo?.brand?.foundedYear || 1996}
              onChange={(e) => updatePath("site_info", "brand.foundedYear", Number(e.target.value))}
              className="mt-1 w-full text-xs px-3 py-2 border border-slate-200 rounded-md bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Ký tự con dấu</label>
            <input
              type="text"
              value={siteInfo?.brand?.sealChar || "W"}
              onChange={(e) => updatePath("site_info", "brand.sealChar", e.target.value)}
              className="mt-1 w-full text-xs px-3 py-2 border border-slate-200 rounded-md bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Tên trụ sở chính (ZH)</label>
            <input
              type="text"
              value={siteInfo?.brand?.parentFirmZh || ""}
              onChange={(e) => updatePath("site_info", "brand.parentFirmZh", e.target.value)}
              className="mt-1 w-full text-xs px-3 py-2 border border-slate-200 rounded-md bg-white font-hanzi"
            />
          </div>
        </div>

        <BilingualInput
          label="Hậu tố bản quyền (Copyright Suffix)"
          value={siteInfo?.brand?.copyrightSuffix}
          onChange={(val) => updatePath("site_info", "brand.copyrightSuffix", val)}
        />
      </SectionAccordion>

      {/* 2. Pháp lý */}
      <SectionAccordion
        stepCode="02"
        title="Giấy phép & Giới thiệu Pháp nhân (Legal)"
        subtitle="Giấy phép Bộ Tư pháp, MST & đoạn giới thiệu chân trang"
        isOpen={openSection === "legal"}
        onToggle={() => toggle("legal")}
        previewAnchorId="site-footer"
        onResetSection={() =>
          updatePath("site_info", "legal", DEFAULT_SITE_SETTINGS.site_info.legal)
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Số giấy phép hoạt động</label>
            <input
              type="text"
              value={siteInfo?.legal?.licenseNumber || ""}
              onChange={(e) => updatePath("site_info", "legal.licenseNumber", e.target.value)}
              className="mt-1 w-full text-xs px-3 py-2 border border-slate-200 rounded-md bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Mã số thuế (MST)</label>
            <input
              type="text"
              value={siteInfo?.legal?.taxCode || ""}
              onChange={(e) => updatePath("site_info", "legal.taxCode", e.target.value)}
              className="mt-1 w-full text-xs px-3 py-2 border border-slate-200 rounded-md bg-white"
            />
          </div>
        </div>

        <BilingualInput
          label="Chuỗi thông tin giấy phép hiển thị"
          value={siteInfo?.legal?.licenseText}
          onChange={(val) => updatePath("site_info", "legal.licenseText", val)}
        />

        <BilingualTextarea
          label="Đoạn giới thiệu pháp nhân chân trang (Footer Intro)"
          value={siteInfo?.legal?.footerIntro}
          onChange={(val) => updatePath("site_info", "legal.footerIntro", val)}
          rows={3}
        />
      </SectionAccordion>

      {/* 3. Kênh liên hệ & Hotline */}
      <SectionAccordion
        stepCode="03"
        title="Kênh liên hệ, Hotline & Giám đốc Chi nhánh"
        subtitle="Hotline, Zalo, Email, Địa chỉ Hà Nội & thông tin Ling Chen"
        isOpen={openSection === "contact"}
        onToggle={() => toggle("contact")}
        previewAnchorId="site-footer"
        onResetSection={() =>
          updatePath("site_info", "contact", DEFAULT_SITE_SETTINGS.site_info.contact)
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Hotline khẩn cấp 24/7</label>
            <input
              type="text"
              value={siteInfo?.contact?.urgentHotline?.display || ""}
              onChange={(e) => {
                const nextSiteInfo = JSON.parse(JSON.stringify(siteInfo));
                nextSiteInfo.contact.urgentHotline = {
                  display: e.target.value,
                  href: `tel:${e.target.value.replace(/\s+/g, "")}`,
                };
                updateDraft?.("site_info", nextSiteInfo);
              }}
              className="mt-1 w-full text-xs px-3 py-2 border border-slate-200 rounded-md bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Email liên hệ chung</label>
            <input
              type="email"
              value={siteInfo?.contact?.email || ""}
              onChange={(e) => {
                const val = e.target.value;
                const nextSiteInfo = JSON.parse(JSON.stringify(siteInfo));
                nextSiteInfo.contact.email = val;
                const nextHomeContact = JSON.parse(JSON.stringify(settings.home_contact));
                nextHomeContact.email = val;
                if (updateMultipleDraft) {
                  updateMultipleDraft({ site_info: nextSiteInfo, home_contact: nextHomeContact });
                } else {
                  updateDraft?.("site_info", nextSiteInfo);
                }
              }}
              className="mt-1 w-full text-xs px-3 py-2 border border-slate-200 rounded-md bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Đường dẫn Zalo</label>
            <input
              type="text"
              value={siteInfo?.contact?.zaloUrl || ""}
              onChange={(e) => updatePath("site_info", "contact.zaloUrl", e.target.value)}
              className="mt-1 w-full text-xs px-3 py-2 border border-slate-200 rounded-md bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-vanich-navy-deep">Tên Fanpage</label>
            <input
              type="text"
              value={siteInfo?.contact?.fanpage || ""}
              onChange={(e) => {
                const val = e.target.value;
                const nextSiteInfo = JSON.parse(JSON.stringify(siteInfo));
                nextSiteInfo.contact.fanpage = val;
                const nextHomeContact = JSON.parse(JSON.stringify(settings.home_contact));
                nextHomeContact.fanpage = `Fanpage: ${val}`;
                if (updateMultipleDraft) {
                  updateMultipleDraft({ site_info: nextSiteInfo, home_contact: nextHomeContact });
                } else {
                  updateDraft?.("site_info", nextSiteInfo);
                }
              }}
              className="mt-1 w-full text-xs px-3 py-2 border border-slate-200 rounded-md bg-white"
            />
          </div>
        </div>

        <BilingualInput
          label="Địa chỉ văn phòng Hà Nội"
          value={siteInfo?.contact?.addressHanoi}
          onChange={(val) => {
            const nextSiteInfo = JSON.parse(JSON.stringify(siteInfo));
            nextSiteInfo.contact.addressHanoi = val;
            const nextHomeContact = JSON.parse(JSON.stringify(settings.home_contact));
            nextHomeContact.hanoiAddressVi = val.vi;
            nextHomeContact.hanoiAddressZh = val.zh;
            if (updateMultipleDraft) {
              updateMultipleDraft({ site_info: nextSiteInfo, home_contact: nextHomeContact });
            } else {
              updateDraft?.("site_info", nextSiteInfo);
            }
          }}
        />

        <ArrayListEditor
          label="Danh sách Hotline Hà Nội"
          items={siteInfo?.contact?.hanoiHotlines || []}
          onChange={(next) => {
            const nextSiteInfo = JSON.parse(JSON.stringify(siteInfo));
            nextSiteInfo.contact.hanoiHotlines = next;
            const nextHomeContact = JSON.parse(JSON.stringify(settings.home_contact));
            nextHomeContact.phones = next.map((p: any) => p.label);
            if (updateMultipleDraft) {
              updateMultipleDraft({ site_info: nextSiteInfo, home_contact: nextHomeContact });
            } else {
              updateDraft?.("site_info", nextSiteInfo);
            }
          }}
          createNewItem={() => ({ label: "033 8875783", href: "tel:0338875783" })}
          getItemTitle={(item) => item.label || "Số điện thoại"}
          addButtonLabel="Thêm số Hotline"
          minItems={1}
          renderItem={(item, _, updateItem) => (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Số hiển thị</label>
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) =>
                    updateItem({
                      label: e.target.value,
                      href: `tel:${e.target.value.replace(/\s+/g, "")}`,
                    })
                  }
                  className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Đường dẫn (tel:...)</label>
                <input
                  type="text"
                  value={item.href}
                  onChange={(e) => updateItem({ ...item, href: e.target.value })}
                  className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-mono"
                />
              </div>
            </div>
          )}
        />

        <div className="pt-3 border-t border-slate-200 space-y-3">
          <h4 className="text-xs font-bold text-vanich-navy-deep">
            Trưởng chi nhánh Hà Nội (Branch Director)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <BilingualInput
              label="Họ tên giám đốc"
              value={siteInfo?.contact?.branchDirector?.name}
              onChange={(val) => updatePath("site_info", "contact.branchDirector.name", val)}
            />
            <BilingualInput
              label="Chức danh"
              value={siteInfo?.contact?.branchDirector?.role}
              onChange={(val) => updatePath("site_info", "contact.branchDirector.role", val)}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-semibold text-vanich-navy-deep">SĐT</label>
              <input
                type="text"
                value={siteInfo?.contact?.branchDirector?.phone || ""}
                onChange={(e) => {
                  const val = e.target.value;
                  const nextSiteInfo = JSON.parse(JSON.stringify(siteInfo));
                  nextSiteInfo.contact.branchDirector.phone = val;
                  nextSiteInfo.contact.branchDirector.phoneHref = `tel:${val.replace(/\s+/g, "")}`;
                  const nextHomeContact = JSON.parse(JSON.stringify(settings.home_contact));
                  nextHomeContact.director.phone = val;
                  if (updateMultipleDraft) {
                    updateMultipleDraft({ site_info: nextSiteInfo, home_contact: nextHomeContact });
                  } else {
                    updateDraft?.("site_info", nextSiteInfo);
                  }
                }}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-vanich-navy-deep">WeChat ID</label>
              <input
                type="text"
                value={siteInfo?.contact?.branchDirector?.wechat || ""}
                onChange={(e) => {
                  const val = e.target.value;
                  const nextSiteInfo = JSON.parse(JSON.stringify(siteInfo));
                  nextSiteInfo.contact.branchDirector.wechat = val;
                  const nextHomeContact = JSON.parse(JSON.stringify(settings.home_contact));
                  nextHomeContact.director.wechatLine = `WeChat ID ${val}`;
                  if (updateMultipleDraft) {
                    updateMultipleDraft({ site_info: nextSiteInfo, home_contact: nextHomeContact });
                  } else {
                    updateDraft?.("site_info", nextSiteInfo);
                  }
                }}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-vanich-navy-deep">Email</label>
              <input
                type="email"
                value={siteInfo?.contact?.branchDirector?.email || ""}
                onChange={(e) => {
                  const val = e.target.value;
                  const nextSiteInfo = JSON.parse(JSON.stringify(siteInfo));
                  nextSiteInfo.contact.branchDirector.email = val;
                  const nextHomeContact = JSON.parse(JSON.stringify(settings.home_contact));
                  nextHomeContact.director.email = val;
                  if (updateMultipleDraft) {
                    updateMultipleDraft({ site_info: nextSiteInfo, home_contact: nextHomeContact });
                  } else {
                    updateDraft?.("site_info", nextSiteInfo);
                  }
                }}
                className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white"
              />
            </div>
          </div>

          <ImagePickerField
            label="Mã QR WeChat giám đốc Ling Chen"
            value={siteInfo?.contact?.branchDirector?.wechatQr || ""}
            defaultValue={DEFAULT_SITE_SETTINGS.site_info.contact.branchDirector.wechatQr}
            folder="settings"
            onChange={(url) =>
              updatePath("site_info", "contact.branchDirector.wechatQr", url)
            }
          />
        </div>
      </SectionAccordion>

      {/* 4. Bộ ảnh nhận diện thương hiệu */}
      <SectionAccordion
        stepCode="04"
        title="Thư viện Ảnh Nhận diện Toàn Site (Cloudinary)"
        subtitle="Logo, ảnh văn phòng, ảnh tập thể, poster & mã QR (tự động đồng bộ Preview)"
        isOpen={openSection === "images"}
        onToggle={() => toggle("images")}
        previewAnchorId="top"
        onResetSection={async () => {
          const curImgs = Object.values(siteInfo?.images || {});
          for (const url of curImgs) {
            if (url && removeSettingImage) await removeSettingImage(url);
          }
          updatePath("site_info", "images", DEFAULT_SITE_SETTINGS.site_info.images);
        }}
      >
        <ImagePickerField
          label="Logo Vạn Ích đầy đủ (Logo Full)"
          value={siteInfo?.images?.logoFull || ""}
          defaultValue={DEFAULT_SITE_SETTINGS.site_info.images.logoFull}
          folder="settings"
          onChange={(url) => updateSharedImage("logoFull", url)}
        />
        <ImagePickerField
          label="Ảnh văn phòng chính (Office Main)"
          value={siteInfo?.images?.officeMain || ""}
          defaultValue={DEFAULT_SITE_SETTINGS.site_info.images.officeMain}
          folder="settings"
          onChange={(url) => updateSharedImage("officeMain", url)}
        />
        <ImagePickerField
          label="Ảnh tập thể cán bộ (Team Group)"
          value={siteInfo?.images?.teamGroup || ""}
          defaultValue={DEFAULT_SITE_SETTINGS.site_info.images.teamGroup}
          folder="settings"
          onChange={(url) => updateSharedImage("teamGroup", url)}
        />
        <ImagePickerField
          label="Ảnh giao lưu mạng lưới (Network Exchange)"
          value={siteInfo?.images?.networkExchange || ""}
          defaultValue={DEFAULT_SITE_SETTINGS.site_info.images.networkExchange}
          folder="settings"
          onChange={(url) => updateSharedImage("networkExchange", url)}
        />
        <ImagePickerField
          label="Poster khối Liên hệ (Contact Poster)"
          value={siteInfo?.images?.contactPoster || ""}
          defaultValue={DEFAULT_SITE_SETTINGS.site_info.images.contactPoster}
          folder="settings"
          onChange={(url) => updateSharedImage("contactPoster", url)}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <ImagePickerField
            label="QR WeChat Trụ sở chính"
            value={siteInfo?.images?.qrMain || ""}
            defaultValue={DEFAULT_SITE_SETTINGS.site_info.images.qrMain}
            folder="settings"
            onChange={(url) => updateSharedImage("qrMain", url)}
          />
          <ImagePickerField
            label="QR WeChat Luật sư Ling Chen"
            value={siteInfo?.images?.qrLingChen || ""}
            defaultValue={DEFAULT_SITE_SETTINGS.site_info.images.qrLingChen}
            folder="settings"
            onChange={(url) => updateSharedImage("qrLingChen", url)}
          />
        </div>
      </SectionAccordion>

      {/* 5. Chân trang (Footer Links) */}
      <SectionAccordion
        stepCode="05"
        title="Liên kết Chân trang (Footer Links)"
        subtitle="Tiêu đề 3 cột & danh sách đường dẫn ở cuối trang"
        isOpen={openSection === "footer"}
        onToggle={() => toggle("footer")}
        previewAnchorId="site-footer"
        onResetSection={() => resetDraft?.("layout_footer")}
      >
        <BilingualInput
          label="Tiêu đề cột 2 (Dịch vụ trọng tâm)"
          value={footerLinks?.servicesColumnTitle}
          onChange={(val) => updatePath("layout_footer", "servicesColumnTitle", val)}
        />

        <ArrayListEditor
          label="Liên kết cột Dịch vụ trọng tâm"
          items={footerLinks?.servicesLinks || []}
          onChange={(next) => updatePath("layout_footer", "servicesLinks", next)}
          createNewItem={() => ({
            label: { vi: "Dịch vụ mới", zh: "新业务" },
            hrefSuffix: "/legal-services",
          })}
          getItemTitle={(item) => item.label?.vi || "Liên kết"}
          addButtonLabel="Thêm liên kết"
          renderItem={(item, _, updateItem) => (
            <div className="space-y-2">
              <BilingualInput
                label="Nhãn hiển thị"
                value={item.label}
                onChange={(val) => updateItem({ ...item, label: val })}
              />
              <div>
                <label className="text-[11px] font-semibold text-slate-600">Đường dẫn (hrefSuffix)</label>
                <input
                  type="text"
                  value={item.hrefSuffix || ""}
                  onChange={(e) => updateItem({ ...item, hrefSuffix: e.target.value })}
                  className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-mono"
                />
              </div>
            </div>
          )}
        />

        <div className="pt-3 border-t border-slate-200 space-y-3">
          <BilingualInput
            label="Tiêu đề cột 3 (Khám phá)"
            value={footerLinks?.exploreColumnTitle}
            onChange={(val) => updatePath("layout_footer", "exploreColumnTitle", val)}
          />

          <ArrayListEditor<FooterLinkItem>
            label="Liên kết cột Khám phá"
            items={footerLinks?.exploreLinks || []}
            onChange={(next) => updatePath("layout_footer", "exploreLinks", next)}
            createNewItem={() => ({
              label: { vi: "Liên kết mới", zh: "新链接" },
              hrefSuffix: "/about",
              anchorId: "",
            })}
            getItemTitle={(item) => item.label?.vi || "Liên kết"}
            addButtonLabel="Thêm liên kết"
            renderItem={(item, _, updateItem) => (
              <div className="space-y-2">
                <BilingualInput
                  label="Nhãn hiển thị"
                  value={item.label}
                  onChange={(val) => updateItem({ ...item, label: val })}
                />
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600">Đường dẫn</label>
                    <input
                      type="text"
                      value={item.hrefSuffix || ""}
                      onChange={(e) => updateItem({ ...item, hrefSuffix: e.target.value })}
                      className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600">Anchor ID (tùy chọn)</label>
                    <input
                      type="text"
                      value={item.anchorId || ""}
                      onChange={(e) =>
                        updateItem({ ...item, anchorId: e.target.value || undefined })
                      }
                      placeholder="vd: uuthe"
                      className="mt-1 w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded bg-white font-mono"
                    />
                  </div>
                </div>
              </div>
            )}
          />
        </div>

        <BilingualInput
          label="Tiêu đề cột 4 (Trụ sở & Liên hệ)"
          value={footerLinks?.officesColumnTitle}
          onChange={(val) => updatePath("layout_footer", "officesColumnTitle", val)}
        />
      </SectionAccordion>

      {/* 6. Nút nổi Liên hệ nhanh (Floating Contact) */}
      <SectionAccordion
        stepCode="06"
        title="Hộp thoại WeChat & Nút Liên hệ nổi"
        subtitle="Tiêu đề & hướng dẫn quét mã QR trên nút nổi góc phải"
        isOpen={openSection === "floating"}
        onToggle={() => toggle("floating")}
        onResetSection={() => resetDraft?.("layout_floating_contact")}
      >
        <BilingualInput
          label="Tiêu đề Modal WeChat"
          value={floatingContact?.wechatModalTitle}
          onChange={(val) => updatePath("layout_floating_contact", "wechatModalTitle", val)}
        />
        <BilingualTextarea
          label="Hướng dẫn quét mã QR"
          value={floatingContact?.wechatModalDesc}
          onChange={(val) => updatePath("layout_floating_contact", "wechatModalDesc", val)}
          rows={2}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <BilingualInput
            label="Tooltip nút WeChat"
            value={floatingContact?.wechatTitle}
            onChange={(val) => updatePath("layout_floating_contact", "wechatTitle", val)}
          />
          <BilingualInput
            label="Tooltip nút Zalo"
            value={floatingContact?.zaloTitle}
            onChange={(val) => updatePath("layout_floating_contact", "zaloTitle", val)}
          />
        </div>
      </SectionAccordion>
    </div>
  );
}
