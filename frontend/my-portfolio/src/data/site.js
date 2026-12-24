import ghlLogs from "../assets/work/ghl-logs-table.webp";
import ghlSteps from "../assets/work/ghl-workflow-steps.webp";
import storeLive from "../assets/work/store-locator-live.webp";
import storeEditor from "../assets/work/store-locator-editor.webp";
import ghlThemes from "../assets/work/ghl-theme-builder.webp";
import websiteDevices from "../assets/work/custom-website-devices.webp";
import { PBC } from "./probusiness";
import { EXPERIENCE_ROLES, PROJECTS } from "./content";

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

// The sentence that lights up as you scroll on Home. `icon` names are mapped in Statement.jsx.
export const STATEMENT = [
  { text: "My work sits where business operations meet software:" },
  { icon: "counter", text: "a counter that needs a faster checkout," },
  { icon: "crm", text: "a CRM that needs a missing integration," },
  { icon: "team", text: "a team that needs one system instead of five spreadsheets." },
];

// ---------------------------------------------------------------- Projects
// ProBusinessCloud is the main project; everything else is a small card. `shots` are the screenshots in
// a card's picture; each card's composition is in index.css under "Project cards". `status: "soon"`
// shows a single line at the foot of the Projects page. To complete SAS Garments: add short, stack,
// features and shots, and remove `status`.
const projectText = (title) => PROJECTS.find((p) => p.title === title)?.desc;

export const PROJECT_DETAILS = [
  {
    id: "probusinesscloud",
    short: "A POS and business management platform: checkout, stock, purchasing, accounts, staff and reports in one login, on the web, on Windows and on a phone.",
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
      "Web, Windows and Flutter mobile apps on the same REST API",
    ],
    shots: [
      { slot: "web", src: PBC.images.dashboard, w: 1600, h: 1000, alt: "ProBusinessCloud overview with today's goal, a sales chart, orders, profit and low stock" },
      { slot: "phone", src: PBC.images.mobileDashboard, w: 600, h: 1298, alt: "The same overview on a phone" },
    ],
    link: { label: "Read the case study", href: PBC.path },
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
    shots: [{ slot: "logs", src: ghlLogs, w: 1440, h: 582, alt: "GoHighLevel execution logs showing custom Stripe actions that ran" }],
  },
  {
    id: "ghl-automations",
    short: "Triggers, campaigns and pipelines that connect GoHighLevel to outside tools and cut manual follow-ups.",
    title: "GoHighLevel automations",
    kind: "CRM automation · Integrations",
    role: "Developer",
    stack: ["GoHighLevel", "REST APIs", "Webhooks"],
    overview: projectText("GHL Automations & Integrations"),
    features: ["Triggers, campaigns and pipelines", "CRM workflows connected to external tools", "Trello steps that create a board, a label and a card"],
    shots: [{ slot: "steps", src: ghlSteps, w: 320, h: 642, alt: "Workflow built from custom Trello actions: create board, create label, create card" }],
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
    shots: [
      { slot: "map", src: storeLive, w: 1145, h: 800, alt: "Store Locator widget: a location card beside a live street map" },
      { slot: "editor", src: storeEditor, w: 480, h: 566, alt: "Widget editor choosing which details each location card shows" },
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
    shots: [{ slot: "themes", src: ghlThemes, w: 1200, h: 405, alt: "Theme picker with Default, Golden Hour Gradient, Purple Dreams and Sunset Orange themes" }],
  },
  {
    id: "mobile-apps",
    short: "iOS and Android apps that share one backend with the web product.",
    title: "Mobile apps",
    kind: "Mobile · iOS & Android",
    role: "Developer",
    stack: ["React Native", "Expo", "Flutter", "Node.js", "MongoDB"],
    overview: projectText("Mobile App Development"),
    features: ["React Native and Expo apps for iOS and Android", "The ProBusinessCloud app, in Flutter", "One Node.js and MongoDB backend shared with the web"],
    shots: [
      { slot: "phone-a", src: PBC.images.mobilePos, w: 600, h: 1298, alt: "ProBusinessCloud POS on a phone" },
      { slot: "phone-b", src: PBC.images.mobileSales, w: 600, h: 1298, alt: "ProBusinessCloud sales on a phone" },
    ],
  },
  {
    id: "business-websites",
    short: "Responsive sites built from scratch, and stores and sites on Shopify and WordPress.",
    title: "Business websites",
    kind: "Websites · Shopify & WordPress",
    role: "Developer",
    stack: ["React", "Node.js", "MongoDB", "Shopify", "WordPress"],
    overview: [projectText("Custom Website Development"), projectText("Shopify & WordPress Development")].filter(Boolean).join(" "),
    features: [
      "Responsive interfaces, REST APIs and database design",
      "Deployment on Vercel, Netlify and Render",
      "Shopify theme configuration, custom sections and app integrations",
      "WordPress custom themes, plugins and performance tuning",
    ],
    note: "Client sites are shown on request.",
    shots: [{ slot: "devices", src: websiteDevices, w: 640, h: 344, alt: "One responsive website on a laptop, a tablet and a phone" }],
  },
];

