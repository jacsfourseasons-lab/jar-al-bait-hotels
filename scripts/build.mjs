import fs from 'node:fs/promises';
import path from 'node:path';
import { load } from 'cheerio';
import { localizeDomToArabic, translateText, toArRoute } from './i18n-ar.mjs';
import { CORE_META } from './update-meta-seo.mjs';

const SITE_ORIGIN = 'https://jaralbait.com';
const toCleanEnRoute = (enRoute) => {
  if (!enRoute || enRoute === '/en/' || enRoute === '/en') return '/';
  if (enRoute.startsWith('/en/')) return '/' + enRoute.slice(4);
  return enRoute;
};

const INDEXABLE_EN_ROUTES = new Set([
  '/en/',
  '/en/about-us/',
  '/en/services/',
  '/en/subsidiaries/',
  '/en/portfolio/',
  '/en/investment/',
  '/en/media-center/',
  '/en/contact-us/',
  '/en/media-center/smart-hospitality-technology-central-reservations-saudi-hotels/',
  '/en/media-center/makkah-hotel-accommodation-al-aziziyah-jar-al-bait/',
  '/en/media-center/al-qunfudhah-red-sea-hotels-oz-park-al-jawhara/',
  '/en/media-center/hotel-management-operations-saudi-vision-2030/',
  '/en/media-center/umrah-hajj-group-accommodation-solutions-saudi-arabia/',
  '/en/media-center/hospitality-investment-strategic-hotel-partnerships-saudi-arabia/'
]);

const routes = JSON.parse(await fs.readFile('routes.json', 'utf8'));
const distRoot = path.resolve('dist');
const keepPages = new Set([
  ...routes.map((r) => path.resolve('dist', '.' + toCleanEnRoute(r.localRoute), 'index.html')),
  ...routes.map((r) => path.resolve('dist', '.' + r.localRoute, 'index.html')),
  ...routes.map((r) => path.resolve('dist', '.' + toArRoute(r.localRoute), 'index.html'))
]);

async function pruneStaleIndexes(dir) {
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    const p = path.resolve(dir, e.name);
    if (!p.startsWith(distRoot + path.sep)) throw Error('Unexpected generated path');
    if (e.isDirectory()) await pruneStaleIndexes(p);
    else if (e.isFile() && e.name === 'index.html' && !keepPages.has(p)) await fs.unlink(p);
  }
}

await pruneStaleIndexes(distRoot);
await fs.rm(path.resolve('dist/en/sitemap.xml'), { force: true });
await fs.rm(path.resolve('dist/en/sitemap-www.xml'), { force: true });
await fs.mkdir('dist/assets', { recursive: true });

// A hard link avoids duplicating large unchanged media on the local Windows drive.
// Export/ZIP tools still see ordinary complete files in dist/.
for (const f of await fs.readdir('public')) {
  if (f !== 'assets') await fs.cp('public/' + f, 'dist/' + f, { recursive: true });
}
for (const f of await fs.readdir('public/assets')) {
  const source = path.resolve('public/assets', f);
  const dest = path.resolve('dist/assets', f);
  try {
    const a = await fs.stat(source);
    const b = await fs.stat(dest);
    if (a.ino === b.ino) continue;
    await fs.unlink(dest);
  } catch {}
  try {
    await fs.link(source, dest);
  } catch {
    await fs.copyFile(source, dest);
  }
}

await fs.copyFile('node_modules/swiper/swiper-bundle.min.mjs', 'dist/swiper.mjs');
await fs.cp('node_modules/swiper/shared', 'dist/shared', { recursive: true });
await fs.cp('node_modules/swiper/modules', 'dist/modules', { recursive: true });

const header = await fs.readFile('source/components/header.html', 'utf8');
let footer = '';
try {
  footer = await fs.readFile('source/components/footer.html', 'utf8');
} catch {}

