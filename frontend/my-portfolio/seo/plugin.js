import { NAME, PAGES, PERSON, SITE_URL } from "./pages.js";

const abs = (path) => SITE_URL + path;
const PERSON_ID = abs("/#person");

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: NAME,
  alternateName: PERSON.alternateName,
  jobTitle: PERSON.jobTitle,
  description: PERSON.description,
  url: abs("/"),
  image: abs(PERSON.image),
  address: { "@type": "PostalAddress", addressCountry: PERSON.country },
  worksFor: { "@type": "Organization", ...PERSON.company, founder: { "@id": PERSON_ID } },
  knowsAbout: PERSON.knowsAbout,
  sameAs: PERSON.sameAs,
};

function structuredData(page) {
  const graph = [person];
  if (page.path === "/") {
    // `name` here is what Google may show as the site's name above the result.
    graph.push({
      "@type": "WebSite",
      "@id": abs("/#website"),
      name: NAME,
      alternateName: PERSON.alternateName,
      url: abs("/"),
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    });
  } else {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
        { "@type": "ListItem", position: 2, name: page.crumb, item: abs(page.path) },
      ],
    });
  }
  if (page.path === "/about/") {
    graph.push({ "@type": "ProfilePage", url: abs(page.path), name: page.title, mainEntity: { "@id": PERSON_ID } });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

function headTags(page) {
  const url = abs(page.path);
  const image = abs(page.image ?? "/og.jpg");
  const meta = (attrs) => ({ tag: "meta", attrs });
  const link = (attrs) => ({ tag: "link", attrs });
  return [
    { tag: "title", children: page.title.replaceAll("&", "&amp;") },
    meta({ name: "description", content: page.description }),
    meta({ name: "author", content: NAME }),
    meta({ name: "robots", content: "index, follow, max-image-preview:large" }),
    link({ rel: "canonical", href: url }),
    // Google's list of favicon formats has no SVG, so it needs the ICO and PNG copies of the logo.
    link({ rel: "icon", href: "/favicon.ico", sizes: "48x48" }),
    link({ rel: "icon", type: "image/png", sizes: "192x192", href: "/favicon-192.png" }),
    link({ rel: "icon", type: "image/svg+xml", sizes: "any", href: "/favicon.svg" }),
    link({ rel: "apple-touch-icon", href: "/apple-touch-icon.png" }),
    meta({ property: "og:type", content: page.type ?? "website" }),
    meta({ property: "og:site_name", content: NAME }),
    meta({ property: "og:title", content: page.title }),
    meta({ property: "og:description", content: page.description }),
    meta({ property: "og:url", content: url }),
    meta({ property: "og:image", content: image }),
    meta({ property: "og:image:width", content: "1200" }),
    meta({ property: "og:image:height", content: "630" }),
    meta({ name: "twitter:card", content: "summary_large_image" }),
    { tag: "script", attrs: { type: "application/ld+json" }, children: structuredData(page) },
    // The prerendered page holds entry animations at their hidden start; show it all without JavaScript.
    { tag: "noscript", children: '<style>#root [style*="opacity"],#root [style*="translateY(110%)"]{opacity:1!important;transform:none!important}</style>' },
  ].map((tag) => ({ ...tag, injectTo: "head" }));
}

const robots = `User-agent: *\nAllow: /\n\nSitemap: ${abs("/sitemap.xml")}\n`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url><loc>${abs(p.path)}</loc></url>`).join("\n")}
</urlset>
`;

export default function seo() {
  let ssr = false;
  return {
    name: "seo",
    configResolved(config) {
      ssr = Boolean(config.build.ssr);
    },
    transformIndexHtml(html, ctx) {
      const page = PAGES.find((p) => p.file === ctx.path.replace(/^\//, ""));
      if (!page) throw new Error(`seo/pages.js has no entry for ${ctx.path}`);
      return headTags(page);
    },
    generateBundle() {
      if (ssr) return;
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });
    },
  };
}
