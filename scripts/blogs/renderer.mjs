import { createArticleLinker, escapeHtml } from './internalLinker.mjs';
import {
  SITE_ORIGIN,
  OFFICIAL_EMAIL,
  OFFICIAL_PHONE,
  OFFICIAL_PHONE_TEL
} from './meta.mjs';

export function countWords(str) {
  if (!str) return 0;
  return String(str)
    .replace(/[^\p{L}\p{N}\s'-]/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function computePostWordCount(post, lang) {
  const c = post[lang];
  if (!c) return 0;
  let total = 0;
  total += countWords(post.title[lang]);
  total += countWords(c.excerpt);
  for (const t of c.takeaways || []) total += countWords(t);
  for (const sec of c.sections || []) {
    total += countWords(sec.heading);
    for (const p of sec.paragraphs || []) total += countWords(p);
    for (const sub of sec.subsections || []) {
      total += countWords(sub.heading);
      for (const p of sub.paragraphs || []) total += countWords(p);
      for (const b of sub.bullets || []) {
        total += countWords(b.lead) + countWords(b.text);
      }
    }
    for (const b of sec.bullets || []) {
      total += countWords(b.lead) + countWords(b.text);
    }
    if (sec.proTip) {
      total += countWords(sec.proTip.title) + countWords(sec.proTip.text);
    }
    if (sec.table) {
      total += countWords(sec.table.caption);
      for (const h of sec.table.headers || []) total += countWords(h);
      for (const row of sec.table.rows || []) {
        for (const cell of row) total += countWords(cell);
      }
    }
    if (sec.image) {
      total += countWords(sec.image.caption);
    }
  }
  for (const faq of c.faqs || []) {
    total += countWords(faq.question) + countWords(faq.answer);
  }
  return total;
}

function formatDate(isoDate, lang) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  }).format(dt);
}

export function buildBlogJsonPayload(post, wordCountEn, wordCountAr) {
  const readTimeEn = Math.max(7, Math.ceil(wordCountEn / 210));
  const readTimeAr = Math.max(7, Math.ceil(wordCountAr / 190));
  return {
    day: post.day,
    slug: post.slug,
    publishDate: post.publishDate,
    coverImage: post.coverImage,
    category: post.category,
    location: post.location,
    primaryKeyword: post.primaryKeyword,
    title: post.title,
    metaTitle: post.metaTitle,
    metaDescription: post.metaDescription,
    relatedSlugs: post.relatedSlugs,
    wordCount: { en: wordCountEn, ar: wordCountAr },
    readTimeMinutes: { en: readTimeEn, ar: readTimeAr },
    en: post.en,
    ar: post.ar
  };
}

