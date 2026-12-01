"use client";

import React, { useState } from "react";
import type { PublicOfficeItem } from "../../types/offices.types";
import { OfficeBookingDialog } from "./OfficeBookingDialog";
import { EmptyState } from "@/components/ui/empty-state";
import { OFFICES_PAGE } from "@/constants/offices.constants";

interface OfficesListSectionProps {
  lang: string;
  offices: PublicOfficeItem[];
  selectedCountry: "all" | "vn" | "cn";
}

// Cấu hình metadata bám sát chuẩn catalogue & template
const OFFICE_EXTRA_CONFIG = OFFICES_PAGE.extraConfig;

export function OfficesListSection({
  lang,
  offices,
  selectedCountry,
}: OfficesListSectionProps) {
  const isZh = lang === "zh-CN";

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingOffice, setBookingOffice] = useState<PublicOfficeItem | null>(null);

  const handleOpenBooking = (of: PublicOfficeItem) => {
    setBookingOffice(of);
    setIsBookingOpen(true);
  };

  // Lọc theo quốc gia
  const filteredOffices = offices.filter((of) => {
    const cfg = OFFICE_EXTRA_CONFIG[of.code];
    if (selectedCountry === "vn") return cfg?.country === "vn";
    if (selectedCountry === "cn") return cfg?.country === "cn";
    return true;
  });

  return (
    <>
      {/* SVG symbols matching vanich-van-phong.html */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="i-pin" viewBox="0 0 24 24">
            <path
              d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
          </symbol>
          <symbol id="i-tel" viewBox="0 0 24 24">
            <path
              d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </symbol>
          <symbol id="i-mail" viewBox="0 0 24 24">
            <rect
              x="3"
              y="5"
              width="18"
              height="14"
              rx="1.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path d="M3.5 6.5L12 13l8.5-6.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          </symbol>
          <symbol id="i-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.7" />
            <path
              d="M12 7v5l3.5 2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </symbol>
          <symbol id="i-users" viewBox="0 0 24 24">
            <circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
            <path
              d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6M16 5.5a3 3 0 010 5.8M18 14.5c1.9.7 3 2.6 3 5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </symbol>
        </defs>
      </svg>

      <section className="of-sec">
        <div className="w">
          <div className="of-header">
            <div className="ey">
              <b>驻点</b>
              {isZh ? "各实体办公室与常驻机构" : "Từng điểm làm việc"}
            </div>
            <p>
              {isZh
                ? "每个办公室均配置主办律师、专属工作时间与直联通道。点击“预约会见”可安排现场或远程视频对接。"
                : "Mỗi văn phòng có luật sư phụ trách, giờ làm việc và đầu mối liên hệ riêng. Bấm \"Đặt lịch\" để hẹn gặp trực tiếp."}
            </p>
          </div>

          {filteredOffices.length === 0 ? (
            <EmptyState
              title={isZh ? "未找到该地区的办公室" : "Không tìm thấy văn phòng"}
              description={
                isZh
                  ? "当前筛选国家或地区暂未设有常设办公室。请选择其他区域或直接联系河内总所。"
                  : "Khu vực này hiện chưa có văn phòng chi nhánh. Quý khách vui lòng chọn khu vực khác hoặc liên hệ Trụ sở chính Hà Nội."
              }
              actionText={isZh ? "联系河内总所" : "Liên hệ Trụ sở chính"}
              actionHref={`/${lang}#lienhe`}
              hanziSeal="所"
            />
          ) : (
            <div>
              {filteredOffices.map((office, i) => {
                const sideClass = i % 2 === 0 ? "side-a" : "side-b";
                const n = String(i + 1).padStart(2, "0");
                const extra = OFFICE_EXTRA_CONFIG[office.code] || {
                  country: office.code.includes("hn") || office.code.includes("bac") ? "vn" : "cn",
                  cityVi: office.name,
                  cityZh: office.name,
                  isHq: office.isHeadquarters,
                  badgeVi: "Văn phòng",
                  badgeZh: "办事机构",
                  subZh: office.name,
                  tagsVi: ["VI", "中文"],
                  tagsZh: ["越文", "中文"],
                  teamCount: 10,
                  gmapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    office.name + " " + office.address
                  )}`,
                };

                const nextOffice = filteredOffices[i + 1];
                const nextCity = nextOffice
                  ? isZh
                    ? OFFICE_EXTRA_CONFIG[nextOffice.code]?.cityZh || nextOffice.name
                    : OFFICE_EXTRA_CONFIG[nextOffice.code]?.cityVi || nextOffice.name
                  : "";

                return (
                  <React.Fragment key={office.id}>
                    <article
                      className={`of-card ${sideClass} ${extra.country === "cn" ? "is-cn" : "is-vn"} ${
                        extra.isHq ? "is-hq" : ""
                      }`}
                      id={`o-${office.code}`}
                    >
                      <span className="of-num" aria-hidden="true">
                        {n}
                      </span>

                      <div className="of-photo">
                        <div className="of-img">
                          {office.imageUrl ? (
                            <img
                              src={office.imageUrl}
                              alt={`Ảnh ${office.name}`}
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full bg-[#0b1d3f] flex items-center justify-center text-[#f0d28a]">
                              <svg className="w-16 h-16" aria-hidden="true">
                                <use href="#i-pin" />
                              </svg>
                            </div>
                          )}
                          <span className="of-tag">
                            <svg aria-hidden="true">
                              <use href="#i-pin" />
                            </svg>
                            {isZh ? extra.cityZh : extra.cityVi}
                          </span>
                          <span className="of-ph-n">
                            {isZh ? "实景拍摄" : "Ảnh thực tế"}
                          </span>
                        </div>
                      </div>

                      <div className="of-info">
                        <span className="of-bg">{isZh ? extra.badgeZh : extra.badgeVi}</span>
                        <h2>
                          {office.name}
                          <i>{isZh ? office.name : extra.subZh}</i>
                        </h2>
                        <p className="of-desc">{office.description}</p>

                        <dl>
                          <dt>
                            <svg aria-hidden="true">
                              <use href="#i-pin" />
                            </svg>
                          </dt>
                          <dd>{office.address}</dd>

                          <dt>
                            <svg aria-hidden="true">
                              <use href="#i-tel" />
                            </svg>
                          </dt>
                          <dd>
                            <a href={`tel:${(office.phone || "").replace(/\s/g, "")}`}>
                              {office.phone || "033 887 5783"}
                            </a>
                            {office.wechatId && (
                              <small>
                                WeChat: <code>{office.wechatId}</code>
                              </small>
                            )}
                          </dd>

                          <dt>
                            <svg aria-hidden="true">
                              <use href="#i-mail" />
                            </svg>
                          </dt>
                          <dd>
                            <a href={`mailto:${office.email || "vanichglobal@gmail.com"}`}>
                              {office.email || "vanichglobal@gmail.com"}
                            </a>
                          </dd>

                          <dt>
                            <svg aria-hidden="true">
                              <use href="#i-clock" />
                            </svg>
                          </dt>
                          <dd>
                            {office.workingHours || (isZh ? "08:30 – 17:30, 周一至周五" : "08:30 – 17:30, Thứ Hai – Thứ Sáu")}
                          </dd>
                        </dl>

                        <div className="of-meta">
                          {(isZh ? extra.tagsZh : extra.tagsVi).map((l, lIdx) => (
                            <span key={lIdx}>{l}</span>
                          ))}
                          <em>
                            <svg aria-hidden="true">
                              <use href="#i-users" />
                            </svg>
                            {extra.teamCount} {isZh ? "位执业律师及专家" : "luật sư và chuyên viên"}
                          </em>
                        </div>

                        <div className="of-actions">
                          <button
                            className="of-btn sm"
                            type="button"
                            onClick={() => handleOpenBooking(office)}
                          >
                            {isZh ? "预约现场会面" : "Đặt lịch tại văn phòng"}
                          </button>
                          <a
                            className="of-btn sm g2"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={extra.gmapsUrl}
                          >
                            {isZh ? "打开地图" : "Mở bản đồ"}
                          </a>
                        </div>
                      </div>
                    </article>

                    {/* Dây nối ziczac chỉ vàng giữa các văn phòng (.of-link) */}
                    {i < filteredOffices.length - 1 && (
                      <div className="of-link" aria-hidden="true">
                        <i></i>
                        <b></b>
                        <span>{nextCity}</span>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Modal Đặt lịch làm việc tại văn phòng */}
      <OfficeBookingDialog
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        lang={lang}
        office={bookingOffice}
        availableOffices={offices}
      />
    </>
  );
}