const assets = JSON.parse(await fs.readFile('asset-manifest.json', 'utf8'));
const styles = assets
  .filter((a) => a.kind === 'stylesheet' && a.localPath)
  .map((a) => `<link rel="stylesheet" href="${a.localPath}">`)
  .join('');

const escape = (s) =>
  (s || '').replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function getArabicMeta(r) {
  if (CORE_META[r.localRoute]) {
    return {
      titleAr: CORE_META[r.localRoute].titleAr,
      descAr: CORE_META[r.localRoute].descAr
    };
  }
  const suffix = ' | فنادق جار البيت'; // 18 chars -> leaves 37 chars for topic
  const rawTopic = (r.title || '').replace(/\s*\|.*$/, '').trim();
  let topicAr = translateText(rawTopic);
  if (topicAr === rawTopic && /[A-Za-z]/.test(topicAr)) {
    topicAr = 'خدمات وحلول الضيافة الفندقية';
  }
  const maxTopicLen = 55 - suffix.length;
  if (topicAr.length > maxTopicLen) {
    const cut = topicAr.slice(0, maxTopicLen);
    const lastSpace = cut.lastIndexOf(' ');
    topicAr = (lastSpace > 10 ? cut.slice(0, lastSpace) : cut).trim();
  }
  const titleAr = `${topicAr}${suffix}`;
  let descAr = `استكشف ${topicAr} مع مجموعة فنادق جار البيت، شريككم الموثوق لإدارة وتشغيل الفنادق وخدمات الضيافة المتكاملة في المملكة العربية السعودية.`;
  if (descAr.length > 155) {
    descAr = `تعرّف على ${topicAr} مع مجموعة فنادق جار البيت، الرائدة في إدارة وتشغيل الفنادق والضيافة في المملكة العربية السعودية.`;
  }
  if (descAr.length > 155) {
    descAr = descAr.slice(0, 154).replace(/\s+\S*$/, '') + '.';
  }
  return { titleAr, descAr };
}

const indexEn = [];
const indexAr = [];

const socialFallbackImgs = [
  '/assets/jab-hotel-jar-al-bait.webp',
  '/assets/jab-hotel-oz-park.webp',
  '/assets/jab-hotel-al-jawhara.webp',
  '/assets/jab-portfolio-overview.webp',
  '/assets/jab-services-hero.webp',
  '/assets/jab-companies-hero.webp',
  '/assets/jab-invest-hero.webp',
  '/assets/jab-invest-overview.webp',
  '/assets/jab-about-hero.webp',
  '/assets/jab-about-vision.webp',
  '/assets/jab-about-mission.webp',
  '/assets/jab-invest-tab-01.webp',
  '/assets/jab-invest-tab-02.webp',
  '/assets/jab-invest-tab-03.webp',
  '/assets/jab-invest-partners-bg.webp',
  '/assets/jab-hotel-jar-al-bait.webp'
];

