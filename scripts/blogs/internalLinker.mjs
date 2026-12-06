// Strict 100% Internal Contextual Linker for Jar Al Bait Bilingual Blogs (EN & AR)
// Guarantees:
// 1. ONLY internal paths starting with "/" (ZERO external links).
// 2. STRICTLY max 1 link per unique target URL across an entire article.
// 3. Only links to sibling blog posts that are currently published (so zero 404s!).
// 4. Escapes HTML cleanly before wrapping anchor phrases so zero raw HTML/XSS leaks.

const escapeHtml = (str) =>
  String(str || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function buildLinkDictionary(lang, currentSlug, publishedSlugsSet) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';

  const coreEntries = isAr
    ? [
        { url: '/ar/portfolio/', phrases: ['فندق جار البيت', 'محفظتنا الفندقية', 'فنادق مجموعة جار البيت', 'فندق أوز بارك', 'فندق الجوهرة'] },
        { url: '/ar/services/', phrases: ['إدارة وتشغيل الفنادق', 'خدمات الضيافة المتكاملة', 'خدمات العمرة والحج', 'الإعاشة والتموين', 'خدمات السيدات'] },
        { url: '/ar/investment/', phrases: ['خمسة نماذج تشغيلية', 'نماذج التشغيل المرنة', 'الاستثمار والشراكات الفندقية', 'الاستثمار السنوي', 'الاستثمار الموسمي'] },
        { url: '/ar/subsidiaries/', phrases: ['أوز للحلول', 'مطعم ديوان مدى', 'مصنع تلال الزيتون', 'تلال الجوف', 'شركاتنا ومشاريعنا'] },
        { url: '/ar/about-us/', phrases: ['مجموعة فنادق جار البيت', 'مجموعة جار البيت لإدارة وتشغيل الفنادق', 'شهادة الجودة ISO 9001:2015', 'رؤية السعودية 2030'] },
        { url: '/ar/contact-us/', phrases: ['الحجز المباشر', 'فريق الحجوزات المباشرة', 'تواصل مع فريق الحجوزات', 'التواصل المباشر مع الفريق'] },
        { url: '/ar/blog/', phrases: ['مدونة جار البيت', 'دليل الضيافة في جار البيت'] }
      ]
    : [
        { url: '/portfolio/', phrases: ['Jar Al Bait Hotel', 'our hotel portfolio', 'Oz Park Hotel', 'Al Jawhara Hotel', 'hotel portfolio'] },
        { url: '/services/', phrases: ['hotel management and operations', 'integrated hospitality services', 'Hajj and Umrah hospitality', 'catering and food services', 'dedicated ladies’ services', "dedicated ladies' services", 'transportation and logistics'] },
        { url: '/investment/', phrases: ['five flexible operating models', 'investment and partnerships', 'Lease & Supervision', 'Annual Investment', 'Seasonal Investment'] },
        { url: '/subsidiaries/', phrases: ['Oz for Solutions', 'Diwan Mada Restaurant', 'Tilal Al Zaitoon', 'Tilal Al Jaouf', 'JACS Company', 'sister companies'] },
        { url: '/about-us/', phrases: ['Jar Al Bait Hotel Management & Operations Group', 'Jar Al Bait Hotel Group', 'ISO 9001:2015', 'Saudi Vision 2030'] },
        { url: '/contact-us/', phrases: ['book directly', 'direct reservations team', 'reservations team', 'contact our team', 'enquire directly'] },
        { url: '/blog/', phrases: ['Hospitality Journal', 'Jar Al Bait Journal'] }
      ];

  const siblingMap = [
    {
      slug: 'jar-al-bait-hotel-al-aziziyah-makkah-complete-guide',
      en: ['Al Aziziyah stay guide', 'Jar Al Bait Hotel in Al Aziziyah'],
      ar: ['دليل فندق جار البيت بالعزيزية', 'الإقامة في فندق جار البيت بالعزيزية']
    },
    {
      slug: 'best-hotels-al-aziziyah-makkah-near-haram-mina',
      en: ['hotels in Al Aziziyah, Makkah', 'Al Aziziyah district guide'],
      ar: ['فنادق العزيزية مكة', 'دليل السكن في حي العزيزية']
    },
    {
      slug: 'family-suites-spacious-rooms-al-aziziyah-makkah',
      en: ['multi-bed family suites', 'spacious family suites'],
      ar: ['الأجنحة العائلية الواسعة', 'الغرف العائلية في العزيزية']
    },
    {
      slug: 'umrah-accommodation-guide-al-aziziyah-makkah',
      en: ['Umrah accommodation in Makkah', 'Umrah stay planning'],
      ar: ['سكن المعتمرين في مكة', 'دليل سكن المعتمرين']
    },
    {
      slug: 'hajj-hotels-al-aziziyah-near-mina-jamarat',
      en: ['Hajj accommodation near Mina', 'proximity to Mina and Jamarat'],
      ar: ['فنادق الحج القريبة من منى', 'القرب من منى وجسر الجمرات']
    },
    {
      slug: 'direct-hotel-booking-makkah-vs-ota-platforms',
      en: ['direct hotel booking vs. OTAs', 'direct booking advantages'],
      ar: ['الحجز المباشر مقابل المنصات العالمية', 'مزايا الحجز المباشر']
    },
    {
      slug: 'al-aziziyah-to-masjid-al-haram-transport-airport-guide',
      en: ['Al Aziziyah to Masjid Al-Haram transport', 'Jeddah Airport transfers'],
      ar: ['المواصلات من العزيزية إلى الحرم', 'النقل من مطار جدة إلى مكة']
    },
    {
      slug: 'umrah-hajj-group-catering-hotel-dining-makkah',
      en: ['group catering for pilgrims', 'multi-nationality catering'],
      ar: ['إعاشة مجموعات العمرة والحج', 'التموين الفندقي للمعتمرين']
    },
    {
      slug: 'dedicated-ladies-services-family-privacy-makkah-hotels',
      en: ['family privacy standards', 'ladies hospitality assistance'],
      ar: ['خصوصية العائلات في فنادق مكة', 'خدمات الضيافة للسيدات']
    },
    {
      slug: 'corporate-travel-agency-group-room-blocks-makkah',
      en: ['large hotel room blocks', 'B2B group room blocks'],
      ar: ['حجز غرف للمجموعات والوفود', 'حجوزات شركات السياحة والعمرة']
    },
    {
      slug: 'oz-park-hotel-al-qunfudhah-red-sea-waterfront-guide',
      en: ['Al Qunfudhah Red Sea waterfront', 'Oz Park Hotel waterfront stay'],
      ar: ['الواجهة البحرية بالقنفذة', 'الإقامة في فندق أوز بارك القنفذة']
    },
    {
      slug: 'al-jawhara-hotel-al-qunfudhah-family-travel-guide',
      en: ['Al Jawhara Hotel in Al Qunfudhah', 'family hotels in Al Qunfudhah'],
      ar: ['فندق الجوهرة في القنفذة', 'الفنادق العائلية في القنفذة']
    },
    {
      slug: 'saudi-hospitality-dining-diwan-mada-culinary-standards',
      en: ['Saudi hospitality dining', 'Diwan Mada culinary standards'],
      ar: ['معايير المطاعم الفندقية السعودية', 'منظومة الغذاء في جار البيت']
    },
    {
      slug: 'makkah-to-al-qunfudhah-red-sea-combined-itinerary',
      en: ['Makkah to Al Qunfudhah itinerary', 'Makkah and Red Sea coastal trip'],
      ar: ['رحلة مكة المكرمة والقنفذة', 'برنامج مكة والبحر الأحمر']
    },
    {
      slug: 'ramadan-last-ten-nights-hotel-planning-al-aziziyah',
      en: ['Ramadan hotel planning in Makkah', 'Last 10 Nights stays'],
      ar: ['حجز فنادق رمضان في مكة', 'إقامة العشر الأواخر في العزيزية']
    },
    {
      slug: 'iso-9001-2015-hotel-management-standards-saudi-arabia',
      en: ['ISO 9001:2015 quality management', 'hotel quality standards'],
      ar: ['معايير إدارة الجودة الفندقية', 'شهادة الأيزو في الفنادق']
    },
    {
      slug: 'five-flexible-hotel-operating-leasing-models-saudi-arabia',
      en: ['hotel operating and leasing models', 'flexible partnership frameworks'],
      ar: ['نماذج تشغيل وتأجير الفنادق', 'عقود التشغيل والتأجير الفندقي']
    },
    {
      slug: 'scaling-high-capacity-hotel-operations-makkah-14480-rooms',
      en: ['high-capacity hotel operations', '14,480 managed hotel rooms'],
      ar: ['تشغيل المنشآت الفندقية الكبرى', 'إدارة 14,480 غرفة فندقية']
    },
    {
      slug: 'central-reservations-smart-hotel-booking-technology-ksa',
      en: ['central reservations technology', 'smart hotel booking systems'],
      ar: ['أنظمة الحجوزات الفندقية المركزية', 'تقنيات الضيافة الذكية']
    },
    {
      slug: 'hospitality-investment-vision-2030-makkah-red-sea',
      en: ['hospitality investment under Vision 2030', 'Makkah and Red Sea hotel investment'],
      ar: ['الاستثمار الفندقي وفق رؤية 2030', 'آفاق الاستثمار الفندقي في المملكة']
    }
  ];

  const siblingEntries = [];
  for (const item of siblingMap) {
    if (item.slug === currentSlug) continue;
    if (!publishedSlugsSet.has(item.slug)) continue;
    siblingEntries.push({
      url: `${prefix}/blog/${item.slug}/`,
      phrases: isAr ? item.ar : item.en
    });
  }

  // Prioritize sibling blog guides first, then core conversion/service pages
  return [...siblingEntries, ...coreEntries];
}

