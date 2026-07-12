"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { saveArticle } from "@/app/studio/actions";
import type { ContentBlock } from "@/lib/articles";
import { ThemeToggle } from "@/components/site-header";
import GridBlockEditor from "@/components/grid-block-editor";
import RichTextEditor from "@/components/rich-text-editor";
import { importArticleMarkdown } from "@/lib/article-import";

type Draft = {
  id?: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  seo_title?: string;
  seo_description?: string;
  featured_image?: string | null;
  content?: ContentBlock[];
  show_on_home?: boolean;
  status?: string;
} | null;
type BlockType = ContentBlock["type"];
const initialBlocks: ContentBlock[] = [
  {
    id: "first",
    type: "paragraph",
    content: "Start wherever the thought starts...",
  },
];
const aiWritingPrompt = `Write a thoughtful, reflective TOD article about: [PUT YOUR TOPIC HERE]

Reply only with the article in the exact Markdown format below. Do not add an introduction, explanation, or code fence.

# Article title
Summary: One or two sentence preview for the archive.

## Main heading

Paragraph text.

> Optional quote.

- Optional bullet point
- Optional bullet point

1. Optional numbered step
2. Optional numbered step

---

[CALLOUT]
An important takeaway.
[/CALLOUT]

Use ## for main headings and ### for smaller headings. Keep the voice personal, clear, and human.`;
const tools: { type: BlockType; label: string; mark: string }[] = [
  { type: "heading", label: "Big heading", mark: "H2" },
  { type: "subheading", label: "Small heading", mark: "H3" },
  { type: "paragraph", label: "Paragraph", mark: "¶" },
  { type: "quote", label: "Quote", mark: "“" },
  { type: "list", label: "Bullet list", mark: "•" },
  { type: "numbered", label: "Numbered list", mark: "1." },
  { type: "callout", label: "Callout", mark: "✦" },
  { type: "divider", label: "Divider", mark: "—" },
  { type: "image", label: "Image", mark: "▧" },
  { type: "grid", label: "Custom grid", mark: "▦" },
];
function defaultContent(type: BlockType) {
  if (type === "quote") return "A line worth keeping.";
  if (type === "list") return "First point\nSecond point\nThird point";
  if (type === "numbered") return "First step\nSecond step\nThird step";
  if (type === "callout") return "A thought worth highlighting.";
  return "";
}

