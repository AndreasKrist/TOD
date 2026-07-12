import type { ContentBlock } from "./articles";
import { sanitizeInlineHtml } from "./inline-format";

export type ImportedArticle = {
  title: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  blocks: ContentBlock[];
};

const metadataLabels: Record<string, keyof Omit<ImportedArticle, "blocks">> = {
  title: "title", summary: "excerpt", excerpt: "excerpt", "seo title": "seoTitle", "seo description": "seoDescription",
};

function cleanInline(value: string) {
  const escaped = value.trim().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return sanitizeInlineHtml(escaped.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/__([^_]+)__/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>").replace(/(^|[^_])_([^_\n]+)_(?!_)/g, "$1<em>$2</em>"));
}

function plainText(value: string) { return value.replace(/[*_`]/g, "").trim(); }
function isBlockStart(line: string) { return /^(#{1,3}\s+|>\s?|[-*+]\s+|\d+[.)]\s+|---+$|\[CALLOUT\]\s*$)/i.test(line); }

/** Converts the simple Markdown prompt format shown in the editor into TOD blocks. */
export function importArticleMarkdown(value: string): ImportedArticle {
  const lines = value.replace(/\r\n?/g, "\n").trim().split("\n");
  const result: ImportedArticle = { title: "", excerpt: "", seoTitle: "", seoDescription: "", blocks: [] };
  let counter = 0;
  const makeId = () => globalThis.crypto?.randomUUID?.() ?? `import-${Date.now()}-${counter++}`;
  const add = (type: ContentBlock["type"], content: string) => { if (content.trim()) result.blocks.push({ id: makeId(), type, content: cleanInline(content) }); };

  for (let index = 0; index < lines.length;) {
    const line = lines[index].trim();
    if (!line) { index += 1; continue; }
    const metadata = line.match(/^([a-z ]+):\s*(.+)$/i);
    if (!result.blocks.length && metadata) {
      const field = metadataLabels[metadata[1].toLowerCase().trim()];
      if (field) { result[field] = plainText(metadata[2]); index += 1; continue; }
    }
    if (/^#\s+/.test(line)) {
      if (!result.title) result.title = plainText(line.replace(/^#\s+/, ""));
      else add("heading", line.replace(/^#\s+/, ""));
      index += 1;
      continue;
    }
    if (/^##\s+/.test(line)) { add("heading", line.replace(/^##\s+/, "")); index += 1; continue; }
    if (/^###\s+/.test(line)) { add("subheading", line.replace(/^###\s+/, "")); index += 1; continue; }
    if (/^---+$/.test(line)) { result.blocks.push({ id: makeId(), type: "divider", content: "" }); index += 1; continue; }
    if (/^\[CALLOUT\]\s*$/i.test(line)) {
      const callout: string[] = []; index += 1;
      while (index < lines.length && !/^\[\/CALLOUT\]\s*$/i.test(lines[index].trim())) { callout.push(lines[index]); index += 1; }
      if (index < lines.length) index += 1;
      add("callout", callout.join("\n")); continue;
    }
    if (/^>\s?/.test(line)) {
      const quote: string[] = [];
      while (index < lines.length && /^>\s?/.test(lines[index].trim())) { quote.push(lines[index].trim().replace(/^>\s?/, "")); index += 1; }
      add("quote", quote.join("\n")); continue;
    }
    if (/^[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^[-*+]\s+/.test(lines[index].trim())) { items.push(lines[index].trim().replace(/^[-*+]\s+/, "")); index += 1; }
      add("list", items.join("\n")); continue;
    }
    if (/^\d+[.)]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+[.)]\s+/.test(lines[index].trim())) { items.push(lines[index].trim().replace(/^\d+[.)]\s+/, "")); index += 1; }
      add("numbered", items.join("\n")); continue;
    }
    const paragraph: string[] = [];
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index].trim())) { paragraph.push(lines[index].trim()); index += 1; }
    add("paragraph", paragraph.join("\n"));
  }
  if (!result.seoTitle) result.seoTitle = result.title;
  if (!result.seoDescription) result.seoDescription = result.excerpt;
  return result;
}