export function createArticleLinker(lang, currentSlug, publishedSlugsSet) {
  const dictionary = buildLinkDictionary(lang, currentSlug, publishedSlugsSet);
  const usedUrls = new Set();
  const isAr = lang === 'ar';

  return function linkParagraph(plainText) {
    const escaped = escapeHtml(plainText);
    // Split on already-inserted tags so we never nest anchors
    let result = escaped;
    let paragraphLinksAdded = 0;
    const MAX_LINKS_PER_PARAGRAPH = 2;

    for (const entry of dictionary) {
      if (paragraphLinksAdded >= MAX_LINKS_PER_PARAGRAPH) break;
      if (usedUrls.has(entry.url)) continue;
      if (!entry.url.startsWith('/')) continue; // hard guard: strictly internal URLs only

      for (const phrase of entry.phrases) {
        const escapedPhrase = escapeHtml(phrase);
        const pattern = isAr
          ? new RegExp(`(?<![\\p{L}\\p{N}])(${escapeRegex(escapedPhrase)})(?![\\p{L}\\p{N}])`, 'u')
          : new RegExp(`\\b(${escapeRegex(escapedPhrase)})\\b`, 'i');

        // Apply replacement only in text segments outside any existing <a ...>...</a>
        const parts = result.split(/(<a\b[^>]*>[\s\S]*?<\/a>)/gi);
        let replaced = false;
        for (let i = 0; i < parts.length; i++) {
          if (i % 2 === 1) continue; // skip existing anchor HTML
          if (pattern.test(parts[i])) {
            parts[i] = parts[i].replace(
              pattern,
              `<a class="jab-auto-link" href="${entry.url}">$1</a>`
            );
            replaced = true;
            break;
          }
        }
        if (replaced) {
          result = parts.join('');
          usedUrls.add(entry.url);
          paragraphLinksAdded++;
          break;
        }
      }
    }
    return result;
  };
}

export { escapeHtml };
