import fs from 'node:fs/promises';
import path from 'node:path';
import { load } from 'cheerio';
import { localizeDomToArabic, translateText, toArRoute } from './i18n-ar.mjs';
import { CORE_META } from './update-meta-seo.mjs';
import { injectHotelLicences } from './hotel-licences.mjs';
import {
  SITE_ORIGIN,
  BLOG_SCHEDULE_META,
  getRiyadhTodayIso
} from './blogs/meta.mjs';
import {
  computePostWordCount,
  buildBlogJsonPayload,
  renderBlogArticleBody,
  buildArticleJsonLd,
  renderBlogHubBody,
  buildBlogHubJsonLd,
  renderHomepageJournalAndFaq,
  buildCorePageJsonLd
} from './blogs/renderer.mjs';

const GTM_ID = 'GTM-P33BT6LR';
const GTM_HEAD = `<script>window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});function gtag(){dataLayer.push(arguments);}gtag('js',new Date());</script><script async src="https://www.googletagmanager.com/gtm.js?id=${GTM_ID}"></script>`;
const GTM_BODY = `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`;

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
  '/en/contact-us/'
]);

// Allowlist of active Jar Al Bait pages (every other legacy template route from routes.json cleanly redirects)
const ACTIVE_JAR_AL_BAIT_ROUTES = new Set([
  '/en/',
  '/en/about-us/',
  '/en/services/',
  '/en/subsidiaries/',
  '/en/portfolio/',
  '/en/investment/',
  '/en/contact-us/',
  '/en/search/',
  '/en/privacy-policy/',
  '/en/terms-and-conditions/',
  '/en/privacy-center/'
]);

// Consolidate legacy /media-center/ blog routes cleanly into the single /blog/ hub & upgraded articles
const LEGACY_MEDIA_CENTER_REDIRECTS = {
  '/en/media-center/': '/blog/',
  '/en/media-center/makkah-hotel-accommodation-al-aziziyah-jar-al-bait/': '/blog/jar-al-bait-hotel-al-aziziyah-makkah-complete-guide/',
  '/en/media-center/al-qunfudhah-red-sea-hotels-oz-park-al-jawhara/': '/blog/oz-park-hotel-al-qunfudhah-red-sea-waterfront-guide/',
  '/en/media-center/hotel-management-operations-saudi-vision-2030/': '/blog/iso-9001-2015-hotel-management-standards-saudi-arabia/',
  '/en/media-center/umrah-hajj-group-accommodation-solutions-saudi-arabia/': '/blog/umrah-accommodation-guide-al-aziziyah-makkah/',
  '/en/media-center/hospitality-investment-strategic-hotel-partnerships-saudi-arabia/': '/blog/five-flexible-hotel-operating-leasing-models-saudi-arabia/',
  '/en/media-center/smart-hospitality-technology-central-reservations-saudi-hotels/': '/blog/central-reservations-smart-hotel-booking-technology-ksa/'
};

function resolveLegacyRedirect(enRoute) {
  if (LEGACY_MEDIA_CENTER_REDIRECTS[enRoute]) return LEGACY_MEDIA_CENTER_REDIRECTS[enRoute];
  if (enRoute === '/en/leadership/' || enRoute === '/en/our-people/') return '/about-us/#about-leadership';
  if (enRoute.startsWith('/en/portfolio/')) return '/portfolio/';
  if (enRoute.startsWith('/en/media-center/') || enRoute.startsWith('/en/-/media-center/') || enRoute.startsWith('/en/w/')) return '/blog/';
  if (enRoute.startsWith('/en/awards/')) return '/about-us/#awards-recognition';
  if (enRoute.startsWith('/en/partnerships/') || enRoute.startsWith('/en/vendor-registration/')) return '/investment/';
  if (enRoute.startsWith('/en/governance/') || enRoute.startsWith('/en/careers/')) return '/about-us/';
  return '/';
}

const CORE_ROUTE_IMAGES = {
  '/': ['/assets/jar-al-bait-hero-poster-v2.jpg', '/assets/jab-hotel-jar-al-bait.webp', '/assets/jab-hotel-oz-park.webp', '/assets/jab-hotel-al-jawhara.webp'],
  '/about-us/': ['/assets/jab-about-hero.webp', '/assets/jab-about-leader.webp', '/assets/jab-about-vision.webp', '/assets/jab-about-mission.webp'],
  '/services/': ['/assets/jab-services-hero.webp', '/assets/jab-services-card-07.webp', '/assets/jab-services-card-08.webp'],
  '/subsidiaries/': ['/assets/jab-companies-hero.webp', '/assets/jab-company-oz-solutions.webp', '/assets/jab-company-diwan-mada.webp'],
  '/portfolio/': ['/assets/jab-hotel-jar-al-bait.webp', '/assets/jab-hotel-oz-park.webp', '/assets/jab-hotel-al-jawhara.webp', '/assets/jab-track-al-kiswah-towers.webp'],
  '/investment/': ['/assets/jab-invest-hero.webp', '/assets/jab-invest-tab-01.webp', '/assets/jab-invest-tab-02.webp'],
  '/media-center/': ['/assets/jab-hotel-jar-al-bait.webp', '/assets/jab-hotel-oz-park.webp'],
  '/contact-us/': ['/assets/jab-hotel-jar-al-bait.webp']
};

