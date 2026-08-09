import type { Metadata } from "next";
import TodHome from "@/components/tod-home";
import { siteUrl } from "@/lib/articles";

const title = "TOD — Thoughts Of the Day";
const description = "Essays on faith, philosophy, and the occasional line of code, by Andreas Mardohar Kristianto.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Thoughts Of the Day", "TOD", "Andreas Kristianto", "essays", "philosophy blog", "faith and code", "commonplace book"],
  alternates: { canonical: siteUrl("/TOD") },
  openGraph: { type: "website", url: siteUrl("/TOD"), siteName: title, title, description },
  twitter: { card: "summary_large_image", title, description },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${siteUrl("/TOD")}#blog`,
  name: title,
  description,
  url: siteUrl("/TOD"),
  inLanguage: "en",
  author: {
    "@type": "Person",
    "@id": `${siteUrl()}/#andreas-mardohar-kristianto`,
    name: "Andreas Mardohar Kristianto",
    alternateName: ["Andreas Kristianto", "Andre Mardohar Kristianto", "Andre"],
    url: siteUrl("/portofolio"),
    sameAs: [
      "https://github.com/AndreasKrist",
      "https://www.linkedin.com/in/andreas-mardohar-kristianto-34951a230/",
    ],
  },
};

export default function TodPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <TodHome />
  </>;
}
