import "@fontsource-variable/geist";
import "@fontsource-variable/newsreader/standard-italic.css";
import "@fontsource-variable/newsreader/standard.css";
import "./portfolio.css";
import PortfolioNav from "@/components/portfolio-nav";
import Link from "next/link";
import { ArrowTopRightIcon, ArrowUpIcon } from "@radix-ui/react-icons";

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="portfolio" id="top">
      <a href="#content" className="pf-skip">Skip to content</a>
      <PortfolioNav />
      {children}
      <footer className="pf-footer pf-wrap">
        <span>© {new Date().getFullYear()} Andreas Mardohar Kristianto</span>
        <div>
          <a href="https://github.com/AndreasKrist">GitHub <ArrowTopRightIcon /></a>
          <a href="https://www.linkedin.com/in/andreas-mardohar-kristianto-34951a230/">LinkedIn <ArrowTopRightIcon /></a>
          <Link href="/TOD">TOD <ArrowTopRightIcon /></Link>
        </div>
        <a href="#top">Back to top <ArrowUpIcon /></a>
      </footer>
    </div>
  );
}
