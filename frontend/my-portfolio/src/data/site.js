import ghlLogs from "../assets/work/ghl-logs-table.webp";
import ghlSteps from "../assets/work/ghl-workflow-steps.webp";
import storeLive from "../assets/work/store-locator-live.webp";
import storeEditor from "../assets/work/store-locator-editor.webp";
import ghlThemes from "../assets/work/ghl-theme-builder.webp";
import pbcReports from "../assets/pbc/reports.webp";
import { PBC } from "./probusiness";
import { EXPERIENCE_ROLES, PROJECTS, TAGS } from "./content";

// Copy for the multi-page site. Rule for everything in this file: it states only what Shamroza's own
// material says (her project data, experience, real screenshots). No invented clients, numbers,
// testimonials or results. Edit freely; the pages read from here.

// Site map. `href` uses a trailing slash because each page is its own folder (about/index.html…),
// which is what makes direct links and refreshes work on static hosting.
export const PAGES = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about/" },
  { id: "projects", label: "Projects", href: "/projects/" },
  { id: "services", label: "Services", href: "/services/" },
  { id: "experience", label: "Experience", href: "/experience/" },
  { id: "contact", label: "Contact", href: "/contact/" },
];
export const pageHref = (id) => PAGES.find((p) => p.id === id).href;

export const INTRO = {
  role: "Full-stack MERN developer",
  // Rendered as: before <em>em</em> after
  headline: { before: "Software for the way a business ", em: "actually", after: " runs." },
  text:
    "I'm a MERN stack developer and the founder of ProBusinessCloud. I build SaaS products, POS and CRM systems, and the GoHighLevel apps and automations that connect them.",
  summary:
    "My work sits where business operations meet software: a counter that needs a faster checkout, a CRM that needs a missing integration, a team that needs one system instead of five spreadsheets. I take those from first conversation to deployed product.",
  disciplines: ["MERN stack", "SaaS", "POS & CRM", "GoHighLevel", "Business websites"],
};

