// Last step of `npm run build`: writes each page's content into its built HTML, so search engines and
// link previews can read the text without running JavaScript. The browser then draws the page afresh.
import { readFile, rm, writeFile } from "node:fs/promises";
import { PAGES } from "./pages.js";

const root = new URL("../", import.meta.url);
const { render } = await import(new URL("dist-ssr/render.js", root));
const EMPTY = '<div id="root"></div>';

for (const page of PAGES) {
  const file = new URL(`dist/${page.file}`, root);
  const html = await readFile(file, "utf8");
  if (!html.includes(EMPTY)) throw new Error(`${page.file}: no empty #root to fill`);
  await writeFile(file, html.replace(EMPTY, () => `<div id="root">${render(page.component)}</div>`));
}
await rm(new URL("dist-ssr", root), { recursive: true });
console.log(`Prerendered ${PAGES.length} pages`);