export const MAIN_PROJECT = PROJECT_DETAILS.find((p) => p.id === "probusinesscloud");
export const SMALL_PROJECTS = PROJECT_DETAILS.filter((p) => p !== MAIN_PROJECT && p.status !== "soon");
export const SOON_PROJECTS = PROJECT_DETAILS.filter((p) => p.status === "soon");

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
    "I'm Shamroza Falak, a full-stack MERN developer based in Pakistan, working remotely with clients, and the founder of ProBusinessCloud, a POS and business management platform.",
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

// Tools named in content.js: TAGS plus the stacks of the projects and roles there.
export const SKILLS = [
  { group: "Frontend", items: ["React.js", "Next.js", "Vue.js", "TypeScript", "TailwindCSS", "Bootstrap"] },
  { group: "Backend", items: ["Node.js", "Express.js", "MongoDB Atlas", "REST APIs", "OAuth 2.0", "Webhooks"] },
  { group: "Mobile", items: ["React Native", "Expo", "Flutter"] },
  { group: "Platforms", items: ["GoHighLevel", "Shopify", "WordPress", "Stripe"] },
  { group: "Deployment", items: ["Vercel", "Render", "Netlify"] },
];

export const PROCESS = [
  { title: "Understand", text: "We start with how the business works today: the people, the steps and the bottleneck. I ask questions until the real problem is clear." },
  { title: "Plan", text: "I map the data, screens and integrations, agree on scope and milestones, and flag risks before any code is written." },
  { title: "Build", text: "Short iterations you can see. Working software arrives early and often, and your feedback shapes each next step." },
  { title: "Deliver", text: "Deployment, handover and documentation, then support while the software meets real customers." },
];

// ---------------------------------------------------------------- FAQ
// Answers repeat what the rest of the site already says. No prices or guarantees are listed because
// none are published.
export const FAQ = [
  { q: "What kind of projects do you take on?", a: "Full-stack web apps on the MERN stack, custom SaaS, CRM and POS systems, GoHighLevel apps and automations, mobile apps, and business websites, custom-built or on Shopify and WordPress." },
  { q: "How does a project start?", a: "With a conversation about how your business works today and where it gets stuck. Then I map the data, screens and integrations, and we agree on scope and milestones before any code is written." },
  { q: "How much does a project cost, and how long does it take?", a: "Both depend on the scope, so I don't quote before understanding the work. Send me what you need and you'll get an estimate for your project, with milestones." },
  { q: "Can you work with a system we already have?", a: "Yes. Connecting existing tools is a large part of what I do, through REST APIs, OAuth 2.0 and webhooks. Stripe, Trello and GoHighLevel are ones I have already worked with." },
  { q: "Do you build custom GoHighLevel apps?", a: "Yes: marketplace apps, custom workflow actions, embeddable widgets, themes and CRM automations." },
  { q: "Do you work with clients outside Pakistan?", a: "Yes. I'm based in Pakistan and work remotely. I usually reply within 24 hours." },
  { q: "What happens after launch?", a: "I handle deployment, handover and documentation, then stay on for support while the software meets real customers." },
];
