import type { Metadata } from "next";
import PortfolioMotion from "@/components/portfolio-motion";
import ProjectShowcase from "@/components/project-showcase";
import DesignDesk from "@/components/design-desk";
import { Email } from "@/components/portfolio-details";
import AboutAndre from "@/components/about-andre";
import Journey from "@/components/journey";
import { siteUrl } from "@/lib/articles";
import { portfolioProjects } from "@/lib/portfolio-projects";

const fullName = "Andreas Mardohar Kristianto";
const title = fullName + " | Software Designer";
const description = "Andre is a software designer and developer in Jakarta, Indonesia. Explore his web and mobile projects, from personal finance to healthcare.";
const url = siteUrl("/portofolio");
const image = "/andre2.jpg";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [fullName, "Andreas Kristianto", "Andre portfolio", "software designer Jakarta", "mobile app developer", "Thoughts Of the Day"],
  alternates: { canonical: url },
  authors: [{ name: fullName, url }],
  creator: fullName,
  publisher: fullName,
  category: "portfolio",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { type: "website", url, siteName: fullName, title, description, images: [{ url: image, alt: fullName }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const person = { "@id": siteUrl("/#andreas-mardohar-kristianto") };
const website = { "@id": siteUrl("/#website") };
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      ...person,
      name: fullName,
      alternateName: ["Andreas Kristianto", "Andre"],
      url,
      image: siteUrl("/andre.webp"),
      jobTitle: "Software Designer",
      description,
      knowsAbout: ["Product design", "Interaction design", "Mobile app development", "Software development", "Writing", "Classical philosophy"],
      sameAs: [
        "https://github.com/AndreasKrist",
        "https://www.linkedin.com/in/andreas-mardohar-kristianto-34951a230/",
      ],
    },
    { "@type": "WebSite", ...website, name: title, url: siteUrl(), publisher: person, inLanguage: "en" },
    { "@type": "ProfilePage", "@id": url + "#webpage", name: title, url, mainEntity: person, isPartOf: website },
  ],
};

export default function PortfolioPage() {
  return (
    <DesignDesk projects={portfolioProjects.map(({ slug, title }) => ({ slug, title }))}>
      <PortfolioMotion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <ProjectShowcase />
      <Journey />
      <AboutAndre />
      <section className="pf-contact" id="contact">
        <div data-portfolio-reveal>
          <h2>Let’s <em>talk.</em></h2>
          <Email />
        </div>
      </section>
    </DesignDesk>
  );
}
