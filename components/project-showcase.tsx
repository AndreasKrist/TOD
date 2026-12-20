import Image from "next/image";
import Link from "next/link";
import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import { portfolioProjects, type PortfolioProject } from "@/lib/portfolio-projects";
import { WorkView } from "./portfolio-details";

function ProjectCover({ project }: { project: PortfolioProject }) {
  const mobile = project.slug === "bojawi" || project.slug === "itel-app";
  return (
    <div className={"pf-cover pf-" + project.slug}>
      {mobile ? (
        // Three individual phone frames from the original App Store screen capture.
        <div className="pf-phones">
          {[0, 1, 2].map(index => (
            <div key={index}>
              <Image src={project.cover.src} alt={index === 0 ? project.cover.alt : ""} width={1344} height={896}
                sizes="(max-width: 760px) 135vw, 65vw" />
            </div>
          ))}
        </div>
      ) : (
        <Image src={project.cover.src} alt={project.cover.alt} width={1902} height={976}
          sizes="(max-width: 760px) 90vw, 50vw" />
      )}
    </div>
  );
}

export default function ProjectShowcase() {
  return (
    <section className="pf-work pf-wrap" id="work">
      <WorkView>
        {portfolioProjects.map(project => (
          <article key={project.slug} data-portfolio-reveal>
            <Link href={"/portofolio/work/" + project.slug} aria-label={"View " + project.title + " case study"}>
              <ProjectCover project={project} />
              <div className="pf-caption">
                <h3>{project.title}</h3>
                <p>{project.cardTitle.split("\n")[1]}{project.availability === "COMING SOON" && " (coming soon)"}</p>
                <span>{project.kind}</span>
                <ArrowTopRightIcon />
              </div>
            </Link>
          </article>
        ))}
      </WorkView>
    </section>
  );
}