export function renderBlogArticleBody(post, lang, allPublishedPosts) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';
  const c = post[lang];
  const wordCount = computePostWordCount(post, lang);
  const readMin = Math.max(7, Math.ceil(wordCount / (isAr ? 190 : 210)));
  const dateDisplay = formatDate(post.publishDate, lang);

  const publishedSlugsSet = new Set(allPublishedPosts.map((p) => p.slug));
  const linkParagraph = createArticleLinker(lang, post.slug, publishedSlugsSet);

  const labels = isAr
    ? {
        home: 'الرئيسية',
        journal: 'المدونة الفندقية',
        authorName: 'فريق الضيافة والكونسيرج — مجموعة فنادق جار البيت',
        authorRole: 'خبراء التشغيل الفندقي وخدمة الضيوف في مكة المكرمة والقنفذة (ISO 9001:2015)',
        publishedOn: 'تاريخ النشر',
        readTime: `${readMin} دقيقة قراءة`,
        wordLabel: `${wordCount.toLocaleString('en-US')} كلمة`,
        takeawaysTitle: 'الخلاصة السريعة وأهم النقاط',
        tocTitle: 'محتويات الدليل (انتقل مباشرة إلى القسم)',
        faqHeading: 'الأسئلة الشائعة',
        faqToc: 'الأسئلة الشائعة وإجاباتها',
        midCtaBadge: 'الحجز المباشر والتنسيق الفندقي',
        midCtaTitle: 'تخطط لإقامتك في مكة المكرمة أو القنفذة؟',
        midCtaText:
          'تواصل مباشرة مع فريق الحجوزات في مجموعة فنادق جار البيت لترتيب الغرف الواسعة أو الأجنحة العائلية أو حجوزات مجموعات العمرة والحج والشركات بدعم محلي متواصل.',
        midCtaPrimary: 'اطلب حجزاً مباشراً الآن',
        midCtaSecondary: 'استكشف فنادقنا',
        endCtaBadge: 'تواصل مباشر مع مجموعة فنادق جار البيت',
        endCtaTitle: 'احجز إقامتك أو شراكتك الفندقية بثقة',
        endCtaText:
          'فريقنا في مكة المكرمة والقنفذة جاهز لمساعدة العائلات والمعتمرين ومنظمي المجموعات وملاك الفنادق عبر قنواتنا الرسمية المباشرة.',
        endCtaPrimary: 'تواصل معنا مباشرة',
        endCtaCall: `اتصل بنا: ${OFFICIAL_PHONE}`,
        endCtaEmail: `راسلنا: ${OFFICIAL_EMAIL}`,
        siloTitle: 'تابع استكشاف أدلة وخدمات جار البيت',
        siloCoreHeading: 'صفحاتنا الرئيسية',
        siloRelatedHeading: 'مقالات وأدلة ذات صلة',
        coreLinks: [
          { href: '/ar/portfolio/', label: 'محفظتنا الفندقية (مكة والقنفذة)' },
          { href: '/ar/services/', label: 'خدمات إدارة الفنادق والعمرة والحج' },
          { href: '/ar/investment/', label: 'الاستثمار ونماذج التشغيل الخمسة' },
          { href: '/ar/subsidiaries/', label: 'شركاتنا ومنظومة الضيافة' },
          { href: '/ar/about-us/', label: 'من نحن ومسيرتنا منذ 2010' },
          { href: '/ar/contact-us/', label: 'الحجز المباشر والاستفسارات' }
        ]
      }
    : {
        home: 'Home',
        journal: 'Hospitality Journal',
        authorName: 'Jar Al Bait Concierge & Hospitality Editorial Team',
        authorRole: 'Makkah & Al Qunfudhah Hotel Operations Specialists (ISO 9001:2015)',
        publishedOn: 'Published',
        readTime: `${readMin} min read`,
        wordLabel: `${wordCount.toLocaleString('en-US')} words`,
        takeawaysTitle: 'Quick Answer & Key Takeaways',
        tocTitle: 'Table of Contents (Jump to Section)',
        faqHeading: 'Frequently Asked Questions',
        faqToc: 'Frequently Asked Questions',
        midCtaBadge: 'DIRECT RESERVATIONS & GROUP DESK',
        midCtaTitle: 'Planning Your Stay in Makkah or Al Qunfudhah?',
        midCtaText:
          'Connect directly with the Jar Al Bait Hotel Group reservations team for spacious guest rooms, multi-bed family suites, or coordinated Umrah, Hajj, and corporate group bookings.',
        midCtaPrimary: 'Request Direct Booking',
        midCtaSecondary: 'Explore Our Hotels',
        endCtaBadge: 'DIRECT HOSPITALITY CONCIERGE',
        endCtaTitle: 'Ready to Plan Your Stay or Hospitality Partnership?',
        endCtaText:
          'Speak directly with our verified reservations and operations specialists serving Al Aziziyah in Makkah and the Red Sea waterfront in Al Qunfudhah.',
        endCtaPrimary: 'Contact Reservations Team',
        endCtaCall: `Call ${OFFICIAL_PHONE}`,
        endCtaEmail: `Email ${OFFICIAL_EMAIL}`,
        siloTitle: 'Continue Exploring Jar Al Bait Guides & Services',
        siloCoreHeading: 'Explore Key Pages',
        siloRelatedHeading: 'Related Hospitality Guides',
        coreLinks: [
          { href: '/portfolio/', label: 'Our Hotel Portfolio (Makkah & Al Qunfudhah)' },
          { href: '/services/', label: 'Hotel Management, Umrah & Hajj Services' },
          { href: '/investment/', label: 'Investment & Five Operating Models' },
          { href: '/subsidiaries/', label: 'Sister Companies & Hospitality Ecosystem' },
          { href: '/about-us/', label: 'About Jar Al Bait Since 2010' },
          { href: '/contact-us/', label: 'Direct Reservations & Enquiries' }
        ]
      };

  const tocItems = (c.sections || [])
    .map(
      (sec, idx) =>
        `<li><a href="#section-${idx + 1}"><span class="jab-toc__num">${String(idx + 1).padStart(2, '0')}</span><span>${escapeHtml(sec.heading)}</span></a></li>`
    )
    .join('');

  const takeawaysHtml = (c.takeaways || [])
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');

  const sectionsHtml = (c.sections || [])
    .map((sec, idx) => {
      const paras = (sec.paragraphs || [])
        .map((p) => `<p>${linkParagraph(p)}</p>`)
        .join('\n');

      const subs = (sec.subsections || [])
        .map((sub) => {
          const subParas = (sub.paragraphs || []).map((p) => `<p>${linkParagraph(p)}</p>`).join('\n');
          const subBullets =
            sub.bullets && sub.bullets.length
              ? `<ul class="jab-np-list">${sub.bullets
                  .map(
                    (b) =>
                      `<li><strong>${escapeHtml(b.lead)}:</strong> ${linkParagraph(b.text)}</li>`
                  )
                  .join('')}</ul>`
              : '';
          return `<div class="jab-np-subsection"><h3>${escapeHtml(sub.heading)}</h3>${subParas}${subBullets}</div>`;
        })
        .join('\n');

      const bullets =
        sec.bullets && sec.bullets.length
          ? `<ul class="jab-np-list">${sec.bullets
              .map(
                (b) =>
                  `<li><strong>${escapeHtml(b.lead)}:</strong> ${linkParagraph(b.text)}</li>`
              )
              .join('')}</ul>`
          : '';

      const proTip = sec.proTip
        ? `<aside class="jab-np-protip" role="note"><div class="jab-np-protip__eyebrow">${isAr ? 'نصيحة خبير محلي' : 'LOCAL INSIDER PRO TIP'}</div><p class="jab-np-protip__title"><strong>${escapeHtml(sec.proTip.title)}</strong></p><p class="jab-np-protip__body">${linkParagraph(sec.proTip.text)}</p></aside>`
        : '';

      const table = sec.table
        ? `<div class="jab-np-table-wrap"><table class="jab-np-table"><caption>${escapeHtml(sec.table.caption)}</caption><thead><tr>${(sec.table.headers || [])
            .map((h) => `<th scope="col">${escapeHtml(h)}</th>`)
            .join('')}</tr></thead><tbody>${(sec.table.rows || [])
            .map(
              (row) =>
                `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`
            )
            .join('')}</tbody></table></div>`
        : '';

      const figure = sec.image
        ? `<figure class="jab-blog-figure"><img src="${escapeHtml(sec.image.src)}" alt="${escapeHtml(sec.image.alt)}" loading="lazy" decoding="async" class="cmp-image__image"><figcaption class="jab-blog-figure__caption">${escapeHtml(sec.image.caption)}</figcaption></figure>`
        : '';

      const midCta =
        idx === 3
          ? `<section class="jab-blog-inline-cta" aria-label="${escapeHtml(labels.midCtaBadge)}"><div class="jab-blog-inline-cta__badge"><p>${escapeHtml(labels.midCtaBadge)}</p></div><h3 class="jab-blog-inline-cta__title">${escapeHtml(labels.midCtaTitle)}</h3><p class="jab-blog-inline-cta__text">${escapeHtml(labels.midCtaText)}</p><div class="jab-blog-inline-cta__actions"><a href="${prefix}/contact-us/" class="cmp-button jab-blog-inline-cta__btn-primary"><span class="cmp-button__text">${escapeHtml(labels.midCtaPrimary)}</span></a><a href="${prefix}/portfolio/" class="cmp-button jab-blog-inline-cta__btn-secondary"><span class="cmp-button__text">${escapeHtml(labels.midCtaSecondary)}</span></a></div></section>`
          : '';

      return `<section id="section-${idx + 1}" class="jab-np-section"><h2>${escapeHtml(sec.heading)}</h2>${paras}${subs}${bullets}${table}${figure}${proTip}</section>${midCta}`;
    })
    .join('\n');

  const faqsHtml = (c.faqs || [])
    .map(
      (faq, idx) =>
        `<details class="jab-faq-item"${idx === 0 ? ' open' : ''}><summary class="jab-faq-item__q"><span>${escapeHtml(faq.question)}</span><span class="jab-faq-item__icon" aria-hidden="true">+</span></summary><div class="jab-faq-item__a"><p>${escapeHtml(faq.answer)}</p></div></details>`
    )
    .join('\n');

  // Related live sibling posts (strictly published only)
  const preferred = (post.relatedSlugs || [])
    .map((s) => allPublishedPosts.find((p) => p.slug === s))
    .filter(Boolean);
  const fallbackOthers = allPublishedPosts.filter(
    (p) => p.slug !== post.slug && !preferred.some((x) => x.slug === p.slug)
  );
  const relatedPosts = [...preferred, ...fallbackOthers].slice(0, 3);

  const relatedHtml = relatedPosts.length
    ? `<div class="jab-silo__col"><h3>${escapeHtml(labels.siloRelatedHeading)}</h3><ul class="jab-silo__list">${relatedPosts
        .map(
          (rp) =>
            `<li><a href="${prefix}/blog/${rp.slug}/">${escapeHtml(rp.title[lang])}</a></li>`
        )
        .join('')}</ul></div>`
    : '';

  const coreSiloHtml = `<div class="jab-silo__col"><h3>${escapeHtml(labels.siloCoreHeading)}</h3><ul class="jab-silo__list">${labels.coreLinks
    .map((lk) => `<li><a href="${lk.href}">${escapeHtml(lk.label)}</a></li>`)
    .join('')}</ul></div>`;

  return `
<div class="root container responsivegrid">
  <div class="cmp-container">
    <div class="aem-Grid aem-Grid--12 aem-Grid--default--12">
      <div class="experiencefragment aem-GridColumn aem-GridColumn--default--12 mod--sticky">
        <div class="cmp-experiencefragment cmp-experiencefragment--header">
          <div class="cmp-container"><!--HEADER--></div>
        </div>
      </div>

      <main class="jab-np-article-page aem-GridColumn aem-GridColumn--default--12">
        <header class="jab-np-hero">
          <div class="jab-np-hero__inner">
            <nav class="jab-np-breadcrumb" aria-label="${isAr ? 'مسار التنقل' : 'Breadcrumb'}">
              <a href="${prefix || '/'}">${escapeHtml(labels.home)}</a>
              <span aria-hidden="true">/</span>
              <a href="${prefix}/blog/">${escapeHtml(labels.journal)}</a>
              <span aria-hidden="true">/</span>
              <span>${escapeHtml(post.category[lang])}</span>
            </nav>

            <div class="jab-np-hero__badges">
              <span class="jab-np-badge jab-np-badge--gold">${escapeHtml(post.category[lang])}</span>
              <span class="jab-np-badge jab-np-badge--navy">${escapeHtml(post.location[lang])}</span>
            </div>

            <h1 class="jab-np-hero__title">${escapeHtml(post.title[lang])}</h1>
            <p class="jab-np-hero__excerpt">${escapeHtml(c.excerpt)}</p>

            <div class="jab-np-trustbar">
              <div class="jab-np-trustbar__author">
                <img src="/assets/jab-logo-emblem.png" alt="${isAr ? 'مجموعة فنادق جار البيت' : 'Jar Al Bait Hotel Group'}" width="44" height="44" class="jab-np-trustbar__avatar">
                <div>
                  <div class="jab-np-trustbar__name">${escapeHtml(labels.authorName)}</div>
                  <div class="jab-np-trustbar__role">${escapeHtml(labels.authorRole)}</div>
                </div>
              </div>
              <div class="jab-np-trustbar__meta">
                <span>${escapeHtml(labels.publishedOn)}: <time datetime="${escapeHtml(post.publishDate)}">${escapeHtml(dateDisplay)}</time></span>
                <span aria-hidden="true">•</span>
                <span>${escapeHtml(labels.readTime)}</span>
                <span aria-hidden="true">•</span>
                <span>${escapeHtml(labels.wordLabel)}</span>
              </div>
            </div>
          </div>
        </header>

        <article class="jab-np-container">
          <figure class="jab-np-cover">
            <img src="${escapeHtml(post.coverImage)}" alt="${escapeHtml(post.title[lang])}" fetchpriority="high" decoding="async" class="jab-np-cover__img">
          </figure>

          <section class="jab-np-takeaways" aria-labelledby="takeaways-heading">
            <h2 id="takeaways-heading" class="jab-np-takeaways__title">${escapeHtml(labels.takeawaysTitle)}</h2>
            <ul class="jab-np-takeaways__list">${takeawaysHtml}</ul>
          </section>

          <nav class="jab-np-toc" aria-labelledby="toc-heading">
            <h2 id="toc-heading" class="jab-np-toc__title">${escapeHtml(labels.tocTitle)}</h2>
            <ol class="jab-np-toc__list">
              ${tocItems}
              <li><a href="#faq-section"><span class="jab-toc__num">${String((c.sections || []).length + 1).padStart(2, '0')}</span><span>${escapeHtml(labels.faqToc)}</span></a></li>
            </ol>
          </nav>

          <div class="jab-np-body">
            ${sectionsHtml}
          </div>

          <section id="faq-section" class="jab-np-faq" aria-labelledby="article-faq-title">
            <h2 id="article-faq-title" class="jab-np-faq__title">${escapeHtml(labels.faqHeading)}</h2>
            <div class="jab-faq-list">${faqsHtml}</div>
          </section>

          <section class="jab-blog-inline-cta jab-np-end-cta">
            <div class="jab-blog-inline-cta__badge"><p>${escapeHtml(labels.endCtaBadge)}</p></div>
            <h2 class="jab-blog-inline-cta__title">${escapeHtml(labels.endCtaTitle)}</h2>
            <p class="jab-blog-inline-cta__text">${escapeHtml(labels.endCtaText)}</p>
            <div class="jab-blog-inline-cta__actions">
              <a href="${prefix}/contact-us/" class="cmp-button jab-blog-inline-cta__btn-primary"><span class="cmp-button__text">${escapeHtml(labels.endCtaPrimary)}</span></a>
              <a href="${OFFICIAL_PHONE_TEL}" dir="ltr" class="cmp-button jab-blog-inline-cta__btn-secondary"><span class="cmp-button__text">${escapeHtml(labels.endCtaCall)}</span></a>
              <a href="mailto:${OFFICIAL_EMAIL}" dir="ltr" class="cmp-button jab-blog-inline-cta__btn-secondary"><span class="cmp-button__text">${escapeHtml(labels.endCtaEmail)}</span></a>
            </div>
          </section>

          <aside class="jab-np-silo" aria-labelledby="silo-heading">
            <h2 id="silo-heading" class="jab-np-silo__title">${escapeHtml(labels.siloTitle)}</h2>
            <div class="jab-silo__grid">
              ${coreSiloHtml}
              ${relatedHtml}
            </div>
          </aside>
        </article>
      </main>

      <div class="experiencefragment aem-GridColumn aem-GridColumn--default--12">
        <div class="cmp-experiencefragment cmp-experiencefragment--footer">
          <div class="cmp-container"><!--FOOTER--></div>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

export function buildArticleJsonLd(post, lang, wordCount) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';
  const url = `${SITE_ORIGIN}${prefix}/blog/${post.slug}/`;
  const c = post[lang];
  const inlineImgs = (c.sections || [])
    .filter((s) => s.image && s.image.src)
    .map((s) => `${SITE_ORIGIN}${s.image.src}`);

  const blogPosting = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: post.title[lang],
    description: post.metaDescription[lang],
    image: [`${SITE_ORIGIN}${post.coverImage}`, ...inlineImgs],
    datePublished: `${post.publishDate}T09:00:00+03:00`,
    dateModified: `${post.publishDate}T09:00:00+03:00`,
    inLanguage: isAr ? 'ar-SA' : 'en',
    articleSection: post.category[lang],
    keywords: post.primaryKeyword[lang],
    wordCount,
    author: {
      '@type': 'Organization',
      name: isAr
        ? 'مجموعة جار البيت لإدارة وتشغيل الفنادق'
        : 'Jar Al Bait Hotel Management & Operations Group',
      url: SITE_ORIGIN
    },
    publisher: {
      '@type': 'Organization',
      name: isAr
        ? 'مجموعة فنادق جار البيت'
        : 'Jar Al Bait Hotel Group',
      url: SITE_ORIGIN,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_ORIGIN}/assets/jab-logo-full.png`
      }
    }
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: isAr ? 'الرئيسية' : 'Home',
        item: `${SITE_ORIGIN}${isAr ? '/ar/' : '/'}`
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: isAr ? 'المدونة الفندقية' : 'Hospitality Journal',
        item: `${SITE_ORIGIN}${prefix}/blog/`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title[lang],
        item: url
      }
    ]
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (c.faqs || []).map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer
      }
    }))
  };

  return [blogPosting, breadcrumb, faqPage]
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join('');
}

