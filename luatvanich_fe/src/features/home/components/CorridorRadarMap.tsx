"use client";

import React from "react";
import { useParams } from "next/navigation";

export function CorridorRadarMap() {
  const params = useParams();
  const lang = (params?.lang as string) || "vi";
  const isZh = lang === "zh-CN" || lang === "zh";

  return (
    <svg
      className="w-full max-w-[520px] h-auto drop-shadow-2xl"
      viewBox="0 0 520 560"
      role="img"
      aria-label="Sơ đồ hành lang pháp lý hai chiều Nam Ninh – Sùng Tả – Hà Nội – Bắc Ninh · Hải Phòng – TP. Hồ Chí Minh của Luật Vạn Ích"
    >
      <defs>
        <pattern id="dot-pattern" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#2d4278" />
        </pattern>
      </defs>
      <rect width="520" height="560" fill="url(#dot-pattern)" opacity=".8" />

      {/* Đường chỉ vàng đứt nét chuyển động kết nối hai chiều */}
      <g fill="none" stroke="#c9a24a" strokeWidth="1.6" className="[stroke-dasharray:5_7] animate-dash-flow">
        {/* TP.HCM -> Hà Nội */}
        <path d="M170 470Q130 420 160 370" />
        {/* Hà Nội -> Sùng Tả */}
        <path d="M160 370Q170 280 285 250" />
        {/* Sùng Tả -> Nam Ninh */}
        <path d="M285 250Q380 200 410 110" />
        {/* Sùng Tả -> Bắc Ninh · Hải Phòng */}
        <path d="M285 250Q300 270 312 292" />
        {/* Hà Nội -> Bắc Ninh · Hải Phòng */}
        <path d="M160 370Q230 330 312 292" />
      </g>

      {/* Sóng xung kích Radar tại hai đầu cầu chính: Nam Ninh và Hà Nội */}
      <g fill="#c9a24a">
        <circle className="animate-radar-pulse [transform-box:fill-box] [transform-origin:center]" cx="410" cy="110" r="5" />
        <circle className="animate-radar-pulse [transform-box:fill-box] [transform-origin:center]" cx="160" cy="370" r="5" />
      </g>

      {/* Điểm tọa độ các thành phố then chốt */}
      <g fill="#f0d28a">
        <circle cx="410" cy="110" r="6" />
        <circle cx="285" cy="250" r="6" />
        <circle cx="312" cy="292" r="5" />
        <circle cx="160" cy="370" r="6" />
        <circle cx="170" cy="470" r="6" />
      </g>

      {/* Nhãn tên 5 địa điểm song ngữ chuẩn template, tinh gọn và tuyệt đối không đè dấu chấm */}
      <g className="font-sans text-[11.5px] fill-vanich-mute-frost font-medium">
        {/* 1. Nam Ninh (thay Thượng Hải) - Đặt bên trái điểm (410, 110) */}
        <text x="338" y="98">{isZh ? "南宁" : "Nam Ninh"}</text>
        <text x="338" y="116" className="font-hanzi font-bold text-xs fill-vanich-gold-light">
          南宁
        </text>

        {/* 2. Sùng Tả (thay Quảng Châu) - Đặt bên trái điểm (285, 250) */}
        <text x="214" y="238">{isZh ? "崇左" : "Sùng Tả"}</text>
        <text x="214" y="256" className="font-hanzi font-bold text-xs fill-vanich-gold-light">
          崇左
        </text>

        {/* 3. Bắc Ninh · Hải Phòng (thay Thâm Quyến) - Đặt bên phải điểm (312, 292) */}
        <text x="326" y="316">{isZh ? "北宁 · 海防" : "Bắc Ninh · Hải Phòng"}</text>
        <text x="326" y="334" className="font-hanzi font-bold text-xs fill-vanich-gold-light">
          北宁 · 海防
        </text>

        {/* 4. Hà Nội - Đặt bên trái điểm (160, 370) */}
        <text x="64" y="362">{isZh ? "河内" : "Hà Nội"}</text>
        <text x="64" y="380" className="font-hanzi font-bold text-xs fill-vanich-gold-light">
          河内
        </text>

        {/* 5. TP. Hồ Chí Minh - Đặt bên phải điểm (170, 470) */}
        <text x="186" y="476">{isZh ? "胡志明市" : "TP. Hồ Chí Minh"}</text>
        <text x="186" y="494" className="font-hanzi font-bold text-xs fill-vanich-gold-light">
          胡志明市
        </text>
      </g>
    </svg>
  );
}
