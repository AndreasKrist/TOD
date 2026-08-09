import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PortfolioMotion from "@/components/portfolio-motion";
import ProjectShowcase from "@/components/project-showcase";
import { siteUrl as getSiteUrl } from "@/lib/articles";

const fullName = "Andreas Mardohar Kristianto";
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: { absolute: `${fullName} — Portfolio` },
  description: "Portfolio of Andreas Mardohar Kristianto (Andre): software developer, abnormal thinker, and creator of Thoughts Of the Day.",
  keywords: ["Andreas Mardohar Kristianto", "Andre Mardohar Kristianto", "Andreas Kristianto", "Andre portfolio", "software developer Jakarta", "mobile app developer", "Thoughts Of the Day"],
  alternates: { canonical: "/portofolio" },
  authors: [{ name: fullName, url: `${siteUrl}/portofolio` }],
  creator: fullName,
  publisher: fullName,
  category: "portfolio",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { type: "website", url: "/portofolio", siteName: fullName, title: `${fullName} — Portfolio`, description: "Software, mobile products, and thoughts by Andreas Mardohar Kristianto.", images: [{ url: "/andre.webp", width: 828, height: 1104, alt: "Andreas Mardohar Kristianto" }] },
  twitter: { card: "summary_large_image", title: `${fullName} — Portfolio`, description: "Software, mobile products, and thoughts by Andreas Mardohar Kristianto.", images: ["/andre.webp"] },
};

const marks = ["Websites", "Mobile apps", "Articles", "Experiments"];
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#andreas-mardohar-kristianto`,
      name: fullName,
      alternateName: ["Andre Mardohar Kristianto", "Andreas Kristianto", "Andre"],
      url: `${siteUrl}/portofolio`,
      image: `${siteUrl}/andre.webp`,
      jobTitle: "Software Developer",
      description: "Software developer, abnormal thinker, and creator of Thoughts Of the Day.",
      knowsAbout: ["Mobile app development", "Software development", "Digital products", "Writing", "Classical philosophy"],
      sameAs: [
        "https://github.com/AndreasKrist",
        "https://www.linkedin.com/in/andreas-mardohar-kristianto-34951a230/",
      ],
    },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: `${fullName} — Portfolio`, url: siteUrl, publisher: { "@id": `${siteUrl}/#andreas-mardohar-kristianto` }, inLanguage: "en" },
    { "@type": "ProfilePage", "@id": `${siteUrl}/portofolio#webpage`, name: `${fullName} — Portfolio`, url: `${siteUrl}/portofolio`, mainEntity: { "@id": `${siteUrl}/#andreas-mardohar-kristianto` }, isPartOf: { "@id": `${siteUrl}/#website` } },
  ],
};

export default function PortfolioPage() {
  return <main className="portfolio portfolio-motion-shell">
    <PortfolioMotion />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <nav className="portfolio-nav" aria-label="Portfolio navigation">
      <Link className="portfolio-monogram" href="/portofolio" aria-label="Andre's portfolio home">A<span>/</span></Link>
      <div className="portfolio-nav-links"><a href="#top">Home</a><a href="#about">About</a><a href="#work">Work</a><span className="portfolio-nav-divider" aria-hidden="true">|</span><Link href="/TOD">TOD</Link></div>
      <a className="portfolio-hello" href="#contact">Let&apos;s talk <span>↗</span></a>
    </nav>
    <section className="portfolio-hero" id="top">
      <div className="portfolio-hero-copy">
        <p className="portfolio-kicker"><span /> {fullName.toUpperCase()} · SOFTWARE DEVELOPER &amp; ABNORMAL THINKER</p>
        <h1 aria-label="Andre makes things"><span className="portfolio-title-wrap"><span className="portfolio-title-line">ANDRE</span></span><span className="portfolio-title-wrap"><span className="portfolio-title-line portfolio-title-script">makes</span></span><span className="portfolio-title-wrap"><span className="portfolio-title-line portfolio-title-last">THINGS.</span></span></h1>
        <p className="portfolio-hero-summary">I turn abstractions into ideas, and ideas into things that matter. I make good things better.</p>
        <div className="portfolio-coordinates"><span>PORTFOLIO / 2026</span><span>JAKARTA, ID</span></div>
      </div>
      <div className="portfolio-hero-art hero-photo-art" aria-label="Portrait of Andreas Mardohar Kristianto">
        <div className="hero-art-grid" />
        <div className="hero-photo-frame"><Image src="/andre.webp" alt="Andreas Mardohar Kristianto" fill priority sizes="(max-width: 760px) 100vw, 44vw" /></div>
        <div className="hero-photo-label"><span>HELLO, I&apos;M</span><b>ANDRE</b><p>I BUILD SOFTWARE<br />I BUILD EXPERIENCE<br />I DO PHILOSOPHY</p></div>
        <div className="hero-orbit-tag">I THINK<br />WHAT I DO</div>
        <a className="portfolio-scroll" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
      </div>
    </section>
    <section className="portfolio-intro" id="about">
      <div className="portfolio-intro-side" data-portfolio-reveal><p className="portfolio-section-label">01 / A LITTLE INTRODUCTION</p><div className="intro-portrait"><Image src="/andre2.jpg" alt="Andreas Mardohar Kristianto in profile" fill sizes="(max-width: 760px) 86vw, 28vw" /></div><span>ANDREAS M. KRISTIANTO / 02</span></div>
      <div className="portfolio-intro-main">
        <h2 data-portfolio-reveal>I make things by <i>contemplating</i> what they could become.</h2>
        <div className="portfolio-body" data-portfolio-reveal>
          <p>I am better with AI because I am a contemplator. I write 100% of my code with AI because I can utilize it 100%. When I am doing nothing, I start thinking about something. I spend my time reading great books: the essential ones, the classic ones, the anti-slop ones. I am always interested in becoming great, in becoming One. I always search for freedom, though for me, freedom is where my mind keeps thinking—even though my mind cannot stop thinking.</p>
        </div>
        <a className="portfolio-pill" href="#work" data-portfolio-reveal>SEE THE WORK <span>↓</span></a>
        <div className="portfolio-mark-grid" data-portfolio-reveal>{marks.map((mark, index) => <div key={mark}><b>0{index + 1}</b><span>{mark}</span></div>)}</div>
      </div>
    </section>
    <ProjectShowcase />
    <section className="portfolio-contact" id="contact"><p className="portfolio-section-label" data-portfolio-reveal>03 / KEEP IN TOUCH</p><h2 data-portfolio-reveal>Have an idea?<br /><i>Let&apos;s make it real.</i></h2><a href="mailto:andreaskrist2004@gmail.com" data-portfolio-reveal>SAY HELLO <span>↗</span></a></section>
    <footer className="portfolio-footer"><Link className="portfolio-monogram" href="#top">A<span>/</span></Link><p>© 2026 {fullName.toUpperCase()}</p><p>BUILT WITH CURIOSITY.</p></footer>
  </main>;
}
