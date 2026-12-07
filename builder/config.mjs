export const SITE = "https://masspost.store";
export const BRAND = "MediaMass";
export const EMAIL = "info@masspost.store";
export const TELEGRAM = "https://t.me/sennaook";
export const TELEGRAM_HANDLE = "@sennaook";
export const LASTMOD = "2026-12-07";

export const PAGE_IDS = [
  "home",
  "massPosting",
  "tiktok",
  "instagram",
  "charting",
  "music",
  "clipping",
  "clippingMusic",
  "pricing",
  "contact",
  "faq",
  "about",
  "guides",
  "guideMass",
  "guideCharting",
  "guideClipping",
  "benefits",
  "thanks",
];

export const PARENT = {
  tiktok: "massPosting",
  instagram: "massPosting",
  music: "charting",
  clippingMusic: "clipping",
  guideMass: "guides",
  guideCharting: "guides",
  guideClipping: "guides",
};

export const RELATED = {
  home: ["benefits", "massPosting", "charting", "pricing"],
  massPosting: ["tiktok", "instagram", "charting", "pricing"],
  tiktok: ["benefits", "instagram", "massPosting", "pricing"],
  instagram: ["benefits", "tiktok", "massPosting", "pricing"],
  charting: ["benefits", "music", "massPosting", "pricing"],
  music: ["benefits", "charting", "clippingMusic", "tiktok"],
  clipping: ["clippingMusic", "tiktok", "instagram", "charting"],
  clippingMusic: ["clipping", "charting", "music", "contact"],
  pricing: ["benefits", "tiktok", "instagram", "contact"],
  benefits: ["tiktok", "instagram", "charting", "pricing"],
  contact: ["pricing", "massPosting", "charting", "clipping"],
  faq: ["massPosting", "charting", "clipping", "pricing"],
  about: ["massPosting", "charting", "clipping", "contact"],
  guides: ["guideMass", "guideCharting", "guideClipping", "faq"],
  guideMass: ["massPosting", "guideCharting", "guideClipping", "pricing"],
  guideCharting: ["charting", "guideMass", "music", "clippingMusic"],
  guideClipping: ["clipping", "clippingMusic", "guideMass", "contact"],
  thanks: ["contact", "pricing"],
};

export const NAV_PAGES = ["massPosting", "tiktok", "instagram", "charting", "music", "clipping", "clippingMusic"];

const enSlugs = {
  home: "",
  massPosting: "mass-posting",
  tiktok: "mass-posting/tiktok",
  instagram: "mass-posting/instagram",
  charting: "charting",
  music: "charting/music-promotion",
  clipping: "clipping",
  clippingMusic: "clipping/music",
  pricing: "pricing",
  contact: "contact",
  faq: "faq",
  about: "about",
  guides: "guides",
  guideMass: "guides/what-is-mass-posting",
  guideCharting: "guides/music-charting",
  guideClipping: "guides/clipping-campaigns",
  benefits: "mass-posting-benefits",
  thanks: "thanks",
};

function slugs(over) {
  return { ...enSlugs, ...over };
}

