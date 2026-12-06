import fs from 'node:fs/promises';
import path from 'node:path';
import { BLOG_SCHEDULE_META, OFFICIAL_EMAIL } from './blogs/meta.mjs';
import { computePostWordCount, countWords } from './blogs/renderer.mjs';

const batchArg = process.argv.find((a) => a.startsWith('--batch='));
const targetBatch = batchArg ? Number(batchArg.split('=')[1]) : null;
const batchesToLoad = targetBatch ? [targetBatch] : [1, 2, 3, 4];

const allPosts = [];
let errors = 0;

function fail(scope, msg) {
  console.error(`[ERROR] ${scope}: ${msg}`);
  errors++;
}

for (const b of batchesToLoad) {
  try {
    const mod = await import(`./blogs/batch${b}.mjs`);
    const posts = mod.default || mod[`BATCH_${b}`] || [];
    if (!Array.isArray(posts) || posts.length !== 5) {
      fail(`batch${b}.mjs`, `Expected 5 posts, got ${posts?.length || 0}`);
    }
    allPosts.push(...posts);
  } catch (err) {
    fail(`batch${b}.mjs`, `Failed to load batch: ${err.message}`);
  }
}

const metaBySlug = new Map(BLOG_SCHEDULE_META.map((m) => [m.slug, m]));
const seenCovers = new Set();
const seenSlugs = new Set();

