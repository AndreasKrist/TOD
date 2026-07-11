import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PortfolioMotion from "@/components/portfolio-motion";
import ProjectShowcase from "@/components/project-showcase";

const fullName = "Andreas Mardohar Kristianto";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  title: `${fullName} — Portfolio`,
  description: "Portfolio of Andreas Mardohar Kristianto (Andre): digital maker, writer, and creator of Thoughts Of the Day.",
  keywords: ["Andreas Mardohar Kristianto", "Andre Mardohar Kristianto", "Andreas Kristianto", "Andre portfolio", "digital maker Jakarta", "Thoughts Of the Day"],
  alternates: { canonical: "/portofolio" },
  authors: [{ name: fullName, url: `${siteUrl}/portofolio` }],
  creator: fullName,
  publisher: fullName,
  category: "portfolio",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { type: "website", url: "/portofolio", siteName: fullName, title: `${fullName} — Portfolio`, description: "Digital work, experiments, and thoughts by Andreas Mardohar Kristianto.", images: [{ url: "/andre.jpg", width: 828, height: 1104, alt: "Andreas Mardohar Kristianto" }] },
  twitter: { card: "summary_large_image", title: `${fullName} — Portfolio`, description: "Digital work, experiments, and thoughts by Andreas Mardohar Kristianto.", images: ["/andre.jpg"] },
};

const marks = ["Ideas into interfaces", "Writing into archives", "Systems with soul", "Always in progress"];
const structuredData = { "@context": "https://schema.org", "@graph": [{ "@type": "Person", "@id": `${siteUrl}/#andreas-mardohar-kristianto`, name: fullName, alternateName: ["Andre Mardohar Kristianto", "Andreas Kristianto", "Andre"], url: `${siteUrl}/portofolio`, image: `${siteUrl}/andre.jpg`, jobTitle: "Digital Maker", description: "Digital maker, writer, and creator of Thoughts Of the Day.", knowsAbout: ["Digital design", "Writing", "Digital products", "Creative technology"] }, { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: `${fullName} — Portfolio`, url: siteUrl, publisher: { "@id": `${siteUrl}/#andreas-mardohar-kristianto` }, inLanguage: "en" }, { "@type": "WebPage", "@id": `${siteUrl}/portofolio#webpage`, name: `${fullName} — Portfolio`, url: `${siteUrl}/portofolio`, about: { "@id": `${siteUrl}/#andreas-mardohar-kristianto` }, isPartOf: { "@id": `${siteUrl}/#website` } }] };

export default function PortfolioPage() {
  return <main className="portfolio portfolio-motion-shell"><PortfolioMotion /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <nav className="portfolio-nav" aria-label="Portfolio navigation"><Link className="portfolio-monogram" href="/portofolio" aria-label="Andre's portfolio home">A<span>/</span></Link><div className="portfolio-nav-links"><a href="#work">Work</a><a href="#about">About</a><Link href="/TOD">TOD</Link></div><a className="portfolio-hello" href="#contact">Let&apos;s talk <span>↗</span></a></nav>
    <section className="portfolio-hero" id="top"><div className="portfolio-hero-copy"><p className="portfolio-kicker"><span /> {fullName.toUpperCase()} · INDEPENDENT DIGITAL MAKER</p><h1 aria-label="Andre makes things"><span className="portfolio-title-wrap"><span className="portfolio-title-line">ANDRE</span></span><span className="portfolio-title-wrap"><span className="portfolio-title-line portfolio-title-script">makes</span></span><span className="portfolio-title-wrap"><span className="portfolio-title-line portfolio-title-last">THINGS.</span></span></h1><p className="portfolio-hero-summary">Digital experiments, thoughtful interfaces, and a growing archive of things worth keeping.</p><div className="portfolio-coordinates"><span>PORTFOLIO / 2026</span><span>JAKARTA, ID</span></div></div><div className="portfolio-hero-art hero-photo-art" aria-label="Portrait of Andreas Mardohar Kristianto"><div className="hero-art-grid" /><div className="hero-photo-frame"><Image src="/andre.jpg" alt="Andreas Mardohar Kristianto" fill priority sizes="(max-width: 760px) 100vw, 44vw" /><span className="hero-eye-mask">LOOKING<br />AWAY</span></div><div className="hero-photo-label"><span>HELLO, I&apos;M</span><b>ANDRE</b><p>DESIGNING<br />IN PUBLIC</p></div><div className="hero-orbit-tag">CURIOUS<br />BY DEFAULT</div><a className="portfolio-scroll" href="#about">SCROLL TO EXPLORE <span>↓</span></a></div></section>
    <section className="portfolio-intro" id="about"><div className="portfolio-intro-side" data-portfolio-reveal><p className="portfolio-section-label">01 / A LITTLE INTRODUCTION</p><div className="intro-portrait"><Image src="/andre2.jpg" alt="Andreas Mardohar Kristianto in profile" fill sizes="(max-width: 760px) 86vw, 28vw" /></div><span>ANDREAS M. KRISTIANTO / 02</span></div><div className="portfolio-intro-main"><h2 data-portfolio-reveal>I make room for <i>ideas</i> to become things people can use, read, and remember.</h2><p className="portfolio-body" data-portfolio-reveal>This is my small corner of the internet: a growing collection of projects, experiments, and thoughts made with care. I like clear systems, expressive details, and work that feels human.</p><a className="portfolio-pill" href="#work" data-portfolio-reveal>SEE THE WORK <span>↓</span></a><div className="portfolio-mark-grid" data-portfolio-reveal>{marks.map((mark, index) => <div key={mark}><b>0{index + 1}</b><span>{mark}</span></div>)}</div></div></section>
    <ProjectShowcase />
    <section className="portfolio-contact" id="contact"><p className="portfolio-section-label" data-portfolio-reveal>03 / KEEP IN TOUCH</p><h2 data-portfolio-reveal>Have an idea?<br /><i>Let&apos;s make it real.</i></h2><a href="mailto:hello@example.com" data-portfolio-reveal>SAY HELLO <span>↗</span></a></section>
    <footer className="portfolio-footer"><Link className="portfolio-monogram" href="#top">A<span>/</span></Link><p>© 2026 {fullName.toUpperCase()}</p><p>BUILT WITH CURIOSITY.</p></footer>
  </main>;
}
