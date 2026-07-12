export type CaseStudyStep = { label: string; title: string; copy: string };

export type PortfolioProject = {
  slug: "saku" | "bojawi" | "crm-pm";
  number: string;
  kind: string;
  eyebrow: string;
  mark: string;
  orbit: string;
  title: string;
  cardTitle: string;
  description: string;
  role: string;
  status: string;
  brief: string;
  outcome: string;
  metrics: string[];
  steps: CaseStudyStep[];
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "saku", number: "01", kind: "THESIS PROJECT", eyebrow: "RESEARCH / EVALUATE", mark: "SK", orbit: "SUS +\nANOVA",
    title: "SAKU", cardTitle: "SAKU —\nThesis project", description: "A thesis project supported by real usability evaluation data, including SUS and ANOVA findings.",
    role: "Research · Product design · Evaluation", status: "Case study ready to expand",
    brief: "SAKU turns a thesis project into a product story: start with the human problem, show the decisions behind the interface, then let the evaluation explain what worked.",
    outcome: "The case study is grounded in actual usability evaluation. Use this page to connect the interface decisions to your SUS and ANOVA findings—not just show screens.",
    metrics: ["SUS score — add your final result", "ANOVA finding — add your key comparison", "Participants — add your study count"],
    steps: [
      { label: "01 / CONTEXT", title: "Start with the question", copy: "Explain the problem your thesis set out to solve, who felt it, and what made the existing experience insufficient." },
      { label: "02 / DESIGN", title: "Make the system legible", copy: "Use this section for your information architecture, key flows, and the moments where research changed the interface." },
      { label: "03 / EVALUATION", title: "Let the evidence speak", copy: "Place your SUS and ANOVA results here, with one clear interpretation of what they mean for the product." },
    ],
  },
  {
    slug: "bojawi", number: "02", kind: "IOS WORKSPACE APP", eyebrow: "BUILD / REVIEW", mark: "BJ", orbit: "WORK\nON IOS",
    title: "BOJAWI", cardTitle: "BOJAWI —\nWorkspace app", description: "An iOS workspace app shaped through the App Store review journey.",
    role: "Product design · iOS build · Release", status: "Case study ready to expand",
    brief: "BOJAWI is a workspace app for keeping work visible and manageable on iOS. Its story is as much about shaping the product as it is about getting it through review.",
    outcome: "Use the review journey as the narrative thread: what the product needed to communicate, what changed, and what you learned while preparing it for real users.",
    metrics: ["App Store status — add release milestone", "Core flow — add your strongest user task", "Iteration — add the key review lesson"],
    steps: [
      { label: "01 / INTENT", title: "Give work a calmer home", copy: "Describe the workspace problem BOJAWI tackles and the small, specific behavior you wanted to make easier." },
      { label: "02 / BUILD", title: "Design for the handheld moment", copy: "Show the iOS flows, hierarchy, and interaction decisions that make the app feel focused rather than crowded." },
      { label: "03 / RELEASE", title: "Learn through review", copy: "Document the App Store review journey, the changes it asked of you, and what it clarified about the product." },
    ],
  },
  {
    slug: "crm-pm", number: "03", kind: "MOBILE CRM & PM", eyebrow: "PLAN / SHIP", mark: "CP", orbit: "WORK\nIN MOTION",
    title: "CRM / PM", cardTitle: "CRM / PM —\nMobile tools", description: "A mobile CRM and project-management tool; its screenshots and case study are in progress.",
    role: "Mobile product design · Systems thinking", status: "In progress",
    brief: "This template is ready for a CRM and project-management case study. The useful story is not every feature—it is how the mobile experience helps someone see the next important thing.",
    outcome: "When your screens are ready, turn this into a before-and-after narrative: the operational friction, the new mobile flow, and the proof that it improved the work.",
    metrics: ["Screenshots — add your final set", "Workflow — add the task you simplified", "Impact — add the result or user feedback"],
    steps: [
      { label: "01 / FRICTION", title: "Find the work that slips", copy: "Name the CRM or project-management moment that becomes difficult away from a desk." },
      { label: "02 / FLOW", title: "Keep the next move visible", copy: "Use this space for the mobile flow, the decision hierarchy, and the system rules behind it." },
      { label: "03 / PROOF", title: "Show the change", copy: "Add the finished screens, a concise result, and the lesson you would carry into the next version." },
    ],
  },
];

export function getPortfolioProject(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}
