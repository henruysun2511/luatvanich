"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { MapPin, Phone, Scale } from "lucide-react";
import { SealStamp } from "@/components/ui/seal-stamp";
import { scrollToAnchor } from "@/lib/utils";
import { FOOTER_OFFICES } from "@/constants";
import { useSiteSetting, useSiteLang } from "@/features/site-settings";

export function Footer() {
  const { lang, isZh } = useSiteLang();
  const SITE_INFO = useSiteSetting("site_info");
  const FOOTER_LINKS = useSiteSetting("layout_footer");

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    scrollToAnchor(e, targetId);
  };

  const resolvedOffices = FOOTER_OFFICES.map((office) =>
    office.id === "hanoi"
      ? {
          ...office,
          address: SITE_INFO.contact.addressHanoi,
          phones: SITE_INFO.contact.hanoiHotlines,
          email: SITE_INFO.contact.email,
          fanpage: SITE_INFO.contact.fanpage,
        }
      : office,
  );

  return (
    <footer
      id="site-footer"
      className="bg-vanich-navy-midnight text-[#9ba8c2] font-sans border-t border-vanich-gold/40 mt-auto"
    >
      {/* 1. Khung nội dung chính - Giãn cách rộng rãi, 4 cột tiêu chuẩn */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Cột 1: Nhận diện thương hiệu & Thông tin pháp nhân (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href={`/${lang}#top`}
              onClick={(e) => handleNavClick(e, "top")}
              className="flex items-center gap-4 group inline-flex"
            >
              <SealStamp
                char={SITE_INFO.brand.sealChar}
                size="md"
                variant="gold"
                className="w-12 h-12 shrink-0"
              />
              <div>
                <span className="block font-royal font-bold text-2xl text-white tracking-wider group-hover:text-vanich-gold-light transition-colors">
                  {isZh ? SITE_INFO.brand.shortName.zh : SITE_INFO.brand.shortName.vi}
                </span>
                <span className="block text-xs text-vanich-gold font-hanzi font-semibold tracking-[2px] mt-1">
                  {isZh ? SITE_INFO.brand.subName.zh : SITE_INFO.brand.subName.vi}
                </span>
              </div>
            </Link>

            {/* Thông tin pháp nhân đầy đủ */}
            <div className="space-y-1.5 text-xs border-l-2 border-vanich-gold pl-3.5 py-1.5 bg-vanich-navy/50">
              <p className="font-semibold text-vanich-gold-light tracking-wide leading-snug">
                {isZh ? SITE_INFO.brand.fullName.zh : SITE_INFO.brand.fullName.vi}
              </p>
              <p className="text-vanich-mute-steel leading-relaxed">
                {isZh ? SITE_INFO.legal.licenseText.zh : SITE_INFO.legal.licenseText.vi}
              </p>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-vanich-mute-steel">
              {isZh ? SITE_INFO.legal.footerIntro.zh : SITE_INFO.legal.footerIntro.vi}
            </p>
          </div>

          {/* Cột 2: Dịch vụ pháp lý trọng tâm (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold text-vanich-gold-light uppercase tracking-[2px] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-vanich-gold" />
              {isZh
                ? FOOTER_LINKS.servicesColumnTitle.zh
                : FOOTER_LINKS.servicesColumnTitle.vi}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm list-none p-0 m-0">
              {FOOTER_LINKS.servicesLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={`/${lang}${item.hrefSuffix}`}
                    className="hover:text-vanich-gold-light transition-colors block leading-relaxed"
                  >
                    {isZh ? item.label.zh : item.label.vi}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 3: Khám phá & Hồ sơ năng lực (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold text-vanich-gold-light uppercase tracking-[2px] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-vanich-gold" />
              {isZh
                ? FOOTER_LINKS.exploreColumnTitle.zh
                : FOOTER_LINKS.exploreColumnTitle.vi}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm list-none p-0 m-0">
              {FOOTER_LINKS.exploreLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={`/${lang}${item.hrefSuffix}`}
                    onClick={
                      item.anchorId
                        ? (e) => handleNavClick(e, item.anchorId!)
                        : undefined
                    }
                    className="hover:text-vanich-gold-light transition-colors block"
                  >
                    {isZh ? item.label.zh : item.label.vi}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 4: Mạng lưới 3 Trụ sở & Đầu mối tư vấn (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold text-vanich-gold-light uppercase tracking-[2px] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-vanich-gold" />
              {isZh
                ? FOOTER_LINKS.officesColumnTitle.zh
                : FOOTER_LINKS.officesColumnTitle.vi}
            </h4>
            <div className="space-y-4 text-xs sm:text-sm">
              {resolvedOffices.map((office) => (
                <div key={office.id} className="space-y-1">
                  <div className="flex items-center gap-2 text-white font-medium text-[13px]">
                    <MapPin className="size-3.5 text-vanich-gold shrink-0" />
                    <span>{isZh ? office.title.zh : office.title.vi}</span>
                  </div>
                  <p className="text-xs text-vanich-mute-steel pl-5 leading-relaxed">
                    {isZh ? office.address.zh : office.address.vi}
                  </p>
                  {office.phones && (
                    <p className="text-xs text-vanich-mute-ice-soft pl-5 leading-relaxed">
                      {office.phones.map((phone, idx) => (
                        <React.Fragment key={`${phone.href}_${idx}`}>
                          {idx > 0 && " / "}
                          <a href={phone.href} className="hover:text-vanich-gold-light transition-colors">
                            {phone.label}
                          </a>
                        </React.Fragment>
                      ))}
                      {office.email && (
                        <>
                          {" · "}
                          <a
                            href={`mailto:${office.email}`}
                            className="hover:text-vanich-gold-light transition-colors"
                          >
                            {office.email}
                          </a>
                        </>
                      )}
                    </p>
                  )}
                  {office.fanpage && (
                    <p className="text-[11px] text-[#7e8ca8] pl-5">
                      Fanpage: {office.fanpage}
                    </p>
                  )}
                </div>
              ))}

              <div className="pt-2 border-t border-white/10 space-y-1">
                <span className="block text-[11px] uppercase tracking-wider text-vanich-gold font-semibold">
                  {isZh
                    ? SITE_INFO.contact.branchDirector.role.zh
                    : SITE_INFO.contact.branchDirector.role.vi}
                </span>
                <div className="flex items-center gap-2.5 text-white">
                  <Phone className="size-4 text-vanich-gold shrink-0" />
                  <a
                    href={SITE_INFO.contact.branchDirector.phoneHref}
                    className="font-royal font-bold text-base text-vanich-gold-light tracking-wide hover:underline"
                  >
                    {SITE_INFO.contact.branchDirector.phone}
                  </a>
                </div>
                <p className="text-[11px] text-vanich-mute-steel pl-6 leading-relaxed">
                  WeChat: {SITE_INFO.contact.branchDirector.wechat} ·{" "}
                  <a
                    href={`mailto:${SITE_INFO.contact.branchDirector.email}`}
                    className="hover:text-vanich-gold-light transition-colors"
                  >
                    {SITE_INFO.contact.branchDirector.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Dải Bản quyền thanh mảnh, tinh tế */}
      <div className="border-t border-white/10 py-5 text-xs text-[#717e99]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
          <span>
            &copy; {new Date().getFullYear()}{" "}
            {isZh ? SITE_INFO.brand.fullName.zh : SITE_INFO.brand.fullName.vi}{" "}
            &bull; {SITE_INFO.brand.parentFirmZh}.{" "}
            {isZh
              ? SITE_INFO.brand.copyrightSuffix.zh
              : SITE_INFO.brand.copyrightSuffix.vi}
          </span>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <span className="flex items-center gap-2 text-vanich-gold">
              <Scale className="size-3.5" />
              <span>
                {isZh ? SITE_INFO.brand.slogan.zh : SITE_INFO.brand.slogan.vi}
              </span>
            </span>
            <Link
              href={`/${lang}/nhat-huy`}
              className="text-[11px] text-[#55627d] hover:text-vanich-gold-light transition-colors"
            >
              {isZh ? "技术开发：Nhật Huy (Yichen)" : "Dev: Nhật Huy (Yichen)"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
