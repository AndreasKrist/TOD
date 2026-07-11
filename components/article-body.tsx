import type { ContentBlock } from "@/lib/articles";
import { sanitizeInlineHtml } from "@/lib/inline-format";

export default function ArticleBody({ blocks }: { blocks: ContentBlock[] }) {
  return <div className="article-body">{blocks.map((block) => {
    if (block.type === "heading") return <h2 key={block.id}>{block.content}</h2>;
    if (block.type === "subheading") return <h3 key={block.id}>{block.content}</h3>;
    if (block.type === "quote") return <blockquote key={block.id}>{block.content}</blockquote>;
    if (block.type === "list") return <ul key={block.id}>{block.content.split("\n").filter(Boolean).map((item, index) => <li key={index}>{item}</li>)}</ul>;
    if (block.type === "numbered") return <ol key={block.id}>{block.content.split("\n").filter(Boolean).map((item, index) => <li key={index}>{item}</li>)}</ol>;
    if (block.type === "callout") return <aside className="article-callout" key={block.id}>{block.content}</aside>;
    if (block.type === "divider") return <hr key={block.id} />;
    if (block.type === "image_text") return <section className={`article-image-text ${block.layout === "image-right" ? "image-right" : ""}`} key={block.id}><img src={block.content} alt={block.alt || "Article image"} /><p>{block.text}</p></section>;
    if (block.type === "grid") return <section className={`article-grid article-grid-${block.ratio || "50-50"}`} key={block.id}>{[block.left, block.right].map((cell, index) => cell?.type === "image" ? <img key={index} src={cell.content} alt={cell.alt || "Article image"} /> : <p key={index}>{cell?.content}</p>)}</section>;
    if (block.type === "image") return <figure key={block.id}><img src={block.content} alt={block.alt || "Article image"} /><figcaption>{block.alt}</figcaption></figure>;
    return <p key={block.id} dangerouslySetInnerHTML={{ __html: sanitizeInlineHtml(block.content) }} />;
  })}</div>;
}
