"use client";

import { useRef } from "react";
import type { ContentBlock, GridCell } from "@/lib/articles";

const ratios = ["50-50", "60-40", "75-25", "40-60", "25-75"] as const;
const emptyCell: GridCell = { type: "text", content: "" };

export default function GridBlockEditor({ block, update, upload }: { block: ContentBlock; update: (values: Partial<ContentBlock>) => void; upload: (side: "left" | "right", file?: File) => void }) {
  const leftFile = useRef<HTMLInputElement>(null); const rightFile = useRef<HTMLInputElement>(null);
  const left = block.left || emptyCell; const right = block.right || emptyCell;
  function setCell(side: "left" | "right", values: Partial<GridCell>) { const current = side === "left" ? left : right; update({ [side]: { ...current, ...values } }); }
  function cellEditor(side: "left" | "right", cell: GridCell, ref: React.RefObject<HTMLInputElement | null>) { return <div className="grid-cell-editor"><div className="grid-cell-head"><strong>{side} column</strong><select value={cell.type} onChange={(event) => setCell(side, { type: event.target.value as GridCell["type"], content: "", alt: "" })}><option value="text">Text</option><option value="image">Image</option></select></div>{cell.type === "image" ? <><input ref={ref} type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden onChange={(event) => upload(side, event.target.files?.[0])} /><button type="button" className="grid-upload" onClick={() => ref.current?.click()}>{cell.content ? "REPLACE IMAGE" : "UPLOAD IMAGE"}</button>{cell.content ? <img src={cell.content} alt={cell.alt || "Grid preview"} /> : <p>Upload an image for this column.</p>}<input className="alt-input" placeholder="Describe this image" value={cell.alt || ""} onChange={(event) => setCell(side, { alt: event.target.value })} /></> : <textarea rows={8} placeholder={`Write in the ${side} column...`} value={cell.content} onChange={(event) => setCell(side, { content: event.target.value })} />}</div>; }
  return <div className="grid-block-editor"><label className="grid-ratio-label">GRID RATIO<select value={block.ratio || "50-50"} onChange={(event) => update({ ratio: event.target.value as ContentBlock["ratio"] })}>{ratios.map((ratio) => <option value={ratio} key={ratio}>{ratio.replace("-", " / ")}</option>)}</select></label><div className={`grid-cells grid-ratio-${block.ratio || "50-50"}`}>{cellEditor("left", left, leftFile)}{cellEditor("right", right, rightFile)}</div></div>;
}
