"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { Phone, MessageCircle, ArrowUp, X, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FLOATING_CONTACT_CONFIG } from "@/constants";

export function FloatingContact() {
  const [wechatModalOpen, setWechatModalOpen] = useState(false);
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Cụm nút nổi góc dưới bên phải */}
      <aside
        aria-label={
          isZh
            ? FLOATING_CONTACT_CONFIG.asideAria.zh
            : FLOATING_CONTACT_CONFIG.asideAria.vi
        }
        className="fixed bottom-6 right-5 z-40 flex flex-col items-center gap-2.5"
      >
        {/* Nút WeChat */}
        <button
          onClick={() => setWechatModalOpen(true)}
          className="size-11 rounded-full bg-[#07C160] text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
          title={
            isZh
              ? FLOATING_CONTACT_CONFIG.wechatTitle.zh
              : FLOATING_CONTACT_CONFIG.wechatTitle.vi
          }
          aria-label={
            isZh
              ? FLOATING_CONTACT_CONFIG.wechatTitle.zh
              : FLOATING_CONTACT_CONFIG.wechatTitle.vi
          }
        >
          <QrCode className="size-5" />
        </button>

        {/* Nút Zalo */}
        <a
          href={FLOATING_CONTACT_CONFIG.zaloHref}
          target="_blank"
          rel="noopener noreferrer"
          className="size-11 rounded-full bg-[#0068FF] text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
          title={
            isZh
              ? FLOATING_CONTACT_CONFIG.zaloTitle.zh
              : FLOATING_CONTACT_CONFIG.zaloTitle.vi
          }
          aria-label={
            isZh
              ? FLOATING_CONTACT_CONFIG.zaloTitle.zh
              : FLOATING_CONTACT_CONFIG.zaloTitle.vi
          }
        >
          <MessageCircle className="size-5" />
        </a>

        {/* Nút Hotline Click-to-call Hoàng gia */}
        <a
          href={FLOATING_CONTACT_CONFIG.hotlineHref}
          className="size-11 rounded-full bg-vanich-red text-white border-2 border-vanich-gold-light shadow-[0_6px_20px_rgba(163,23,30,0.45)] flex items-center justify-center hover:scale-110 transition-transform animate-pulse"
          title={
            isZh
              ? FLOATING_CONTACT_CONFIG.hotlineTitle.zh
              : FLOATING_CONTACT_CONFIG.hotlineTitle.vi
          }
          aria-label={
            isZh
              ? FLOATING_CONTACT_CONFIG.hotlineAria.zh
              : FLOATING_CONTACT_CONFIG.hotlineAria.vi
          }
        >
          <Phone className="size-5" />
        </a>

        {/* Nút cuộn trang lên đầu */}
        <button
          onClick={scrollToTop}
          className="size-9 rounded-full bg-white/90 text-vanich-navy border border-vanich-line shadow hover:bg-vanich-paper transition-colors flex items-center justify-center mt-1"
          title={
            isZh
              ? FLOATING_CONTACT_CONFIG.scrollTopTitle.zh
              : FLOATING_CONTACT_CONFIG.scrollTopTitle.vi
          }
          aria-label={
            isZh
              ? FLOATING_CONTACT_CONFIG.scrollTopTitle.zh
              : FLOATING_CONTACT_CONFIG.scrollTopTitle.vi
          }
        >
          <ArrowUp className="size-4" />
        </button>
      </aside>

      {/* Modal QR Code WeChat */}
      {wechatModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
        >
          <div className="bg-white rounded-lg p-6 max-w-sm w-full space-y-4 border border-vanich-line shadow-2xl relative text-center">
            <button
              onClick={() => setWechatModalOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 p-1"
              aria-label={
                isZh
                  ? FLOATING_CONTACT_CONFIG.closeAria.zh
                  : FLOATING_CONTACT_CONFIG.closeAria.vi
              }
            >
              <X className="size-5" />
            </button>
            <div className="font-serif font-bold text-lg text-vanich-navy">
              {isZh
                ? FLOATING_CONTACT_CONFIG.wechatModalTitle.zh
                : FLOATING_CONTACT_CONFIG.wechatModalTitle.vi}
            </div>
            <p className="text-xs text-vanich-mute">
              {isZh
                ? FLOATING_CONTACT_CONFIG.wechatModalDesc.zh
                : FLOATING_CONTACT_CONFIG.wechatModalDesc.vi}
            </p>
            <div className="border border-vanich-line rounded-md p-4 bg-vanich-paper inline-block shadow-inner">
              <div className="size-48 bg-white border border-gray-200 flex flex-col items-center justify-center text-xs text-gray-500 gap-2 mx-auto p-2">
                <img
                  src={FLOATING_CONTACT_CONFIG.wechatQrImage}
                  alt={`WeChat ${FLOATING_CONTACT_CONFIG.wechatId}`}
                  className="w-36 h-36 object-contain"
                />
                <span className="text-[11px] font-mono text-vanich-navy">
                  ID: {FLOATING_CONTACT_CONFIG.wechatId}
                </span>
              </div>
            </div>
            <div className="pt-2">
              <Button
                variant="royal"
                size="sm"
                className="w-full"
                onClick={() => setWechatModalOpen(false)}
              >
                {isZh
                  ? FLOATING_CONTACT_CONFIG.wechatModalClose.zh
                  : FLOATING_CONTACT_CONFIG.wechatModalClose.vi}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
