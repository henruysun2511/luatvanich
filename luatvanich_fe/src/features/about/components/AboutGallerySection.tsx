"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSiteSetting } from "@/features/site-settings";

interface Props {
  isZh: boolean;
  onOpenImage: (src: string, caption: string) => void;
}

export function AboutGallerySection({ isZh, onOpenImage }: Props) {
  const ABOUT_GALLERY = useSiteSetting("about_gallery");
  return (
    <section className="sec" id="hinh-anh">
      <div className="w">
        <ScrollReveal className="hd">
          <div>
            <div className="ey">
              <b>{ABOUT_GALLERY.eyebrow.hanzi}</b>
              {isZh ? ABOUT_GALLERY.eyebrow.zh : ABOUT_GALLERY.eyebrow.vi}
            </div>
            <h2>{isZh ? ABOUT_GALLERY.title.zh : ABOUT_GALLERY.title.vi}</h2>
          </div>
          <p>{isZh ? ABOUT_GALLERY.subtitle.zh : ABOUT_GALLERY.subtitle.vi}</p>
        </ScrollReveal>

        <div className="gc">
          {ABOUT_GALLERY.items.map((item) => (
            <figure key={item.className} className={item.className}>
              <img
                src={item.src}
                alt={isZh ? item.alt.zh : item.alt.vi}
                onClick={() =>
                  onOpenImage(
                    item.src,
                    isZh ? item.modalCaption.zh : item.modalCaption.vi
                  )
                }
              />
              <figcaption>
                {isZh ? item.caption.zh : item.caption.vi}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
