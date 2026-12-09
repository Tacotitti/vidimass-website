import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  LOCALES, PAGE_IDS, SITE, LASTMOD, REDIRECTS, RETIRED_DIRS, pagePath, abs,
} from "./config.mjs";
import { renderPage, renderLegal, renderNotFound, renderRootRedirect } from "./render.mjs";
import { privacyHtml, termsHtml } from "./legal.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const copies = {};
for (const locale of LOCALES) {
  const mod = await import(`./i18n/${locale.id}.mjs`);
  copies[locale.id] = mod.default;
  const benefits = await import(`./benefits/${locale.id}.mjs`);
  copies[locale.id].pages.benefits = benefits.default;
}

const en = copies.en;
const errors = [];
for (const locale of LOCALES) {
  const copy = copies[locale.id];
  for (const key of Object.keys(en.ui)) {
    if (copy.ui[key] === undefined) errors.push(`${locale.id} missing ui.${key}`);
  }
  const values = (copy.ui.servicesList || []).map((s) => s.value).join(",");
  if (values !== "tiktok_mass_posting,instagram_mass_posting,charting,music_promotion,clipping,other") {
    errors.push(`${locale.id} servicesList values changed`);
  }
  for (const id of PAGE_IDS) {
    const page = copy.pages[id];
    if (!page) {
      errors.push(`${locale.id} missing page ${id}`);
      continue;
    }
    if (page.kind !== en.pages[id].kind) errors.push(`${locale.id} ${id} kind`);
    const titleLen = [...page.title].length;
    const descLen = [...page.description].length;
    if (titleLen > 60) errors.push(`${locale.id} ${id} title ${titleLen}: ${page.title}`);
    if (descLen > 155) errors.push(`${locale.id} ${id} description ${descLen}`);
    if (!page.h1 || !page.lead || !page.short) errors.push(`${locale.id} ${id} missing h1/lead/short`);
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

function loadProof() {
  const data = JSON.parse(fs.readFileSync(path.join(root, "data", "social-proof.json"), "utf8"));
  if (data.show !== true) return null;
  const clients = (data.clients || []).filter((c) => String(c.name || "").trim());
  const quotes = (data.quotes || []).filter((q) => String(q.quote || "").trim() && String(q.name || "").trim());
  const metrics = (data.metrics || []).filter((m) => String(m.value || "").trim() && String(m.label || "").trim());
  if (!clients.length && !quotes.length && !metrics.length) return null;
  return { clients, quotes, metrics };
}
const proof = loadProof();

for (const dir of RETIRED_DIRS) {
  fs.rmSync(path.join(root, dir), { recursive: true, force: true });
}
for (const file of [
  "preisliste.html", "tiktok-mass-post.html", "instagram-mass-post.html",
  "music-promotion.html", "social-media-charting.html", "contact.html",
  "faq.html", "about.html", "i18n.js", "app.js", "contact-form-simple.js", "main.css",
]) {
  fs.rmSync(path.join(root, file), { force: true });
}
fs.rmSync(path.join(root, "assets", "translate.js"), { force: true });
fs.rmSync(path.join(root, "assets", "tailwind.css"), { force: true });

const urls = [];
for (const locale of LOCALES) {
  for (const id of PAGE_IDS) {
    const html = renderPage(locale, copies[locale.id], id, id === "home" ? proof : null);
    const rel = pagePath(locale, id).replace(/^\//, "");
    const dir = path.join(root, rel);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
    const h1s = html.match(/<h1/g) || [];
    if (h1s.length !== 1) errors.push(`${locale.id} ${id} has ${h1s.length} h1`);
    if (id !== "thanks") urls.push({ locale, id, loc: abs(pagePath(locale, id)) });
  }
}

fs.writeFileSync(path.join(root, "index.html"), renderRootRedirect());
fs.writeFileSync(path.join(root, "404.html"), renderNotFound(en));
fs.writeFileSync(path.join(root, "datenschutz.html"), renderLegal(en, en, {
  path: "/datenschutz",
  title: "Privacy Policy | MediaMass",
  description: "How MediaMass handles personal data for mass posting, charting and clipping inquiries. Effective 3 April 2026.",
  htmlLang: "en",
  body: privacyHtml,
}));
fs.writeFileSync(path.join(root, "nutzungsbedingungen.html"), renderLegal(en, en, {
  path: "/nutzungsbedingungen",
  title: "Terms of Service | MediaMass",
  description: "Terms for MediaMass mass posting and social distribution. German law. No guarantee of a specific reach.",
  htmlLang: "en",
  body: termsHtml,
}));

function urlEntry(loc, alternates) {
  const links = alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join("\n");
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n${links}\n  </url>`;
}

const byPage = new Map();
for (const row of urls) {
  if (!byPage.has(row.id)) byPage.set(row.id, []);
  byPage.get(row.id).push(row);
}

const sitemapFiles = [];
for (const locale of LOCALES) {
  const body = urls.filter((u) => u.locale.id === locale.id).map((u) => {
    const alternates = byPage.get(u.id).map((a) => ({ hreflang: a.locale.hreflang, href: a.loc }));
    alternates.push({ hreflang: "x-default", href: byPage.get(u.id).find((a) => a.locale.id === "en").loc });
    return urlEntry(u.loc, alternates);
  }).join("\n");
  const name = `sitemap-${locale.id}.xml`;
  fs.writeFileSync(path.join(root, name), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`);
  sitemapFiles.push(name);
}
const legalBody = ["/datenschutz", "/nutzungsbedingungen"].map((p) => `  <url>\n    <loc>${SITE}${p}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n  </url>`).join("\n");
fs.writeFileSync(path.join(root, "sitemap-legal.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${legalBody}\n</urlset>\n`);
sitemapFiles.push("sitemap-legal.xml");
const index = sitemapFiles.map((name) => `  <sitemap>\n    <loc>${SITE}/${name}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n  </sitemap>`).join("\n");
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${index}\n</sitemapindex>\n`);
fs.rmSync(path.join(root, "sitemap-pages.xml"), { force: true });
fs.rmSync(path.join(root, "sitemap-markets.xml"), { force: true });

const redirectLines = [["/", "/en/"], ...REDIRECTS.map(([from, to]) => [from, to])]
  .map(([from, to]) => `${from} ${to} 301`);
fs.writeFileSync(path.join(root, "_redirects"), `# Static redirects do not look at ?lang=. functions/_middleware.js
# owns ?lang= on the legacy paths below and on localized URLs.
# These rules stay for requests with no lang parameter.
${redirectLines.join("\n")}\n`);

const legacyPages = {
  "/": "home",
  "/index.html": "home",
  "/preisliste": "pricing",
  "/preisliste.html": "pricing",
  "/tiktok-mass-post": "tiktok",
  "/tiktok-mass-post.html": "tiktok",
  "/instagram-mass-post": "instagram",
  "/instagram-mass-post.html": "instagram",
  "/music-promotion": "music",
  "/music-promotion.html": "music",
  "/social-media-charting": "benefits",
  "/social-media-charting.html": "benefits",
  "/contact": "contact",
  "/contact.html": "contact",
  "/faq": "faq",
  "/faq.html": "faq",
  "/about": "about",
  "/about.html": "about",
};
const localeIds = LOCALES.map((locale) => locale.id);
const pathsByLocale = {};
for (const locale of LOCALES) {
  pathsByLocale[locale.id] = {};
  for (const pageId of new Set(Object.values(legacyPages))) {
    pathsByLocale[locale.id][pageId] = pagePath(locale, pageId);
  }
}
const middleware = `// Generated by builder/build.mjs from LOCALES. Do not edit by hand.
const LOCALES = ${JSON.stringify(localeIds)};
const LEGACY = ${JSON.stringify(legacyPages)};
const PATHS = ${JSON.stringify(pathsByLocale)};

function normalizePath(pathname) {
  if (!pathname) return "/";
  let path = pathname;
  try { path = decodeURIComponent(pathname); } catch (err) { path = pathname; }
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path || "/";
}

function englishPage(path) {
  for (const pageId of Object.keys(PATHS.en)) {
    if (normalizePath(PATHS.en[pageId]) === path) return pageId;
  }
  return "";
}

export function redirectTarget(input) {
  const url = new URL(input, "https://masspost.store");
  if (!url.searchParams.has("lang")) return null;
  const raw = url.searchParams.get("lang") || "";
  const lang = raw.trim().toLowerCase();
  const path = normalizePath(url.pathname);
  const pageId = LEGACY[path];
  if (pageId) {
    const locale = LOCALES.includes(lang) ? lang : "en";
    return PATHS[locale][pageId];
  }
  const onlyLang = [...url.searchParams.keys()].every((key) => key === "lang");
  const enPage = englishPage(path);
  if (onlyLang && enPage && LOCALES.includes(lang) && lang !== "en") {
    return PATHS[lang][enPage];
  }
  url.searchParams.delete("lang");
  const query = url.searchParams.toString();
  return url.pathname + (query ? "?" + query : "");
}

export async function onRequest(context) {
  const dest = redirectTarget(context.request.url);
  if (!dest) return context.next();
  const current = new URL(context.request.url);
  const absolute = new URL(dest, current.origin);
  if (absolute.pathname === current.pathname && absolute.search === current.search) return context.next();
  return Response.redirect(absolute.toString(), 301);
}
`;
fs.mkdirSync(path.join(root, "functions"), { recursive: true });
fs.writeFileSync(path.join(root, "functions", "_middleware.js"), middleware);

fs.writeFileSync(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /*/thanks/\n\nSitemap: ${SITE}/sitemap.xml\n`);

fs.writeFileSync(path.join(root, "_headers"), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self' https://formsubmit.co; base-uri 'self'; frame-ancestors 'none'; object-src 'none'\n\n/*.html\n  Cache-Control: public, max-age=0, must-revalidate\n\n/sitemap*.xml\n  Cache-Control: public, max-age=3600\n\n/robots.txt\n  Cache-Control: public, max-age=3600\n\n/assets/*\n  Cache-Control: public, max-age=604800\n\n/*.png\n  Cache-Control: public, max-age=604800\n\n/*.ico\n  Cache-Control: public, max-age=604800\n`);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

const sample = fs.readFileSync(path.join(root, "en", "index.html"), "utf8");
if (sample.includes("99.9") || sample.includes("100%")) {
  console.error("unexpected proof stat on homepage");
  process.exit(1);
}
if (proof) console.log("social proof VISIBLE");
else console.log("social proof hidden");
console.log(`pages ${urls.length + 2} locales ${LOCALES.length} redirects ${redirectLines.length}`);
