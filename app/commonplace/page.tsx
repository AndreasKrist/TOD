import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import { getPublishedCommonplaceEntries } from "@/lib/commonplace";
import { siteUrl } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Commonplace — TOD",
  description: "A collection of quotations, ideas, and useful fragments worth keeping.",
  alternates: { canonical: siteUrl("/commonplace") },
};

export default async function CommonplacePage() {
  const entries = await getPublishedCommonplaceEntries();
  return <><SiteHeader /><main className="commonplace-page">
    <p className="eyebrow"><span /> A COMMONPLACE BOOK</p>
    <h1>THINGS<br /><i>TO KEEP</i></h1>
    <p className="commonplace-intro">Lines, ideas, and discoveries that deserve another look.</p>
    {entries.length ? <div className="commonplace-list">{entries.map((entry) => <article key={entry.id}>
      <div className="commonplace-source"><span>SOURCE</span>{entry.source_url ? <a href={entry.source_url} target="_blank" rel="noreferrer">{entry.source} <b>↗</b></a> : <p>{entry.source}</p>}</div>
      <blockquote>{entry.content}</blockquote>
    </article>)}</div> : <p className="empty-state">The commonplace book is waiting for its first entry.</p>}
  </main></>;
}
