import React from "react";

const TICKER_WORDS = [
  { vi: "Đầu tư", zh: "投资" },
  { vi: "M&A", zh: "并购" },
  { vi: "Tuân thủ", zh: "合规" },
  { vi: "Trọng tài", zh: "仲裁" },
  { vi: "ODI", zh: "备案" },
  { vi: "RCEP", zh: "原产地" },
  { vi: "Hạ tầng", zh: "基建" },
  { vi: "Khoáng sản", zh: "矿产" },
];

export function MarqueeTicker() {
  const repeated = [...TICKER_WORDS, ...TICKER_WORDS, ...TICKER_WORDS];

  return (
    <div className="tk" aria-hidden="true">
      <div className="in">
        {repeated.map((item, idx) => (
          <span key={idx}>
            {item.vi}
            <b>{item.zh}</b>
          </span>
        ))}
      </div>
    </div>
  );
}