export function renderBlogHubBody(publishedPosts, totalScheduled, lang) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';

  const labels = isAr
    ? {
        eyebrow: 'مدونة مجموعة فنادق جار البيت',
        title: 'دليل الضيافة والسكن في مكة المكرمة والقنفذة',
        subtitle:
          'أدلة متعمقة وتجارب ميدانية حول فنادق حي العزيزية بمكة المكرمة، وإقامة العمرة والحج، وفنادق الواجهة البحرية بالقنفذة، وإدارة واستثمار الفنادق وفق رؤية السعودية 2030.',
        readGuide: 'اقرأ الدليل الكامل',
        exploreTitle: 'اكتشف فنادق وخدمات مجموعة جار البيت',
        exploreDesc: 'تصفح محفظتنا الفندقية وخدمات التشغيل الفندقي ونماذج الشراكة والاستثمار في المملكة.',
        cards: [
          { label: 'الفنادق', title: 'محفظتنا الفندقية', desc: 'فندق جار البيت بمكة، وفندق أوز بارك وفندق الجوهرة بالقنفذة.', href: '/ar/portfolio/' },
          { label: 'الخدمات', title: 'خدمات الضيافة المتكاملة', desc: 'إدارة وتشغيل الفنادق، العمرة والحج، الإعاشة، والنقل.', href: '/ar/services/' },
          { label: 'الاستثمار', title: 'الشراكات ونماذج التشغيل', desc: 'خمسة نماذج مرنة لتشغيل وتأجير الفنادق في المملكة.', href: '/ar/investment/' },
          { label: 'الحجز المباشر', title: 'تواصل معنا مباشرة', desc: 'حجز الغرف العائلية، المجموعات، واستفسارات الشراكة.', href: '/ar/contact-us/' }
        ]
      }
    : {
        eyebrow: 'JAR AL BAIT HOSPITALITY JOURNAL',
        title: 'Makkah & Al Qunfudhah Hotel Guides & Hospitality Insights',
        subtitle:
          'In-depth local guides on staying in Al Aziziyah Makkah, family suites, Umrah and Hajj planning, Red Sea waterfront stays in Al Qunfudhah, and ISO 9001:2015 Saudi hotel management.',
        readGuide: 'Read Full Guide',
        exploreTitle: 'Explore Jar Al Bait Across Saudi Arabia',
        exploreDesc: 'Discover our hotels in Makkah and Al Qunfudhah, integrated hospitality services, and flexible investment partnerships.',
        cards: [
          { label: 'HOTELS', title: 'Our Portfolio', desc: 'Jar Al Bait Hotel in Makkah, Oz Park Hotel & Al Jawhara Hotel in Al Qunfudhah.', href: '/portfolio/' },
          { label: 'SERVICES', title: 'Hospitality Services', desc: 'Hotel management, Umrah & Hajj coordination, catering, and transport.', href: '/services/' },
          { label: 'INVESTMENT', title: 'Operating Models', desc: 'Five flexible hotel management, leasing, and seasonal investment structures.', href: '/investment/' },
          { label: 'RESERVATIONS', title: 'Direct Enquiries', desc: 'Book family rooms, pilgrim room blocks, or B2B partnerships directly.', href: '/contact-us/' }
        ]
      };

  const filterGroups = isAr
    ? [
        { key: 'all', label: `جميع الأدلة (${publishedPosts.length})` },
        { key: 'makkah', label: 'فنادق مكة والعزيزية' },
        { key: 'pilgrims', label: 'العمرة والحج والخدمات' },
        { key: 'qunfudhah', label: 'القنفذة والبحر الأحمر' },
        { key: 'operations', label: 'إدارة الفنادق والاستثمار' }
      ]
    : [
        { key: 'all', label: `All Guides (${publishedPosts.length})` },
        { key: 'makkah', label: 'Makkah & Al Aziziyah' },
        { key: 'pilgrims', label: 'Umrah, Hajj & Services' },
        { key: 'qunfudhah', label: 'Al Qunfudhah & Red Sea' },
        { key: 'operations', label: 'Hotel Management & Investment' }
      ];

  const getGroupKey = (day) => {
    if ([1, 2, 3, 6, 15].includes(day)) return 'makkah';
    if ([4, 5, 7, 8, 9, 10].includes(day)) return 'pilgrims';
    if ([11, 12, 13, 14].includes(day)) return 'qunfudhah';
    return 'operations';
  };

  const sorted = [...publishedPosts].sort((a, b) => b.publishDate.localeCompare(a.publishDate) || a.day - b.day);
  const filtersHtml = `<div class="jab-blog-filters" role="tablist" aria-label="${isAr ? 'تصفية المقالات حسب التصنيف' : 'Filter guides by topic'}">${filterGroups
    .map(
      (g, i) =>
        `<button type="button" class="jab-blog-filter-btn${i === 0 ? ' is-active' : ''}" data-blog-filter="${g.key}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}">${escapeHtml(g.label)}</button>`
    )
    .join('')}</div>`;

  const cardsHtml = sorted
    .map((p, idx) => {
      const wc = computePostWordCount(p, lang);
      const readMin = Math.max(7, Math.ceil(wc / (isAr ? 190 : 210)));
      const dateStr = formatDate(p.publishDate, lang);
      const grp = getGroupKey(p.day);
      return `
      <article class="jab-blog-card" data-blog-index="${idx}" data-blog-group="${grp}">
        <div class="jab-blog-card__inner">
          <a href="${prefix}/blog/${p.slug}/" class="jab-blog-card__media">
            <img src="${escapeHtml(p.coverImage)}" alt="${escapeHtml(p.title[lang])}" loading="${idx < 2 ? 'eager' : 'lazy'}" decoding="async" class="jab-blog-card__img">
            <div class="jab-blog-card__media-overlay">
              <span class="jab-blog-card__category">${escapeHtml(p.category[lang])}</span>
              <span class="jab-blog-card__readtime">${isAr ? `${readMin} دقيقة قراءة` : `${readMin} min read`}</span>
            </div>
          </a>
          <div class="jab-blog-card__body">
            <div class="jab-blog-card__meta">
              <time class="jab-blog-card__date" datetime="${escapeHtml(p.publishDate)}">${escapeHtml(dateStr)}</time>
              <span aria-hidden="true">•</span>
              <span>${escapeHtml(p.location[lang])}</span>
            </div>
            <h2 class="jab-blog-card__title"><a href="${prefix}/blog/${p.slug}/">${escapeHtml(p.title[lang])}</a></h2>
            <p class="jab-blog-card__excerpt">${escapeHtml(p[lang].excerpt)}</p>
            <div class="jab-blog-card__footer">
              <a href="${prefix}/blog/${p.slug}/" class="jab-blog-card__cta">
                <span>${escapeHtml(labels.readGuide)}</span>
                <span class="jab-blog-card__cta-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join('\n');

  const exploreCardsHtml = labels.cards
    .map(
      (c) =>
        `<a href="${c.href}" class="jab-blog-explore-card"><span class="jab-blog-explore-card__label">${escapeHtml(c.label)}</span><strong class="jab-blog-explore-card__title">${escapeHtml(c.title)}</strong><span class="jab-blog-explore-card__desc">${escapeHtml(c.desc)}</span></a>`
    )
    .join('\n');

  return `
<div class="root container responsivegrid">
  <div class="cmp-container">
    <div class="aem-Grid aem-Grid--12 aem-Grid--default--12">
      <div class="experiencefragment aem-GridColumn aem-GridColumn--default--12 mod--sticky">
        <div class="cmp-experiencefragment cmp-experiencefragment--header">
          <div class="cmp-container"><!--HEADER--></div>
        </div>
      </div>

      <main class="aem-GridColumn aem-GridColumn--default--12">
        <section class="jab-np-hub-hero">
          <div class="jab-np-hub-hero__inner">
            <p class="jab-np-hub-hero__eyebrow">${escapeHtml(labels.eyebrow)}</p>
            <h1 class="jab-np-hub-hero__title">${escapeHtml(labels.title)}</h1>
            <p class="jab-np-hub-hero__subtitle">${escapeHtml(labels.subtitle)}</p>
          </div>
        </section>

        <section class="jab-blog-hub">
          <div class="jab-blog-hub__container">
            ${filtersHtml}
            <div class="jab-blog-grid jab-blog-grid--live" data-published-count="${sorted.length}" data-scheduled-total="${totalScheduled}">
              ${cardsHtml}
            </div>
          </div>
        </section>

        <section class="jab-np-hub-explore">
          <div class="jab-np-hub-explore__inner">
            <h2>${escapeHtml(labels.exploreTitle)}</h2>
            <p>${escapeHtml(labels.exploreDesc)}</p>
            <div class="jab-blog-explore-links">${exploreCardsHtml}</div>
          </div>
        </section>
      </main>

      <div class="experiencefragment aem-GridColumn aem-GridColumn--default--12">
        <div class="cmp-experiencefragment cmp-experiencefragment--footer">
          <div class="cmp-container"><!--FOOTER--></div>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

export function buildBlogHubJsonLd(publishedPosts, lang) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';
  const url = `${SITE_ORIGIN}${prefix}/blog/`;
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: isAr
      ? 'المدونة الفندقية | مجموعة فنادق جار البيت'
      : 'Jar Al Bait Hospitality Journal',
    url,
    inLanguage: isAr ? 'ar-SA' : 'en',
    publisher: {
      '@type': 'Organization',
      name: isAr ? 'مجموعة فنادق جار البيت' : 'Jar Al Bait Hotel Group',
      url: SITE_ORIGIN
    },
    blogPost: publishedPosts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title[lang],
      url: `${SITE_ORIGIN}${prefix}/blog/${p.slug}/`,
      datePublished: `${p.publishDate}T09:00:00+03:00`,
      image: `${SITE_ORIGIN}${p.coverImage}`
    }))
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE_ORIGIN}${isAr ? '/ar/' : '/'}` },
      { '@type': 'ListItem', position: 2, name: isAr ? 'المدونة الفندقية' : 'Hospitality Journal', item: url }
    ]
  };
  return [blogSchema, breadcrumb]
    .map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`)
    .join('');
}