// ---------------------------------------------------------------- Projects
// `scene` lists the screenshots composed in the project's picture (see ProjectScene.jsx; each `slot`
// has its position in index.css under "Project scenes"). `status: "soon"` shows a single line at the
// foot of the Projects page. To complete SAS Garments: add short, overview, features and a scene, and
// remove `status`.
export const PROJECT_DETAILS = [
  {
    id: "probusinesscloud",
    short: "A POS and business management platform: checkout, stock, purchasing, staff and reports in one login, on the web and on a phone.",
    title: "ProBusinessCloud",
    kind: "SaaS · POS & business management",
    role: "Founder & full-stack developer",
    stack: PBC.tech,
    overview: PBC.description,
    features: [
      "Keyboard-first POS: barcode scan or F2 search, held carts, discounts and notes, F9 to charge",
      "Live dashboard with revenue, profit, orders and low-stock alerts",
      "Inventory with categories, brands, stock adjustments and barcode label printing",
      "Purchases, expenses and returns, with suppliers and amounts due",
      "Customers and suppliers with balances, groups and CSV import/export",
      "Reports for sales, inventory, purchases, P&L, staff and FBR/GST",
      "Manufacturing, HR & payroll, ledger, roles and an audit trail",
      "A Flutter mobile app on the same REST API",
    ],
    scene: [
      { slot: "web", src: PBC.images.dashboardMonth, w: 1600, h: 900, alt: "ProBusinessCloud dashboard with today's revenue, profit, orders and low-stock items" },
      { slot: "phone", src: PBC.images.mobileHome, w: 591, h: 1280, front: true, alt: "ProBusinessCloud Flutter app home screen" },
    ],
    more: [
      { src: PBC.images.posTerminal, w: 1600, h: 899, alt: "ProBusinessCloud POS terminal with products, category filters and the cart", caption: "The POS terminal, with the cart always on the right" },
      { src: pbcReports, w: 1600, h: 816, alt: "ProBusinessCloud reports with revenue, profit and a daily sales chart", caption: "Reports for any date range. All screens show demo data" },
    ],
    link: { label: "Read the full case study", href: PBC.path },
  },
  {
    id: "sas-garments",
    status: "soon",
    title: "SAS Garments",
    kind: "Inventory, sales & business management software",
    note: "Case study in preparation. Screenshots and details will be added here.",
  },
  {
    id: "ghl-apps",
    short: "Custom workflow actions that let GoHighLevel users run Stripe, Trello and other services from their own automations.",
    title: "GoHighLevel marketplace apps",
    kind: "CRM applications · Integrations",
    role: "Developer",
    stack: ["Node.js", "Express.js", "GHL API", "OAuth 2.0", "Webhooks"],
    overview:
      "Production marketplace apps that extend GoHighLevel with custom workflow actions, so GoHighLevel users can drive Stripe, Trello and other services from their own automations.",
    challenges: [
      "Keeping each installation's access working without asking users to reconnect",
      "Trusting only webhooks that genuinely come from GoHighLevel",
      "Being able to trace what every action did in production",
    ],
    features: [
      "OAuth 2.0 installation flow with an auto-refreshing token lifecycle",
      "HMAC-verified webhooks",
      "Custom workflow actions, such as Create Subscription and Retrieve Customer By Email for Stripe",
      "Execution history visible inside GoHighLevel, with Winston logging on the server",
    ],
    scene: [
      { slot: "logs", src: ghlLogs, w: 1440, h: 582, alt: "GoHighLevel execution logs showing custom Stripe actions that ran" },
      { slot: "steps", src: ghlSteps, w: 320, h: 642, front: true, alt: "Workflow built from custom Trello actions: create board, create label, create card" },
    ],
  },
  {
    id: "ghl-widgets",
    short: "A map and location finder for any GoHighLevel site, edited live and embedded with one script tag.",
    title: "Store Locator widget",
    kind: "CRM applications · Custom widget",
    role: "Developer",
    stack: ["React.js", "Node.js", "GHL API", "HTML/CSS/JS"],
    overview:
      "An embeddable widget for GoHighLevel sites and sub-accounts, placed with a lightweight script tag and edited in real time.",
    challenges: ["Letting non-developers change content, colours and layout without touching code", "Embedding cleanly into sites the widget doesn't control"],
    features: [
      "Editor that chooses exactly which details each location card shows",
      "Live search by address, ZIP or name, with an interactive map",
      "Editable content, colours and layout",
      "One script tag to embed",
    ],
    scene: [
      { slot: "map", src: storeLive, w: 1145, h: 800, alt: "Store Locator widget: a location card beside a live street map" },
      { slot: "editor", src: storeEditor, w: 480, h: 566, front: true, alt: "Widget editor choosing which details each location card shows" },
    ],
  },
  {
    id: "ghl-themes",
    short: "Restyles the GoHighLevel header, sidebar and buttons, and switches themes in one click.",
    title: "GoHighLevel theme builder",
    kind: "CRM applications · Themes",
    role: "Developer",
    stack: ["GoHighLevel", "JavaScript", "CSS", "Custom scripts"],
    overview: "Custom themes for GoHighLevel, applied with one click and tuned for the header, sidebar and buttons.",
    challenges: ["Restyling an interface the theme doesn't own, through injected scripts and CSS"],
    features: ["One-click theme switching", "Static or gradient colours for header, sidebar and buttons", "Themes including Golden Hour, Purple Dreams and Sunset Orange"],
    scene: [{ slot: "themes", src: ghlThemes, w: 1200, h: 405, alt: "Theme picker with Default, Golden Hour Gradient, Purple Dreams and Sunset Orange themes" }],
  },
  {
    id: "business-websites",
    title: "Business websites",
    kind: "Websites · Shopify & WordPress",
    role: "Developer",
    stack: ["React", "Node.js", "MongoDB", "Shopify", "WordPress"],
    overview: [PROJECTS.find((p) => p.title === "Custom Website Development")?.desc, PROJECTS.find((p) => p.title === "Shopify & WordPress Development")?.desc]
      .filter(Boolean)
      .join(" "),
    features: [
      "Responsive interfaces, REST APIs and database design",
      "Deployment on Vercel, Netlify and Render",
      "Shopify theme configuration, custom sections and app integrations",
      "WordPress custom themes, plugins and performance tuning",
    ],
    note: "Client sites are shown on request.",
  },
];

// The four on the home page: one wide, two side by side, one wide.
export const HOME_WORK = ["probusinesscloud", "ghl-apps", "ghl-widgets", "ghl-themes"].map((id) => PROJECT_DETAILS.find((p) => p.id === id));

