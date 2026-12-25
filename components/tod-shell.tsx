import "@fontsource-variable/besley";
import "@fontsource-variable/newsreader/standard-italic.css";
import "@fontsource-variable/newsreader/standard.css";
import "./tod.css";
import Link from "next/link";
import SiteHeader from "@/components/site-header";

// Runs before the first paint, so night readers never get a white flash.
const theme = `try{var t=localStorage.getItem("tod-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t}catch(e){}`;

export default function TodShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="tod">
      <script dangerouslySetInnerHTML={{ __html: theme }} />
      <a className="td-skip" href="#content">Skip to content</a>
      <SiteHeader />
      <main id="content">{children}</main>
      <footer className="td-footer">
        <p>Thoughts Of the Day, by Andreas Kristianto</p>
        <nav aria-label="Footer">
          <Link href="/portofolio">Portfolio</Link>
          <a href="https://getberuang.com">beRuang</a>
          <a href="https://github.com/AndreasKrist">GitHub</a>
          <a href="https://www.linkedin.com/in/andreas-mardohar-kristianto-34951a230/">LinkedIn</a>
        </nav>
      </footer>
    </div>
  );
}