export const HOMEPAGE_FAQS = {
  en: [
    {
      question: 'Where is Jar Al Bait Hotel located in Makkah Al Mukarramah?',
      answer:
        'Jar Al Bait Hotel is located in Al Aziziyah, Makkah Al Mukarramah, one of the Holy Capital’s most established hospitality districts. Its location provides straightforward road connectivity toward Al Masjid Al Haram as well as convenient proximity to Mina, the Jamarat corridor, and surrounding shopping and dining services for families, pilgrims, and organized travel groups.'
    },
    {
      question: 'What room types and suites are available at Jar Al Bait Hotel?',
      answer:
        'Jar Al Bait Hotel offers flexible room configurations designed for Saudi families, individual Umrah travellers, and organized pilgrim delegations—including standard twin rooms, triple rooms, spacious guest rooms, multi-bed family suites, and coordinated group room blocks backed by 24-hour front-desk reception and professional housekeeping.'
    },
    {
      question: 'Which hotels are owned and operated by Jar Al Bait Hotel Group in Saudi Arabia?',
      answer:
        'Jar Al Bait Hotel Management & Operations Group operates three owned hospitality properties across Makkah Province: flagship Jar Al Bait Hotel in Al Aziziyah, Makkah (acquired in 2016), Al Jawhara Hotel in Al Qunfudhah (launched in 2023), and Oz Park Hotel on the Al Qunfudhah Red Sea waterfront (launched in 2026).'
    },
    {
      question: 'How can families, travel agencies, or Umrah groups book directly with Jar Al Bait?',
      answer:
        'Guests, Saudi families, corporate planners, and Umrah or Hajj tour operators can request direct reservations through our official Contact Us page, by calling +966 50 807 0616, or by emailing info@jaralbait.com. Direct booking enables coordinated room layouts, adjoining family rooms, group dining, and airport or local transport planning.'
    },
    {
      question: 'Does Jar Al Bait Hotel Group provide integrated Hajj, Umrah, catering, and transport services?',
      answer:
        'Yes. Beyond individual hotel stays, Jar Al Bait Hotel Group delivers eleven integrated hospitality services including Hajj and Umrah hospitality coordination, multi-nationality catering and food services, airport and local transportation logistics, dedicated ladies’ services, central reservations, and full hotel management backed by ISO 9001:2015 quality certification.'
    },
    {
      question: 'How can hotel owners and investors partner with Jar Al Bait Hotel Management & Operations Group?',
      answer:
        'Hotel owners and real estate developers can partner with Jar Al Bait through five flexible operating models: Full Management & Operations, Lease & Supervision, Lease & Marketing, Annual Investment, and Seasonal Investment for Ramadan and Hajj. Our documented historical track record spans 22 hotel properties, 14,480 managed rooms, and 65,537 beds.'
    }
  ],
  ar: [
    {
      question: 'أين يقع فندق جار البيت في مكة المكرمة؟',
      answer:
        'يقع فندق جار البيت في حي العزيزية بمكة المكرمة، وهو أحد أبرز الأحياء الفندقية المنظمة في العاصمة المقدسة. يتميز الموقع بسهولة الوصول عبر شبكة الطرق الرئيسية والأنفاق نحو المسجد الحرام، إلى جانب قربه الاستراتيجي من مشعر منى والجمرات وتكامل الخدمات والأسواق والمطاعم المحيطة لخدمة العائلات والمعتمرين والمجموعات.'
    },
    {
      question: 'ما أنواع الغرف والأجنحة المتوفرة في فندق جار البيت بالعزيزية؟',
      answer:
        'يوفر فندق جار البيت خيارات إقامة مرنة تناسب العائلات السعودية والمعتمرين والوفود، وتشمل الغرف الثنائية والثلاثية والغرف الفندقية الواسعة والأجنحة العائلية متعددة الأسرّة، إضافة إلى تخصيص غرف للمجموعات وحملات العمرة والحج مع خدمة استقبال على مدار الساعة وإشراف فندقي احترافي.'
    },
    {
      question: 'ما هي الفنادق التابعة لمجموعة فنادق جار البيت في المملكة العربية السعودية؟',
      answer:
        'تدير وتشغّل مجموعة فنادق جار البيت ثلاثة فنادق تابعة للمجموعة في منطقة مكة المكرمة، وهي: فندق جار البيت في حي العزيزية بمكة المكرمة (منذ عام 2016)، وفندق الجوهرة في محافظة القنفذة (منذ عام 2023)، وفندق أوز بارك على الواجهة البحرية بمحافظة القنفذة على البحر الأحمر (منذ عام 2026).'
    },
    {
      question: 'كيف يمكن للعائلات أو شركات العمرة والسياحة الحجز المباشر مع جار البيت؟',
      answer:
        'يمكن للضيوف والعائلات والشركات ووكالات العمرة والحج طلب الحجز المباشر عبر صفحة تواصل معنا الرسمية، أو بالاتصال مباشرة على الرقم 0616 807 50 966+، أو عبر البريد الإلكتروني الرسمي info@jaralbait.com، وذلك لتنسيق الغرف المتجاورة وترتيبات الإعاشة والمواصلات للمجموعات.'
    },
    {
      question: 'هل تقدم مجموعة جار البيت خدمات متكاملة للحج والعمرة والإعاشة والنقل؟',
      answer:
        'نعم، تقدم مجموعة جار البيت إحدى عشرة خدمة ضيافة متكاملة تشمل إدارة وتشغيل الفنادق، وتنسيق ضيافة الحج والعمرة، وخدمات الإعاشة والتموين لمختلف الجنسيات، وتنظيم النقل والمواصلات من وإلى المطارات، وخدمات الضيافة المخصصة للسيدات، والحجوزات المركزية وفق معايير شهادة الجودة ISO 9001:2015.'
    },
    {
      question: 'كيف يمكن لملاك الفنادق والمستثمرين الشراكة مع مجموعة جار البيت لإدارة وتشغيل الفنادق؟',
      answer:
        'نوفر لملاك الفنادق والمستثمرين خمسة نماذج تشغيل وشراكة مرنة: الإدارة والتشغيل الكامل، والتأجير والإشراف التشغيلي، والتأجير والتسويق، والاستثمار السنوي، والاستثمار الموسمي لرمضان والحج، وذلك استناداً إلى سجل تشغيلي تاريخي يضم 22 منشأة فندقية و14,480 غرفة و65,537 سريراً.'
    }
  ]
};

