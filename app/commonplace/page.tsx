import type { Metadata } from "next";
import Link from "next/link";
import TodShell from "@/components/tod-shell";
import { getPublishedCommonplaceEntries } from "@/lib/commonplace";
import { siteUrl } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Commonplace — TOD",
  description: "A collection of quotations, ideas, and useful fragments worth keeping.",
  alternates: { canonical: siteUrl("/commonplace") },
};

export default async function CommonplacePage() {
  const entries = await getPublishedCommonplaceEntries();
  return (
    <TodShell>
      <div className="td-wrap td-page">
        <h1>Commonplace book</h1>
        <p className="td-dek">Lines, ideas and discoveries from other people that deserve another look.</p>
        {entries.length ? (
          <div className="td-quotes">
            {entries.map((entry) => (
              <figure key={entry.id}>
                <blockquote>{entry.content}</blockquote>
                <figcaption>
                  {entry.source_url ? <a href={entry.source_url} target="_blank" rel="noreferrer">{entry.source}</a> : entry.source}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : <p className="td-empty">Nothing kept yet. <Link href="/articles">Read the thoughts instead.</Link></p>}
      </div>
    </TodShell>
  );
}
