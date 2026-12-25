import { redirect } from "next/navigation";
import { ThemeToggle } from "@/components/site-header";
import { isAdminEmail, isSupabaseConfigured } from "@/lib/supabase/config";
import { createClientForRequest, createServiceClient } from "@/lib/supabase/server";
import type { CommonplaceEntry } from "@/lib/commonplace";
import { deleteCommonplaceEntry, publishCommonplaceEntry, saveCommonplaceDraft } from "./actions";

type Props = { searchParams: Promise<{ editing?: string; saved?: string; error?: string; deleted?: string }> };

export default async function CommonplaceStudioPage({ searchParams }: Props) {
  if (!isSupabaseConfigured()) return <main className="setup-page"><a href="/" className="logo">T<span>O</span>D<em>®</em></a><h1>THE WRITING ROOM<br />NEEDS ITS KEY.</h1><p>Add the TOD Supabase variables from <code>.dev.vars.example</code>, then restart the app.</p></main>;
  const auth = await createClientForRequest();
  const { data: { user } } = await auth.auth.getUser();
  if (!user || !isAdminEmail(user.email)) redirect("/login");
  const params = await searchParams;
  const db = createServiceClient();
  const [{ data: entries }, { data: editing }] = await Promise.all([
    db.from("commonplace_entries").select("*").order("updated_at", { ascending: false }),
    params.editing ? db.from("commonplace_entries").select("*").eq("id", params.editing).maybeSingle() : Promise.resolve({ data: null }),
  ]);
  const entry = editing as CommonplaceEntry | null;
  return <main className="studio-shell commonplace-studio">
    <header className="studio-header"><a href="/" className="logo">T<span>O</span>D<em>®</em></a><p>THE COMMONPLACE</p><div><span>AUTHOR ONLY</span><a href="/commonplace">VIEW PAGE ↗</a><ThemeToggle /></div></header>
    <div className="commonplace-studio-layout">
      <aside className="commonplace-rail"><a className={!entry ? "active-draft" : ""} href="/studio/commonplace">+ NEW ENTRY</a><a href="/studio">← ARTICLE EDITOR</a><p>YOUR ENTRIES</p>{entries?.length ? <div>{entries.map((item) => <a href={`/studio/commonplace?editing=${item.id}`} key={item.id}><b>{item.source}</b><small>{item.status}</small></a>)}</div> : <small>No entries yet.</small>}</aside>
      <div className="commonplace-editor-column"><form className="commonplace-editor" action={saveCommonplaceDraft}>
        <input type="hidden" name="id" value={entry?.id || ""} />
        <div className="studio-savebar"><span>{params.error === "required" ? "Add both a source and an entry." : params.error === "link" ? "Use a complete http(s) source link." : params.error ? "Could not save that entry." : params.saved === "published" ? "Your commonplace entry is live." : params.saved === "draft" ? "Draft saved." : params.deleted ? "Entry deleted." : entry?.status === "published" ? "Published entry" : "New commonplace entry"}</span><div><button type="submit" formAction={saveCommonplaceDraft}>SAVE DRAFT</button><button type="submit" formAction={publishCommonplaceEntry} className="publish-button">PUBLISH NOW</button></div></div>
        <div className="commonplace-entry-fields"><div className="commonplace-source-field"><label>SOURCE<input name="source" defaultValue={entry?.source} placeholder="Book, person, video, or place" required /></label><label>ADD SOURCE LINK <small>(optional)</small><input name="source_url" type="url" defaultValue={entry?.source_url || ""} placeholder="https://youtube.com/..." /></label><p>The published page shows this as a clean source label, never the full URL.</p></div><div className="commonplace-content-field"><label>THE THING TO KEEP</label><textarea name="content" defaultValue={entry?.content} placeholder="A quotation, sentence, observation, or idea..." required /></div></div>
      </form>{entry?.id && <form action={deleteCommonplaceEntry} className="delete-form commonplace-delete"><input type="hidden" name="id" value={entry.id} /><button className="delete-article">DELETE THIS ENTRY</button></form>}</div>
    </div>
  </main>;
}