export const LOCALES = [
  { id: "en", hreflang: "en", htmlLang: "en", dir: "ltr", native: "English", intl: "en", og: "en_US", slugs: enSlugs },
  { id: "de", hreflang: "de", htmlLang: "de", dir: "ltr", native: "Deutsch", intl: "de", og: "de_DE", slugs: slugs({ music: "charting/musikpromotion", clipping: "clipping-kampagnen", clippingMusic: "clipping-kampagnen/musik", pricing: "preise", contact: "kontakt", about: "ueber-uns", guides: "ratgeber", guideMass: "ratgeber/was-ist-mass-posting", guideCharting: "ratgeber/musik-charting", guideClipping: "ratgeber/clipping-kampagnen", benefits: "vorteile-mass-posting" }) },
  { id: "es", hreflang: "es", htmlLang: "es", dir: "ltr", native: "Español", intl: "es", og: "es_ES", slugs: slugs({ massPosting: "publicacion-masiva", tiktok: "publicacion-masiva/tiktok", instagram: "publicacion-masiva/instagram", music: "charting/promocion-musical", clipping: "campanas-de-clips", clippingMusic: "campanas-de-clips/musica", pricing: "precios", contact: "contacto", faq: "preguntas-frecuentes", about: "sobre-nosotros", guides: "guias", guideMass: "guias/que-es-mass-posting", guideCharting: "guias/charting-musical", guideClipping: "guias/campanas-de-clips", benefits: "ventajas-del-mass-posting" }) },
  { id: "fr", hreflang: "fr", htmlLang: "fr", dir: "ltr", native: "Français", intl: "fr", og: "fr_FR", slugs: slugs({ massPosting: "publication-massive", tiktok: "publication-massive/tiktok", instagram: "publication-massive/instagram", charting: "classements", music: "classements/promotion-musicale", clipping: "campagnes-de-clips", clippingMusic: "campagnes-de-clips/musique", pricing: "tarifs", about: "a-propos", guideMass: "guides/quest-ce-que-le-mass-posting", guideCharting: "guides/charting-musical", guideClipping: "guides/campagnes-de-clips", benefits: "avantages-mass-posting" }) },
  { id: "pt", hreflang: "pt", htmlLang: "pt", dir: "ltr", native: "Português", intl: "pt", og: "pt_BR", slugs: slugs({ massPosting: "postagem-em-massa", tiktok: "postagem-em-massa/tiktok", instagram: "postagem-em-massa/instagram", music: "charting/promocao-musical", clipping: "campanhas-de-clipes", clippingMusic: "campanhas-de-clipes/musica", pricing: "precos", contact: "contato", faq: "perguntas-frequentes", about: "sobre", guides: "guias", guideMass: "guias/o-que-e-mass-posting", guideCharting: "guias/charting-musical", guideClipping: "guias/campanhas-de-clipes", benefits: "vantagens-do-mass-posting" }) },
  { id: "it", hreflang: "it", htmlLang: "it", dir: "ltr", native: "Italiano", intl: "it", og: "it_IT", slugs: slugs({ massPosting: "pubblicazione-di-massa", tiktok: "pubblicazione-di-massa/tiktok", instagram: "pubblicazione-di-massa/instagram", music: "charting/promozione-musicale", clipping: "campagne-di-clip", clippingMusic: "campagne-di-clip/musica", pricing: "prezzi", contact: "contatti", about: "chi-siamo", guides: "guide", guideMass: "guide/cose-il-mass-posting", guideCharting: "guide/charting-musicale", guideClipping: "guide/campagne-di-clip", benefits: "vantaggi-mass-posting" }) },
  { id: "tr", hreflang: "tr", htmlLang: "tr", dir: "ltr", native: "Türkçe", intl: "tr", og: "tr_TR", slugs: slugs({ massPosting: "toplu-paylasim", tiktok: "toplu-paylasim/tiktok", instagram: "toplu-paylasim/instagram", music: "charting/muzik-tanitimi", clipping: "klip-kampanyalari", clippingMusic: "klip-kampanyalari/muzik", pricing: "fiyatlar", contact: "iletisim", faq: "sss", about: "hakkimizda", guides: "rehber", guideMass: "rehber/toplu-paylasim-nedir", guideCharting: "rehber/muzik-charting", guideClipping: "rehber/klip-kampanyalari", benefits: "mass-posting-faydalari" }) },
  { id: "ar", hreflang: "ar", htmlLang: "ar", dir: "rtl", native: "العربية", intl: "ar", og: "ar_AR", slugs: slugs({ massPosting: "nashr-jamahi", tiktok: "nashr-jamahi/tiktok", instagram: "nashr-jamahi/instagram", music: "charting/tarweej-mosiqi", clipping: "hamlat-maqati", clippingMusic: "hamlat-maqati/mosiqa", pricing: "alas-ar", contact: "ittisal", faq: "asila", about: "man-nahnu", guides: "dalil", guideMass: "dalil/ma-huwa-al-nashr-al-jamahi", guideCharting: "dalil/charting", guideClipping: "dalil/hamlat-maqati", benefits: "fawaid-al-nashr" }) },
  { id: "ru", hreflang: "ru", htmlLang: "ru", dir: "ltr", native: "Русский", intl: "ru", og: "ru_RU", slugs: slugs({ massPosting: "massovyj-posting", tiktok: "massovyj-posting/tiktok", instagram: "massovyj-posting/instagram", music: "charting/prodvizhenie-muzyki", clipping: "klip-kampanii", clippingMusic: "klip-kampanii/muzyka", pricing: "ceny", contact: "kontakty", about: "o-nas", guides: "gid", guideMass: "gid/chto-takoe-massovyj-posting", guideCharting: "gid/charting", guideClipping: "gid/klip-kampanii", benefits: "preimushchestva-mass-postinga" }) },
  { id: "pl", hreflang: "pl", htmlLang: "pl", dir: "ltr", native: "Polski", intl: "pl", og: "pl_PL", slugs: slugs({ massPosting: "masowe-postowanie", tiktok: "masowe-postowanie/tiktok", instagram: "masowe-postowanie/instagram", music: "charting/promocja-muzyki", clipping: "kampanie-clipping", clippingMusic: "kampanie-clipping/muzyka", pricing: "cennik", about: "o-nas", guides: "poradnik", guideMass: "poradnik/czym-jest-mass-posting", guideCharting: "poradnik/charting", guideClipping: "poradnik/kampanie-clipping", benefits: "zalety-mass-postingu" }) },
  { id: "nl", hreflang: "nl", htmlLang: "nl", dir: "ltr", native: "Nederlands", intl: "nl", og: "nl_NL", slugs: slugs({ music: "charting/muziekpromotie", clipping: "clipping-campagnes", clippingMusic: "clipping-campagnes/muziek", pricing: "prijzen", about: "over-ons", guides: "gids", guideMass: "gids/wat-is-mass-posting", guideCharting: "gids/charting", guideClipping: "gids/clipping-campagnes", benefits: "voordelen-mass-posting" }) },
  { id: "ja", hreflang: "ja", htmlLang: "ja", dir: "ltr", native: "日本語", intl: "ja", og: "ja_JP", slugs: slugs({ music: "charting/ongaku-puromoshon", pricing: "ryokin", contact: "toiawase", guideMass: "guides/mass-posting-towa", guideCharting: "guides/charting", guideClipping: "guides/clipping", benefits: "mass-posting-no-meritto" }) },
  { id: "ko", hreflang: "ko", htmlLang: "ko", dir: "ltr", native: "한국어", intl: "ko", og: "ko_KR", slugs: slugs({ music: "charting/eumak-hongbo", pricing: "yogum", contact: "munui", guideMass: "guides/mass-posting-iran", guideCharting: "guides/charting", guideClipping: "guides/clipping", benefits: "mass-posting-hyogwa" }) },
  { id: "zh", hreflang: "zh-Hans", htmlLang: "zh-Hans", dir: "ltr", native: "中文", intl: "zh-Hans", og: "zh_CN", slugs: slugs({ music: "charting/yinyue-tuiguang", pricing: "jiage", contact: "lianxi", guideMass: "guides/shenme-shi-mass-posting", guideCharting: "guides/charting", guideClipping: "guides/clipping", benefits: "mass-posting-youshi" }) },
  { id: "hi", hreflang: "hi", htmlLang: "hi", dir: "ltr", native: "हिन्दी", intl: "hi", og: "hi_IN", slugs: slugs({ music: "charting/sangeet-prachar", pricing: "keemat", contact: "sampark", guideMass: "guides/mass-posting-kya-hai", guideCharting: "guides/charting", guideClipping: "guides/clipping", benefits: "mass-posting-labh" }) },
  { id: "id", hreflang: "id", htmlLang: "id", dir: "ltr", native: "Bahasa Indonesia", intl: "id", og: "id_ID", slugs: slugs({ music: "charting/promosi-musik", clipping: "kampanye-klip", clippingMusic: "kampanye-klip/musik", pricing: "harga", contact: "kontak", about: "tentang", guides: "panduan", guideMass: "panduan/apa-itu-mass-posting", guideCharting: "panduan/charting", guideClipping: "panduan/kampanye-klip", benefits: "manfaat-mass-posting" }) },
];

