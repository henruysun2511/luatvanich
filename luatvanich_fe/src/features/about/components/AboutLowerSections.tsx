"use client";

import React, { useEffect, useState } from "react";
import "../about-v2.css";
import { AboutMissionSection } from "./AboutMissionSection";
import { AboutTimelineSection } from "./AboutTimelineSection";
import { AboutOrgSection } from "./AboutOrgSection";
import { AboutWorkflowSection } from "./AboutWorkflowSection";
import { AboutPrinciplesSection } from "./AboutPrinciplesSection";
import { AboutGallerySection } from "./AboutGallerySection";
import { AboutFaqSection } from "./AboutFaqSection";
import { AboutCtaBand } from "./AboutCtaBand";

interface AboutLowerSectionsProps {
  lang: string;
}

export function AboutLowerSections({ lang }: AboutLowerSectionsProps) {
  const isZh = lang === "zh-CN" || lang === "zh";
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(
    null
  );

  useEffect(() => {
    if (!lightbox) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox]);

  const handleOpenImage = (src: string, caption: string) => {
    setLightbox({ src, caption });
  };

  return (
    <div className="about-v2">
      <AboutMissionSection isZh={isZh} />
      <AboutTimelineSection isZh={isZh} onOpenImage={handleOpenImage} />
      <AboutOrgSection isZh={isZh} />
      <AboutWorkflowSection isZh={isZh} />
      <AboutPrinciplesSection isZh={isZh} />
      <AboutGallerySection isZh={isZh} onOpenImage={handleOpenImage} />
      <AboutFaqSection isZh={isZh} />
      <AboutCtaBand isZh={isZh} />

      {/* Lightbox xem ảnh lớn (.lb) */}
      <div
        className={`lb ${lightbox ? "on" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={isZh ? "查看大图" : "Xem ảnh lớn"}
        onClick={(e) => {
          if (e.target === e.currentTarget) setLightbox(null);
        }}
      >
        {lightbox && (
          <figure>
            <img src={lightbox.src} alt={lightbox.caption} />
            <figcaption>
              <span>{lightbox.caption}</span>
              <button
                type="button"
                aria-label={isZh ? "关闭" : "Đóng"}
                onClick={() => setLightbox(null)}
              >
                ✕
              </button>
            </figcaption>
          </figure>
        )}
      </div>
    </div>
  );
}
