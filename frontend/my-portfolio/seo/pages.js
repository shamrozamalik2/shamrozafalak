// Search engine settings for the whole site: vite.config.js turns this file into each page's <head>,
// the structured data, robots.txt and sitemap.xml. Like the page copy, it states only true facts.

// The address Google should index. It must be one that opens: change it to
// "https://www.shamrozafalak.com" once that domain's DNS points at Vercel.
export const SITE_URL = "https://shamrozafalak.vercel.app";

export const NAME = "Shamroza Falak";

export const PERSON = {
  alternateName: "Shamroza",
  jobTitle: "Full-stack MERN developer",
  description:
    "Full-stack MERN developer based in Pakistan and founder of ProBusinessCloud, building SaaS products, POS and CRM systems, and GoHighLevel apps and integrations.",
  image: "/shamroza-falak.jpg",
  country: "PK",
  company: { name: "ProBusinessCloud", url: "https://www.probusinesscloud.com/" },
  sameAs: [
    "https://www.linkedin.com/in/shamrozafalak-dev/",
    "https://github.com/shamrozamalik2",
    "https://www.upwork.com/freelancers/~0166ab062c43592950",
  ],
  knowsAbout: ["MERN stack", "SaaS", "Point of sale systems", "CRM", "GoHighLevel", "React", "Node.js", "MongoDB"],
};

// `file` is the page's HTML entry, `component` the page in src/pages.
export const PAGES = [
  {
    file: "index.html",
    path: "/",
    component: "Home",
    title: "Shamroza Falak · Full-Stack MERN Developer & Founder",
    description:
      "Shamroza Falak is a full-stack MERN developer in Pakistan and the founder of ProBusinessCloud, building SaaS, POS and CRM systems, GoHighLevel apps and websites.",
  },
  {
    file: "about/index.html",
    path: "/about/",
    component: "About",
    crumb: "About",
    title: "About Shamroza Falak · MERN Developer in Pakistan",
    description:
      "Who is Shamroza Falak? A full-stack MERN developer based in Pakistan and the founder of ProBusinessCloud. Read the story, education and way of working.",
  },
  {
    file: "projects/index.html",
    path: "/projects/",
    component: "Projects",
    crumb: "Projects",
    title: "Projects by Shamroza Falak · SaaS, POS & GoHighLevel",
    description:
      "Work by Shamroza Falak: ProBusinessCloud, GoHighLevel marketplace apps, a Store Locator widget, a GoHighLevel theme builder, mobile apps and business websites.",
    image: "/work/probusinesscloud/og.jpg",
  },
  {
    file: "services/index.html",
    path: "/services/",
    component: "Services",
    crumb: "Services",
    title: "Services · MERN, SaaS & GoHighLevel · Shamroza Falak",
    description:
      "Hire Shamroza Falak for MERN stack development, custom SaaS, CRM and POS systems, GoHighLevel automation and integrations, and business websites.",
  },
  {
    file: "experience/index.html",
    path: "/experience/",
    component: "Experience",
    crumb: "Experience",
    title: "Experience & Skills · Shamroza Falak",
    description:
      "Professional experience, education and technical skills of Shamroza Falak: LevelUp Marketplace Software House, ProBusinessCloud and NUML.",
  },
  {
    file: "contact/index.html",
    path: "/contact/",
    component: "Contact",
    crumb: "Contact",
    title: "Contact Shamroza Falak · Start a Project",
    description:
      "Start a project with Shamroza Falak: send an inquiry, email, or connect on LinkedIn, GitHub and Upwork. Replies usually within 24 hours.",
  },
  {
    file: "work/probusinesscloud/index.html",
    path: "/work/probusinesscloud/",
    component: "ProBusinessCloud",
    crumb: "ProBusinessCloud",
    title: "ProBusinessCloud · POS & Business SaaS by Shamroza Falak",
    description:
      "Case study: ProBusinessCloud, a POS and business management platform for sales, stock, purchasing and reports, built by Shamroza Falak with React, Node.js and Flutter.",
    image: "/work/probusinesscloud/og.jpg",
    type: "article",
  },
];