export function pagePath(locale, pageId) {
  if (pageId === "home") return `/${locale.id}/`;
  return `/${locale.id}/${locale.slugs[pageId]}/`;
}

export function abs(path) {
  return SITE + path;
}

export const TIKTOK = [
  { id: "tiktok-1k", volume: 1000, price: 79, currency: "USD", features: ["dist", "accounts", "always", "analytics"] },
  { id: "tiktok-5k", volume: 5000, price: 199, currency: "USD", features: ["dist", "accounts", "always", "priority"] },
  { id: "tiktok-15k", volume: 15000, price: 399, currency: "USD", features: ["dist", "accounts", "always", "priority"] },
  { id: "tiktok-30k", volume: 30000, price: 749, currency: "USD", tag: "popular", features: ["dist", "accounts", "always", "priority", "hashtags", "manager"] },
  { id: "tiktok-60k", volume: 60000, price: 1299, currency: "USD", features: ["dist", "accounts", "always", "priority", "hashtags", "manager"] },
  { id: "tiktok-125k", volume: 125000, price: 2199, currency: "USD", features: ["dist", "accounts", "always", "vip", "hashtags", "manager", "captions"] },
  { id: "tiktok-250k", volume: 250000, price: 3999, currency: "USD", tag: "best", features: ["dist", "accounts", "always", "vip", "hashtags", "manager", "captions", "schedule", "unique"] },
  { id: "tiktok-500k", volume: 500000, price: 6999, currency: "USD", features: ["dist", "accounts", "always", "vip", "hashtags", "manager", "captions", "schedule", "unique"] },
  { id: "tiktok-1m", volume: 1000000, price: 11999, currency: "USD", features: ["dist", "accounts", "always", "vip", "hashtags", "manager", "captions", "schedule", "unique"] },
];

