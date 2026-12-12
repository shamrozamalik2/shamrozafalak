/**
 * Every fact on the home page lives here: name, links, roles, stats, skills, projects and experience.
 * Edit here and the whole site follows. Facts come from Shamroza's existing portfolio copy;
 * nothing here is invented (no made-up numbers or clients).
 * The ProBusinessCloud case-study page reads from ./probusiness.ts.
 */
import { PBC, PBC_SHOWCASE } from './probusiness';

const W = (f: string) => `/images/work/${f}`;

export const profile = {
  fullName: 'Shamroza Falak',
  name: 'Shamroza Falak',
  first: 'Shamroza',
  /** The giant hero word. */
  heroName: 'SHAMROZA',
  email: 'shamrozascode@gmail.com',
  phone: '+92 323 6641191',
  phoneHref: 'tel:+923236641191',
  location: 'Pakistan · Remote',
  timezone: 'Asia/Karachi',
  timezoneLabel: 'PKT',
  links: {
    linkedin: 'https://www.linkedin.com/in/shamrozafalak-dev/',
    github: 'https://github.com/shamrozamalik2',
    githubHandle: '@shamrozamalik2',
    upwork: 'https://www.upwork.com/freelancers/~0166ab062c43592950?mp_source=share',
  },
  portrait: {
    src: '/images/portrait-studio.webp',
    width: 631,
    height: 625,
    alt: 'Shamroza Falak in a black blazer and white shirt, smiling',
  },
  /** Rotating hero designations. */
  roles: ['MERN Stack Developer', 'GoHighLevel App Developer', 'SaaS Product Builder', 'Automation Engineer'],
  availability: 'Open to projects',
  heroFootnote: 'MERN + GoHighLevel · 4+ years',
  /** WhatsApp is the main way to get in touch: every primary button on the site opens this chat. */
  whatsapp: {
    number: '923236641191',
    display: '+92 323 6641191',
    message: "Hi Shamroza! I saw your portfolio and I'd like to discuss a project.",
  },
};

