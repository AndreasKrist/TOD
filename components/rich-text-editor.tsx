"use client";

import { useEffect, useRef } from "react";
import { sanitizeInlineHtml } from "@/lib/inline-format";

export default function RichTextEditor({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const editor = useRef<HTMLDivElement>(null);
  const safeValue = sanitizeInlineHtml(value);
  useEffect(() => { if (editor.current && editor.current.innerHTML !== safeValue) editor.current.innerHTML = safeValue; }, [safeValue]);
  function format(command: "bold" | "italic" | "strikeThrough" | "removeFormat") { editor.current?.focus(); document.execCommand(command); if (editor.current) onChange(sanitizeInlineHtml(editor.current.innerHTML)); }
  function pastePlainText(event: React.ClipboardEvent<HTMLDivElement>) { event.preventDefault(); document.execCommand("insertText", false, event.clipboardData.getData("text/plain")); if (editor.current) onChange(sanitizeInlineHtml(editor.current.innerHTML)); }
  return <div className="rich-text-editor"><div className="rich-toolbar" aria-label="Text formatting"><button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => format("bold")} aria-label="Bold"><b>B</b></button><button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => format("italic")} aria-label="Italic"><i>I</i></button><button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => format("strikeThrough")} aria-label="Strikethrough"><s>S</s></button><button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => format("removeFormat")} aria-label="Clear formatting">Clear</button></div><div ref={editor} className="rich-editable" contentEditable suppressContentEditableWarning data-placeholder="Write your paragraph..." onInput={(event) => onChange(sanitizeInlineHtml(event.currentTarget.innerHTML))} onPaste={pastePlainText} /></div>;
}