export const INSTAGRAM = [
  { id: "instagram-1k", volume: 1000, price: 139, currency: "EUR", features: ["dist", "igAccounts", "always", "analytics"] },
  { id: "instagram-5k", volume: 5000, price: 399, currency: "EUR", features: ["dist", "igAccounts", "always", "priority"] },
  { id: "instagram-15k", volume: 15000, price: 749, currency: "EUR", features: ["dist", "igAccounts", "always", "priority"] },
  { id: "instagram-30k", volume: 30000, price: 1199, currency: "EUR", tag: "popular", features: ["dist", "igAccounts", "always", "priority", "hashtags", "manager"] },
  { id: "instagram-60k", volume: 60000, price: 1999, currency: "EUR", features: ["dist", "igAccounts", "always", "priority", "hashtags", "manager"] },
  { id: "instagram-125k", volume: 125000, price: 3250, currency: "EUR", tag: "best", per: "0.026", features: ["dist", "igAccounts", "always", "vip", "hashtags", "manager", "captions", "schedule", "unique"] },
  { id: "instagram-250k", volume: 250000, price: 6500, currency: "EUR", per: "0.026", features: ["dist", "igAccounts", "always", "vip", "hashtags", "manager", "captions", "schedule", "unique"] },
];

export const SERVICE_KIND = {
  massPosting: "Mass posting",
  tiktok: "TikTok mass posting",
  instagram: "Instagram Reels mass posting",
  charting: "Music charting campaigns",
  music: "Music promotion",
  clipping: "Clipping campaigns",
  clippingMusic: "Music clipping campaigns",
};

