import { getPublishedArticles, siteUrl } from "@/lib/articles";
import { portfolioProjects } from "@/lib/portfolio-projects";

export async function GET() {
  const articles = await getPublishedArticles();

  const lines = [
    "# Andreas Mardohar Kristianto",
    "",
    "> Software developer, abnormal thinker, and creator of Thoughts Of the Day (TOD). Builds LMS platforms, mobile apps, and CRM/project management tools. Based in Jakarta, Indonesia.",
    "",
    "## Portfolio",
    `- [Portfolio](${siteUrl("/portofolio")}): Work, background, and how to get in touch.`,
    ...portfolioProjects.map((project) => `- [${project.title}](${siteUrl(`/portofolio/work/${project.slug}`)}): ${project.description}`),
    "",
    "## TOD — Thoughts Of the Day",
    `- [TOD](${siteUrl("/TOD")}): Essays on faith, philosophy, and the occasional line of code.`,
    `- [Articles](${siteUrl("/articles")}): The complete archive of published essays.`,
    `- [Commonplace](${siteUrl("/commonplace")}): A collection of quotations, ideas, and useful fragments worth keeping.`,
    "",
    "## Recent articles",
    ...(articles.length
      ? articles.slice(0, 25).map((article) => `- [${article.title}](${siteUrl(`/articles/${article.slug}`)}): ${article.seo_description || article.excerpt}`)
      : ["- No articles published yet."]),
  ];

  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
