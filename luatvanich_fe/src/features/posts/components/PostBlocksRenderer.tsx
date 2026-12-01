"use client";

import React from "react";
import type { PostContentBlock } from "../types/posts.types";

/** Escape HTML entities safely */
export function escapeHtml(str: string): string {
  return String(str ?? "").replace(/[&<>"]/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
  }[c] ?? c));
}

/** Chuyển [[chữ]] thành thẻ <mark> tô đỏ chuẩn Vạn Ích */
export function formatInlineHighlight(text: string): string {
  return escapeHtml(text).replace(
    /\[\[(.+?)\]\]/g,
    '<mark class="bg-vanich-red/10 text-vanich-red-dark px-1 font-semibold border-b-2 border-vanich-red">$1</mark>',
  );
}

/** Trích xuất Mục lục (TOC) từ các block heading */
export function extractTocFromBlocks(blocks: PostContentBlock[]) {
  let headingNum = 0;
  return blocks.flatMap((b) => {
    if (b.type !== "heading" || !b.text.trim()) return [];
    headingNum += 1;
    return [
      {
        id: `s${headingNum}`,
        num: String(headingNum).padStart(2, "0"),
        title: b.text.trim(),
      },
    ];
  });
}

/** Ước tính số phút đọc từ summary + blocks */
export function estimateReadingMinutes(
  summary: string | null | undefined,
  blocks: PostContentBlock[],
): number {
  let text = summary ?? "";
  for (const b of blocks) {
    if (b.type === "heading" || b.type === "paragraph" || b.type === "pullquote") {
      text += " " + b.text;
    } else if (b.type === "richtext") {
      text += " " + b.html.replace(/<[^>]+>/g, " ");
    } else if (b.type === "image") {
      text += " " + (b.caption ?? "");
    } else if (b.type === "callout") {
      text += " " + b.title + " " + b.text;
    } else if (b.type === "checklist") {
      text += " " + b.items.join(" ");
    } else if (b.type === "bilingual") {
      text += " " + b.vi.title + " " + b.vi.text + " " + b.zh.title + " " + b.zh.text + " " + (b.flag ?? "");
    } else if (b.type === "table") {
      text += " " + b.columns.join(" ") + " " + b.rows.flat().join(" ");
    } else if (b.type === "steps") {
      text += " " + b.items.map((s) => `${s.title} ${s.desc}`).join(" ");
    }
  }
  const hanCount = text.match(/\p{Script=Han}/gu)?.length ?? 0;
  const wordCount = text.replace(/\p{Script=Han}/gu, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(hanCount / 400 + wordCount / 200));
}