export default function StudioEditor({
  article,
  articles,
  saved,
  error,
}: {
  article: Draft;
  articles: { id: string; title: string; status: string; updated_at: string }[];
  saved?: string;
  error?: string;
}) {
  const [blocks, setBlocks] = useState<ContentBlock[]>(
    article?.content?.length ? article.content : initialBlocks,
  );
  const [title, setTitle] = useState(article?.title || "");
  const [excerpt, setExcerpt] = useState(article?.excerpt || "");
  const [seoTitle, setSeoTitle] = useState(article?.seo_title || "");
  const [seoDescription, setSeoDescription] = useState(article?.seo_description || "");
  const [promptText, setPromptText] = useState(aiWritingPrompt);
  const [copyMessage, setCopyMessage] = useState("");
  const [importDraft, setImportDraft] = useState("");
  const [importMessage, setImportMessage] = useState("");
  const [featuredImage, setFeaturedImage] = useState(
    article?.featured_image || "",
  );
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState("");
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const blockFileRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const intentionRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    document
      .querySelector<HTMLInputElement>('input[name="excerpt"]')
      ?.removeAttribute("required");
  }, []);
  const matchingArticles = useMemo(
    () =>
      articles.filter((item) =>
        item.title.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [articles, search],
  );
  function update(id: string, values: Partial<ContentBlock>) {
    setBlocks((current) =>
      current.map((block) =>
        block.id === id ? { ...block, ...values } : block,
      ),
    );
  }
  function add(type: BlockType) {
    setBlocks((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        type,
        content: defaultContent(type),
        alt: "",
        text:
          type === "image_text"
            ? "Write beside your image. Tell the reader why it matters."
            : "",
        layout: "image-left",
        ratio: "50-50",
        left: { type: "text", content: "" },
        right: { type: "text", content: "" },
      },
    ]);
  }
  function remove(id: string) {
    setBlocks((current) =>
      current.length > 1 ? current.filter((block) => block.id !== id) : current,
    );
  }
  function move(sourceId: string, targetId: string) {
    if (sourceId === targetId) return;
    setBlocks((current) => {
      const source = current.findIndex((block) => block.id === sourceId);
      const target = current.findIndex((block) => block.id === targetId);
      if (source < 0 || target < 0) return current;
      const next = [...current];
      const [item] = next.splice(source, 1);
      next.splice(target, 0, item);
      return next;
    });
  }
  function moveBy(id: string, amount: number) {
    setBlocks((current) => {
      const index = current.findIndex((block) => block.id === id);
      const nextIndex = index + amount;
      if (index < 0 || nextIndex < 0 || nextIndex >= current.length)
        return current;
      const next = [...current];
      [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
      return next;
    });
  }
  function chooseIntention(value: "draft" | "publish") {
    if (intentionRef.current) intentionRef.current.value = value;
  }
  function importDraftIntoEditor() {
    const imported = importArticleMarkdown(importDraft);
    if (!imported.blocks.length) {
      setImportMessage("I could not find any article blocks. Paste the Markdown draft itself, without an introduction from the AI.");
      return;
    }
    const hasWrittenBlocks = blocks.some((block) => block.content && block.content !== initialBlocks[0].content);
    if (hasWrittenBlocks && !window.confirm("Replace the current editor blocks with this imported AI draft?")) return;
    setBlocks(imported.blocks);
    if (imported.title) setTitle(imported.title);
    if (imported.excerpt) setExcerpt(imported.excerpt);
    if (imported.seoTitle) setSeoTitle(imported.seoTitle);
    if (imported.seoDescription) setSeoDescription(imported.seoDescription);
    setImportMessage(`Imported ${imported.blocks.length} editable block${imported.blocks.length === 1 ? "" : "s"}. Review it, then save your draft.`);
  }
  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopyMessage("Copied. Paste it into any AI, replace the topic, then bring its answer back here.");
    } catch {
      setCopyMessage("Clipboard access was blocked. Select the prompt and copy it manually.");
    }
  }
  async function uploadFile(file: File, id: string) {
    setUploadingId(id);
    const form = new FormData();
    form.append("file", file);
    const response = await fetch("/api/upload", { method: "POST", body: form });
    const result = await response.json();
    setUploadingId(null);
    if (!response.ok) {
      window.alert(result.error || "Upload failed.");
      return null;
    }
    return result.url as string;
  }
  async function uploadFeatured(file?: File) {
    if (!file) return;
    const url = await uploadFile(file, "feature");
    if (url) setFeaturedImage(url);
  }
  async function uploadBlockImage(id: string, file?: File) {
    if (!file) return;
    const url = await uploadFile(file, id);
    if (url) update(id, { content: url });
  }
  async function deleteCurrentArticle() {
    if (
      !article?.id ||
      !window.confirm("Delete this draft? This cannot be undone.")
    )
      return;
    setDeleting(true);
    const response = await fetch(`/api/articles/${article.id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      setDeleting(false);
      return window.alert("Could not delete this draft. Please try again.");
    }
    window.location.assign("/studio?deleted=1");
  }
  return (
    <main className="studio-shell">
      <header className="studio-header">
        <a href="/" className="logo">
          T<span>O</span>D<em>®</em>
        </a>
        <p>THE WRITING ROOM</p>
        <div>
          <span>{saved ? `${saved.toUpperCase()}ED` : "AUTHOR ONLY"}</span>
          <a href="/articles">VIEW SITE ↗</a>
          <a href="/studio/commonplace">COMMONPLACE</a>
          <ThemeToggle />
        </div>
      </header>
      <div className="studio-layout">
        <aside className="block-menu">
          <section className="tool-section">
            <p>ADD A BLOCK</p>
            <div className="tool-grid">
              {tools.map((tool) => (
                <button
                  type="button"
                  onClick={() => add(tool.type)}
                  key={tool.type}
                >
                  <b>{tool.mark}</b>
                  <span>{tool.label}</span>
                </button>
              ))}
            </div>
          </section>
        </aside>
        <div className="editor-column">
          <form className="editor-paper" action={saveArticle}>
            <input type="hidden" name="id" value={article?.id || ""} />
            <input
              type="hidden"
              name="content"
              value={JSON.stringify(blocks)}
            />
            <input type="hidden" name="featured_image" value={featuredImage} />
            <input
              ref={intentionRef}
              type="hidden"
              name="intention"
              defaultValue="draft"
            />
            <div className="studio-savebar">
              <span>
                {error
                  ? "Please give it a title."
                  : saved === "publish"
                    ? "Your article is live."
                    : saved === "draft"
                      ? "Draft saved."
                      : article?.status === "published"
                        ? "Published article"
                        : "Unpublished draft"}
              </span>
              <div>
                <button type="submit" onClick={() => chooseIntention("draft")}>
                  SAVE DRAFT
                </button>
                <button
                  type="submit"
                  className="publish-button"
                  onClick={() => chooseIntention("publish")}
                >
                  PUBLISH NOW
                </button>
              </div>
            </div>
            <input
              className="title-input"
              name="title"
              aria-label="Article title"
              placeholder="Give this thought a title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
            <div className="editor-details">
              <span>
                {article?.status === "published"
                  ? "PUBLISHED"
                  : "UNPUBLISHED DRAFT"}
              </span>
              <label className="home-toggle">
                <input
                  name="show_on_home"
                  type="checkbox"
                  defaultChecked={article?.show_on_home ?? true}
                />{" "}
                SHOW ON HOME
              </label>
            </div>
            <div className="field-row">
              <label>
                URL SLUG
                <input
                  name="slug"
                  defaultValue={article?.slug}
                  placeholder="made-from-your-title"
                />
              </label>
              <label>
                SHORT SUMMARY <small>(optional — TOD writes one from your article if blank)</small>
                <input
                  name="excerpt"
                  value={excerpt}
                  onChange={(event) => setExcerpt(event.target.value)}
                  placeholder="A clear one or two sentence preview..."
                />
              </label>
            </div>
            <details className="ai-import-panel ai-prompt-panel" open>
              <summary>ASK AI TO WRITE AN ARTICLE</summary>
              <p>Replace the topic in this ready-made prompt, copy it, ask any AI, then paste the AI’s answer into the importer below.</p>
              <textarea value={promptText} onChange={(event) => { setPromptText(event.target.value); setCopyMessage(""); }} rows={18} aria-label="AI article-writing prompt" />
              <div className="ai-import-actions"><button type="button" onClick={copyPrompt}>COPY PROMPT</button><button type="button" onClick={() => { setPromptText(aiWritingPrompt); setCopyMessage(""); }}>RESET PROMPT</button></div>
              {copyMessage && <p className="ai-import-message">{copyMessage}</p>}
            </details>
            <details className="ai-import-panel">
              <summary>PASTE AN AI DRAFT</summary>
              <p>Ask any AI to write in TOD Markdown, paste its answer here, then import it as editable blocks. This does not save or publish anything.</p>
              <textarea value={importDraft} onChange={(event) => { setImportDraft(event.target.value); setImportMessage(""); }} placeholder={'# Article title\n\nShort summary or opening paragraph.\n\n## Heading\n\nParagraph.\n\n> Quote\n\n- List item\n\n[CALLOUT]\nImportant takeaway.\n[/CALLOUT]'} rows={13} />
              <div className="ai-import-actions"><button type="button" onClick={importDraftIntoEditor}>IMPORT INTO EDITOR</button><button type="button" onClick={() => { setImportDraft(""); setImportMessage(""); }}>CLEAR</button></div>
              {importMessage && <p className="ai-import-message">{importMessage}</p>}
            </details>
            <div className="image-uploader">
              <input
                ref={fileRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={(event) => uploadFeatured(event.target.files?.[0])}
                hidden
              />
              <button type="button" onClick={() => fileRef.current?.click()}>
                {uploadingId === "feature"
                  ? "UPLOADING..."
                  : featuredImage
                    ? "CHANGE FEATURE IMAGE"
                    : "+ ADD FEATURE IMAGE"}
              </button>
              {featuredImage && (
                <img src={featuredImage} alt="Feature preview" />
              )}
            </div>
            <div className="writing-canvas">
              {blocks.map((block, index) => (
                <div
                  className={`editor-block ${block.type} ${draggedId === block.id ? "is-dragging" : ""}`}
                  key={block.id}
                  draggable
                  onDragStart={() => setDraggedId(block.id)}
                  onDragEnd={() => setDraggedId(null)}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={() => {
                    if (draggedId) move(draggedId, block.id);
                    setDraggedId(null);
                  }}
                >
                  <div className="block-label">
                    <label>⋮⋮ {block.type.replace("_", " + ")} block</label>
                    <div>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <button
                        type="button"
                        className="move-button"
                        onClick={() => moveBy(block.id, -1)}
                        disabled={index === 0}
                        aria-label="Move block up"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="move-button"
                        onClick={() => moveBy(block.id, 1)}
                        disabled={index === blocks.length - 1}
                        aria-label="Move block down"
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(block.id)}
                        aria-label="Remove block"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                  {block.type === "divider" ? (
                    <hr />
                  ) : block.type === "heading" ||
                    block.type === "subheading" ? (
                    <input
                      placeholder={
                        block.type === "heading"
                          ? "A bigger heading"
                          : "A smaller heading"
                      }
                      value={block.content}
                      onChange={(event) =>
                        update(block.id, { content: event.target.value })
                      }
                    />
                  ) : block.type === "grid" ? (
                    <GridBlockEditor
                      block={block}
                      update={(values) => update(block.id, values)}
                      upload={async (side, file) => {
                        if (!file) return;
                        const url = await uploadFile(
                          file,
                          `${block.id}-${side}`,
                        );
                        if (url) {
                          const current =
                            side === "left" ? block.left : block.right;
                          update(block.id, {
                            [side]: {
                              ...(current || { type: "image", content: "" }),
                              type: "image",
                              content: url,
                            },
                          });
                        }
                      }}
                    />
                  ) : block.type === "image" || block.type === "image_text" ? (
                    <div
                      className={
                        block.type === "image_text"
                          ? `image-text-editor ${block.layout === "image-right" ? "image-right" : ""}`
                          : "image-editor"
                      }
                    >
                      <div className="image-block-upload">
                        <input
                          ref={(element) => {
                            blockFileRefs.current[block.id] = element;
                          }}
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          hidden
                          onChange={(event) =>
                            uploadBlockImage(block.id, event.target.files?.[0])
                          }
                        />
                        <button
                          type="button"
                          onClick={() =>
                            blockFileRefs.current[block.id]?.click()
                          }
                        >
                          {uploadingId === block.id
                            ? "UPLOADING..."
                            : block.content
                              ? "REPLACE IMAGE"
                              : "+ UPLOAD IMAGE"}
                        </button>
                        {block.content ? (
                          <img
                            src={block.content}
                            alt={block.alt || "Block preview"}
                          />
                        ) : (
                          <p>Choose a file from your device.</p>
                        )}
                        <input
                          className="alt-input"
                          placeholder="Describe this image"
                          value={block.alt || ""}
                          onChange={(event) =>
                            update(block.id, { alt: event.target.value })
                          }
                        />
                      </div>
                      {block.type === "image_text" && (
                        <div className="image-text-copy">
                          <label>
                            LAYOUT{" "}
                            <select
                              value={block.layout || "image-left"}
                              onChange={(event) =>
                                update(block.id, {
                                  layout: event.target.value as
                                    "image-left" | "image-right",
                                })
                              }
                            >
                              <option value="image-left">
                                Image left, text right
                              </option>
                              <option value="image-right">
                                Text left, image right
                              </option>
                            </select>
                          </label>
                          <textarea
                            rows={7}
                            placeholder="Write beside your image..."
                            value={block.text || ""}
                            onChange={(event) =>
                              update(block.id, { text: event.target.value })
                            }
                          />
                        </div>
                      )}
                    </div>
                  ) : block.type === "paragraph" ? (
                    <RichTextEditor value={block.content} onChange={(content) => update(block.id, { content })} />
                  ) : (
                    <textarea
                      aria-label={block.type}
                      rows={
                        block.type === "quote" || block.type === "callout"
                          ? 3
                          : 5
                      }
                      placeholder={
                        block.type === "list" || block.type === "numbered"
                          ? "One item per line..."
                          : "Let the thought take its shape..."
                      }
                      value={block.content}
                      onChange={(event) =>
                        update(block.id, { content: event.target.value })
                      }
                    />
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              className="add-line"
              onClick={() => add("paragraph")}
            >
              + ADD ANOTHER PARAGRAPH
            </button>
            <details className="seo-panel">
              <summary>SEO &amp; AI SEARCH SETTINGS</summary>
              <p>
                These fields keep your result clear and accurate in search,
                social previews, and AI answers.
              </p>
              <label>
                SEO TITLE{" "}
                <input
                  name="seo_title"
                  value={seoTitle}
                  onChange={(event) => setSeoTitle(event.target.value)}
                  maxLength={70}
                  placeholder="Defaults to your article title"
                />
              </label>
              <label>
                SEO DESCRIPTION{" "}
                <textarea
                  name="seo_description"
                  value={seoDescription}
                  onChange={(event) => setSeoDescription(event.target.value)}
                  maxLength={170}
                  placeholder="Defaults to the short summary"
                />
              </label>
            </details>
          </form>
          {article?.id && (
            <div className="delete-form">
              <button
                type="button"
                className="delete-article"
                onClick={deleteCurrentArticle}
                disabled={deleting}
              >
                <span aria-hidden="true">🗑</span> {deleting ? "DELETING..." : "DELETE THIS ARTICLE"}
              </button>
            </div>
          )}
        </div>
        <aside className="thoughts-rail">
          <p>YOUR THOUGHTS</p>
          <a className={!article?.id ? "active-draft" : ""} href="/studio">
            + NEW THOUGHT
          </a>
          <label className="thought-search">
            <span>⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search thoughts"
              aria-label="Search thoughts"
            />
          </label>
          <div className="thought-list">
            {matchingArticles.length ? (
              matchingArticles.map((item) => (
                <a href={`/studio?editing=${item.id}`} key={item.id}>
                  <b>{item.title || "Untitled"}</b>
                  <small>{item.status}</small>
                </a>
              ))
            ) : (
              <p>No matching thoughts.</p>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}
