export type CaseStudyStep = { label: string; title: string; copy: string };

export type ProjectVisual = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectLink = {
  label: string;
  url: string;
};

export type PortfolioProject = {
  slug: "beruang" | "saku" | "bojawi" | "itel-web" | "itel-app" | "clinic-emr";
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
  availability: "SHIPPED" | "COMING SOON";
  brief: string;
  outcome: string;
  metrics: string[];
  steps: CaseStudyStep[];
  cover: ProjectVisual;
  gallery: ProjectVisual[];
  links: ProjectLink[];
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "beruang",
    number: "01",
    kind: "CREATIVE WORKSPACE",
    eyebrow: "DESIGN / BUILD / SHIP",
    mark: "BR",
    orbit: "ROOM FOR\nYOUR IDEAS",
    title: "beRuang",
    cardTitle: "beRuang —\nRoom for your ideas",
    description: "A creative space for notes, sketches, moodboards, and tasks, all connected on one infinite canvas.",
    role: "Product design · Brand · Full-stack development",
    status: "Live web app, free to start",
    availability: "SHIPPED",
    brief: "You see something, a good thought clicks, and you hit save. A week later the post is still there, but the thought is gone. I designed and built beRuang to keep the thought: write it down in seconds, see it again later, and connect it to other ideas.",
    outcome: "beRuang is live at getberuang.com, in English and Indonesian, on phones, tablets, and laptops. People can try the whole workspace on the landing page before they make an account.",
    metrics: [
      "Live at getberuang.com, free to start",
      "Canvas, thoughts, moodboard, and tasks that stay in sync",
      "Shared spaces for working on ideas together",
    ],
    steps: [
      { label: "01 / CATCH", title: "Make saving a thought quick", copy: "A thought can come in from the phone's share menu, a pasted screenshot, a voice note, or one shortcut on a laptop. What you think comes first, and the link or picture that sparked it stays attached." },
      { label: "02 / RETURN", title: "Bring old thoughts back", copy: "Each day the bear on the home screen picks one older thought to look at again, so you can add a line to it or connect it to something new." },
      { label: "03 / CONNECT", title: "Give ideas a place", copy: "Notes, photos, colors, and tasks sit together on an endless canvas. Wires show how they relate, and a map draws the same connections by itself." },
    ],
    cover: { src: "/work/beruang-canvas.webp", alt: "beRuang canvas with photos, a color palette, sticky notes, and tasks connected by dashed lines", caption: "BERUANG / INFINITE CANVAS" },
    gallery: [
      { src: "/work/beruang-canvas.webp", alt: "beRuang canvas with connected photos, colors, notes, and tasks", caption: "CANVAS / IDEAS SIDE BY SIDE" },
      { src: "/work/beruang-board.webp", alt: "beRuang board with saved photos, posters, and color palettes", caption: "BOARD / SAVED REFERENCES" },
      { src: "/work/beruang-thoughts.webp", alt: "beRuang thoughts view with a list of notes", caption: "THOUGHTS / NOTES AND QUOTES" },
    ],
    links: [
      { label: "Try beRuang", url: "https://getberuang.com" },
    ],
  },
  {
    slug: "saku",
    number: "02",
    kind: "FINTECH WEB APP",
    eyebrow: "DESIGN / BUILD / SHIP",
    mark: "SK",
    orbit: "MONEY, MADE\nMORE LEGIBLE",
    title: "SAKU",
    cardTitle: "SAKU —\nMoney with context",
    description: "A live personal-finance product for seeing where money is, where it is going, and what to do next.",
    role: "Product design · Full-stack development · UX",
    status: "Live web product",
    availability: "SHIPPED",
    brief: "SAKU brings balances, transactions, schedules, budgets, goals, and project spending into one coherent workspace. I designed and built the product around a simple idea: personal finance should explain the situation, not just list the numbers.",
    outcome: "The shipped app turns everyday financial activity into a readable operating view. It also extends into SAKU Business, a beta workflow for separating personal funds from business capital, partner contributions, and profit sharing.",
    metrics: [
      "Live at app.saku-umkm.site",
      "Personal finance and SAKU Business beta",
      "Responsive dashboard, planning, and reporting flows",
    ],
    steps: [
      { label: "01 / FRAME", title: "Make the money readable", copy: "I organized balances, cash flow, schedules, budgets, goals, and projects around the questions people actually ask when checking their finances." },
      { label: "02 / SYSTEM", title: "Connect plans to activity", copy: "Transactions do not sit in isolation. Planned spending, category limits, and project budgets stay connected so the interface can explain what changed and why." },
      { label: "03 / SHIP", title: "Build the full product surface", copy: "I carried the system from product thinking and interface design into a responsive, working web application with a separate public-facing site." },
    ],
    cover: { src: "/work/saku-dashboard.png", alt: "SAKU personal finance dashboard showing balance, cash flow, schedules, budgets, and recent transactions", caption: "SAKU / PERSONAL FINANCE DASHBOARD" },
    gallery: [
      { src: "/work/saku-dashboard.png", alt: "SAKU personal finance dashboard showing balance and planning tools", caption: "OVERVIEW / CASH FLOW AND PLANNING" },
      { src: "/work/saku-project.png", alt: "SAKU project recap with budget, actual spend, remaining budget, and charts", caption: "PROJECT RECAP / PLAN VERSUS ACTUAL" },
    ],
    links: [
      { label: "Visit SAKU", url: "https://www.saku-umkm.site/" },
      { label: "Open the app", url: "https://app.saku-umkm.site/" },
    ],
  },
  {
    slug: "bojawi",
    number: "03",
    kind: "IOS + ANDROID APP",
    eyebrow: "MOBILE / INTEGRATION / RELEASE",
    mark: "BJ",
    orbit: "THE WORKSPACE\nIN YOUR POCKET",
    title: "BOJAWI",
    cardTitle: "BOJAWI —\nWork in motion",
    description: "The existing BOJAWI project workspace, translated into a focused mobile product for iOS and Android.",
    role: "Mobile development · Product adaptation · Release",
    status: "Shipped on iOS and Android",
    availability: "SHIPPED",
    brief: "BOJAWI already existed as a web platform. My work was to make that system useful on a phone: adapt its hierarchy, connect the existing services, and turn workspaces, tickets, documents, schedules, and collaboration into a production mobile experience.",
    outcome: "The result is a real companion to the existing platform rather than a passive wrapper. Teams can create and manage tickets, assign work, track progress, open documents, review schedules, and keep conversations attached to the work from iOS or Android.",
    metrics: [
      "Released on the App Store and Google Play",
      "Tickets, workspaces, calendars, documents, and chat",
      "Mobile client for an existing web platform",
    ],
    steps: [
      { label: "01 / TRANSLATE", title: "Respect the existing system", copy: "I mapped the portal's established entities and workflows before deciding what belonged in the mobile navigation and what needed a smaller-screen interaction model." },
      { label: "02 / ADAPT", title: "Put the next action first", copy: "Dense project-management surfaces became focused mobile flows for creating tickets, checking deadlines, assigning responsibility, and following progress." },
      { label: "03 / RELEASE", title: "Ship both platforms", copy: "I integrated the mobile experience with the existing product services and took the app through release on both iOS and Android." },
    ],
    cover: { src: "/work/bojawi-app.png", alt: "BOJAWI App Store presentation showing workspaces, ticket creation, kanban tracking, and task progress", caption: "BOJAWI / APP STORE RELEASE" },
    gallery: [
      { src: "/work/bojawi-app.png", alt: "BOJAWI mobile app screens for workspaces, tickets, kanban, and progress", caption: "MOBILE WORKSPACE / IOS RELEASE" },
    ],
    links: [
      { label: "View on App Store", url: "https://apps.apple.com/us/app/bojawi/id6778663696" },
      { label: "View on Google Play", url: "https://play.google.com/store/apps/details?id=com.pm.bojawi" },
    ],
  },
  {
    slug: "itel-web",
    number: "04",
    kind: "NEXT.JS REPLATFORM",
    eyebrow: "REBUILD / SCALE / LAUNCH",
    mark: "IW",
    orbit: "WORDPRESS OUT\nNEXT.JS IN",
    title: "ITEL WEB",
    cardTitle: "ITEL —\nBeyond WordPress",
    description: "A ground-up Next.js rebuild that gave ITEL a faster, more scalable home for courses, funding, and learning content.",
    role: "Frontend architecture · Next.js development · Migration",
    status: "Live production website",
    availability: "SHIPPED",
    brief: "ITEL's previous site was built on WordPress. I rebuilt the experience with Next.js so the team could grow a content-rich training platform on a cleaner, more scalable technical foundation while preserving the paths learners rely on.",
    outcome: "The production site now brings course discovery, funding information, events, pathways, promotions, and learning resources into a cohesive modern frontend. The redesign also establishes a web foundation that can evolve alongside ITEL's mobile products.",
    metrics: [
      "WordPress to Next.js replatform",
      "Course, funding, event, and resource discovery",
      "Live at itel.com.sg",
    ],
    steps: [
      { label: "01 / AUDIT", title: "Preserve what learners need", copy: "I identified the essential journeys in the WordPress site—finding courses, understanding funding, and reaching the right enquiry path—before rebuilding the interface." },
      { label: "02 / REBUILD", title: "Create a stronger foundation", copy: "I reimplemented the website with Next.js and reusable product patterns that are easier to extend than the previous page-builder structure." },
      { label: "03 / LAUNCH", title: "Move the real site forward", copy: "The rebuilt experience now runs in production with a clearer hierarchy across training programmes, promotions, pathways, resources, and support." },
    ],
    cover: { src: "/work/itel-website.png", alt: "ITEL Learning Systems website homepage with technology training course and funding calls to action", caption: "ITEL / NEXT.JS PRODUCTION SITE" },
    gallery: [
      { src: "/work/itel-website.png", alt: "ITEL Learning Systems website rebuilt with Next.js", caption: "LIVE HOMEPAGE / COURSE DISCOVERY" },
    ],
    links: [
      { label: "Visit itel.com.sg", url: "https://itel.com.sg/" },
    ],
  },
  {
    slug: "itel-app",
    number: "05",
    kind: "IOS + ANDROID APP",
    eyebrow: "MOBILE / API / PRODUCT",
    mark: "IA",
    orbit: "LEARNING + CRM\nONE MOBILE LAYER",
    title: "ITEL APP",
    cardTitle: "ITEL App —\nLearn and manage",
    description: "A mobile product combining ITEL's public learning experience with actionable flows from its existing CRM portal.",
    role: "Mobile development · API integration · Product adaptation",
    status: "Shipped on iOS and Android",
    availability: "SHIPPED",
    brief: "The ITEL App joins two existing worlds: the public course and content experience on itel.com.sg, and operational CRM capabilities from ITEL's portal. I built the mobile interface and integrations; the underlying CRM portal itself was already in place.",
    outcome: "Learners can discover courses, check funding and schedules, follow events and promotions, receive notifications, and work with account-specific information from one mobile product. It is a functional client for the existing systems, not simply a website shown inside an app.",
    metrics: [
      "Released on the App Store and Google Play",
      "Course discovery, membership, schedules, and CRM-backed flows",
      "Mobile client integrated with existing ITEL systems",
    ],
    steps: [
      { label: "01 / COMBINE", title: "Join public and private journeys", copy: "I brought public course discovery and authenticated account workflows into one navigation model without blurring what each underlying system owns." },
      { label: "02 / INTEGRATE", title: "Make existing services mobile", copy: "The app calls the existing platform services and presents them through purpose-built mobile UI so users can view and manage real information on the move." },
      { label: "03 / SHIP", title: "Keep a live product moving", copy: "I delivered the app on iOS and Android and continued improving the interface, performance, notifications, account handling, and product features after launch." },
    ],
    cover: { src: "/work/itel-app.png", alt: "ITEL App Store presentation showing courses, course details, events, and ITEL assistant", caption: "ITEL APP / IOS + ANDROID" },
    gallery: [
      { src: "/work/itel-app.png", alt: "ITEL mobile app screens for courses, funding, events, and assistance", caption: "MOBILE PRODUCT / COURSE AND ACCOUNT FLOWS" },
    ],
    links: [
      { label: "View on App Store", url: "https://apps.apple.com/id/app/itel-app/id6753581536?l=id" },
      { label: "View on Google Play", url: "https://play.google.com/store/apps/details?id=com.itel.app&hl=id" },
    ],
  },
  {
    slug: "clinic-emr",
    number: "06",
    kind: "CLINIC EMR WEB APP",
    eyebrow: "DESIGN / BUILD / IN PROGRESS",
    mark: "EM",
    orbit: "CALMER CLINICS\nCLEARER CARE",
    title: "CLINIC EMR",
    cardTitle: "Clinic EMR —\nOne calm workflow",
    description: "An electronic medical record and clinic-operations app designed to carry staff from the waiting room through the patient's discharge.",
    role: "Product design · Full-stack development · Healthcare workflows",
    status: "In development · Coming soon",
    availability: "COMING SOON",
    brief: "Platform Klinik is an EMR and clinic-operations system built around one continuous workflow. It brings structured clinical records, patient queues, role-based access, medicine handover, payments, and operational accountability into a single working surface.",
    outcome: "The product is still in development. The current system already establishes a structured domain model, configurable staff roles and permissions, and an audit-aware foundation intended to make daily clinic work easier to follow without losing clinical detail.",
    metrics: [
      "36 structured data entities in the current system",
      "Configurable role-based access control",
      "Clinical records, queues, medicine batches, payments, and audit trails",
    ],
    steps: [
      { label: "01 / MODEL", title: "Structure the clinical reality", copy: "I am turning the clinic's people, encounters, records, medicines, payments, and permissions into a coherent domain model before letting the interface simplify it." },
      { label: "02 / FLOW", title: "Follow the patient journey", copy: "The product is organized around the real sequence of clinic work—from arrival and queue management to clinical documentation, dispensing, payment, and discharge." },
      { label: "03 / BUILD", title: "Design for trust and control", copy: "Role-based access and audit trails are part of the product foundation so staff can work efficiently while sensitive clinical activity remains attributable and controlled." },
    ],
    cover: { src: "/work/clinic-emr.png", alt: "Platform Klinik EMR staff login screen with a dark teal clinical operations introduction and secure access form", caption: "PLATFORM KLINIK / EMR IN DEVELOPMENT" },
    gallery: [
      { src: "/work/clinic-emr.png", alt: "Platform Klinik electronic medical record app staff access screen", caption: "STAFF ACCESS / CLINIC OPERATIONS PLATFORM" },
    ],
    links: [],
  },
];

export function getPortfolioProject(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}
