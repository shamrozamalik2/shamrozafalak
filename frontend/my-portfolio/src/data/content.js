import {
  Code2,
  Server,
  Layers,
  Palette,
  Plug,
  Gauge,
  Database,
  Rocket,
  Puzzle,
  Blocks,
  Settings2,
  Workflow,
  Laptop,
  Filter,
  ShoppingBag,
  Cloud,
  Store,
  Smartphone,
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";
import { PBC } from "./probusiness";
import ghlWidgetImg from "../assets/work/ghl-widget-store-locator.webp";
import ghlWorkflowImg from "../assets/work/ghl-workflow-builder.webp";
import ghlAppLogsImg from "../assets/work/ghl-app-execution-logs.webp";
import ghlThemeImg from "../assets/work/ghl-theme-builder.webp";
import mobileAppImg from "../assets/work/mobile-app-home.webp";
import websiteImg from "../assets/work/custom-website-devices.webp";
import shopifyImg from "../assets/work/shopify-local-store.webp";
import customSoftwareImg from "../assets/work/custom-software.webp";
import chromeExtImg from "../assets/work/chrome-extensions.webp";

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "expertise", label: "Expertise" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export const STATS = [
  { label: "Experience", value: "4+ Years" },
  { label: "Projects Delivered", value: "10+" },
  { label: "API Integrations", value: "30+" },
  { label: "Deployment Platforms", value: "3" },
  { label: "Stack", value: "MERN + GHL" },
  { label: "Response Time", value: "< 24h" },
];

export const TAGS = [
  "Node.js", "Express.js", "Next.js", "React.js", "TypeScript", "Vue.js",
  "Bootstrap", "TailwindCss", "MongoDB Atlas", "GoHighLevel",
  "OAuth 2.0", "Webhooks", "REST APIs", "WordPress", "Render / Vercel / Netlify",
];

export const EXPERIENCE_ROLES = [
  {
    role: "MERN Stack Developer",
    short: "MERN Stack",
    summary: "Full-stack web apps from MongoDB schema to React UI, built and maintained for production workloads.",
    highlights: ["REST APIs and third-party integrations", "Responsive React interfaces", "MongoDB modelling and query tuning"],
    company: "LevelUp Marketplace Software House",
    period: "2023 – 2026",
    points: [
      "Built and maintained full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
      "Developed and consumed RESTful APIs for third-party integrations and internal services.",
      "Designed responsive, performant user interfaces with React and modern CSS frameworks.",
      "Managed MongoDB data models and optimized query performance for production workloads.",
      "Collaborated with cross-functional teams to deliver scalable, maintainable software.",
    ],
  },
  {
    role: "GoHighLevel App & Automation Developer",
    short: "GoHighLevel",
    summary: "Custom marketplace apps and automations on GoHighLevel, from the OAuth 2.0 flow to deployed webhook handlers.",
    highlights: ["OAuth 2.0 and HMAC-verified webhooks", "CRM dashboards and pipeline views", "Deployed on Vercel, Netlify and Render"],
    company: "LevelUp Marketplace Software House",
    period: "2023 – 2026",
    points: [
      "Developed custom marketplace apps using GoHighLevel APIs with OAuth 2.0 authentication.",
      "Built CRM dashboards, pipeline visualizations, and automation workflows for client management.",
      "Integrated webhooks, contact creation APIs, and third-party services into GHL environments.",
      "Configured API scopes, webhook event handling, and HMAC verification for secure deployments.",
      "Deployed frontends on Vercel / Netlify and backends on Render with MongoDB Atlas.",
    ],
  },
  {
    role: "Mobile App Developer",
    short: "Mobile Apps",
    company: "LevelUp Marketplace Software House",
    period: "2023 – 2026",
    summary: "Cross-platform iOS and Android apps in React Native, sharing one Node.js and MongoDB backend with the web product.",
    highlights: ["React Native and Expo", "Shared Node.js and MongoDB backend", "From first screen to app-store release"],
    points: [],
  },
  {
    role: "Shopify Developer",
    short: "Shopify",
    company: "LevelUp Marketplace Software House",
    period: "2023 – 2026",
    summary: "Shopify store setup and customisation, from theme configuration to app integrations and storefront optimisation.",
    highlights: ["Theme configuration and custom sections", "App integrations", "Conversion-focused storefronts"],
    points: [],
  },
  {
    role: "WordPress Developer",
    short: "WordPress",
    summary: "Client websites with custom themes, plugin integrations and performance tuning.",
    highlights: ["Custom theme development", "Plugin integration", "Performance and content management"],
    company: "LevelUp Marketplace Software House",
    period: "2023 – 2026",
    points: [
      "Built and managed WordPress websites with custom theme development and plugin integration.",
      "Customized layouts, optimized site performance, and handled content management for clients.",
    ],
  },
  {
    role: "SaaS Product Developer",
    short: "SaaS Products",
    company: "LevelUp Marketplace Software House",
    period: "2023 – 2026",
    summary: "Multi-tenant SaaS products built end to end, with subscription billing and dashboards that grow with the customer base.",
    highlights: ["Authentication and multi-tenancy", "Stripe subscription billing", "Role-based dashboards"],
    points: [],
  },
];

export const EXPERTISE_CARDS = [
  {
    icon: Code2,
    title: "Frontend Development",
    tools: ["React.js", "Next.js", "Vue.js", "TypeScript", "TailwindCss", "Bootstrap"],
    desc: "Responsive, accessible React interfaces with modern CSS, built for real production traffic — not just demos.",
  },
  {
    icon: Server,
    title: "Backend Development",
    tools: ["Node.js", "Express.js", "REST APIs", "OAuth 2.0"],
    desc: "Node.js & Express APIs with clean routing, middleware, JWT/OAuth auth, and structured error handling.",
  },
  {
    icon: Layers,
    title: "MERN Stack",
    tools: ["MongoDB Atlas", "Express.js", "React.js", "Node.js"],
    desc: "End-to-end delivery across MongoDB, Express, React, and Node — from schema to deployed UI.",
  },
  {
    icon: Palette,
    title: "UI/UX",
    tools: ["React.js", "TailwindCss", "Bootstrap"],
    desc: "Interfaces designed around clarity and flow, with attention to spacing, hierarchy, and motion.",
  },
  {
    icon: Plug,
    title: "API Integration",
    tools: ["OAuth 2.0", "Webhooks", "REST APIs", "GoHighLevel"],
    desc: "OAuth 2.0 flows, HMAC-verified webhooks, and third-party integrations (Stripe, Twilio, GHL, and more).",
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    tools: ["MongoDB Atlas", "React.js", "Next.js"],
    desc: "Query and index tuning, efficient re-renders, and lean bundles for fast, reliable apps at scale.",
  },
  {
    icon: Database,
    title: "Database Design",
    tools: ["MongoDB Atlas"],
    desc: "MongoDB schema design, Mongoose modeling, aggregation pipelines, and indexing for production workloads.",
  },
  {
    icon: Rocket,
    title: "Deployment",
    tools: ["Render / Vercel / Netlify"],
    desc: "CI/CD-friendly deployments across Render, Vercel, and Netlify with environment-safe configuration.",
  },
];

// Project deck, strongest first. Optional fields per card:
//   imageFit — "contain" to show a tall screenshot (e.g. a phone screen) whole instead of cropped.
//   imagePosition — which part of a cropped screenshot to show, e.g. "center 62%".
//   image — import a screenshot from ../assets and set it here; it fills the top of the card.
//   link  — { label: "View code" | "Visit site", href } for a specific repo or live site.
//           Leave it out for private client work: the card then says "Walkthrough on request".
//   year  — only if it's accurate.
export const PROJECTS = [
  {
    icon: Store,
    type: "SaaS · POS",
    title: PBC.name,
    desc: PBC.summary,
    stack: PBC.tech,
    image: PBC.images.dashboardMonth,
    link: { label: "Case study", href: PBC.path },
  },
  {
    icon: Settings2,
    type: "GHL marketplace app",
    title: "GHL Marketplace Apps",
    image: ghlAppLogsImg,
    desc: "Production GHL marketplace apps with OAuth 2.0, HMAC-verified webhooks, custom workflow actions, auto-refreshing token lifecycle, and Winston logging.",
    stack: ["Node.js", "Express.js", "GHL API", "OAuth 2.0", "Webhooks"],
  },
  {
    icon: Cloud,
    type: "SaaS",
    title: "SaaS Product Development",
    image: PBC.images.posTerminal, // ProBusinessCloud POS terminal, one of the SaaS products built
    desc: "Multi-tenant SaaS products built end to end: authentication, subscription billing, role-based dashboards, and an API that grows with the customer base.",
    stack: ["React.js", "Node.js", "MongoDB", "Stripe"],
  },
  {
    icon: Puzzle,
    type: "GHL widget",
    title: "GHL Custom Widgets",
    image: ghlWidgetImg,
    desc: "Embeddable, customizable widgets for GoHighLevel — real-time editable content, colors, and layout, embedded into client sites and sub-accounts via a lightweight script tag.",
    stack: ["React.js", "Node.js", "GHL API", "HTML/CSS/JS"],
  },
  {
    icon: Smartphone,
    type: "Mobile app",
    title: "Mobile App Development",
    image: mobileAppImg,
    imageFit: "contain", // a tall phone screen: show it whole instead of cropping
    desc: "Cross-platform iOS and Android apps in React Native, sharing the same Node.js and MongoDB backend as the web product, from first screen to app-store release.",
    stack: ["React Native", "Expo", "Node.js", "MongoDB"],
  },
  {
    icon: Workflow,
    type: "GHL automation",
    title: "GHL Automations & Integrations",
    image: ghlWorkflowImg,
    imagePosition: "center 62%", // the workflow steps sit below the empty trigger area
    desc: "Advanced GoHighLevel automation and third-party integrations — triggers, campaigns, pipelines, and CRM workflows connecting GHL to external tools and reducing manual client effort.",
    stack: ["GoHighLevel", "REST APIs", "Webhooks", "Automation"],
  },
  {
    icon: Layers,
    type: "Full-stack MERN",
    title: "Custom Software Solutions",
    image: customSoftwareImg,
    imagePosition: "center 30%",
    desc: "End-to-end custom software built to solve specific business problems — from requirements and architecture to deployment, with a focus on scalability and maintainability.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    icon: Filter,
    type: "GHL funnels",
    title: "GHL Custom Themes & Funnels",
    image: ghlThemeImg,
    desc: "Custom GoHighLevel themes and funnel builds using injected scripts and custom buttons/add-ons — responsive layouts, CSS overrides, custom sections, and client-facing dashboards.",
    stack: ["GoHighLevel", "JavaScript", "CSS", "Custom Scripts"],
  },
  {
    icon: Blocks,
    type: "Browser extension",
    title: "Custom Chrome Extensions",
    image: chromeExtImg,
    imagePosition: "center 52%",
    desc: "Fully functional Chrome extensions for workflow automation, UI enhancements, and productivity tools — from manifest configuration to production publishing.",
    stack: ["JavaScript", "Chrome APIs", "HTML/CSS", "Node.js"],
  },
  {
    icon: Laptop,
    type: "Website",
    title: "Custom Website Development",
    image: websiteImg,
    imageFit: "contain", // device mockup on a transparent background: show all three screens
    desc: "Full-stack custom websites built from scratch on the MERN stack — responsive UI, RESTful APIs, and database design — deployed on cloud platforms with CI/CD pipelines.",
    stack: ["React", "Node.js", "MongoDB", "Vercel", "Render"],
  },
  {
    icon: ShoppingBag,
    type: "E-commerce & CMS",
    title: "Shopify & WordPress Development",
    image: shopifyImg,
    desc: "Shopify stores and WordPress sites set up and customised: theme configuration, custom sections, plugin and app integrations, and performance tuning for conversion-focused builds.",
    stack: ["Shopify", "Liquid", "WordPress", "PHP", "Elementor"],
  },
];

export const CONTACT_INFO = [
  { icon: Mail, label: "Email", val: "shamrozascode@gmail.com", href: "mailto:shamrozascode@gmail.com" },
  { icon: Phone, label: "Phone", val: "+92 3236641191", href: "tel:+923236641191" },
  { icon: MapPin, label: "Location", val: "Pakistan · Remote OK" },
  { icon: Clock, label: "Response Time", val: "Usually within 24 hours" },
];


export const SOCIALS = [
  { label: "LinkedIn", link: "https://www.linkedin.com/in/shamrozafalak-dev/", key: "linkedin" },
  { label: "GitHub", link: "https://github.com/shamrozamalik2", key: "github" },
  { label: "Upwork", link: "https://www.upwork.com/freelancers/~0166ab062c43592950?mp_source=share", key: "upwork" },
];


// Illustrative snippet for the Code Integration Block — representative style, not client code.
// Token kinds: kw = keyword (violet), id = identifier/call (cyan), str = string (emerald),
// cmt = comment (muted grey), plain = punctuation/operators (default neutral).
export const CODE_SNIPPET = {
  filename: "verifyWebhook.middleware.js",
  lines: [
    [{ kw: "import" }, { plain: " crypto " }, { kw: "from" }, { plain: " " }, { str: "'crypto'" }, { plain: ";" }],
    [{ kw: "import" }, { plain: " { " }, { id: "GhlError" }, { plain: " } " }, { kw: "from" }, { plain: " " }, { str: "'../errors.js'" }, { plain: ";" }],
    [],
    [{ cmt: "// HMAC-verified GoHighLevel webhook middleware" }],
    [{ kw: "export const" }, { plain: " " }, { id: "verifyWebhook" }, { plain: " = (" }, { id: "req" }, { plain: ", " }, { id: "res" }, { plain: ", " }, { id: "next" }, { plain: ") => {" }],
    [{ kw: "  const" }, { plain: " signature = req.headers[" }, { str: "'x-wh-signature'" }, { plain: "];" }],
    [{ kw: "  const" }, { plain: " expected = crypto" }],
    [{ plain: "    ." }, { id: "createHmac" }, { plain: "(" }, { str: "'sha256'" }, { plain: ", process.env.GHL_WEBHOOK_SECRET)" }],
    [{ plain: "    ." }, { id: "update" }, { plain: "(JSON." }, { id: "stringify" }, { plain: "(req.body))" }],
    [{ plain: "    ." }, { id: "digest" }, { plain: "(" }, { str: "'hex'" }, { plain: ");" }],
    [],
    [{ kw: "  if" }, { plain: " (signature !== expected) {" }],
    [{ kw: "    return" }, { plain: " " }, { id: "next" }, { plain: "(new " }, { id: "GhlError" }, { plain: "(" }, { str: "'Invalid signature'" }, { plain: ", 401));" }],
    [{ plain: "  }" }],
    [],
    [{ cmt: "  // verified — safe to process" }],
    [{ id: "  next" }, { plain: "();" }],
    [{ plain: "};" }],
  ],
};
