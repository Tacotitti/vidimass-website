import {
  SITE, BRAND, EMAIL, TELEGRAM, TELEGRAM_HANDLE, LASTMOD,
  PARENT, RELATED, NAV_PAGES, SERVICE_KIND, TIKTOK, INSTAGRAM,
  pagePath, abs, LOCALES,
} from "./config.mjs";
import { TIER_COPY } from "./tier-copy.mjs";

export function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

export function money(amount, currency, intl) {
  const n = new Intl.NumberFormat(intl).format(amount);
  return currency === "USD" ? `$${n}` : `${n} €`;
}

export function volume(n, intl) {
  return new Intl.NumberFormat(intl).format(n);
}

function inline(raw, ctx) {
  let t = esc(raw);
  t = t.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  t = t.replace(/\*(.+?)\*/g, "<em>$1</em>");
  t = t.replace(/\[([^\]]+)\]\(page:([a-zA-Z]+)\)/g, (_, label, id) => {
    return `<a href="${esc(ctx.path(id))}">${label}</a>`;
  });
  t = t.replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^)\s]+)\)/g, (_, label, url) => {
    const external = url.startsWith("http") && !url.startsWith(SITE);
    const rel = external ? ' rel="noopener noreferrer" target="_blank"' : "";
    return `<a href="${esc(url)}"${rel}>${label}</a>`;
  });
  return t;
}

function crumbs(locale, pageId, copy, ctx) {
  if (pageId === "home") return "";
  const items = [{ id: "home", name: copy.ui.home }];
  const parent = PARENT[pageId];
  if (parent) items.push({ id: parent, name: copy.pages[parent].short });
  items.push({ id: pageId, name: copy.pages[pageId].short });
  const html = items.map((item, i) => {
    const last = i === items.length - 1;
    const name = esc(item.name);
    return last
      ? `<li aria-current="page">${name}</li>`
      : `<li><a href="${esc(ctx.path(item.id))}">${name}</a></li>`;
  }).join("");
  return `<nav class="crumbs" aria-label="${esc(copy.ui.breadcrumb)}"><ol>${html}</ol></nav>`;
}

function crumbSchema(locale, pageId, copy) {
  const items = [{ id: "home", name: copy.ui.home }];
  const parent = PARENT[pageId];
  if (parent) items.push({ id: parent, name: copy.pages[parent].short });
  if (pageId !== "home") items.push({ id: pageId, name: copy.pages[pageId].short });
  return {
    "@type": "BreadcrumbList",
    "@id": abs(pagePath(locale, pageId)) + "#breadcrumb",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(pagePath(locale, item.id)),
    })),
  };
}

function hreflangLinks(pageId) {
  const lines = LOCALES.map((loc) => {
    const href = abs(pagePath(loc, pageId));
    return `<link rel="alternate" hreflang="${esc(loc.hreflang)}" href="${href}">`;
  });
  lines.push(`<link rel="alternate" hreflang="x-default" href="${abs(pagePath(LOCALES[0], pageId))}">`);
  return lines.join("\n");
}

function header(locale, copy, pageId, ctx) {
  const services = NAV_PAGES.map((id) => `<a href="${esc(ctx.path(id))}">${esc(copy.pages[id].short)}</a>`).join("");
  const langs = LOCALES.map((loc) => {
    const href = pagePath(loc, pageId === "thanks" ? "home" : pageId);
    const current = loc.id === locale.id ? ' aria-current="true"' : "";
    return `<a href="${esc(href)}" hreflang="${esc(loc.hreflang)}" lang="${esc(loc.htmlLang)}"${current}>${esc(loc.native)}</a>`;
  }).join("");
  return `<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="${esc(ctx.path("home"))}">
      <img src="/logo.png" alt="" width="32" height="32">
      <span>${BRAND}</span>
    </a>
    <input id="nav-toggle" class="nav-toggle" type="checkbox">
    <label class="burger" for="nav-toggle" aria-label="${esc(copy.ui.menu)}"><span></span></label>
    <nav class="nav" id="site-nav" aria-label="${esc(copy.ui.primaryNav)}">
      <details>
        <summary>${esc(copy.ui.services)}</summary>
        <div class="menu">${services}</div>
      </details>
      <a href="${esc(ctx.path("pricing"))}">${esc(copy.pages.pricing.short)}</a>
      <a href="${esc(ctx.path("guides"))}">${esc(copy.pages.guides.short)}</a>
      <a href="${esc(ctx.path("benefits"))}">${esc(copy.pages.benefits.short)}</a>
      <a href="${esc(ctx.path("faq"))}">${esc(copy.pages.faq.short)}</a>
      <details>
        <summary>${esc(copy.ui.language)}</summary>
        <div class="menu lang-menu">${langs}</div>
      </details>
      <a class="btn small header-cta" href="${esc(ctx.path("contact"))}">${esc(copy.ui.cta)}</a>
    </nav>
  </div>
</header>`;
}