// ---------------------------------------------------------------- Services
export const SERVICES = [
  {
    id: "mern",
    title: "MERN stack development",
    short: "Full-stack web apps, from MongoDB schema to React interface.",
    text: "End-to-end delivery across MongoDB, Express, React and Node: data models, REST APIs with authentication and structured error handling, and responsive interfaces built for real production traffic.",
    deliver: ["Data modelling and query tuning", "REST APIs with JWT or OAuth authentication", "React interfaces", "Deployment on Render, Vercel or Netlify"],
    tools: ["MongoDB Atlas", "Express.js", "React.js", "Node.js", "Next.js", "TypeScript"],
    work: "probusinesscloud",
  },
  {
    id: "saas",
    title: "Custom SaaS, CRM & POS",
    short: "Products a business runs every day: billing, stock, customers, reporting.",
    text: "Point-of-sale terminals, inventory, purchasing, customer records and reporting, the way I built them for ProBusinessCloud. Multi-tenant products with roles, subscription billing and dashboards that grow with the customer base.",
    deliver: ["POS and billing flows", "Inventory, purchasing and supplier management", "Role-based dashboards and reports", "A Flutter mobile app on the same API"],
    tools: ["React.js", "Node.js", "MongoDB", "Flutter", "Stripe"],
    work: "probusinesscloud",
  },
  {
    id: "ghl",
    title: "GoHighLevel automation & integrations",
    short: "Marketplace apps, workflow actions, widgets and themes for GoHighLevel.",
    text: "Custom marketplace apps with OAuth 2.0 and HMAC-verified webhooks, workflow actions that connect GoHighLevel to outside services, embeddable widgets, themes, and CRM automations that remove manual follow-ups.",
    deliver: ["Marketplace apps and custom workflow actions", "Third-party integrations and webhooks", "Embeddable widgets", "Themes, funnels and CRM automations"],
    tools: ["GoHighLevel", "OAuth 2.0", "Webhooks", "REST APIs", "Node.js"],
    work: "ghl-apps",
  },
  {
    id: "websites",
    title: "Business website development",
    short: "Fast, responsive sites, built from scratch or on Shopify and WordPress.",
    text: "Custom websites on the MERN stack, and Shopify stores and WordPress sites set up and customised: theme work, custom sections, app and plugin integrations, and performance tuning.",
    deliver: ["Custom-built responsive sites", "Shopify theme configuration and sections", "WordPress themes and plugins", "Performance and content management"],
    tools: ["React", "TailwindCSS", "Shopify", "Liquid", "WordPress"],
    work: "business-websites",
  },
];

// ---------------------------------------------------------------- About & experience
export const ABOUT = {
  statement: { before: "I build the systems businesses ", em: "rely on", after: " to scale." },
  story: [
    "I'm a full-stack MERN developer based in Pakistan, working remotely with clients, and the founder of ProBusinessCloud, a POS and business management platform.",
    "I started building full-stack apps and GoHighLevel integrations as a Software Engineering student at NUML. From 2023 to 2026 I worked at LevelUp Marketplace Software House, building MERN applications, GoHighLevel marketplace apps and automations, mobile apps and client websites.",
  ],
  approach:
    "My approach is simple: understand the real bottleneck, design something reliable around it, and ship it properly. That might be a MERN stack API, a GoHighLevel automation, or a webhook pipeline handling real production traffic.",
};

export const EDUCATION = {
  title: "Software Engineering",
  place: "NUML",
  note: "Where I started building full-stack apps and GoHighLevel integrations.",
};

export const VENTURE = {
  title: "Founder & full-stack developer",
  place: "ProBusinessCloud",
  note: PBC.summary,
  href: PBC.path,
};

// Roles grouped by company and period, so several roles held at once read as one entry.
export const JOBS = Object.values(
  EXPERIENCE_ROLES.reduce((acc, r) => {
    const key = `${r.company}|${r.period}`;
    (acc[key] ??= { company: r.company, period: r.period, roles: [] }).roles.push(r);
    return acc;
  }, {})
);

// Every tool here is from TAGS in content.js, only grouped.
const pick = (...names) => names.filter((n) => TAGS.includes(n));
export const SKILLS = [
  { group: "Frontend", items: pick("React.js", "Next.js", "Vue.js", "TypeScript", "TailwindCss", "Bootstrap") },
  { group: "Backend", items: pick("Node.js", "Express.js", "REST APIs", "OAuth 2.0", "Webhooks") },
  { group: "Data", items: pick("MongoDB Atlas") },
  { group: "Platforms", items: pick("GoHighLevel", "WordPress") },
  { group: "Deployment", items: pick("Render / Vercel / Netlify") },
];

export const PROCESS = [
  { title: "Understand", text: "We start with how the business works today: the people, the steps and the bottleneck. I ask questions until the real problem is clear." },
  { title: "Plan", text: "I map the data, screens and integrations, agree on scope and milestones, and flag risks before any code is written." },
  { title: "Build", text: "Short iterations you can see. Working software arrives early and often, and your feedback shapes each next step." },
  { title: "Deliver", text: "Deployment, handover and documentation, then support while the software meets real customers." },
];
