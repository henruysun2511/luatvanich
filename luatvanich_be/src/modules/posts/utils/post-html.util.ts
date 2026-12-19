import { DomUtils, parseDocument } from 'htmlparser2';
import type { Element, AnyNode } from 'domhandler';
import sanitizeHtml from 'sanitize-html';
import { LangCode } from '../../../common/enums/lang.enum';
import { generateViSlug, generateZhSlug } from '../../../common/utils/slug.util';
import type { PostContentBlock } from '../entities/post-translation.entity';

const escapeHtml = (s: unknown) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] ?? c));

const inlineFormat = (s: unknown) =>
  escapeHtml(s).replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>');

export function compilePostBlocksToHtml(blocks: PostContentBlock[]): string {
  return blocks
    .map((b) => {
      switch (b.type) {
        case 'heading':
          return `<h2>${escapeHtml(b.text)}</h2>`;
        case 'paragraph':
          return `<p>${inlineFormat(b.text)}</p>`;
        case 'richtext':
          return b.html || '';
        case 'image':
          return `<figure><img src="${escapeHtml(b.url)}" alt="${escapeHtml(b.caption || '')}" />${b.caption ? `<figcaption>${escapeHtml(b.caption)}</figcaption>` : ''}</figure>`;
        case 'checklist':
          return `<ul>${(b.items || []).map((i) => `<li>${inlineFormat(i)}</li>`).join('')}</ul>`;
        case 'pullquote':
          return `<blockquote>${inlineFormat(b.text)}</blockquote>`;
        case 'callout':
          return `<div><strong>${escapeHtml(b.title)}</strong><p>${inlineFormat(b.text)}</p></div>`;
        case 'bilingual':
          return `<div><div><strong>${escapeHtml(b.vi?.no)} — ${escapeHtml(b.vi?.title)}</strong><p>${inlineFormat(b.vi?.text)}</p></div><div><strong>${escapeHtml(b.zh?.no)} — ${escapeHtml(b.zh?.title)}</strong><p>${inlineFormat(b.zh?.text)}</p></div>${b.flag ? `<p><strong>${escapeHtml(b.flag)}</strong></p>` : ''}</div>`;
        case 'table':
          return `<table><thead><tr>${(b.columns || []).map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead><tbody>${(b.rows || []).map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
        case 'steps':
          return `<ol>${(b.items || []).map((s) => `<li><strong>${escapeHtml(s.title)}</strong>: ${escapeHtml(s.desc)}</li>`).join('')}</ol>`;
        default:
          return '';
      }
    })
    .join('\n');
}

export function sanitizePostHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', 'figure', 'figcaption', 'caption', 'mark', 'iframe'],
    allowedAttributes: {
      a: ['href', 'title'],
      iframe: ['src', 'width', 'height', 'allowfullscreen', 'title', 'loading'],
      img: ['src', 'alt', 'title', 'width', 'height'],
      th: ['scope', 'colspan', 'rowspan'],
      td: ['colspan', 'rowspan'],
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    allowedSchemesAppliedToAttributes: ['href', 'src'],
    allowedSchemesByTag: { img: ['http', 'https'] },
    allowedIframeHostnames: ['www.youtube.com', 'www.youtube-nocookie.com'],
    allowIframeRelativeUrls: false,
    exclusiveFilter: (frame) => frame.tag === 'iframe' && !/^https:\/\/(www\.youtube\.com|www\.youtube-nocookie\.com)\/embed\/[A-Za-z0-9_-]+(?:[?#]|$)/.test(frame.attribs.src || ''),
    allowProtocolRelative: false,
    nestingLimit: 40,
  });
}

export function hasPostContent(html: string): boolean {
  const document = parseDocument(html);
  return (
    !!DomUtils.textContent(document).trim() ||
    DomUtils.findAll(
      (element: AnyNode) => DomUtils.isTag(element) && (element.name === 'img' || element.name === 'iframe') && !!element.attribs?.src,
      document.children,
    ).length > 0
  );
}

export function toPostContent(html: string, lang: LangCode) {
  const document = parseDocument(sanitizePostHtml(html));
  const headings = DomUtils.findAll(
    (element: AnyNode) => DomUtils.isTag(element) && /^h[1-6]$/.test(element.name),
    document.children,
  ) as Element[];

  const usedIds = new Set<string>();
  const tableOfContents = headings.flatMap((heading: Element, index: number) => {
    const title = DomUtils.textContent(heading).replace(/\s+/gu, ' ').trim();
    if (!title) return [];
    const slugText = lang === LangCode.VI ? generateViSlug(title) : generateZhSlug(title);
    const base = 'muc-' + (slugText.slice(0, 100) || String(index + 1));
    let id = base;
    let suffix = 2;
    while (usedIds.has(id)) id = `${base}-${suffix++}`;
    usedIds.add(id);
    heading.attribs.id = id;
    return [{ id, title, level: Number(heading.name[1]) }];
  });

  const blockTags = new Set(['br', 'p', 'li', 'div', 'td', 'th', 'blockquote', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
  const fragments: string[] = [];
  const collectText = (nodes: AnyNode[]) => {
    for (const node of nodes) {
      if ('data' in node && typeof (node as any).data === 'string') {
        fragments.push((node as any).data);
      }
      if (DomUtils.hasChildren(node)) {
        const block = DomUtils.isTag(node) && blockTags.has(node.name);
        if (block) fragments.push(' ');
        collectText((node as any).children);
        if (block) fragments.push(' ');
      }
    }
  };
  collectText(document.children);
  const visible = fragments.join('');
  const hanCount = visible.match(/\p{Script=Han}/gu)?.length ?? 0;
  const wordCount = visible.replace(/\p{Script=Han}/gu, ' ').match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  return {
    contentHtml: DomUtils.getInnerHTML(document),
    tableOfContents,
    readingTimeMinutes: Math.max(1, Math.ceil(hanCount / 400 + wordCount / 200)),
  };
}

/** Runtime validation for the JSONB block union; TS types alone cannot validate requests. */
export function isPostContentBlock(value: unknown): value is PostContentBlock {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const b = value as Record<string, unknown>;
  const str = (x: unknown): x is string => typeof x === 'string' && x.length <= 250000;
  const strs = (x: unknown): x is string[] => Array.isArray(x) && x.length <= 500 && x.every(str);
  const optional = (x: unknown) => x === undefined || str(x);
  const bilingual = (x: unknown) => {
    if (!x || typeof x !== 'object') return false;
    const v = x as Record<string, unknown>;
    return str(v.no) && str(v.title) && str(v.text);
  };
  switch (b.type) {
    case 'heading': case 'paragraph': case 'pullquote': return str(b.text);
    case 'richtext': return str(b.html);
    case 'image': return str(b.url) && (!b.url || /^https?:\/\//i.test(b.url)) && optional(b.caption);
    case 'checklist': return strs(b.items);
    case 'callout': return (b.variant === 'legal' || b.variant === 'disclaimer') && str(b.title) && str(b.text);
    case 'bilingual': return bilingual(b.vi) && bilingual(b.zh) && optional(b.flag);
    case 'table': return strs(b.columns) && Array.isArray(b.rows) && b.rows.length <= 500 && b.rows.every(strs);
    case 'steps': return Array.isArray(b.items) && b.items.length <= 500 && b.items.every((x: unknown) => {
      if (!x || typeof x !== 'object') return false;
      const v = x as Record<string, unknown>;
      return str(v.title) && str(v.desc);
    });
    default: return false;
  }
}

export function sanitizePostBlocks(blocks?: PostContentBlock[] | null): PostContentBlock[] | null {
  if (!Array.isArray(blocks)) return null;
  return blocks.filter(isPostContentBlock).map((b) =>
    b.type === 'richtext' ? { type: 'richtext', html: sanitizePostHtml(b.html) } : b,
  );
}