function footer(locale, copy, ctx) {
  const col = (ids) => ids.map((id) => `<li><a href="${esc(ctx.path(id))}">${esc(copy.pages[id].short)}</a></li>`).join("");
  const langs = LOCALES.map((loc) => `<a href="${esc(pagePath(loc, "home"))}" hreflang="${esc(loc.hreflang)}" lang="${esc(loc.htmlLang)}">${esc(loc.native)}</a>`).join("");
  return `<footer class="site-footer">
  <div class="wrap foot-grid">
    <div>
      <a class="brand" href="${esc(ctx.path("home"))}"><img src="/logo.png" alt="" width="32" height="32"><span>${BRAND}</span></a>
      <p class="note">${inline(copy.ui.footerBlurb, ctx)}</p>
      <p class="note"><a href="mailto:${EMAIL}">${EMAIL}</a><br><a href="${TELEGRAM}" rel="noopener noreferrer">Telegram ${TELEGRAM_HANDLE}</a></p>
    </div>
    <div>
      <h2>${esc(copy.ui.services)}</h2>
      <ul>${col(["massPosting", "tiktok", "instagram", "charting", "music", "clipping", "clippingMusic"])}</ul>
    </div>
    <div>
      <h2>${esc(copy.ui.company)}</h2>
      <ul>${col(["benefits", "pricing", "guides", "guideMass", "guideCharting", "guideClipping", "faq", "about", "contact"])}</ul>
    </div>
    <div>
      <h2>${esc(copy.ui.legal)}</h2>
      <ul>
        <li><a href="/datenschutz">${esc(copy.ui.privacy)}</a></li>
        <li><a href="/nutzungsbedingungen">${esc(copy.ui.terms)}</a></li>
      </ul>
      <h2>${esc(copy.ui.language)}</h2>
      <div class="langs">${langs}</div>
    </div>
  </div>
  <div class="wrap legal-line">© 2026 ${BRAND}. ${esc(copy.ui.rights)} ${esc(copy.ui.legalNote)}</div>
</footer>
<div class="mobile-bar"><a class="btn" href="${esc(ctx.path("contact"))}">${esc(copy.ui.cta)}</a></div>`;
}

function form(locale, copy, pageId, ctx, { packages = false } = {}) {
  const opts = copy.ui.servicesList.map((s) => `<option value="${esc(s.value)}">${esc(s.label)}</option>`).join("");
  let packageField = "";
  if (packages) {
    const group = (rows, label) => {
      const options = rows.map((row) => {
        const price = money(row.price, row.currency, locale.intl);
        const vol = volume(row.volume, locale.intl);
        return `<option value="${esc(row.id)}">${esc(label)} — ${esc(vol)} (${esc(price)})</option>`;
      }).join("");
      return `<optgroup label="${esc(label)}">${options}</optgroup>`;
    };
    packageField = `<label>${esc(copy.ui.packageLabel)}
      <select name="package">
        <option value="">${esc(copy.ui.packageEmpty)}</option>
        ${group(TIKTOK, copy.ui.tiktokGroup)}
        ${group(INSTAGRAM, copy.ui.instagramGroup)}
      </select>
    </label>`;
  }
  const next = abs(pagePath(locale, "thanks"));
  return `<form class="form" action="https://formsubmit.co/${EMAIL}" method="POST">
    <input type="hidden" name="_captcha" value="false">
    <input type="hidden" name="_template" value="table">
    <input type="hidden" name="_subject" value="[MediaMass] Inquiry (${locale.id})">
    <input type="hidden" name="_next" value="${esc(next)}">
    <input type="hidden" name="language" value="${esc(locale.native)}">
    <input type="hidden" name="page" value="${esc(abs(pagePath(locale, pageId)))}">
    <p class="hp"><label>Company<input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></p>
    <div class="form-row">
      <label>${esc(copy.ui.name)} <input name="name" required autocomplete="name"></label>
      <label>${esc(copy.ui.email)} <input type="email" name="email" required autocomplete="email"></label>
    </div>
    <label>${esc(copy.ui.service)}
      <select name="service" required>
        <option value="">${esc(copy.ui.serviceEmpty)}</option>
        ${opts}
      </select>
    </label>
    ${packageField}
    <label>${esc(copy.ui.message)}
      <textarea name="message" required placeholder="${esc(copy.ui.messageHint)}"></textarea>
    </label>
    <button class="btn" type="submit">${esc(copy.ui.submit)}</button>
    <p class="note">${inline(copy.ui.formNote, ctx)}</p>
  </form>`;
}

