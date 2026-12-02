"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSiteLang, useSiteSetting } from "@/features/site-settings";
import type { HomeLicenseItem } from "@/constants/home.constants";

const CARD_ROTATIONS = [-2.5, 1.6, -1, 2.2, -1.8];
const LOUPE_ZOOM = 2.6;
const SHELF_ROW_SIZE = 5;

function chunkItems<T>(arr: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    rows.push(arr.slice(i, i + size));
  }
  return rows;
}

export function CatalogueLicensesSection() {
  const { isZh } = useSiteLang();
  const LICENSES_SECTION = useSiteSetting("home_licenses");

  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const asideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const tiersWithItems = useMemo(() => {
    const tiers = LICENSES_SECTION?.tiers || [];
    const items = LICENSES_SECTION?.items || [];
    return tiers.map((tier) => ({
      tier,
      items: items.filter((item) => item.tierId === tier.id),
    }));
  }, [LICENSES_SECTION]);

  const orderedItems = useMemo(() => {
    const list: Array<{ item: HomeLicenseItem; tierTitle: string }> = [];
    for (const group of tiersWithItems) {
      const tierTitle = isZh ? group.tier.title.zh : group.tier.title.vi;
      for (const item of group.items) {
        list.push({ item, tierTitle });
      }
    }
    return list;
  }, [tiersWithItems, isZh]);

  const openLightbox = useCallback((itemId: string) => {
    const idx = orderedItems.findIndex((entry) => entry.item.id === itemId);
    if (idx < 0) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setZoomed(false);
    setActiveIndex(idx);
  }, [orderedItems]);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    setZoomed(false);
    if (lastFocusedRef.current) {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, []);

  const stepLightbox = useCallback(
    (delta: number) => {
      if (orderedItems.length === 0) return;
      setZoomed(false);
      setActiveIndex((prev) => {
        if (prev === null) return 0;
        return (prev + delta + orderedItems.length) % orderedItems.length;
      });
    },
    [orderedItems.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, stepLightbox]);

  useEffect(() => {
    if (asideRef.current) {
      asideRef.current.scrollTop = 0;
    }
  }, [activeIndex]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    const card = e.currentTarget;
    const img = card.querySelector("img");
    const loupe = card.querySelector<HTMLElement>(".lp");
    if (!img || !loupe) return;

    const r = img.getBoundingClientRect();
    const cr = card.getBoundingClientRect();
    const scale = cr.width / (card.offsetWidth || 1) || 1;
    const x = (e.clientX - r.left) / scale;
    const y = (e.clientY - r.top) / scale;
    const w = r.width / scale;
    const h = r.height / scale;

    if (x < 0 || y < 0 || x > w || y > h) {
      card.classList.remove("zm");
      return;
    }
    if (!loupe.style.backgroundImage) {
      loupe.style.backgroundImage = `url("${img.src}")`;
    }
    loupe.style.backgroundSize = `${w * LOUPE_ZOOM}px ${h * LOUPE_ZOOM}px`;
    loupe.style.backgroundPosition = `${75 - x * LOUPE_ZOOM}px ${75 - y * LOUPE_ZOOM}px`;
    loupe.style.left = `${(e.clientX - cr.left) / scale}px`;
    loupe.style.top = `${(e.clientY - cr.top) / scale}px`;
    card.classList.add("zm");
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.classList.remove("zm");
  };

  const currentEntry = activeIndex !== null ? orderedItems[activeIndex] : null;

  return (
    <section className="sec dk" id="giayphep">
      <div className="w">
        <ScrollReveal className="hd">
          <div className="ey">
            <b>{LICENSES_SECTION.eyebrowNum}</b>
            {isZh ? LICENSES_SECTION.eyebrowText.zh : LICENSES_SECTION.eyebrowText.vi}
          </div>
          <h2>{isZh ? LICENSES_SECTION.title.zh : LICENSES_SECTION.title.vi}</h2>
          <p>{isZh ? LICENSES_SECTION.subtitle.zh : LICENSES_SECTION.subtitle.vi}</p>
        </ScrollReveal>

        <div id="dr">
          {tiersWithItems.map(({ tier, items }) => (
            <ScrollReveal key={tier.id} className="dw">
              <div className="dh">
                <span className="z">{tier.badgeChar}</span>
                <h3>{isZh ? tier.title.zh : tier.title.vi}</h3>
                <small>
                  {items.length} {isZh ? "份文件" : "văn bản"}
                </small>
              </div>
              {chunkItems(items, SHELF_ROW_SIZE).map((rowItems, rowIdx) => (
                <div key={`${tier.id}-row-${rowIdx}`} className="df">
                  {rowItems.map((item, j) => {
                    const titleText = isZh ? item.title.zh : item.title.vi;
                    const rot = CARD_ROTATIONS[(rowIdx * SHELF_ROW_SIZE + j) % CARD_ROTATIONS.length];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className="dc"
                        style={{ "--r": `${rot}deg` } as React.CSSProperties}
                        aria-label={titleText}
                        onClick={() => openLightbox(item.id)}
                        onPointerMove={handleCardPointerMove}
                        onPointerLeave={handleCardPointerLeave}
                      >
                        <img src={item.image} alt={titleText} />
                        <span className="tg">{item.docNumber}</span>
                        <span className="cp">
                          <b>{titleText}</b>
                          <em>{item.zhTitle}</em>
                        </span>
                        <i className="lp" />
                      </button>
                    );
                  })}
                </div>
              ))}
            </ScrollReveal>
          ))}
        </div>

        <p className="n2">
          {isZh ? LICENSES_SECTION.footerNote.zh : LICENSES_SECTION.footerNote.vi}
        </p>
      </div>

      {mounted &&
        createPortal(
          <div
            className={`lb${currentEntry ? " on" : ""}`}
            id="lb"
            role="dialog"
            aria-modal="true"
            aria-hidden={!currentEntry}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="lx"
              aria-label={isZh ? "关闭" : "Đóng"}
              onClick={closeLightbox}
            >
              ×
            </button>
            <button
              type="button"
              className="ln"
              aria-label={isZh ? "上一份" : "Văn bản trước"}
              onClick={() => stepLightbox(-1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="ln r"
              aria-label={isZh ? "下一份" : "Văn bản sau"}
              onClick={() => stepLightbox(1)}
            >
              ›
            </button>

            {currentEntry && (
              <div className="lv">
                <div
                  className={`li${zoomed ? " z" : ""}`}
                  onClick={() => setZoomed((z) => !z)}
                >
                  <img
                    src={currentEntry.item.image}
                    alt={isZh ? currentEntry.item.title.zh : currentEntry.item.title.vi}
                  />
                </div>
                <aside className="la" ref={asideRef}>
                  <small>{currentEntry.tierTitle}</small>
                  <h3>
                    {isZh ? currentEntry.item.title.zh : currentEntry.item.title.vi}
                  </h3>
                  <div className="zz">{currentEntry.item.zhTitle}</div>
                  <div className="by">
                    {isZh
                      ? currentEntry.item.issuedBy.zh
                      : currentEntry.item.issuedBy.vi}
                  </div>
                  <ul>
                    {currentEntry.item.details.map((line, idx) => (
                      <li key={idx}>{isZh ? line.zh : line.vi}</li>
                    ))}
                  </ul>
                  {currentEntry.item.redacted && (
                    <p className="rd">
                      {isZh
                        ? "本扫描件上的身份证号及护照号已做脱敏遮盖处理。"
                        : "Số căn cước / hộ chiếu trên bản scan này đã được che."}
                    </p>
                  )}
                  <div className="pg">
                    {(activeIndex ?? 0) + 1} / {orderedItems.length}
                  </div>
                </aside>
              </div>
            )}
          </div>,
          document.body
        )}
    </section>
  );
}