for (const r of routes.filter((r) => !r.redirectTo)) {
  const enRoute = r.localRoute;
  const cleanEnRoute = toCleanEnRoute(enRoute);
  const arRoute = toArRoute(enRoute);
  const isIndexable = INDEXABLE_EN_ROUTES.has(enRoute);
  const robotsMeta = isIndexable ? 'index, follow' : 'noindex, nofollow';
  const enAbsUrl = `${SITE_ORIGIN}${cleanEnRoute}`;
  const arAbsUrl = `${SITE_ORIGIN}${arRoute}`;
  let socialIdx = 0;
  const rawPage = (await fs.readFile('source/pages/' + r.file, 'utf8'))
    .replace(/https:\/\/scontent-[^"]+/g, () => socialFallbackImgs[socialIdx++ % socialFallbackImgs.length])
    .replaceAll('/assets/1c01e9e3-RSG-Social-Avatar.svg', '/assets/jab-logo-emblem.png')
    .replaceAll('alt="RSG Social"', 'alt="Jar Al Bait Hotel Group"')
    .replaceAll('<p>@theredsea</p>', '<p dir="ltr">@jaralbait</p>')
    .replace(/\s+href="https:\/\/(?:www\.)?(?:linkedin\.com\/company\/red-sea-global\/?|youtube\.com\/channel\/UCMo1fSbA3iOhvvC8OP0IYNA\/?|instagram\.com\/redseaglobal\/?|x\.com\/RedSeaGlobal\/?|twitter\.com\/RedSeaGlobal\/?|facebook\.com\/RedSeaGlobal\/?)"(?:\s+target="_blank")?(?:\s+rel="noopener noreferrer")?/gi, '');

  // Customize language switcher URLs for this specific route
  const routeHeaderEn = header
    .replace('class="header"', `class="${r.headerClass || 'header'}"`)
    .replaceAll('hreflang="en" lang="en" rel="alternate" href="/en/"', `hreflang="en" lang="en" rel="alternate" href="${cleanEnRoute}"`)
    .replaceAll('hreflang="ar" lang="ar" rel="alternate" href="/ar/"', `hreflang="ar" lang="ar" rel="alternate" href="${arRoute}"`);

  const bodyRaw = rawPage.replace('<!--HEADER-->', routeHeaderEn).replace('<!--FOOTER-->', footer);

  // Build clean English DOM (strip /en/ prefix from all internal links for clean root URLs)
  const $en = load(bodyRaw, null, false);
  $en('a[href]').each((_, el) => {
    const a = $en(el);
    const href = a.attr('href') || '';
    if (href === '/en/' || href === '/en') {
      a.attr('href', '/');
    } else if (href.startsWith('/en/')) {
      a.attr('href', '/' + href.slice(4));
    }
  });
  $en('[data-first-level-button-link]').each((_, el) => {
    const node = $en(el);
    const val = node.attr('data-first-level-button-link') || '';
    if (val === '/en/' || val === '/en') node.attr('data-first-level-button-link', '/');
    else if (val.startsWith('/en/')) node.attr('data-first-level-button-link', '/' + val.slice(4));
  });
  const bodyEn = $en.html();

  const contentEn = load(rawPage);
  contentEn('.rsg-newsletter,.footer,.header').remove();
  const searchableTextEn = contentEn.text().replace(/\s+/g, ' ').trim();

  const htmlEn = `<!doctype html><html lang="en" dir="ltr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(r.title)}</title><meta name="description" content="${escape(r.description)}"><meta name="robots" content="${robotsMeta}"><link rel="canonical" href="${enAbsUrl}"><meta property="og:title" content="${escape(r.title)}"><meta property="og:description" content="${escape(r.description)}"><meta property="og:url" content="${enAbsUrl}"><meta name="twitter:title" content="${escape(r.title)}"><meta name="twitter:description" content="${escape(r.description)}"><link rel="alternate" hreflang="en" href="${enAbsUrl}"><link rel="alternate" hreflang="ar" href="${arAbsUrl}"><link rel="alternate" hreflang="x-default" href="${enAbsUrl}"><link rel="icon" type="image/png" href="/assets/jab-logo-emblem.png">${styles}<link rel="stylesheet" href="/app.css"><script src="/config.js"></script><script>addEventListener('error',e=>document.documentElement.dataset.runtimeError=e.message);addEventListener('unhandledrejection',e=>document.documentElement.dataset.runtimeError=String(e.reason));</script><script type="module" src="/app.js"></script></head><body class="${escape(r.bodyClass)}"><a class="skip-link" href="#page-content">Skip to content</a><div id="page-content">${bodyEn}</div></body></html>`;

  const outEn = path.join('dist', cleanEnRoute, 'index.html');
  await fs.mkdir(path.dirname(outEn), { recursive: true });
  await fs.writeFile(outEn, htmlEn);

  // Keep a lightweight canonical redirect at the legacy /en/... path so old links never 404
  const legacyEnOut = path.join('dist', enRoute, 'index.html');
  await fs.mkdir(path.dirname(legacyEnOut), { recursive: true });
  await fs.writeFile(
    legacyEnOut,
    `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex, follow"><link rel="canonical" href="${enAbsUrl}"><meta http-equiv="refresh" content="0;url=${cleanEnRoute}"><title>${escape(r.title)}</title><script>location.replace(${JSON.stringify(cleanEnRoute)}+location.search+location.hash);</script></head><body><a href="${cleanEnRoute}">Continue to Jar Al Bait Hotel Group</a></body></html>`
  );

  if (isIndexable) {
    indexEn.push({
      title: r.title.replace(/\s*\|.*$/, ''),
      route: cleanEnRoute,
      description: r.description,
      content: searchableTextEn
    });
  }

  // Build Arabic (/ar/...) version
  const $ar = load(bodyRaw, null, false);

  // Switch active language indicator in header to Arabic and link English back to cleanEnRoute
  $ar('.cmp-languagenavigation').each((_, navEl) => {
    const nav = $ar(navEl);
    nav.find('.cmp-languagenavigation__items-active').text('عربي');
    const enItem = nav.find('.cmp-languagenavigation__item--langcode-en');
    const arItem = nav.find('.cmp-languagenavigation__item--langcode-ar');
    enItem.removeClass('cmp-languagenavigation__item--active mod--active');
    enItem.find('a').attr('href', cleanEnRoute);
    arItem.addClass('cmp-languagenavigation__item--active mod--active');
    arItem.find('a').attr('href', arRoute);
  });

  $ar('[data-first-level-button-link]').each((_, el) => {
    const node = $ar(el);
    const val = node.attr('data-first-level-button-link') || '';
    if (val === '/en/' || val === '/en') node.attr('data-first-level-button-link', '/ar/');
    else if (val.startsWith('/en/')) node.attr('data-first-level-button-link', '/ar/' + val.slice(4));
  });

  localizeDomToArabic($ar, enRoute);

  const bodyAr = $ar.html();
  const { titleAr, descAr } = getArabicMeta(r);

  const contentAr = load(bodyAr);
  contentAr('.rsg-newsletter,.footer,.header').remove();
  const searchableTextAr = contentAr.text().replace(/\s+/g, ' ').trim();

  const htmlAr = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(titleAr)}</title><meta name="description" content="${escape(descAr)}"><meta name="robots" content="${robotsMeta}"><link rel="canonical" href="${arAbsUrl}"><meta property="og:title" content="${escape(titleAr)}"><meta property="og:description" content="${escape(descAr)}"><meta property="og:url" content="${arAbsUrl}"><meta name="twitter:title" content="${escape(titleAr)}"><meta name="twitter:description" content="${escape(descAr)}"><link rel="alternate" hreflang="en" href="${enAbsUrl}"><link rel="alternate" hreflang="ar" href="${arAbsUrl}"><link rel="alternate" hreflang="x-default" href="${enAbsUrl}"><link rel="preload" href="/fonts/29lt-bukra-regular.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="/fonts/29lt-zarid-serif-regular.ttf" as="font" type="font/ttf" crossorigin><link rel="icon" type="image/png" href="/assets/jab-logo-emblem.png">${styles}<link rel="stylesheet" href="/app.css"><script src="/config.js"></script><script>addEventListener('error',e=>document.documentElement.dataset.runtimeError=e.message);addEventListener('unhandledrejection',e=>document.documentElement.dataset.runtimeError=String(e.reason));</script><script type="module" src="/app.js"></script></head><body class="${escape(r.bodyClass)}"><a class="skip-link" href="#page-content">انتقل إلى المحتوى الرئيسي</a><div id="page-content">${bodyAr}</div></body></html>`;

  const outAr = path.join('dist', arRoute, 'index.html');
  await fs.mkdir(path.dirname(outAr), { recursive: true });
  await fs.writeFile(outAr, htmlAr);

  if (isIndexable) {
    indexAr.push({
      title: titleAr.replace(/\s*\|.*$/, ''),
      route: arRoute,
      description: descAr,
      content: searchableTextAr
    });
  }
}

for (const r of routes.filter((r) => r.redirectTo)) {
  const cleanSrc = toCleanEnRoute(r.localRoute);
  const cleanTarget = toCleanEnRoute(r.redirectTo);
  const redirectHtmlEn = `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex, follow"><link rel="canonical" href="${SITE_ORIGIN}${cleanTarget}"><meta http-equiv="refresh" content="0;url=${cleanTarget}"><title>Continue to Jar Al Bait Hotel Group</title><script>location.replace(${JSON.stringify(cleanTarget)}+location.search+location.hash);</script></head><body><a href="${cleanTarget}">Continue</a></body></html>`;

  const outCleanEn = path.join('dist', cleanSrc, 'index.html');
  await fs.mkdir(path.dirname(outCleanEn), { recursive: true });
  await fs.writeFile(outCleanEn, redirectHtmlEn);

  const outLegacyEn = path.join('dist', r.localRoute, 'index.html');
  await fs.mkdir(path.dirname(outLegacyEn), { recursive: true });
  await fs.writeFile(outLegacyEn, redirectHtmlEn);

  const arRoute = toArRoute(r.localRoute);
  const arTarget = toArRoute(r.redirectTo);
  const outAr = path.join('dist', arRoute, 'index.html');
  await fs.mkdir(path.dirname(outAr), { recursive: true });
  await fs.writeFile(
    outAr,
    `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="robots" content="noindex, follow"><link rel="canonical" href="${SITE_ORIGIN}${arTarget}"><meta http-equiv="refresh" content="0;url=${arTarget}"><title>المتابعة إلى مجموعة فنادق جار البيت</title><script>location.replace(${JSON.stringify(arTarget)}+location.search+location.hash);</script></head><body><a href="${arTarget}">متابعة</a></body></html>`
  );
}

await fs.writeFile('dist/search-index.json', JSON.stringify(indexEn));
await fs.writeFile('dist/search-index-ar.json', JSON.stringify(indexAr));

// Generate clean SEO XML sitemaps (only real Jar Al Bait EN root + AR URLs, no /en/ prefix)
const sitemapLastMod = '2026-12-01';
const sitemapEnRoutes = [...INDEXABLE_EN_ROUTES];
function buildSitemapXml(origin) {
  const entries = [];
  for (const enRt of sitemapEnRoutes) {
    const cleanEn = toCleanEnRoute(enRt);
    const arRt = toArRoute(enRt);
    const priority = cleanEn === '/' ? '1.0' : cleanEn.startsWith('/media-center/') && cleanEn !== '/media-center/' ? '0.8' : '0.9';
    entries.push(
      `  <url>\n    <loc>${origin}${cleanEn}</loc>\n    <lastmod>${sitemapLastMod}</lastmod>\n    <xhtml:link rel="alternate" hreflang="en" href="${origin}${cleanEn}"/>\n    <xhtml:link rel="alternate" hreflang="ar" href="${origin}${arRt}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${cleanEn}"/>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
    );
    entries.push(
      `  <url>\n    <loc>${origin}${arRt}</loc>\n    <lastmod>${sitemapLastMod}</lastmod>\n    <xhtml:link rel="alternate" hreflang="en" href="${origin}${cleanEn}"/>\n    <xhtml:link rel="alternate" hreflang="ar" href="${origin}${arRt}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${cleanEn}"/>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
    );
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
}

await fs.writeFile('dist/sitemap.xml', buildSitemapXml('https://jaralbait.com'));
await fs.writeFile('dist/sitemap-www.xml', buildSitemapXml('https://www.jaralbait.com'));
await fs.writeFile(
  'dist/robots.txt',
  `User-agent: *\nAllow: /\n\nSitemap: https://jaralbait.com/sitemap.xml\nSitemap: https://www.jaralbait.com/sitemap-www.xml\n`
);

console.log(`Built ${routes.length} clean EN root routes (+ /en/ redirects) and ${routes.length} AR routes in dist/`);