export function renderHomepageJournalAndFaq(publishedPosts, lang) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';
  const faqs = HOMEPAGE_FAQS[lang];
  const latest = [...publishedPosts].sort((a, b) => b.publishDate.localeCompare(a.publishDate) || a.day - b.day).slice(0, 3);

  const journalCards = latest
    .map((p) => {
      const wc = computePostWordCount(p, lang);
      const readMin = Math.max(7, Math.ceil(wc / (isAr ? 190 : 210)));
      const dateStr = formatDate(p.publishDate, lang);
      return `
      <article class="jab-home-journal__card">
        <a href="${prefix}/blog/${p.slug}/" class="jab-home-journal__media">
          <img src="${escapeHtml(p.coverImage)}" alt="${escapeHtml(p.title[lang])}" loading="lazy" decoding="async">
          <span class="jab-home-journal__cat">${escapeHtml(p.category[lang])}</span>
        </a>
        <div class="jab-home-journal__body">
          <div class="jab-home-journal__meta">
            <time datetime="${escapeHtml(p.publishDate)}">${escapeHtml(dateStr)}</time>
            <span>•</span>
            <span>${isAr ? `${readMin} دقيقة قراءة` : `${readMin} min read`}</span>
          </div>
          <h3 class="jab-home-journal__title"><a href="${prefix}/blog/${p.slug}/">${escapeHtml(p.title[lang])}</a></h3>
          <p class="jab-home-journal__excerpt">${escapeHtml(p[lang].excerpt)}</p>
          <a href="${prefix}/blog/${p.slug}/" class="jab-home-journal__link">${isAr ? 'اقرأ الدليل الكامل ←' : 'Read Full Guide →'}</a>
        </div>
      </article>`;
    })
    .join('\n');

  const faqItems = faqs
    .map(
      (f, i) =>
        `<details class="jab-faq-item"${i === 0 ? ' open' : ''}><summary class="jab-faq-item__q"><span>${escapeHtml(f.question)}</span><span class="jab-faq-item__icon" aria-hidden="true">+</span></summary><div class="jab-faq-item__a"><p>${escapeHtml(f.answer)}</p></div></details>`
    )
    .join('\n');

  return `
<section class="jab-home-journal" aria-labelledby="jab-home-journal-heading">
  <div class="jab-home-journal__inner">
    <div class="jab-home-journal__header">
      <p class="jab-home-journal__eyebrow">${isAr ? 'المدونة الفندقية وأدلة السفر' : 'HOSPITALITY JOURNAL & LOCAL GUIDES'}</p>
      <h2 id="jab-home-journal-heading">${isAr ? 'أدلة متعمقة للإقامة في مكة والقنفذة' : 'In-Depth Guides for Makkah & Al Qunfudhah Stays'}</h2>
      <p class="jab-home-journal__intro">${isAr ? 'اكتشف أحدث الأدلة المحلية حول فندق جار البيت بالعزيزية، وخدمات العمرة والحج، وفنادق الواجهة البحرية بالقنفذة، ونماذج الاستثمار الفندقي.' : 'Explore practical local guides covering Jar Al Bait Hotel in Al Aziziyah, Umrah and Hajj planning, Al Qunfudhah Red Sea stays, and Saudi hotel operations.'}</p>
    </div>
    <div class="jab-home-journal__grid">${journalCards}</div>
    <div class="jab-home-journal__actions">
      <a href="${prefix}/blog/" class="cmp-button jab-blog-inline-cta__btn-primary"><span class="cmp-button__text">${isAr ? 'تصفح جميع المقالات والأدلة' : 'Explore All Journal Guides'}</span></a>
    </div>
  </div>
</section>
<section class="jab-home-faq" id="faq" aria-labelledby="jab-home-faq-heading">
  <div class="jab-home-faq__inner">
    <div class="jab-home-faq__header">
      <p class="jab-home-journal__eyebrow">${isAr ? 'الأسئلة الشائعة' : 'FREQUENTLY ASKED QUESTIONS'}</p>
      <h2 id="jab-home-faq-heading">${isAr ? 'كل ما تحتاج معرفته عن فنادق جار البيت' : 'Everything to Know About Staying & Partnering With Jar Al Bait'}</h2>
    </div>
    <div class="jab-faq-list">${faqItems}</div>
  </div>
</section>`;
}

