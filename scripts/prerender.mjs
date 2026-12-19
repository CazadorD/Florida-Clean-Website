// After `vite build`: writes one HTML file per public page, with the page already
// rendered and its own title, description, canonical address and language links.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SITE = "https://floridasunrinse.com";
const dist = path.resolve("dist");
const { render, PAGES } = await import(pathToFileURL(path.resolve("dist-ssr/entry-server.js")).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const url = (p) => SITE + p;

for (const page of PAGES) {
  const en = page.lang === "en" ? page.path : page.alt;
  const es = page.lang === "es" ? page.path : page.alt;
  const head = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url(page.path)}" />`,
    `<link rel="alternate" hreflang="en" href="${url(en)}" />`,
    `<link rel="alternate" hreflang="es" href="${url(es)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${url(en)}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url(page.path)}" />`,
    `<meta property="og:locale" content="${page.lang === "es" ? "es_US" : "en_US"}" />`,
  ].join("\n    ");
  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${page.lang}">`)
    .replace(/<!--page-head-->[\s\S]*?<!--\/page-head-->/, head)
    .replace('<div id="root"></div>', `<div id="root" data-path="${page.path}">${render(page.path)}</div>`);
  if (!html.includes(`data-path="${page.path}"`) || html.includes("<!--page-head-->")) throw new Error(`prerender failed for ${page.path}`);
  const out = path.join(dist, page.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log("prerendered", page.path, "->", page.file);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PAGES.map((p) => {
  const en = p.lang === "en" ? p.path : p.alt, es = p.lang === "es" ? p.path : p.alt;
  return `  <url><loc>${url(p.path)}</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="en" href="${url(en)}"/><xhtml:link rel="alternate" hreflang="es" href="${url(es)}"/></url>`;
}).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.rmSync(path.resolve("dist-ssr"), { recursive: true, force: true });
console.log("sitemap.xml written");