function direct(copy) {
  return `<div class="side-links">
    <a href="mailto:${EMAIL}"><span>${esc(copy.ui.emailLabel)}</span><strong>${EMAIL}</strong></a>
    <a href="${TELEGRAM}" rel="noopener noreferrer"><span>Telegram</span><strong>${TELEGRAM_HANDLE}</strong></a>
    <img class="qr" src="/telegram-qr.png" alt="${esc(copy.ui.qrAlt)}" width="148" height="148" loading="lazy">
  </div>`;
}

function tierCards(rows, locale, copy, unit) {
  const service = rows[0].id.startsWith("tiktok") ? "tiktok_mass_posting" : "instagram_mass_posting";
  return `<div class="cards tier-grid">${rows.map((row) => {
    const tag = row.tag === "popular" ? `<span class="tag">${esc(copy.ui.popular)}</span>` : row.tag === "best" ? `<span class="tag">${esc(copy.ui.best)}</span>` : "";
    const per = row.per ? `<p class="note">${esc(row.per)} €/${esc(copy.ui.perUnit)}</p>` : "";
    const features = row.features.map((k) => `<li>${esc(copy.ui.features[k])}</li>`).join("");
    const href = `${pagePath(locale, "contact")}?service=${service}&package=${row.id}`;
    return `<article class="card tier">
      <h3>${esc(volume(row.volume, locale.intl))} ${esc(unit)}${tag}</h3>
      <p class="amt">${esc(money(row.price, row.currency, locale.intl))}</p>
      ${per}
      <p class="idx">${esc(TIER_COPY[locale.id].included)}</p>
      <ul>${features}</ul>
      <a class="btn small" href="${esc(href)}">${esc(copy.ui.requestPackage)}</a>
    </article>`;
  }).join("")}</div>`;
}

function spotifyTier(locale, copy) {
  const text = TIER_COPY[locale.id];
  const href = `${pagePath(locale, "contact")}?service=charting`;
  return `<div class="cards tier-grid single">
    <article class="card tier">
      <h3>${esc(text.spotifyTitle)}</h3>
      <p>${esc(text.spotifyBody)}</p>
      <a class="btn small" href="${esc(href)}">${esc(text.spotifyCta)}</a>
    </article>
  </div>`;
}

function platformSection(locale, copy, platform) {
  if (platform === "spotify") {
    return `<div class="price-block" id="spotify">
      <h2>${esc(TIER_COPY[locale.id].spotifyTitle)}</h2>
      ${spotifyTier(locale, copy)}
    </div>`;
  }
  if (platform === "tiktok") {
    return `<div class="price-block" id="tiktok-tiers">
      <h2>${esc(copy.ui.tiktokHeading)}</h2>
      <p class="note">${esc(copy.ui.tiktokNote)}</p>
      ${tierCards(TIKTOK, locale, copy, copy.ui.videos)}
    </div>`;
  }
  return `<div class="price-block" id="instagram-tiers">
    <h2>${esc(copy.ui.igHeading)}</h2>
    <p class="note">${esc(copy.ui.igNote)}</p>
    ${tierCards(INSTAGRAM, locale, copy, copy.ui.reels)}
  </div>`;
}

function platformsFor(pageId) {
  if (pageId === "pricing" || pageId === "home") return ["spotify", "tiktok", "instagram"];
  if (pageId === "tiktok") return ["tiktok"];
  if (pageId === "instagram") return ["instagram"];
  if (pageId === "music" || pageId === "charting") return ["spotify"];
  return [];
}