export function buildCorePageJsonLd(enRoute, cleanEnRoute, arRoute, pageTitle, pageDesc, lang) {
  const isAr = lang === 'ar';
  const currentUrl = `${SITE_ORIGIN}${isAr ? arRoute : cleanEnRoute}`;
  const schemas = [];

  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: isAr
      ? 'مجموعة جار البيت لإدارة وتشغيل الفنادق'
      : 'Jar Al Bait Hotel Management & Operations Group',
    alternateName: isAr ? 'مجموعة فنادق جار البيت' : 'Jar Al Bait Hotel Group',
    url: SITE_ORIGIN,
    logo: `${SITE_ORIGIN}/assets/jab-logo-full.png`,
    email: OFFICIAL_EMAIL,
    telephone: OFFICIAL_PHONE,
    foundingDate: '2010',
    areaServed: ['Makkah Al Mukarramah', 'Al Qunfudhah', 'Jeddah', 'Riyadh', 'Yanbu', 'Saudi Arabia'],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: OFFICIAL_PHONE,
      email: OFFICIAL_EMAIL,
      contactType: 'reservations',
      availableLanguage: ['English', 'Arabic']
    }
  };

  if (enRoute === '/en/' || enRoute === '/en/portfolio/') {
    const hotel = {
      '@context': 'https://schema.org',
      '@type': 'Hotel',
      name: isAr ? 'فندق جار البيت' : 'Jar Al Bait Hotel',
      description: isAr
        ? 'فندق جار البيت في حي العزيزية بمكة المكرمة يوفر غرفاً واسعة وأجنحة عائلية وخدمات متكاملة للمعتمرين والحجاج والعائلات بإدارة مجموعة فنادق جار البيت.'
        : 'Flagship Jar Al Bait Hotel in Al Aziziyah, Makkah Al Mukarramah offering spacious rooms, family suites, and integrated hospitality for pilgrims, families, and groups.',
      url: `${SITE_ORIGIN}${isAr ? '/ar/portfolio/' : '/portfolio/'}`,
      image: [
        `${SITE_ORIGIN}/assets/jab-hotel-jar-al-bait.webp`,
        `${SITE_ORIGIN}/assets/jar-al-bait-hero-poster-v2.jpg`
      ],
      telephone: OFFICIAL_PHONE,
      email: OFFICIAL_EMAIL,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Al Aziziyah, Makkah Al Mukarramah',
        addressRegion: 'Makkah Province',
        addressCountry: 'SA'
      },
      award: ['Booking.com Recognition of Excellence', 'ISO 9001:2015 Quality Management'],
      parentOrganization: {
        '@type': 'Organization',
        name: 'Jar Al Bait Hotel Management & Operations Group',
        url: SITE_ORIGIN
      },
      containsPlace: [
        {
          '@type': 'HotelRoom',
          name: isAr ? 'غرفة قياسية بسريرين (توين)' : 'Standard Twin Room',
          description: isAr
            ? 'غرفة فندقية مريحة بسريرين مفردين مناسبة للأفراد والمعتمرين والزوار في حي العزيزية بمكة المكرمة.'
            : 'Comfortable twin-bedded guest room ideal for pilgrims, solo companions, and business travellers in Al Aziziyah, Makkah.'
        },
        {
          '@type': 'HotelRoom',
          name: isAr ? 'غرفة ثلاثية واسعة' : 'Spacious Triple Room',
          description: isAr
            ? 'غرفة ثلاثية رحبة مصممة للعائلات الصغيرة والمجموعات الباحثة عن راحة وهدوء بين الصلوات.'
            : 'Generously proportioned triple guest room tailored for small families and Umrah companions seeking peaceful rest between prayers.'
        },
        {
          '@type': 'Suite',
          name: isAr ? 'جناح عائلي متعدد الأسرّة' : 'Multi-Bed Family Suite',
          description: isAr
            ? 'جناح عائلي واسع يوفر الخصوصية والراحة للعائلات السعودية ومجموعات المعتمرين في حي العزيزية بمكة.'
            : 'Spacious multi-bed family suite delivering privacy, comfort, and practical living space for Saudi families and multi-generational pilgrims.'
        }
      ]
    };
    schemas.push(org, hotel);
  } else {
    schemas.push(org);
  }

  // BreadcrumbList
  const crumbs = [
    {
      '@type': 'ListItem',
      position: 1,
      name: isAr ? 'الرئيسية' : 'Home',
      item: `${SITE_ORIGIN}${isAr ? '/ar/' : '/'}`
    }
  ];
  if (enRoute !== '/en/') {
    crumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: pageTitle.replace(/\s*\|.*$/, ''),
      item: currentUrl
    });
  }
  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs
  });

  // Homepage FAQPage JSON-LD
  if (enRoute === '/en/') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOMEPAGE_FAQS[lang].map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer
        }
      }))
    });
  }

  return schemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('');
}