// Load modular bilingual Neil Patel blog batches (Days 1-20)
const allBlogs = [];
for (const b of [1, 2, 3, 4]) {
  try {
    const mod = await import(`./blogs/batch${b}.mjs`);
    const posts = mod.default || mod[`BATCH_${b}`] || [];
    allBlogs.push(...posts);
  } catch (err) {
    console.warn(`[blogs] Optional batch${b}.mjs not loaded yet: ${err.message}`);
  }
}
allBlogs.sort((a, b) => a.day - b.day);

const riyadhToday = getRiyadhTodayIso();
const publishedBlogs = allBlogs.filter((p) => p.publishDate <= riyadhToday);
const upcomingBlogsCount = Math.max(0, BLOG_SCHEDULE_META.length - publishedBlogs.length);

// Update idempotent tracked manifest so GitHub Actions daily cron triggers Amplify strictly when a new blog unlocks
if (publishedBlogs.length > 0) {
  const manifestPath = path.resolve('public/data/blog-publish-manifest.json');
  await fs.mkdir(path.dirname(manifestPath), { recursive: true });
  const nextManifest = JSON.stringify(
    {
      timezone: 'Asia/Riyadh',
      totalScheduled: BLOG_SCHEDULE_META.length,
      publishedCount: publishedBlogs.length,
      latestPublishDate: publishedBlogs[publishedBlogs.length - 1].publishDate,
      publishedSlugs: publishedBlogs.map((p) => p.slug)
    },
    null,
    2
  ) + '\n';
  let prevManifest = '';
  try {
    prevManifest = await fs.readFile(manifestPath, 'utf8');
  } catch {}
  if (prevManifest !== nextManifest) {
    await fs.writeFile(manifestPath, nextManifest, 'utf8');
  }
}