function tierSection(locale, copy, pageId) {
  const platforms = platformsFor(pageId);
  if (!platforms.length) return "";
  const blocks = platforms.map((platform) => platformSection(locale, copy, platform)).join("");
  const compact = pageId === "pricing" ? "" : " compact";
  return `<section class="section tiers${compact}" id="tiers"><div class="wrap">${blocks}</div></section>`;
}

function sections(page, ctx) {
  return (page.sections || []).map((s) => {
    if (s.type === "cards") {
      const cards = s.cards.map((c, i) => `<article class="card">
        <div class="idx">${String(i + 1).padStart(2, "0")}</div>
        <h3>${inline(c.title, ctx)}</h3>
        <p>${inline(c.text, ctx)}</p>
        <a class="more" href="${esc(ctx.path(c.href))}">${esc(c.label)}</a>
      </article>`).join("");
      return `<section class="section"><div class="wrap">
        <h2>${inline(s.h2, ctx)}</h2>
        ${s.intro ? `<p class="note">${inline(s.intro, ctx)}</p>` : ""}
        <div class="cards">${cards}</div>
      </div></section>`;
    }
    if (s.type === "steps") {
      const steps = s.steps.map((st, i) => `<article class="step"><b>${String(i + 1).padStart(2, "0")}</b><strong>${inline(st.title, ctx)}</strong><span>${inline(st.text, ctx)}</span></article>`).join("");
      return `<section class="section"><div class="wrap"><h2>${inline(s.h2, ctx)}</h2>${s.intro ? `<p class="prose">${inline(s.intro, ctx)}</p>` : ""}<div class="steps">${steps}</div></div></section>`;
    }
    const paras = (s.paragraphs || []).map((p) => `<p>${inline(p, ctx)}</p>`).join("");
    const bullets = s.bullets ? `<ul>${s.bullets.map((b) => `<li>${inline(b, ctx)}</li>`).join("")}</ul>` : "";
    return `<section class="section"><div class="wrap prose"><h2>${inline(s.h2, ctx)}</h2>${paras}${bullets}</div></section>`;
  }).join("\n");
}

function faqBlock(page, copy, ctx) {
  if (!page.faqs?.length) return "";
  const items = page.faqs.map((f) => `<details>
    <summary>${esc(f.q)}</summary>
    <p>${inline(f.a, ctx)}</p>
  </details>`).join("");
  return `<section class="section" id="faq"><div class="wrap"><h2>${esc(copy.ui.faqTitle)}</h2><div class="faq">${items}</div></div></section>`;
}

function related(pageId, copy, ctx) {
  const ids = RELATED[pageId] || [];
  if (!ids.length) return "";
  const links = ids.map((id) => `<li><a href="${esc(ctx.path(id))}">${esc(copy.pages[id].short)}</a></li>`).join("");
  return `<section class="section"><div class="wrap"><h2>${esc(copy.ui.related)}</h2><ul class="related">${links}</ul></div></section>`;
}

function processBlock(copy, ctx) {
  const steps = copy.ui.steps.map((st, i) => `<article class="step"><b>${String(i + 1).padStart(2, "0")}</b><strong>${inline(st.title, ctx)}</strong><span>${inline(st.text, ctx)}</span></article>`).join("");
  return `<section class="section" id="process"><div class="wrap"><h2>${esc(copy.ui.processTitle)}</h2><p class="note">${inline(copy.ui.processIntro, ctx)}</p><div class="steps">${steps}</div></div></section>`;
}

function inquiry(locale, copy, pageId, ctx) {
  return `<section class="section" id="inquiry"><div class="wrap inquiry">
    <div>
      <h2>${esc(copy.ui.inquiryTitle)}</h2>
      <p>${inline(copy.ui.inquiryLead, ctx)}</p>
      ${direct(copy)}
    </div>
    ${form(locale, copy, pageId, ctx, { packages: false })}
  </div></section>`;
}

function proof(proofData, copy) {
  if (!proofData) return "";
  const metrics = (proofData.metrics || []).map((m) => `<div><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`).join("");
  const quotes = (proofData.quotes || []).map((q) => `<blockquote class="card"><p>${esc(q.quote)}</p><footer><strong>${esc(q.name)}</strong>${q.role ? ` — ${esc(q.role)}` : ""}</footer></blockquote>`).join("");
  const clients = (proofData.clients || []).map((c) => c.url ? `<a href="${esc(c.url)}" rel="noopener noreferrer">${esc(c.name)}</a>` : `<span>${esc(c.name)}</span>`).join("");
  return `<section class="section"><div class="wrap">
    <h2>${esc(copy.ui.proofTitle)}</h2>
    ${metrics ? `<div class="facts">${metrics}</div>` : ""}
    ${clients ? `<p class="langs">${clients}</p>` : ""}
    ${quotes ? `<div class="cards">${quotes}</div>` : ""}
  </div></section>`;
}