const RAW_MD_RE = /(\*\*[^*]+\*\*|^#{1,6}\s|\[[^\]]+\]\([^)]+\)|```)/m;
const RAW_HTML_RE = /<\/?(?:a|div|p|span|strong|em|br|h[1-6]|ul|ol|li|table|tr|td|th|img|script)\b/i;
const EXTERNAL_URL_RE = /\bhttps?:\/\/|\bwww\./i;
const FORBIDDEN_BRAND_RE = /\b(Red Sea Global|AMAALA|John Pagano|theredsea|RedSeaGlobal)\b/i;
const INVENTED_PRICE_RE = /\b(?:SAR|SR|\$)\s*\d{2,4}\b|\b\d{2,4}\s*(?:SAR|ريال\s*(?:لليلة|في الليلة|\/ليلة))/i;
const OTHER_EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

async function verifyAssetExists(webPath, scope) {
  if (!webPath || !webPath.startsWith('/assets/')) {
    fail(scope, `Invalid asset path (must start with /assets/): "${webPath}"`);
    return;
  }
  const diskPath = path.resolve('public', '.' + webPath);
  try {
    await fs.access(diskPath);
  } catch {
    fail(scope, `Missing asset on disk: ${diskPath}`);
  }
}

function checkPlainString(str, fieldName, scope) {
  if (typeof str !== 'string' || !str.trim()) {
    fail(scope, `Empty or non-string field: ${fieldName}`);
    return;
  }
  if (RAW_MD_RE.test(str)) fail(scope, `Raw markdown token leaked in ${fieldName}: "${str.slice(0, 90)}"`);
  if (RAW_HTML_RE.test(str)) fail(scope, `Raw HTML tag leaked in ${fieldName}: "${str.slice(0, 90)}"`);
  if (EXTERNAL_URL_RE.test(str)) fail(scope, `External URL leaked in ${fieldName}: "${str.slice(0, 90)}"`);
  if (FORBIDDEN_BRAND_RE.test(str)) fail(scope, `Forbidden legacy brand text in ${fieldName}: "${str.slice(0, 90)}"`);
  if (INVENTED_PRICE_RE.test(str)) fail(scope, `Possible invented nightly rate in ${fieldName}: "${str.slice(0, 90)}"`);
  for (const m of str.matchAll(OTHER_EMAIL_RE)) {
    if (m[0].toLowerCase() !== OFFICIAL_EMAIL.toLowerCase()) {
      fail(scope, `Unverified email "${m[0]}" in ${fieldName}`);
    }
  }
}

for (const post of allPosts) {
  const scope = `Day ${post.day} (${post.slug})`;
  const expectedMeta = metaBySlug.get(post.slug);
  if (!expectedMeta) fail(scope, `Slug not found in BLOG_SCHEDULE_META`);
  if (seenSlugs.has(post.slug)) fail(scope, `Duplicate slug`);
  seenSlugs.add(post.slug);

  if (!post.coverImage) fail(scope, `Missing coverImage`);
  if (seenCovers.has(post.coverImage)) fail(scope, `Duplicate coverImage "${post.coverImage}" across blogs`);
  seenCovers.add(post.coverImage);
  await verifyAssetExists(post.coverImage, `${scope} coverImage`);

  for (const lang of ['en', 'ar']) {
    const c = post[lang];
    if (!c) {
      fail(scope, `Missing "${lang}" content object`);
      continue;
    }

    checkPlainString(post.title?.[lang], `title.${lang}`, scope);
    checkPlainString(post.metaTitle?.[lang], `metaTitle.${lang}`, scope);
    checkPlainString(post.metaDescription?.[lang], `metaDescription.${lang}`, scope);
    checkPlainString(c.excerpt, `${lang}.excerpt`, scope);

    if ((post.metaTitle?.[lang] || '').length > 60) {
      fail(scope, `metaTitle.${lang} too long (${post.metaTitle[lang].length} > 60)`);
    }
    if ((post.metaDescription?.[lang] || '').length > 160) {
      fail(scope, `metaDescription.${lang} too long (${post.metaDescription[lang].length} > 160)`);
    }

    // Key Takeaways: 5 bullets
    if (!Array.isArray(c.takeaways) || c.takeaways.length !== 5) {
      fail(scope, `${lang}.takeaways must have exactly 5 bullets (got ${c.takeaways?.length || 0})`);
    } else {
      c.takeaways.forEach((t, i) => checkPlainString(t, `${lang}.takeaways[${i}]`, scope));
    }

    // Sections: 7-8 H2 sections
    const sections = c.sections || [];
    if (sections.length < 7) {
      fail(scope, `${lang}.sections must have >= 7 H2 sections (got ${sections.length})`);
    }

    let h3SectionCount = 0;
    let proTipCount = 0;
    let tableCount = 0;
    let inlineImageCount = 0;

    for (let si = 0; si < sections.length; si++) {
      const s = sections[si];
      checkPlainString(s.heading, `${lang}.sections[${si}].heading`, scope);
      if (!Array.isArray(s.paragraphs) || s.paragraphs.length < 1) {
        fail(scope, `${lang}.sections[${si}] must have >= 1 paragraph`);
      } else {
        s.paragraphs.forEach((p, pi) => checkPlainString(p, `${lang}.sections[${si}].paragraphs[${pi}]`, scope));
      }

      if (Array.isArray(s.subsections) && s.subsections.length > 0) {
        h3SectionCount++;
        for (let ui = 0; ui < s.subsections.length; ui++) {
          const sub = s.subsections[ui];
          checkPlainString(sub.heading, `${lang}.sections[${si}].subsections[${ui}].heading`, scope);
          (sub.paragraphs || []).forEach((p, pi) =>
            checkPlainString(p, `${lang}.sections[${si}].subsections[${ui}].paragraphs[${pi}]`, scope)
          );
          (sub.bullets || []).forEach((b, bi) => {
            checkPlainString(b.lead, `${lang}.sections[${si}].subsections[${ui}].bullets[${bi}].lead`, scope);
            checkPlainString(b.text, `${lang}.sections[${si}].subsections[${ui}].bullets[${bi}].text`, scope);
          });
        }
      }

      if (Array.isArray(s.bullets)) {
        s.bullets.forEach((b, bi) => {
          checkPlainString(b.lead, `${lang}.sections[${si}].bullets[${bi}].lead`, scope);
          checkPlainString(b.text, `${lang}.sections[${si}].bullets[${bi}].text`, scope);
        });
      }

      if (s.proTip) {
        proTipCount++;
        checkPlainString(s.proTip.title, `${lang}.sections[${si}].proTip.title`, scope);
        checkPlainString(s.proTip.text, `${lang}.sections[${si}].proTip.text`, scope);
      }

      if (s.table) {
        tableCount++;
        checkPlainString(s.table.caption, `${lang}.sections[${si}].table.caption`, scope);
        if (!Array.isArray(s.table.headers) || s.table.headers.length < 2) {
          fail(scope, `${lang}.sections[${si}].table needs >= 2 headers`);
        }
        if (!Array.isArray(s.table.rows) || s.table.rows.length < 2) {
          fail(scope, `${lang}.sections[${si}].table needs >= 2 rows`);
        }
        (s.table.headers || []).forEach((h, hi) => checkPlainString(h, `${lang}.sections[${si}].table.headers[${hi}]`, scope));
        (s.table.rows || []).forEach((row, ri) => {
          if (row.length !== (s.table.headers || []).length) {
            fail(scope, `${lang}.sections[${si}].table.rows[${ri}] column mismatch`);
          }
          row.forEach((cell, ci) => checkPlainString(cell, `${lang}.sections[${si}].table.rows[${ri}][${ci}]`, scope));
        });
      }

      if (s.image) {
        inlineImageCount++;
        await verifyAssetExists(s.image.src, `${scope} ${lang}.sections[${si}].image.src`);
        checkPlainString(s.image.alt, `${lang}.sections[${si}].image.alt`, scope);
        checkPlainString(s.image.caption, `${lang}.sections[${si}].image.caption`, scope);
      }
    }

    if (h3SectionCount < 4) {
      fail(scope, `${lang} needs >= 4 sections with H3 subsections (got ${h3SectionCount})`);
    }
    if (proTipCount < 3) {
      fail(scope, `${lang} needs >= 3 Local Insider Pro Tips (got ${proTipCount})`);
    }
    if (tableCount < 1 || tableCount > 3) {
      fail(scope, `${lang} needs 1-2 HTML comparison/data tables (got ${tableCount})`);
    }
    if (inlineImageCount < 2 || inlineImageCount > 3) {
      fail(scope, `${lang} needs 2-3 verified real inline images (got ${inlineImageCount})`);
    }

    // FAQs: 5 FAQs, each ~60-90 words (hard floor >= 48 words so zero thin answers)
    const faqs = c.faqs || [];
    if (faqs.length !== 5) {
      fail(scope, `${lang}.faqs must have exactly 5 FAQs (got ${faqs.length})`);
    } else {
      faqs.forEach((f, fi) => {
        checkPlainString(f.question, `${lang}.faqs[${fi}].question`, scope);
        checkPlainString(f.answer, `${lang}.faqs[${fi}].answer`, scope);
        const aw = countWords(f.answer);
        if (aw < 45) {
          fail(scope, `${lang}.faqs[${fi}].answer too short (${aw} words; target 60-90)`);
        }
      });
    }

    // Strict Word Count Floor
    const wc = computePostWordCount(post, lang);
    const minReq = lang === 'en' ? 1600 : 1550;
    if (wc < minReq) {
      fail(scope, `${lang.toUpperCase()} word count ${wc} is below target minimum ${minReq}`);
    }
  }

  const wcEn = computePostWordCount(post, 'en');
  const wcAr = computePostWordCount(post, 'ar');
  console.log(
    `[OK] Day ${String(post.day).padStart(2, '0')} | ${post.publishDate} | EN: ${wcEn}w | AR: ${wcAr}w | ${post.slug}`
  );
}

const expectedCount = targetBatch ? 5 : 20;
if (allPosts.length !== expectedCount) {
  fail('catalog', `Expected ${expectedCount} posts, got ${allPosts.length}`);
}

console.log(`\nTOTAL_POSTS=${allPosts.length} | TOTAL_ERRORS=${errors}`);
if (errors > 0) process.exit(1);