const routes = JSON.parse(await fs.readFile('routes.json', 'utf8'));
const distRoot = path.resolve('dist');
const keepPages = new Set([
  ...routes.map((r) => path.resolve('dist', '.' + toCleanEnRoute(r.localRoute), 'index.html')),
  ...routes.map((r) => path.resolve('dist', '.' + r.localRoute, 'index.html')),
  ...routes.map((r) => path.resolve('dist', '.' + toArRoute(r.localRoute), 'index.html')),
  path.resolve('dist/blog/index.html'),
  path.resolve('dist/ar/blog/index.html'),
  path.resolve('dist/en/blog/index.html'),
  ...publishedBlogs.map((p) => path.resolve('dist/blog', p.slug, 'index.html')),
  ...publishedBlogs.map((p) => path.resolve('dist/ar/blog', p.slug, 'index.html')),
  ...publishedBlogs.map((p) => path.resolve('dist/en/blog', p.slug, 'index.html'))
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

// Copy static files from public/ (hard-linking media assets on Windows)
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

const safeJsonForScript = (obj) =>
  JSON.stringify(obj).replaceAll('</script', '<\\/script');

function stripEnLinksInCheerio($doc) {
  $doc('a[href]').each((_, el) => {
    const a = $doc(el);
    const href = a.attr('href') || '';
    if (href === '/en/' || href === '/en') a.attr('href', '/');
    else if (href.startsWith('/en/')) a.attr('href', '/' + href.slice(4));
  });
  $doc('[data-first-level-button-link]').each((_, el) => {
    const node = $doc(el);
    const val = node.attr('data-first-level-button-link') || '';
    if (val === '/en/' || val === '/en') node.attr('data-first-level-button-link', '/');
    else if (val.startsWith('/en/')) node.attr('data-first-level-button-link', '/' + val.slice(4));
  });
}

function buildLocalizedHeaderAndFooter(cleanEnRoute, arRoute, headerClass = 'header') {
  const routeHeaderEn = header
    .replace('class="header"', `class="${headerClass}"`)
    .replaceAll('hreflang="en" lang="en" rel="alternate" href="/en/"', `hreflang="en" lang="en" rel="alternate" href="${cleanEnRoute}"`)
    .replaceAll('hreflang="ar" lang="ar" rel="alternate" href="/ar/"', `hreflang="ar" lang="ar" rel="alternate" href="${arRoute}"`);

  const $hEn = load(routeHeaderEn, null, false);
  stripEnLinksInCheerio($hEn);
  const $fEn = load(footer, null, false);
  stripEnLinksInCheerio($fEn);

  const $hAr = load(routeHeaderEn, null, false);
  $hAr('.cmp-languagenavigation').each((_, navEl) => {
    const nav = $hAr(navEl);
    nav.find('.cmp-languagenavigation__items-active').text('عربي');
    const enItem = nav.find('.cmp-languagenavigation__item--langcode-en');
    const arItem = nav.find('.cmp-languagenavigation__item--langcode-ar');
    enItem.removeClass('cmp-languagenavigation__item--active mod--active');
    enItem.find('a').attr('href', cleanEnRoute);
    arItem.addClass('cmp-languagenavigation__item--active mod--active');
    arItem.find('a').attr('href', arRoute);
  });
  $hAr('[data-first-level-button-link]').each((_, el) => {
    const node = $hAr(el);
    const val = node.attr('data-first-level-button-link') || '';
    if (val === '/en/' || val === '/en') node.attr('data-first-level-button-link', '/ar/');
    else if (val.startsWith('/en/')) node.attr('data-first-level-button-link', '/ar/' + val.slice(4));
  });
  localizeDomToArabic($hAr, '');

  const $fAr = load(footer, null, false);
  localizeDomToArabic($fAr, '');

  return {
    headerEn: $hEn.html(),
    footerEn: injectHotelLicences($fEn.html(), 'en'),
    headerAr: $hAr.html(),
    footerAr: injectHotelLicences($fAr.html(), 'ar')
  };
}

function getArabicMeta(r) {
  if (CORE_META[r.localRoute]) {
    return {
      titleAr: CORE_META[r.localRoute].titleAr,
      descAr: CORE_META[r.localRoute].descAr
    };
  }
  const suffix = ' | فنادق جار البيت';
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
  '/assets/jab-companies-hero.webp'
];

for (const r of routes.filter((r) => !r.redirectTo)) {
  const enRoute = r.localRoute;
  const cleanEnRoute = toCleanEnRoute(enRoute);
  const arRoute = toArRoute(enRoute);

  // Redirect all legacy template & /media-center/ routes cleanly to Jar Al Bait pages (zero legacy RSG pages in dist/)
  if (!ACTIVE_JAR_AL_BAIT_ROUTES.has(enRoute)) {
    const targetEn = resolveLegacyRedirect(enRoute);
    const targetAr = targetEn === '/' ? '/ar/' : '/ar' + targetEn;
    const canonEn = `${SITE_ORIGIN}${targetEn.split('#')[0]}`;
    const canonAr = `${SITE_ORIGIN}${targetAr.split('#')[0]}`;
    const redirEn = `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex, follow"><link rel="canonical" href="${canonEn}"><meta http-equiv="refresh" content="0;url=${targetEn}"><title>Jar Al Bait Hotel Group</title><script>location.replace(${JSON.stringify(targetEn)});</script></head><body><a href="${targetEn}">Continue to Jar Al Bait Hotel Group</a></body></html>`;
    const redirAr = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="robots" content="noindex, follow"><link rel="canonical" href="${canonAr}"><meta http-equiv="refresh" content="0;url=${targetAr}"><title>مجموعة فنادق جار البيت</title><script>location.replace(${JSON.stringify(targetAr)});</script></head><body><a href="${targetAr}">الانتقال إلى مجموعة فنادق جار البيت</a></body></html>`;

    for (const outP of [path.join('dist', cleanEnRoute, 'index.html'), path.join('dist', enRoute, 'index.html')]) {
      await fs.mkdir(path.dirname(outP), { recursive: true });
      await fs.writeFile(outP, redirEn);
    }
    const outArP = path.join('dist', arRoute, 'index.html');
    await fs.mkdir(path.dirname(outArP), { recursive: true });
    await fs.writeFile(outArP, redirAr);
    continue;
  }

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

  const routeHeaderEn = header
    .replace('class="header"', `class="${r.headerClass || 'header'}"`)
    .replaceAll('hreflang="en" lang="en" rel="alternate" href="/en/"', `hreflang="en" lang="en" rel="alternate" href="${cleanEnRoute}"`)
    .replaceAll('hreflang="ar" lang="ar" rel="alternate" href="/ar/"', `hreflang="ar" lang="ar" rel="alternate" href="${arRoute}"`);

  const bodyRaw = rawPage.replace('<!--HEADER-->', routeHeaderEn).replace('<!--FOOTER-->', footer);

  // Build clean English DOM
  const $en = load(bodyRaw, null, false);
  stripEnLinksInCheerio($en);
  let bodyEn = $en.html();
  if (enRoute === '/en/' && publishedBlogs.length > 0) {
    bodyEn = bodyEn.replace('<!--JAB_HOME_JOURNAL_AND_FAQ-->', renderHomepageJournalAndFaq(publishedBlogs, 'en'));
  }
  bodyEn = injectHotelLicences(bodyEn, 'en');

  const contentEn = load(bodyEn);
  contentEn('.rsg-newsletter,.footer,.header').remove();
  const searchableTextEn = contentEn.text().replace(/\s+/g, ' ').trim();

  const jsonLdEn = isIndexable
    ? buildCorePageJsonLd(enRoute, cleanEnRoute, arRoute, r.title, r.description, 'en')
    : '';
  const ogImg = `${SITE_ORIGIN}${(CORE_ROUTE_IMAGES[cleanEnRoute] || ['/assets/jab-hotel-jar-al-bait.webp'])[0]}`;

  const htmlEn = `<!doctype html><html lang="en" dir="ltr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">${GTM_HEAD}<title>${escape(r.title)}</title><meta name="description" content="${escape(r.description)}"><meta name="robots" content="${robotsMeta}"><link rel="canonical" href="${enAbsUrl}"><meta property="og:type" content="website"><meta property="og:site_name" content="Jar Al Bait Hotel Group"><meta property="og:title" content="${escape(r.title)}"><meta property="og:description" content="${escape(r.description)}"><meta property="og:url" content="${enAbsUrl}"><meta property="og:image" content="${ogImg}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(r.title)}"><meta name="twitter:description" content="${escape(r.description)}"><meta name="twitter:image" content="${ogImg}"><link rel="alternate" hreflang="en" href="${enAbsUrl}"><link rel="alternate" hreflang="ar" href="${arAbsUrl}"><link rel="alternate" hreflang="x-default" href="${enAbsUrl}"><link rel="icon" type="image/png" href="/assets/jab-logo-emblem.png">${styles}<link rel="stylesheet" href="/app.css">${jsonLdEn}<script src="/config.js"></script><script>addEventListener('error',e=>document.documentElement.dataset.runtimeError=e.message);addEventListener('unhandledrejection',e=>document.documentElement.dataset.runtimeError=String(e.reason));</script><script type="module" src="/app.js"></script></head><body class="${escape(r.bodyClass)}">${GTM_BODY}<a class="skip-link" href="#page-content">Skip to content</a><div id="page-content">${bodyEn}</div></body></html>`;

  const outEn = path.join('dist', cleanEnRoute, 'index.html');
  await fs.mkdir(path.dirname(outEn), { recursive: true });
  await fs.writeFile(outEn, htmlEn);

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

  let bodyAr = $ar.html();
  if (enRoute === '/en/' && publishedBlogs.length > 0) {
    bodyAr = bodyAr.replace('<!--JAB_HOME_JOURNAL_AND_FAQ-->', renderHomepageJournalAndFaq(publishedBlogs, 'ar'));
  }
  bodyAr = injectHotelLicences(bodyAr, 'ar');

  const { titleAr, descAr } = getArabicMeta(r);
  const contentAr = load(bodyAr);
  contentAr('.rsg-newsletter,.footer,.header').remove();
  const searchableTextAr = contentAr.text().replace(/\s+/g, ' ').trim();

  const jsonLdAr = isIndexable
    ? buildCorePageJsonLd(enRoute, cleanEnRoute, arRoute, titleAr, descAr, 'ar')
    : '';

  const htmlAr = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">${GTM_HEAD}<title>${escape(titleAr)}</title><meta name="description" content="${escape(descAr)}"><meta name="robots" content="${robotsMeta}"><link rel="canonical" href="${arAbsUrl}"><meta property="og:type" content="website"><meta property="og:site_name" content="مجموعة فنادق جار البيت"><meta property="og:title" content="${escape(titleAr)}"><meta property="og:description" content="${escape(descAr)}"><meta property="og:url" content="${arAbsUrl}"><meta property="og:image" content="${ogImg}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(titleAr)}"><meta name="twitter:description" content="${escape(descAr)}"><meta name="twitter:image" content="${ogImg}"><link rel="alternate" hreflang="en" href="${enAbsUrl}"><link rel="alternate" hreflang="ar" href="${arAbsUrl}"><link rel="alternate" hreflang="x-default" href="${enAbsUrl}"><link rel="preload" href="/fonts/29lt-bukra-regular.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="/fonts/29lt-zarid-serif-regular.ttf" as="font" type="font/ttf" crossorigin><link rel="icon" type="image/png" href="/assets/jab-logo-emblem.png">${styles}<link rel="stylesheet" href="/app.css">${jsonLdAr}<script src="/config.js"></script><script>addEventListener('error',e=>document.documentElement.dataset.runtimeError=e.message);addEventListener('unhandledrejection',e=>document.documentElement.dataset.runtimeError=String(e.reason));</script><script type="module" src="/app.js"></script></head><body class="${escape(r.bodyClass)}">${GTM_BODY}<a class="skip-link" href="#page-content">انتقل إلى المحتوى الرئيسي</a><div id="page-content">${bodyAr}</div></body></html>`;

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
  const cleanTarget = ACTIVE_JAR_AL_BAIT_ROUTES.has(r.redirectTo)
    ? toCleanEnRoute(r.redirectTo)
    : resolveLegacyRedirect(r.redirectTo);
  const canonEn = `${SITE_ORIGIN}${cleanTarget.split('#')[0]}`;
  const redirectHtmlEn = `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex, follow"><link rel="canonical" href="${canonEn}"><meta http-equiv="refresh" content="0;url=${cleanTarget}"><title>Continue to Jar Al Bait Hotel Group</title><script>location.replace(${JSON.stringify(cleanTarget)});</script></head><body><a href="${cleanTarget}">Continue</a></body></html>`;

  const outCleanEn = path.join('dist', cleanSrc, 'index.html');
  await fs.mkdir(path.dirname(outCleanEn), { recursive: true });
  await fs.writeFile(outCleanEn, redirectHtmlEn);

  const outLegacyEn = path.join('dist', r.localRoute, 'index.html');
  await fs.mkdir(path.dirname(outLegacyEn), { recursive: true });
  await fs.writeFile(outLegacyEn, redirectHtmlEn);

  const arRoute = toArRoute(r.localRoute);
  const arTarget = cleanTarget === '/' ? '/ar/' : '/ar' + cleanTarget;
  const canonAr = `${SITE_ORIGIN}${arTarget.split('#')[0]}`;
  const outAr = path.join('dist', arRoute, 'index.html');
  await fs.mkdir(path.dirname(outAr), { recursive: true });
  await fs.writeFile(
    outAr,
    `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="robots" content="noindex, follow"><link rel="canonical" href="${canonAr}"><meta http-equiv="refresh" content="0;url=${arTarget}"><title>المتابعة إلى مجموعة فنادق جار البيت</title><script>location.replace(${JSON.stringify(arTarget)});</script></head><body><a href="${arTarget}">متابعة</a></body></html>`
  );
}

// =========================================================================
// BUILD 20-DAY AUTOMATED BILINGUAL BLOG HUB (/blog/, /ar/blog/) & ARTICLES
// =========================================================================
await fs.mkdir('dist/data/blogs', { recursive: true });

if (publishedBlogs.length > 0) {
  // 1. Bilingual Blog Hub (/blog/ & /ar/blog/)
  const hubChrome = buildLocalizedHeaderAndFooter('/blog/', '/ar/blog/', 'header');
  const hubTitleEn = 'Hospitality Journal & Makkah Hotel Guides | Jar Al Bait';
  const hubDescEn =
    'Read in-depth local guides on Jar Al Bait Hotel in Al Aziziyah Makkah, family suites, Umrah and Hajj planning, Al Qunfudhah Red Sea stays, and KSA hotel management.';
  const hubTitleAr = 'المدونة الفندقية وأدلة مكة والقنفذة | فنادق جار البيت';
  const hubDescAr =
    'اقرأ أدلة الضيافة والسكن في فندق جار البيت بالعزيزية مكة المكرمة، وإقامة العمرة والحج، وفنادق القنفذة على البحر الأحمر، وإدارة واستثمار الفنادق بالسعودية.';
  const hubOgImg = `${SITE_ORIGIN}${publishedBlogs[publishedBlogs.length - 1].coverImage}`;

  const hubBodyEn = renderBlogHubBody(publishedBlogs, BLOG_SCHEDULE_META.length, 'en')
    .replace('<!--HEADER-->', hubChrome.headerEn)
    .replace('<!--FOOTER-->', hubChrome.footerEn);
  const hubBodyAr = renderBlogHubBody(publishedBlogs, BLOG_SCHEDULE_META.length, 'ar')
    .replace('<!--HEADER-->', hubChrome.headerAr)
    .replace('<!--FOOTER-->', hubChrome.footerAr);

  const hubHtmlEn = `<!doctype html><html lang="en" dir="ltr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">${GTM_HEAD}<title>${escape(hubTitleEn)}</title><meta name="description" content="${escape(hubDescEn)}"><meta name="robots" content="index, follow"><link rel="canonical" href="${SITE_ORIGIN}/blog/"><meta property="og:type" content="website"><meta property="og:title" content="${escape(hubTitleEn)}"><meta property="og:description" content="${escape(hubDescEn)}"><meta property="og:url" content="${SITE_ORIGIN}/blog/"><meta property="og:image" content="${hubOgImg}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(hubTitleEn)}"><meta name="twitter:description" content="${escape(hubDescEn)}"><meta name="twitter:image" content="${hubOgImg}"><link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/blog/"><link rel="alternate" hreflang="ar" href="${SITE_ORIGIN}/ar/blog/"><link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/blog/"><link rel="icon" type="image/png" href="/assets/jab-logo-emblem.png">${styles}<link rel="stylesheet" href="/app.css">${buildBlogHubJsonLd(publishedBlogs, 'en')}<script src="/config.js"></script><script type="module" src="/app.js"></script></head><body class="page basicpage">${GTM_BODY}<a class="skip-link" href="#page-content">Skip to content</a><div id="page-content">${hubBodyEn}</div></body></html>`;

  const hubHtmlAr = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">${GTM_HEAD}<title>${escape(hubTitleAr)}</title><meta name="description" content="${escape(hubDescAr)}"><meta name="robots" content="index, follow"><link rel="canonical" href="${SITE_ORIGIN}/ar/blog/"><meta property="og:type" content="website"><meta property="og:title" content="${escape(hubTitleAr)}"><meta property="og:description" content="${escape(hubDescAr)}"><meta property="og:url" content="${SITE_ORIGIN}/ar/blog/"><meta property="og:image" content="${hubOgImg}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(hubTitleAr)}"><meta name="twitter:description" content="${escape(hubDescAr)}"><meta name="twitter:image" content="${hubOgImg}"><link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/blog/"><link rel="alternate" hreflang="ar" href="${SITE_ORIGIN}/ar/blog/"><link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/blog/"><link rel="preload" href="/fonts/29lt-bukra-regular.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="/fonts/29lt-zarid-serif-regular.ttf" as="font" type="font/ttf" crossorigin><link rel="icon" type="image/png" href="/assets/jab-logo-emblem.png">${styles}<link rel="stylesheet" href="/app.css">${buildBlogHubJsonLd(publishedBlogs, 'ar')}<script src="/config.js"></script><script type="module" src="/app.js"></script></head><body class="page basicpage">${GTM_BODY}<a class="skip-link" href="#page-content">انتقل إلى المحتوى الرئيسي</a><div id="page-content">${hubBodyAr}</div></body></html>`;

  await fs.mkdir('dist/blog', { recursive: true });
  await fs.mkdir('dist/ar/blog', { recursive: true });
  await fs.mkdir('dist/en/blog', { recursive: true });
  await fs.writeFile('dist/blog/index.html', hubHtmlEn);
  await fs.writeFile('dist/ar/blog/index.html', hubHtmlAr);
  await fs.writeFile(
    'dist/en/blog/index.html',
    `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex, follow"><link rel="canonical" href="${SITE_ORIGIN}/blog/"><meta http-equiv="refresh" content="0;url=/blog/"><title>${escape(hubTitleEn)}</title><script>location.replace("/blog/"+location.search+location.hash);</script></head><body><a href="/blog/">Continue</a></body></html>`
  );

  indexEn.push({ title: 'Hospitality Journal', route: '/blog/', description: hubDescEn, content: hubDescEn });
  indexAr.push({ title: 'المدونة الفندقية', route: '/ar/blog/', description: hubDescAr, content: hubDescAr });

  // 2. Per-Blog Static Pages (/blog/<slug>/, /ar/blog/<slug>/) + /data/blogs/<slug>.json + __BLOG_DATA__
  const lightweightIndex = [];
  for (const post of publishedBlogs) {
    const enBlogRoute = `/blog/${post.slug}/`;
    const arBlogRoute = `/ar/blog/${post.slug}/`;
    const enAbsUrl = `${SITE_ORIGIN}${enBlogRoute}`;
    const arAbsUrl = `${SITE_ORIGIN}${arBlogRoute}`;
    const wcEn = computePostWordCount(post, 'en');
    const wcAr = computePostWordCount(post, 'ar');
    const jsonPayload = buildBlogJsonPayload(post, wcEn, wcAr);
    const blogDataScript = `<script id="__BLOG_DATA__" type="application/json">${safeJsonForScript(jsonPayload)}</script>`;

    await fs.writeFile(
      path.join('dist/data/blogs', `${post.slug}.json`),
      JSON.stringify(jsonPayload, null, 2),
      'utf8'
    );
    lightweightIndex.push({
      day: post.day,
      slug: post.slug,
      publishDate: post.publishDate,
      coverImage: post.coverImage,
      category: post.category,
      location: post.location,
      title: post.title,
      excerpt: { en: post.en.excerpt, ar: post.ar.excerpt },
      wordCount: { en: wcEn, ar: wcAr },
      readTimeMinutes: jsonPayload.readTimeMinutes
    });

    const chrome = buildLocalizedHeaderAndFooter(enBlogRoute, arBlogRoute, 'header');
    const bodyEn = renderBlogArticleBody(post, 'en', publishedBlogs)
      .replace('<!--HEADER-->', chrome.headerEn)
      .replace('<!--FOOTER-->', chrome.footerEn);
    const bodyAr = renderBlogArticleBody(post, 'ar', publishedBlogs)
      .replace('<!--HEADER-->', chrome.headerAr)
      .replace('<!--FOOTER-->', chrome.footerAr);

    const ogImg = `${SITE_ORIGIN}${post.coverImage}`;
    const htmlEn = `<!doctype html><html lang="en" dir="ltr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">${GTM_HEAD}<title>${escape(post.metaTitle.en)}</title><meta name="description" content="${escape(post.metaDescription.en)}"><meta name="robots" content="index, follow"><link rel="canonical" href="${enAbsUrl}"><meta property="og:type" content="article"><meta property="og:site_name" content="Jar Al Bait Hotel Group"><meta property="og:title" content="${escape(post.metaTitle.en)}"><meta property="og:description" content="${escape(post.metaDescription.en)}"><meta property="og:url" content="${enAbsUrl}"><meta property="og:image" content="${ogImg}"><meta property="article:published_time" content="${post.publishDate}T09:00:00+03:00"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(post.metaTitle.en)}"><meta name="twitter:description" content="${escape(post.metaDescription.en)}"><meta name="twitter:image" content="${ogImg}"><link rel="alternate" hreflang="en" href="${enAbsUrl}"><link rel="alternate" hreflang="ar" href="${arAbsUrl}"><link rel="alternate" hreflang="x-default" href="${enAbsUrl}"><link rel="icon" type="image/png" href="/assets/jab-logo-emblem.png">${styles}<link rel="stylesheet" href="/app.css">${buildArticleJsonLd(post, 'en', wcEn)}<script src="/config.js"></script><script type="module" src="/app.js"></script></head><body class="page basicpage">${GTM_BODY}<a class="skip-link" href="#page-content">Skip to content</a><div id="page-content">${bodyEn}</div>${blogDataScript}</body></html>`;

    const htmlAr = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">${GTM_HEAD}<title>${escape(post.metaTitle.ar)}</title><meta name="description" content="${escape(post.metaDescription.ar)}"><meta name="robots" content="index, follow"><link rel="canonical" href="${arAbsUrl}"><meta property="og:type" content="article"><meta property="og:site_name" content="مجموعة فنادق جار البيت"><meta property="og:title" content="${escape(post.metaTitle.ar)}"><meta property="og:description" content="${escape(post.metaDescription.ar)}"><meta property="og:url" content="${arAbsUrl}"><meta property="og:image" content="${ogImg}"><meta property="article:published_time" content="${post.publishDate}T09:00:00+03:00"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(post.metaTitle.ar)}"><meta name="twitter:description" content="${escape(post.metaDescription.ar)}"><meta name="twitter:image" content="${ogImg}"><link rel="alternate" hreflang="en" href="${enAbsUrl}"><link rel="alternate" hreflang="ar" href="${arAbsUrl}"><link rel="alternate" hreflang="x-default" href="${enAbsUrl}"><link rel="preload" href="/fonts/29lt-bukra-regular.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="/fonts/29lt-zarid-serif-regular.ttf" as="font" type="font/ttf" crossorigin><link rel="icon" type="image/png" href="/assets/jab-logo-emblem.png">${styles}<link rel="stylesheet" href="/app.css">${buildArticleJsonLd(post, 'ar', wcAr)}<script src="/config.js"></script><script type="module" src="/app.js"></script></head><body class="page basicpage">${GTM_BODY}<a class="skip-link" href="#page-content">انتقل إلى المحتوى الرئيسي</a><div id="page-content">${bodyAr}</div>${blogDataScript}</body></html>`;

    const outEn = path.join('dist/blog', post.slug, 'index.html');
    const outAr = path.join('dist/ar/blog', post.slug, 'index.html');
    const outLegacy = path.join('dist/en/blog', post.slug, 'index.html');
    await fs.mkdir(path.dirname(outEn), { recursive: true });
    await fs.mkdir(path.dirname(outAr), { recursive: true });
    await fs.mkdir(path.dirname(outLegacy), { recursive: true });
    await fs.writeFile(outEn, htmlEn);
    await fs.writeFile(outAr, htmlAr);
    await fs.writeFile(
      outLegacy,
      `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex, follow"><link rel="canonical" href="${enAbsUrl}"><meta http-equiv="refresh" content="0;url=${enBlogRoute}"><title>${escape(post.metaTitle.en)}</title><script>location.replace(${JSON.stringify(enBlogRoute)}+location.search+location.hash);</script></head><body><a href="${enBlogRoute}">Continue</a></body></html>`
    );

    indexEn.push({
      title: post.title.en,
      route: enBlogRoute,
      description: post.metaDescription.en,
      content: `${post.en.excerpt} ${post.primaryKeyword.en}`
    });
    indexAr.push({
      title: post.title.ar,
      route: arBlogRoute,
      description: post.metaDescription.ar,
      content: `${post.ar.excerpt} ${post.primaryKeyword.ar}`
    });
  }

  await fs.writeFile('dist/data/blogs/index.json', JSON.stringify(lightweightIndex, null, 2), 'utf8');
}

await fs.writeFile('dist/search-index.json', JSON.stringify(indexEn));
await fs.writeFile('dist/search-index-ar.json', JSON.stringify(indexAr));

// Generate image-enriched bilingual XML sitemaps (clean root EN + /ar/ + live scheduled blogs)
const sitemapLastMod = riyadhToday;
const sitemapEnRoutes = [...INDEXABLE_EN_ROUTES];

function formatSitemapImages(origin, imgPaths) {
  const unique = [...new Set((imgPaths || []).filter(Boolean))];
  return unique
    .map((p) => `\n    <image:image>\n      <image:loc>${origin}${p}</image:loc>\n    </image:image>`)
    .join('');
}

function buildSitemapXml(origin) {
  const entries = [];
  for (const enRt of sitemapEnRoutes) {
    const cleanEn = toCleanEnRoute(enRt);
    const arRt = toArRoute(enRt);
    const priority =
      cleanEn === '/'
        ? '1.0'
        : cleanEn.startsWith('/media-center/') && cleanEn !== '/media-center/'
          ? '0.8'
          : '0.9';
    const imgs = CORE_ROUTE_IMAGES[cleanEn] || [];
    const imgTags = formatSitemapImages(origin, imgs);
    entries.push(
      `  <url>\n    <loc>${origin}${cleanEn}</loc>\n    <lastmod>${sitemapLastMod}</lastmod>\n    <xhtml:link rel="alternate" hreflang="en" href="${origin}${cleanEn}"/>\n    <xhtml:link rel="alternate" hreflang="ar" href="${origin}${arRt}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${cleanEn}"/>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>${imgTags}\n  </url>`
    );
    entries.push(
      `  <url>\n    <loc>${origin}${arRt}</loc>\n    <lastmod>${sitemapLastMod}</lastmod>\n    <xhtml:link rel="alternate" hreflang="en" href="${origin}${cleanEn}"/>\n    <xhtml:link rel="alternate" hreflang="ar" href="${origin}${arRt}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${cleanEn}"/>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>${imgTags}\n  </url>`
    );
  }

  if (publishedBlogs.length > 0) {
    const hubImgs = publishedBlogs.slice(0, 4).map((p) => p.coverImage);
    const hubImgTags = formatSitemapImages(origin, hubImgs);
    entries.push(
      `  <url>\n    <loc>${origin}/blog/</loc>\n    <lastmod>${sitemapLastMod}</lastmod>\n    <xhtml:link rel="alternate" hreflang="en" href="${origin}/blog/"/>\n    <xhtml:link rel="alternate" hreflang="ar" href="${origin}/ar/blog/"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/blog/"/>\n    <changefreq>daily</changefreq>\n    <priority>0.9</priority>${hubImgTags}\n  </url>`
    );
    entries.push(
      `  <url>\n    <loc>${origin}/ar/blog/</loc>\n    <lastmod>${sitemapLastMod}</lastmod>\n    <xhtml:link rel="alternate" hreflang="en" href="${origin}/blog/"/>\n    <xhtml:link rel="alternate" hreflang="ar" href="${origin}/ar/blog/"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/blog/"/>\n    <changefreq>daily</changefreq>\n    <priority>0.9</priority>${hubImgTags}\n  </url>`
    );

    for (const post of publishedBlogs) {
      const enLoc = `/blog/${post.slug}/`;
      const arLoc = `/ar/blog/${post.slug}/`;
      const postImgs = [
        post.coverImage,
        ...(post.en?.sections || []).filter((s) => s.image?.src).map((s) => s.image.src)
      ];
      const postImgTags = formatSitemapImages(origin, postImgs);
      entries.push(
        `  <url>\n    <loc>${origin}${enLoc}</loc>\n    <lastmod>${post.publishDate}</lastmod>\n    <xhtml:link rel="alternate" hreflang="en" href="${origin}${enLoc}"/>\n    <xhtml:link rel="alternate" hreflang="ar" href="${origin}${arLoc}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${enLoc}"/>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>${postImgTags}\n  </url>`
      );
      entries.push(
        `  <url>\n    <loc>${origin}${arLoc}</loc>\n    <lastmod>${post.publishDate}</lastmod>\n    <xhtml:link rel="alternate" hreflang="en" href="${origin}${enLoc}"/>\n    <xhtml:link rel="alternate" hreflang="ar" href="${origin}${arLoc}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${enLoc}"/>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>${postImgTags}\n  </url>`
      );
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries.join('\n')}\n</urlset>\n`;
}

await fs.writeFile('dist/sitemap.xml', buildSitemapXml('https://jaralbait.com'));
await fs.writeFile('dist/sitemap-www.xml', buildSitemapXml('https://www.jaralbait.com'));
await fs.writeFile(
  'dist/robots.txt',
  `User-agent: *\nAllow: /\n\nSitemap: https://jaralbait.com/sitemap.xml\nSitemap: https://www.jaralbait.com/sitemap-www.xml\n`
);

console.log(
  `Built ${routes.length} EN + ${routes.length} AR routes | Riyadh date: ${riyadhToday} | Published blogs: ${publishedBlogs.length}/${BLOG_SCHEDULE_META.length} (${upcomingBlogsCount} scheduled)`
);