/** A wa.me link that opens a WhatsApp chat with Shamroza, with a ready-to-send first message. */
export function whatsappLink(message: string = profile.whatsapp.message) {
  return `https://wa.me/${profile.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export type Stat = { value: number; decimals: number; prefix?: string; suffix: string; label: string };

export const stats: Stat[] = [
  { value: 4, decimals: 0, suffix: '+', label: 'Years building production apps' },
  { value: 10, decimals: 0, suffix: '+', label: 'Projects delivered' },
  { value: 30, decimals: 0, suffix: '+', label: 'API integrations' },
  { value: 24, decimals: 0, prefix: '<', suffix: 'h', label: 'Typical response time' },
];

export type SkillCategory = { id: string; index: string; title: string; blurb: string; skills: string[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    blurb: 'Responsive, accessible React interfaces built for real production traffic, not just demos.',
    skills: ['React.js', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend & APIs',
    blurb: 'Node.js and Express APIs with clean routing, middleware, JWT / OAuth auth and structured error handling.',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'OAuth 2.0', 'Webhooks', 'JWT'],
  },
  {
    id: 'ghl',
    index: '03',
    title: 'GoHighLevel',
    blurb: 'Marketplace apps, widgets, automations and funnels, from the OAuth 2.0 flow to deployed webhook handlers.',
    skills: ['GoHighLevel', 'GHL API', 'Marketplace Apps', 'Workflow Actions', 'Custom Widgets', 'Funnels & Themes'],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases',
    blurb: 'MongoDB schema design, Mongoose modelling, aggregation pipelines and indexing for production workloads.',
    skills: ['MongoDB', 'MongoDB Atlas', 'Mongoose', 'Aggregation', 'Indexing'],
  },
  {
    id: 'platforms',
    index: '05',
    title: 'Mobile, CMS & Extensions',
    blurb: 'Cross-platform apps, storefronts and browser tools that share the same backend as the web product.',
    skills: ['React Native', 'Expo', 'Flutter', 'Shopify', 'WordPress', 'Chrome Extensions'],
  },
  {
    id: 'deploy',
    index: '06',
    title: 'Deployment & Integrations',
    blurb: 'CI/CD-friendly deployments with environment-safe configuration, plus the third-party services clients rely on.',
    skills: ['Vercel', 'Netlify', 'Render', 'Git', 'Stripe', 'Twilio'],
  },
];

/** Which skill categories share an orbit in the Expertise section (three rings, two each). */
export const orbitGroups = [
  ['frontend', 'ghl'],
  ['backend', 'platforms'],
  ['databases', 'deploy'],
];

export type Fact = { value: string; label: string };
export type Shot = { src: string; caption: string };
export type Project = {
  id: string;
  index: string;
  title: string;
  year: string;
  kind: string;
  summary: string;
  stack: string[];
  contribution: string[];
  features: string[];
  facts: Fact[];
  image: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  gallery?: Shot[];
  /** Internal page with the full write-up. */
  caseStudy?: string;
  github?: string;
  live?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'probusinesscloud',
    index: '01',
    title: PBC.name,
    year: 'Founder',
    kind: 'SaaS · POS · Business management',
    summary: PBC.summary,
    stack: PBC.tech,
    contribution: [
      'Took the product from idea to a working platform as its founder: the React web app, the Node.js and Express REST API, MongoDB behind every module, and the Flutter mobile app.',
      'Modelled real shop processes end to end, from sale and return to purchase, payroll, ledger and audit trail, with users and roles deciding who can do what.',
    ],
    features: ['Keyboard-first POS (F2 search, F9 charge)', 'Live stock & low-stock alerts', 'Barcode labels & printing', 'Reports, P&L and FBR/GST', 'HR, payroll & manufacturing', 'Flutter mobile app'],
    facts: [
      { value: 'Web + Mobile', label: 'React web app and Flutter app' },
      { value: '20', label: 'Modules in the sidebar' },
      { value: '1 API', label: 'Shared REST backend' },
      { value: 'Roles', label: 'Users, permissions & audit trail' },
    ],
    image: PBC.images.dashboardMonth,
    gallery: PBC_SHOWCASE.map((s) => ({ src: s.image, caption: s.caption })),
    caseStudy: PBC.path,
    featured: true,
  },
  {
    id: 'ghl-marketplace-apps',
    index: '02',
    title: 'GHL Marketplace Apps',
    year: '2023 — 2026',
    kind: 'GoHighLevel · Marketplace app',
    summary:
      'Production GoHighLevel marketplace apps with OAuth 2.0, HMAC-verified webhooks, custom workflow actions, an auto-refreshing token lifecycle and Winston logging.',
    stack: ['Node.js', 'Express.js', 'GHL API', 'OAuth 2.0', 'Webhooks'],
    contribution: [
      'Developed custom marketplace apps on the GoHighLevel APIs with OAuth 2.0 authentication and a token lifecycle that refreshes itself.',
      'Configured API scopes, webhook event handling and HMAC verification for secure deployments, with execution logs for every run.',
    ],
    features: ['OAuth 2.0 install flow', 'HMAC-verified webhooks', 'Custom workflow actions', 'Execution logging'],
    facts: [
      { value: 'OAuth 2.0', label: 'Install & token refresh' },
      { value: 'HMAC', label: 'Verified webhooks' },
      { value: 'Winston', label: 'Structured logging' },
      { value: 'Render', label: 'Backend hosting' },
    ],
    image: W('ghl-app-execution-logs.webp'),
  },
  {
    id: 'ghl-widgets',
    index: '03',
    title: 'GHL Custom Widgets',
    year: '2023 — 2026',
    kind: 'GoHighLevel · Widget',
    summary:
      'Embeddable, customisable widgets for GoHighLevel: real-time editable content, colours and layout, embedded into client sites and sub-accounts with one lightweight script tag.',
    stack: ['React.js', 'Node.js', 'GHL API', 'HTML/CSS/JS'],
    contribution: [
      'Built widgets such as a store locator whose content, colours and layout can be edited live by the client.',
      'Shipped them as a single script tag so they drop into any client site or GHL sub-account.',
    ],
    features: ['Live-editable content', 'Theme colours & layout', 'One-line embed', 'Sub-account ready'],
    facts: [
      { value: '1 tag', label: 'Script-tag embed' },
      { value: 'Live', label: 'Editable content & colours' },
      { value: 'Any site', label: 'Client sites & sub-accounts' },
      { value: 'React', label: 'Widget UI' },
    ],
    image: W('ghl-widget-store-locator.webp'),
  },
  {
    id: 'ghl-automations',
    index: '04',
    title: 'GHL Automations & Integrations',
    year: '2023 — 2026',
    kind: 'GoHighLevel · Automation',
    summary:
      'Advanced GoHighLevel automation and third-party integrations: triggers, campaigns, pipelines and CRM workflows that connect GHL to external tools and cut manual client effort.',
    stack: ['GoHighLevel', 'REST APIs', 'Webhooks', 'Automation'],
    contribution: [
      'Built CRM dashboards, pipeline visualisations and automation workflows for client management.',
      'Integrated webhooks, contact-creation APIs and third-party services into GHL environments.',
    ],
    features: ['Triggers & campaigns', 'Pipelines & CRM workflows', 'Third-party integrations', 'Contact-creation APIs'],
    facts: [
      { value: '30+', label: 'API integrations overall' },
      { value: 'CRM', label: 'Dashboards & pipelines' },
      { value: 'Webhooks', label: 'Event-driven flows' },
      { value: 'Less manual', label: 'Client effort' },
    ],
    image: W('ghl-workflow-builder.webp'),
    imagePosition: 'center 62%',
  },
  {
    id: 'ghl-themes-funnels',
    index: '05',
    title: 'GHL Custom Themes & Funnels',
    year: '2023 — 2026',
    kind: 'GoHighLevel · Funnels',
    summary:
      'Custom GoHighLevel themes and funnel builds using injected scripts and custom buttons and add-ons: responsive layouts, CSS overrides, custom sections and client-facing dashboards.',
    stack: ['GoHighLevel', 'JavaScript', 'CSS', 'Custom Scripts'],
    contribution: [
      'Built a theme builder and funnel customisations with injected scripts, CSS overrides and custom sections.',
      'Added custom buttons and add-ons inside GHL so clients get dashboards that look like their own product.',
    ],
    features: ['Theme builder', 'Injected scripts', 'CSS overrides', 'Custom sections & add-ons'],
    facts: [
      { value: 'Themes', label: 'Branded GHL look' },
      { value: 'Funnels', label: 'Responsive builds' },
      { value: 'Scripts', label: 'Injected add-ons' },
      { value: 'CSS', label: 'Overrides & sections' },
    ],
    image: W('ghl-theme-builder.webp'),
  },
  {
    id: 'mobile-apps',
    index: '06',
    title: 'Mobile App Development',
    year: '2023 — 2026',
    kind: 'Mobile · React Native',
    summary:
      'Cross-platform iOS and Android apps in React Native, sharing the same Node.js and MongoDB backend as the web product, from first screen to app-store release.',
    stack: ['React Native', 'Expo', 'Node.js', 'MongoDB'],
    contribution: [
      'Built cross-platform apps in React Native and Expo on top of the existing Node.js and MongoDB backend.',
      'Took apps from the first screen through to app-store release.',
    ],
    features: ['iOS & Android', 'Shared backend', 'Expo workflow', 'App-store release'],
    facts: [
      { value: 'iOS + Android', label: 'One codebase' },
      { value: 'Expo', label: 'Build & release' },
      { value: 'Shared', label: 'Node.js + MongoDB backend' },
      { value: 'Store', label: 'Release-ready' },
    ],
    image: W('mobile-app-home.webp'),
    imageFit: 'contain',
  },
  {
    id: 'chrome-extensions',
    index: '07',
    title: 'Custom Chrome Extensions',
    year: '2023 — 2026',
    kind: 'Browser extension',
    summary:
      'Fully functional Chrome extensions for workflow automation, UI enhancements and productivity tools, from manifest configuration to production publishing.',
    stack: ['JavaScript', 'Chrome APIs', 'HTML/CSS', 'Node.js'],
    contribution: [
      'Built extensions that automate repetitive browser workflows and enhance existing web UIs.',
      'Handled everything from the manifest and permissions to publishing in production.',
    ],
    features: ['Workflow automation', 'UI enhancements', 'Manifest & permissions', 'Production publishing'],
    facts: [
      { value: 'Chrome', label: 'Extension APIs' },
      { value: 'Automation', label: 'Repetitive work removed' },
      { value: 'Manifest', label: 'Config & permissions' },
      { value: 'Published', label: 'Production ready' },
    ],
    image: W('chrome-extensions.webp'),
    imagePosition: 'center 52%',
  },
  {
    id: 'custom-software',
    index: '08',
    title: 'Custom Software Solutions',
    year: '2023 — 2026',
    kind: 'Full-stack MERN',
    summary:
      'End-to-end custom software built to solve specific business problems, from requirements and architecture to deployment, with a focus on scalability and maintainability.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    contribution: [
      'Built and maintained full-stack web applications using MongoDB, Express.js, React.js and Node.js.',
      'Managed MongoDB data models and optimised query performance for production workloads.',
    ],
    features: ['Requirements to deployment', 'REST APIs', 'MongoDB modelling', 'Query tuning'],
    facts: [
      { value: 'MERN', label: 'End to end' },
      { value: 'REST', label: 'APIs & integrations' },
      { value: 'Tuned', label: 'Production queries' },
      { value: 'Scalable', label: 'Maintainable code' },
    ],
    image: W('custom-software.webp'),
    imagePosition: 'center 30%',
  },
  {
    id: 'custom-websites',
    index: '09',
    title: 'Custom Website Development',
    year: '2023 — 2026',
    kind: 'Website · MERN',
    summary:
      'Full-stack custom websites built from scratch on the MERN stack: responsive UI, RESTful APIs and database design, deployed on cloud platforms with CI/CD pipelines.',
    stack: ['React', 'Node.js', 'MongoDB', 'Vercel', 'Render'],
    contribution: [
      'Designed responsive, performant interfaces with React and modern CSS frameworks.',
      'Deployed frontends on Vercel or Netlify and backends on Render with MongoDB Atlas.',
    ],
    features: ['Responsive UI', 'RESTful APIs', 'Database design', 'CI/CD deploys'],
    facts: [
      { value: '3', label: 'Deployment platforms' },
      { value: 'Responsive', label: 'Every screen size' },
      { value: 'CI/CD', label: 'Automated deploys' },
      { value: 'Atlas', label: 'Managed MongoDB' },
    ],
    image: W('custom-website-devices.webp'),
    imageFit: 'contain',
  },
  {
    id: 'shopify-wordpress',
    index: '10',
    title: 'Shopify & WordPress Development',
    year: '2023 — 2026',
    kind: 'E-commerce · CMS',
    summary:
      'Shopify stores and WordPress sites set up and customised: theme configuration, custom sections, plugin and app integrations, and performance tuning for conversion-focused builds.',
    stack: ['Shopify', 'Liquid', 'WordPress', 'PHP', 'Elementor'],
    contribution: [
      'Built and managed WordPress websites with custom theme development and plugin integration.',
      'Set up Shopify stores with theme configuration, custom sections and app integrations.',
    ],
    features: ['Custom themes & sections', 'App & plugin integrations', 'Performance tuning', 'Conversion-focused'],
    facts: [
      { value: 'Shopify', label: 'Liquid themes' },
      { value: 'WordPress', label: 'Custom themes' },
      { value: 'Plugins', label: 'App integrations' },
      { value: 'Fast', label: 'Performance tuned' },
    ],
    image: W('shopify-local-store.webp'),
  },
];

export type TimelineItem = { period: string; title: string; org: string; place?: string; kind: string; points: string[] };

export const timeline: TimelineItem[] = [
  {
    period: '2023 — 2026',
    title: 'MERN Stack Developer',
    org: 'Tech2D Solutions',
    kind: 'Work',
    points: [
      'Built and maintained full-stack web applications using MongoDB, Express.js, React.js and Node.js.',
      'Developed and consumed RESTful APIs for third-party integrations and internal services.',
      'Managed MongoDB data models and optimised query performance for production workloads.',
      'Collaborated with cross-functional teams to deliver scalable, maintainable software.',
    ],
  },
  {
    period: '2023 — 2026',
    title: 'GoHighLevel App & Automation Developer',
    org: 'Tech2D Solutions',
    kind: 'Work',
    points: [
      'Developed custom marketplace apps using GoHighLevel APIs with OAuth 2.0 authentication.',
      'Built CRM dashboards, pipeline visualisations and automation workflows for client management.',
      'Configured API scopes, webhook event handling and HMAC verification for secure deployments.',
      'Deployed frontends on Vercel / Netlify and backends on Render with MongoDB Atlas.',
    ],
  },
  {
    period: 'Own product',
    title: 'Founder & Full-Stack Developer',
    org: 'ProBusinessCloud',
    kind: 'Product',
    points: ['A POS and business management SaaS: React web app, Node.js / Express REST API, MongoDB and a Flutter mobile app.'],
  },
  {
    period: 'Education',
    title: 'Software Engineering',
    org: 'NUML',
    kind: 'Education',
    points: ['Started my software engineering degree at NUML.'],
  },
];

export type Discipline = { title: string; org: string; detail: string; kind: string };

/** Other roles at Tech2D Solutions, shown beside the timeline. */
export const disciplines: Discipline[] = [
  {
    title: 'Mobile App Developer',
    org: 'Tech2D Solutions',
    kind: 'Mobile',
    detail: 'Cross-platform iOS and Android apps in React Native, sharing one Node.js and MongoDB backend with the web product.',
  },
  {
    title: 'SaaS Product Developer',
    org: 'Tech2D Solutions',
    kind: 'SaaS',
    detail: 'Multi-tenant SaaS products end to end, with authentication, Stripe subscription billing and role-based dashboards.',
  },
  {
    title: 'Shopify Developer',
    org: 'Tech2D Solutions',
    kind: 'E-commerce',
    detail: 'Store setup and customisation, from theme configuration to app integrations and storefront optimisation.',
  },
  {
    title: 'WordPress Developer',
    org: 'Tech2D Solutions',
    kind: 'CMS',
    detail: 'Client websites with custom themes, plugin integrations and performance tuning.',
  },
];

export type Step = { index: string; title: string; text: string; time: string };

/** How a project runs. */
export const workSteps: Step[] = [
  { index: '01', title: 'Discover', time: 'Day 1–2', text: 'A short call to understand the business, the users and what success looks like.' },
  { index: '02', title: 'Plan & design', time: 'Week 1', text: 'Data models, API contracts and screens mapped out before production code.' },
  { index: '03', title: 'Build', time: '2–6 weeks', text: 'Weekly demos on a live staging link, so you can steer early.' },
  { index: '04', title: 'Launch', time: 'Launch day', text: 'Deployed with monitoring, backups and a smooth hand-off.' },
  { index: '05', title: 'Support', time: 'Ongoing', text: 'Fixes, new features and scaling. Someone who knows the code.' },
];

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/\.js$/, '')
    .replace(/\s+/g, ' ')
    .trim();
const ALIASES: Record<string, string[]> = {
  react: ['react', 'react.js'],
  mongodb: ['mongodb', 'mongodb atlas'],
  'rest apis': ['rest apis', 'rest api'],
  'ghl api': ['ghl api', 'gohighlevel'],
  'chrome extensions': ['chrome apis'],
  'custom widgets': [],
};

/** Which projects use a given skill: used by the Expertise section tooltips. */
export function projectsUsing(skill: string): string[] {
  const s = norm(skill);
  const names = new Set([s, ...(ALIASES[s] ?? []).map(norm)]);
  return projects.filter((p) => p.stack.some((t) => names.has(norm(t)))).map((p) => p.title);
}