/** Biên dịch mảng blocks sang HTML chuẩn để lưu dự phòng SEO */
export function compileBlocksToHtml(blocks: PostContentBlock[]): string {
  return blocks
    .map((b) => {
      switch (b.type) {
        case "heading":
          return `<h2>${escapeHtml(b.text)}</h2>`;
        case "paragraph":
          return `<p>${escapeHtml(b.text).replace(/\[\[(.+?)\]\]/g, "<mark>$1</mark>")}</p>`;
        case "richtext":
          return b.html || "";
        case "image":
          return `<figure><img src="${escapeHtml(b.url)}" alt="${escapeHtml(b.caption || "")}" />${b.caption ? `<figcaption>${escapeHtml(b.caption)}</figcaption>` : ""}</figure>`;
        case "checklist":
          return `<ul>${b.items.map((i) => `<li>${escapeHtml(i).replace(/\[\[(.+?)\]\]/g, "<mark>$1</mark>")}</li>`).join("")}</ul>`;
        case "pullquote":
          return `<blockquote>${escapeHtml(b.text).replace(/\[\[(.+?)\]\]/g, "<mark>$1</mark>")}</blockquote>`;
        case "callout":
          return `<div><strong>${escapeHtml(b.title)}</strong><p>${escapeHtml(b.text)}</p></div>`;
        case "bilingual":
          return `<div><div><strong>${escapeHtml(b.vi.no)} - ${escapeHtml(b.vi.title)}</strong><p>${escapeHtml(b.vi.text)}</p></div><div><strong>${escapeHtml(b.zh.no)} - ${escapeHtml(b.zh.title)}</strong><p>${escapeHtml(b.zh.text)}</p></div>${b.flag ? `<p><strong>${escapeHtml(b.flag)}</strong></p>` : ""}</div>`;
        case "table":
          return `<table><thead><tr>${b.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
        case "steps":
          return `<ol>${b.items.map((s) => `<li><strong>${escapeHtml(s.title)}</strong>: ${escapeHtml(s.desc)}</li>`).join("")}</ol>`;
        default:
          return "";
      }
    })
    .join("\n");
}

interface PostBlocksRendererProps {
  blocks: PostContentBlock[];
  isZh?: boolean;
  compact?: boolean;
}

/** Component dùng chung để render 8 loại block ở cả Admin Live Preview & Public Detail */
export function PostBlocksRenderer({ blocks, isZh = false, compact = false }: PostBlocksRendererProps) {
  let headingCounter = 0;

  return (
    <div className="space-y-5">
      {blocks.map((block, idx) => {
        if (block.type === "heading") {
          headingCounter += 1;
          const id = `s${headingCounter}`;
          const num = String(headingCounter).padStart(2, "0");
          return (
            <h2
              key={idx}
              id={id}
              className={`font-royal font-bold text-vanich-navy scroll-mt-[120px] ${
                compact ? "text-[26px] mt-7 mb-2.5" : "text-[32px] sm:text-[38px] mt-12 mb-4"
              } leading-[1.15]`}
            >
              <span className="block font-sans font-semibold text-[11.5px] tracking-[3px] text-vanich-red mb-1.5">
                {num}
              </span>
              {block.text}
            </h2>
          );
        }

        if (block.type === "paragraph") {
          return (
            <p
              key={idx}
              className={`font-sans text-[#27324a] leading-[1.9] ${compact ? "text-[15px]" : "text-[17px]"}`}
              dangerouslySetInnerHTML={{ __html: formatInlineHighlight(block.text) }}
            />
          );
        }

        if (block.type === "richtext") {
          return (
            <div
              key={idx}
              className={`prose max-w-none font-sans text-[#27324a] leading-[1.9] [&_img]:border [&_img]:border-vanich-line [&_img]:my-4 [&_a]:text-vanich-red [&_a]:underline [&_mark]:bg-vanich-red/10 [&_mark]:text-vanich-red-dark [&_mark]:px-1 ${
                compact ? "prose-sm" : "prose-base sm:prose-lg"
              }`}
              dangerouslySetInnerHTML={{ __html: block.html }}
            />
          );
        }

        if (block.type === "image") {
          if (!block.url) return null;
          return (
            <figure key={idx} className="my-6 border border-vanich-line bg-white p-2">
              <img
                src={block.url}
                alt={block.caption || ""}
                className="w-full h-auto object-cover block"
              />
              {block.caption && (
                <figcaption className="text-center font-sans text-xs text-vanich-mute italic pt-2 pb-1 px-2">
                  {block.caption}
                </figcaption>
              )}
            </figure>
          );
        }

        if (block.type === "checklist") {
          return (
            <ul key={idx} className="list-none p-0 m-0 my-4">
              {block.items.map((item, ii) => (
                <li
                  key={ii}
                  className="relative pl-8 py-2.5 border-t border-vanich-line font-sans text-[15.5px] text-[#27324a] before:content-[''] before:absolute before:left-1 before:top-[18px] before:w-2.5 before:h-2.5 before:bg-vanich-red before:rotate-45"
                  dangerouslySetInnerHTML={{ __html: formatInlineHighlight(item) }}
                />
              ))}
            </ul>
          );
        }

        if (block.type === "pullquote") {
          return (
            <blockquote
              key={idx}
              className={`relative bg-vanich-navy text-white font-royal italic font-medium leading-[1.4] my-8 ${
                compact ? "p-6 pl-10 text-[21px]" : "p-8 sm:p-10 pl-12 sm:pl-14 text-[24px] sm:text-[28px]"
              } before:content-['“'] before:absolute before:left-4 before:-top-1 before:font-royal before:font-bold before:text-[72px] sm:before:text-[88px] before:text-vanich-gold before:leading-none`}
              dangerouslySetInnerHTML={{ __html: formatInlineHighlight(block.text) }}
            />
          );
        }

        if (block.type === "callout") {
          return (
            <div
              key={idx}
              className="bg-white border border-vanich-line border-l-[4px] border-l-vanich-red p-5 sm:p-6 my-6"
            >
              <b className="block font-sans font-bold text-[11.5px] tracking-[2px] uppercase text-vanich-red mb-1.5">
                {block.title || (isZh ? "法律提示" : "Lưu ý pháp lý")}
              </b>
              <p
                className="font-sans text-[15px] text-[#27324a] leading-relaxed m-0"
                dangerouslySetInnerHTML={{ __html: formatInlineHighlight(block.text) }}
              />
            </div>
          );
        }

        if (block.type === "bilingual") {
          return (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-2 border border-vanich-line bg-white shadow-[0_10px_30px_rgba(11,29,63,0.07)] my-7"
            >
              <div className="p-5 sm:p-7">
                <div className="flex justify-between font-sans font-semibold text-[11px] tracking-[2px] uppercase text-vanich-mute border-b border-vanich-line pb-2.5 mb-3">
                  <span>{isZh ? "越南语版本" : "Bản tiếng Việt"}</span>
                  <span>{block.vi.no}</span>
                </div>
                <h4 className="font-royal font-bold text-[21px] text-vanich-navy mb-2">{block.vi.title}</h4>
                <p
                  className="font-sans text-[14.5px] leading-[1.7] text-[#27324a] m-0"
                  dangerouslySetInnerHTML={{ __html: formatInlineHighlight(block.vi.text) }}
                />
              </div>
              <div className="p-5 sm:p-7 bg-[#fbf9f4] border-t md:border-t-0 md:border-l border-vanich-line">
                <div className="flex justify-between font-sans font-semibold text-[11px] tracking-[2px] uppercase text-vanich-mute border-b border-vanich-line pb-2.5 mb-3">
                  <span>{isZh ? "中文版本" : "Bản tiếng Trung"}</span>
                  <span>{block.zh.no}</span>
                </div>
                <h4 className="font-chinese font-bold text-[20px] text-vanich-navy mb-2">{block.zh.title}</h4>
                <p
                  className="font-chinese text-[15.5px] leading-[1.95] text-[#27324a] m-0"
                  dangerouslySetInnerHTML={{ __html: formatInlineHighlight(block.zh.text) }}
                />
              </div>
              {block.flag && (
                <div className="col-span-1 md:col-span-2 bg-vanich-red text-white px-6 py-3.5 flex flex-wrap gap-3 items-center font-sans text-[13.5px]">
                  <b className="font-sans font-bold text-[11px] tracking-[2px] uppercase border border-white/50 px-2.5 py-0.5 whitespace-nowrap">
                    {isZh ? "核查提示" : "Kiểm tra"}
                  </b>
                  <span>{block.flag}</span>
                </div>
              )}
            </div>
          );
        }

        if (block.type === "table") {
          return (
            <div key={idx} className="overflow-x-auto my-6 border border-vanich-line bg-white">
              <table className="w-full border-collapse text-[14px] font-sans">
                {block.columns.length > 0 && (
                  <thead>
                    <tr>
                      {block.columns.map((col, ci) => (
                        <th
                          key={ci}
                          className="bg-gradient-to-r from-vanich-navy to-[#16336a] text-vanich-gold-light font-semibold text-[11.5px] tracking-[1.5px] uppercase text-left px-4 py-3.5 border-b-[3px] border-vanich-red"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                )}
                <tbody>
                  {block.rows.map((row, ri) => (
                    <tr key={ri} className={ri % 2 === 1 ? "bg-[#fffaf0]" : ""}>
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`px-4 py-3.5 border-b border-vanich-line align-top ${
                            ci === 0 ? "font-semibold text-vanich-navy" : "text-[#27324a]"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (block.type === "steps") {
          return (
            <ol key={idx} className="list-none p-0 m-0 my-6">
              {block.items.map((step, si) => (
                <li
                  key={si}
                  className="relative pl-16 pb-6 last:pb-0"
                >
                  {/* Step number box */}
                  <span className="absolute left-0 top-0 w-11 h-11 bg-vanich-navy text-vanich-gold-light border border-vanich-gold font-royal font-bold text-[22px] flex items-center justify-center">
                    {si + 1}
                  </span>
                  {/* Vertical connector line */}
                  {si < block.items.length - 1 && (
                    <span className="absolute left-[22px] top-12 bottom-1 w-px bg-vanich-gold" />
                  )}
                  <b className="block font-royal font-bold text-[22px] text-vanich-navy leading-snug">
                    {step.title}
                  </b>
                  <span className="font-sans text-[15px] text-vanich-mute leading-relaxed">
                    {step.desc}
                  </span>
                </li>
              ))}
            </ol>
          );
        }

        return null;
      })}
    </div>
  );
}