/** Old URLs that must keep working via 301. Country doorway pages fold into the matching language. */
export const REDIRECTS = [
  ["/index.html", "/en/"],
  ["/home", "/en/"],
  ["/preisliste", "/en/pricing/"],
  ["/preisliste.html", "/en/pricing/"],
  ["/tiktok-mass-post", "/en/mass-posting/tiktok/"],
  ["/tiktok-mass-post.html", "/en/mass-posting/tiktok/"],
  ["/instagram-mass-post", "/en/mass-posting/instagram/"],
  ["/instagram-mass-post.html", "/en/mass-posting/instagram/"],
  ["/music-promotion", "/en/charting/music-promotion/"],
  ["/music-promotion.html", "/en/charting/music-promotion/"],
  ["/social-media-charting", "/en/mass-posting-benefits/"],
  ["/social-media-charting.html", "/en/mass-posting-benefits/"],
  ["/contact", "/en/contact/"],
  ["/contact.html", "/en/contact/"],
  ["/faq", "/en/faq/"],
  ["/faq.html", "/en/faq/"],
  ["/about", "/en/about/"],
  ["/about.html", "/en/about/"],
  ["/blog", "/de/ratgeber/was-ist-mass-posting/"],
  ["/blog/", "/de/ratgeber/was-ist-mass-posting/"],
  ["/blog/was-ist-mass-posting", "/de/ratgeber/was-ist-mass-posting/"],
  ["/blog/was-ist-mass-posting.html", "/de/ratgeber/was-ist-mass-posting/"],
  ["/blog/tiktok-algorithmus-erklaert", "/de/ratgeber/was-ist-mass-posting/"],
  ["/blog/tiktok-algorithmus-erklaert.html", "/de/ratgeber/was-ist-mass-posting/"],
  ["/markets", "/en/"],
  ["/markets/", "/en/"],
  ["/latam", "/es/"],
  ["/latam/", "/es/"],
  ["/mena", "/ar/"],
  ["/mena/", "/ar/"],
  ["/br", "/pt/"],
  ["/br/", "/pt/"],
  ["/pt-br", "/pt/"],
  ["/pt-br/", "/pt/"],
];

const TO_EN = ["us", "ca", "uk", "ie", "au", "nz", "ng", "za", "ke", "ph", "se", "ro", "cz", "gr", "vn"];
const TO_DE = ["at", "ch"];
const TO_ES = ["mx", "cl", "co", "pe", "ec", "ve", "uy", "py", "bo", "cr", "do", "gt", "pa", "sv"];
const TO_AR = ["sa", "ae", "eg", "ma"];
const TO_RU = ["ua", "kz"];
const TO_NL = ["be"];

for (const code of TO_EN) REDIRECTS.push([`/${code}`, "/en/"], [`/${code}/`, "/en/"]);
for (const code of TO_DE) REDIRECTS.push([`/${code}`, "/de/"], [`/${code}/`, "/de/"]);
for (const code of TO_ES) REDIRECTS.push([`/${code}`, "/es/"], [`/${code}/`, "/es/"]);
for (const code of TO_AR) REDIRECTS.push([`/${code}`, "/ar/"], [`/${code}/`, "/ar/"]);
for (const code of TO_RU) REDIRECTS.push([`/${code}`, "/ru/"], [`/${code}/`, "/ru/"]);
for (const code of TO_NL) REDIRECTS.push([`/${code}`, "/nl/"], [`/${code}/`, "/nl/"]);

export const RETIRED_DIRS = [
  "ae", "at", "au", "be", "bo", "br", "ca", "ch", "cl", "co", "cr", "cz", "do", "ec", "eg",
  "gr", "gt", "ie", "ke", "kz", "latam", "ma", "markets", "mena", "mx", "ng", "nz", "pa",
  "pe", "ph", "py", "ro", "sa", "se", "sv", "ua", "uk", "us", "uy", "ve", "vn", "za", "blog",
  "translations",
];