function jsonLd(locale, copy, pageId, page) {
  const url = abs(pagePath(locale, pageId));
  const graph = [
    {
      "@type": "Organization",
      "@id": SITE + "/#organization",
      name: BRAND,
      url: SITE + "/en/",
      logo: SITE + "/logo.png",
      email: EMAIL,
      sameAs: [TELEGRAM],
      areaServed: "Worldwide",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: EMAIL,
        url: abs(pagePath(locale, "contact")),
        availableLanguage: LOCALES.map((l) => l.native),
      },
    },
    {
      "@type": "WebSite",
      "@id": SITE + "/#website",
      url: SITE + "/en/",
      name: BRAND,
      publisher: { "@id": SITE + "/#organization" },
      inLanguage: LOCALES.map((l) => l.hreflang),
    },
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: page.title,
      description: page.description,
      inLanguage: locale.hreflang,
      isPartOf: { "@id": SITE + "/#website" },
      about: { "@id": SITE + "/#organization" },
      breadcrumb: { "@id": url + "#breadcrumb" },
      dateModified: LASTMOD,
    },
    crumbSchema(locale, pageId, copy),
  ];
  if (SERVICE_KIND[pageId]) {
    const service = {
      "@type": "Service",
      "@id": url + "#service",
      name: page.h1,
      serviceType: SERVICE_KIND[pageId],
      description: page.description,
      provider: { "@id": SITE + "/#organization" },
      areaServed: "Worldwide",
      url,
      availableLanguage: locale.hreflang,
    };
    if (pageId === "tiktok" || pageId === "instagram" || pageId === "massPosting") {
      const rows = pageId === "instagram" ? INSTAGRAM : pageId === "tiktok" ? TIKTOK : [...TIKTOK, ...INSTAGRAM];
      service.hasOfferCatalog = {
        "@type": "OfferCatalog",
        name: page.short,
        itemListElement: rows.map((row) => ({
          "@type": "Offer",
          price: String(row.price),
          priceCurrency: row.currency,
          url: abs(pagePath(locale, "pricing")),
          itemOffered: {
            "@type": "Service",
            name: `${volume(row.volume, locale.intl)} ${row.currency === "USD" ? "TikTok" : "Instagram"} ${row.currency === "USD" ? copy.ui.videos : copy.ui.reels}`,
          },
        })),
      };
    }
    graph.push(service);
  }
  if (page.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": url + "#faq",
      inLanguage: locale.hreflang,
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") },
      })),
    });
  }
  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>`;
}

function textOf(value) {
  return String(value || "").replace(/\*\*/g, "").replace(/\*/g, "");
}

function mentionsCount(text, count) {
  const raw = String(count);
  const base = raw.endsWith("+") ? raw.slice(0, -1) : raw;
  const token = base.replace(/\./g, "\\.");
  if (base === "100") return new RegExp(`(?:^|[^0-9])100(?![0-9.])`).test(text);
  return new RegExp(`(?:^|[^0-9])${token}(?![0-9])`).test(text);
}

function cardBox(title, body) {
  return `<article class="card"><h3>${title}</h3>${body}</article>`;
}

function researchCards(section) {
  const paras = section.paragraphs.map((p) => cardBox(esc(section.h3), `<p>${esc(p)}</p>`)).join("");
  const links = section.links.map((link) => `<li><a href="${esc(link.href)}" rel="noopener noreferrer">${esc(link.label)}</a></li>`).join("");
  return `${paras}${cardBox(esc(section.h3), `<ul>${links}</ul>`)}`;
}

function restoredBody(page, ctx) {
  const blocks = page.blocks || [];
  const find = (type) => blocks.find((block) => block.type === type);
  const prose = find("prose");
  const phases = find("phases");
  const pair = find("pair");
  const table = find("table");
  const list = find("list");
  const levels = find("levels");
  const example = find("example");
  const compare = find("compare");
  const pool = [
    ...(levels?.timing || []),
    ...(phases?.phases || []).flatMap((phase) => phase.items),
    ...(list?.items || []),
  ];
  const used = new Set();

  const intro = prose ? `<section class="section"><div class="wrap"><h2>${esc(prose.h2)}</h2><div class="stack">${cardBox(esc(prose.h2), prose.paragraphs.map((p) => `<p>${inline(p, ctx)}</p>`).join(""))}</div></div></section>` : "";

  const leftoverFeatures = () => (list?.items || []).filter((line) => !used.has(line));
  const featureBlock = () => {
    const items = leftoverFeatures();
    if (!list || !items.length) return "";
    const intro = cardBox(esc(list.h2), `<p>${esc(list.intro)}</p>`);
    const cards = items.map((item) => { used.add(item); return cardBox(esc(item), ""); }).join("");
    return intro + cards;
  };
  const thresholdCards = (levels?.levels || []).map((level) => {
    const extras = pool.filter((line) => !used.has(line) && mentionsCount(textOf(line), level.count));
    extras.forEach((line) => used.add(line));
    const body = [`<p>${inline(level.text, ctx)}</p>`, ...extras.map((line) => `<p>${inline(line, ctx)}</p>`)].join("");
    const card = cardBox(`${esc(level.count)} · ${esc(level.label)}`, body);
    return String(level.count).startsWith("10.000") ? card + featureBlock() : card;
  }).join("");
  const leftoverTiming = (levels?.timing || []).filter((line) => !used.has(line));
  const timingLeft = leftoverTiming.length ? cardBox(esc(levels.timingTitle), leftoverTiming.map((line) => `<p>${inline(line, ctx)}</p>`).join("")) : "";
  const tiktok = levels ? `<section class="section"><div class="wrap"><h2>${esc(levels.h2)}</h2><div class="stack">${thresholdCards}${timingLeft}</div></div></section>` : "";

  const phaseCards = (phases?.phases || []).map((phase, index) => cardBox(`${String(index + 1).padStart(2, "0")} · ${esc(phase.h3)}`, `<ul>${phase.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`)).join("");
  const phaseSection = phases ? `<section class="section"><div class="wrap"><h2>${esc(phases.h2)}</h2><div class="cards three">${phaseCards}</div></div></section>` : "";

  const velocityCards = (pair?.cards || []).map((card) => cardBox(esc(card.title), `<p>${esc(card.text)}</p><p><strong>${esc(card.result)}</strong></p>`)).join("");
  const velocity = pair ? `<section class="section"><div class="wrap"><h2>${esc(pair.h2)}</h2><div class="stack">${cardBox(esc(pair.h2), `<p>${inline(pair.intro, ctx)}</p>`)}</div><div class="cards two">${velocityCards}</div><div class="stack">${cardBox(esc(pair.h2), `<p>${inline(pair.note, ctx)}</p>`)}</div></div></section>` : "";

  const weightCards = (table?.rows || []).map((row) => cardBox(esc(row[0]), `<p>${esc(table.headers[1])}: ${esc(row[1])}</p><p>${esc(table.headers[2])}: ${esc(row[2])}</p>`)).join("");
  const weights = table ? `<section class="section"><div class="wrap"><h2>${esc(table.h2)}</h2><div class="stack">${cardBox(esc(table.h2), `<p>${esc(table.intro)}</p>`)}</div><div class="cards two">${weightCards}</div><div class="stack">${cardBox(esc(table.h2), `<p>${esc(table.note)}</p>`)}</div></div></section>` : "";

  const instagramSections = (page.research?.sections || []).filter((section) => /instagram|reels|ريلز|إنستغرام|インスタ|인스타/i.test(`${section.h3} ${section.paragraphs.join(" ")}`));
  const instagram = instagramSections.map((section) => `<section class="section"><div class="wrap"><h2>${esc(section.h3)}</h2><div class="stack">${researchCards(section)}</div></div></section>`).join("");

  const storyCards = (example?.rows || []).map((row) => cardBox(esc(row.when), `<p>${esc(row.text)}</p>`)).join("");
  const story = example ? `<section class="section"><div class="wrap"><h2>${esc(example.h2)}</h2><div class="stack">${cardBox(esc(example.h2), `<p>${esc(example.song)}</p>`)}${storyCards}${cardBox(esc(example.h2), `<p>${inline(example.result, ctx)}</p>`)}</div></div></section>` : "";

  const compareCards = (compare?.columns || []).map((col) => cardBox(esc(col.title), `<ul>${col.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`)).join("");
  const rankCards = (compare?.ranks || []).map((rank) => cardBox(esc(rank.label), `<p>${esc(rank.text)}</p>`)).join("");
  const compareSection = compare ? `<section class="section"><div class="wrap"><h2>${esc(compare.h2)}</h2><div class="cards two">${compareCards}</div><div class="stack">${cardBox(esc(compare.soundTitle), `<p><strong>${esc(compare.formulaLabel)}</strong></p><p class="formula">${esc(compare.formula)}</p><p>${esc(compare.soundDesc)}</p><p>${esc(compare.minimum)}</p>`)}</div><div class="cards ranks">${rankCards}</div><div class="stack">${cardBox(esc(compare.h2), `<p>${inline(compare.advantage, ctx)}</p><p><strong>${inline(compare.conclusion, ctx)}</strong></p><p><a class="btn" href="${esc(ctx.path("contact"))}">${esc(compare.cta)}</a></p>`)}</div></div></section>` : "";

  const otherResearch = (page.research?.sections || []).filter((section) => !instagramSections.includes(section));
  const research = page.research ? `<section class="section research"><div class="wrap"><p class="kicker">${esc(page.research.kicker)}</p><h2>${esc(page.research.h2)}</h2><div class="stack">${cardBox(esc(page.research.h2), `<p>${esc(page.research.note)}</p>`)}${otherResearch.map((section) => researchCards(section)).join("")}</div></div></section>` : "";

  return [intro, tiktok, phaseSection, velocity, weights, instagram, story, compareSection, research].join("\n");
}

export function renderPage(locale, copy, pageId, proofData) {
  const page = copy.pages[pageId];
  const path = pagePath(locale, pageId);
  const url = abs(path);
  const ctx = { path: (id) => pagePath(locale, id) };
  const robots = pageId === "thanks" ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const facts = page.facts ? `<div class="wrap"><div class="cards info-grid">${page.facts.map((f) => `<article class="card"><strong>${esc(f.value)}</strong><span>${esc(f.label)}</span></article>`).join("")}</div></div>` : "";
  const kind = page.kind || "service";

  let main = "";
  if (kind === "pricing") {
    main = `${sections(page, ctx)}
      ${tierSection(locale, copy, pageId)}
      <section class="section"><div class="wrap"><div class="band">
        <div><h2>${esc(copy.ui.quoteBandTitle)}</h2><p>${inline(copy.ui.quoteBandBody, ctx)}</p></div>
        <a class="btn" href="${esc(ctx.path("contact"))}">${esc(copy.ui.cta)}</a>
      </div></div></section>
      ${faqBlock(page, copy, ctx)}
      ${inquiry(locale, copy, pageId, ctx)}`;
  } else if (kind === "contact") {
    main = `<section class="section" id="inquiry"><div class="wrap inquiry">
      <div><h2>${esc(copy.ui.contactAsideTitle)}</h2><p>${inline(copy.ui.contactAside, ctx)}</p>${direct(copy)}</div>
      ${form(locale, copy, pageId, ctx, { packages: true })}
    </div></section>
    ${faqBlock(page, copy, ctx)}
    ${related(pageId, copy, ctx)}`;
  } else if (kind === "restored") {
    main = `${restoredBody(page, ctx)}
      ${related(pageId, copy, ctx)}
      ${inquiry(locale, copy, pageId, ctx)}`;
  } else if (kind === "thanks") {
    main = `<section class="section"><div class="wrap prose">
      <p>${inline(page.lead, ctx)}</p>
      <p><a class="btn" href="${esc(ctx.path("home"))}">${esc(copy.ui.backHome)}</a></p>
    </div></section>`;
  } else {
    const showProcess = kind === "home" || kind === "service";
    main = `${sections(page, ctx)}
      ${tierSection(locale, copy, pageId)}
      ${showProcess ? processBlock(copy, ctx) : ""}
      ${proof(proofData, copy)}
      ${kind === "home" ? `<section class="section"><div class="wrap"><div class="band">
        <div><h2>${esc(copy.ui.homeBandTitle)}</h2><p>${inline(copy.ui.homeBandBody, ctx)}</p></div>
        <a class="btn" href="${esc(ctx.path("pricing"))}">${esc(copy.pages.pricing.short)}</a>
      </div></div></section>` : ""}
      ${related(pageId, copy, ctx)}
      ${faqBlock(page, copy, ctx)}
      ${inquiry(locale, copy, pageId, ctx)}`;
  }

  const heroCtas = kind === "thanks" ? "" : `<div class="cta-row">
      <a class="btn" href="${esc(kind === "contact" ? "#inquiry" : ctx.path("contact"))}">${esc(copy.ui.cta)}</a>
      ${kind === "pricing" ? "" : `<a class="btn secondary" href="${esc(ctx.path("pricing"))}">${esc(copy.pages.pricing.short)}</a>`}
    </div>
    <p class="quiet-links"><a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="${TELEGRAM}" rel="noopener noreferrer">Telegram ${TELEGRAM_HANDLE}</a></p>`;

  return `<!DOCTYPE html>
<html lang="${esc(locale.htmlLang)}" dir="${locale.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${url}">
${hreflangLinks(pageId)}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:locale" content="${esc(locale.og)}">
${LOCALES.filter((l) => l.id !== locale.id).map((l) => `<meta property="og:locale:alternate" content="${esc(l.og)}">`).join("\n")}
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:image" content="${SITE}/logo.png">
<meta property="og:image:alt" content="${BRAND}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${SITE}/logo.png">
${jsonLd(locale, copy, pageId, page)}
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/site.css?v=20261207d">
</head>
<body>
<a class="skip" href="#main">${esc(copy.ui.skip)}</a>
${header(locale, copy, pageId, ctx)}
<main id="main">
  <header class="hero"><div class="wrap">
    ${crumbs(locale, pageId, copy, ctx)}
    <p class="kicker">${esc(page.kicker || BRAND)}</p>
    <h1>${esc(page.h1)}</h1>
    ${kind === "thanks" ? "" : `<p class="lead">${inline(page.lead, ctx)}</p>`}
    ${heroCtas}
  </div></header>
  ${facts}
  ${main}
</main>
${footer(locale, copy, ctx)}
<script src="/assets/form.js?v=20261207d" defer></script>
</body>
</html>`;
}

export function renderLegal(localeShell, copy, { path, title, description, htmlLang, body }) {
  const ctx = { path: (id) => pagePath(LOCALES[0], id) };
  const locale = LOCALES[0];
  const url = abs(path);
  return `<!DOCTYPE html>
<html lang="${htmlLang}" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/logo.png">
<link rel="icon" href="/favicon.ico">
<link rel="stylesheet" href="/assets/site.css?v=20261207d">
</head>
<body>
<a class="skip" href="#main">${esc(copy.ui.skip)}</a>
${header(locale, copy, "home", ctx)}
<main id="main">
  <header class="hero"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/en/">Home</a></li><li aria-current="page">${esc(title)}</li></ol></nav>
    <h1>${esc(title)}</h1>
    <p class="lead">${esc(description)}</p>
  </div></header>
  <article class="section"><div class="wrap legal prose">${body}</div></article>
</main>
${footer(locale, copy, ctx)}
</body>
</html>`;
}

export function renderNotFound(copy) {
  const ctx = { path: (id) => pagePath(LOCALES[0], id) };
  const locale = LOCALES[0];
  const links = LOCALES.map((l) => `<a href="${pagePath(l, "home")}" hreflang="${l.hreflang}">${esc(l.native)}</a>`).join(" · ");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<title>Page not found | MediaMass</title>
<meta name="robots" content="noindex, follow">
<link rel="stylesheet" href="/assets/site.css?v=20261207d">
<link rel="icon" href="/favicon.ico">
</head>
<body>
${header(locale, copy, "home", ctx)}
<main id="main" class="hero"><div class="wrap">
  <p class="kicker">404</p>
  <h1>${esc(copy.ui.notFoundTitle)}</h1>
  <p class="lead">${esc(copy.ui.notFoundBody)}</p>
  <p><a class="btn" href="/en/">${esc(copy.ui.backHome)}</a></p>
  <p class="note">${links}</p>
</div></main>
</body>
</html>`;
}

export function renderRootRedirect() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<title>MediaMass</title>
<link rel="canonical" href="${SITE}/en/">
<meta http-equiv="refresh" content="0;url=/en/">
<meta name="robots" content="noindex">
</head>
<body>
<p><a href="/en/">MediaMass</a></p>
</body>
</html>`;
}
