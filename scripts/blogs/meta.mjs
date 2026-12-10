// Lightweight 20-Blog Bilingual Metadata & Schedule Catalog (Asia/Riyadh, UTC+3)
// Day 1 publishes immediately on 2026-12-07; Days 2-20 unlock daily at 09:00 AM KSA (06:00 UTC).

export const SITE_ORIGIN = 'https://jaralbait.com';
export const OFFICIAL_EMAIL = 'info@jaralbait.com';
export const OFFICIAL_PHONE = '+966 50 807 0616';
export const OFFICIAL_PHONE_TEL = 'tel:+966508070616';
export const OFFICIAL_SOCIAL_SAME_AS = [
  'https://www.linkedin.com/company/%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9-%D8%AC%D8%A7%D8%B1-%D8%A7%D9%84%D8%A8%D9%8A%D8%AA-%D9%84%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9-%D9%88%D8%AA%D8%B4%D8%BA%D9%8A%D9%84-%D8%A7%D9%84%D9%81%D9%80%D9%86%D8%A7%D8%AF%D9%82',
  'https://www.youtube.com/@Jar-Albait/shorts',
  'https://www.instagram.com/jartourism/',
  'https://x.com/jaralbait_',
  'https://www.facebook.com/jaralbait.hotel/',
  'https://www.tiktok.com/@jartourism',
  'https://www.snapchat.com/add/jartourism?share_id=VV8hhwlhGhE&locale=ar-SA'
];

export function getRiyadhTodayIso() {
  if (process.env.BLOG_PUBLISH_DATE && /^\d{4}-\d{2}-\d{2}$/.test(process.env.BLOG_PUBLISH_DATE)) {
    return process.env.BLOG_PUBLISH_DATE;
  }
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Riyadh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  return fmt.format(new Date());
}

export const BLOG_SCHEDULE_META = [
  {
    day: 1,
    batch: 1,
    publishDate: '2026-12-07',
    slug: 'jar-al-bait-hotel-al-aziziyah-makkah-complete-guide',
    coverImage: '/assets/jab-hotel-jar-al-bait.webp',
    category: { en: 'Makkah Hospitality', ar: 'ضيافة مكة المكرمة' },
    location: { en: 'Al Aziziyah, Makkah Al Mukarramah', ar: 'حي العزيزية، مكة المكرمة' },
    primaryKeyword: { en: 'Jar Al Bait Hotel Al Aziziyah Makkah', ar: 'فندق جار البيت العزيزية مكة' },
    title: {
      en: 'Jar Al Bait Hotel in Al Aziziyah, Makkah: The Complete Guest, Family & Pilgrim Guide',
      ar: 'فندق جار البيت في العزيزية مكة المكرمة: الدليل الشامل للعائلات والمعتمرين والضيوف'
    },
    metaTitle: {
      en: 'Jar Al Bait Hotel Al Aziziyah Makkah | Stay Guide',
      ar: 'فندق جار البيت العزيزية مكة | دليل الإقامة الشامل'
    },
    metaDescription: {
      en: 'Plan your stay at Jar Al Bait Hotel in Al Aziziyah, Makkah. Explore spacious rooms, family suites, pilgrim services, transport access, and direct booking.',
      ar: 'خطط لإقامتك في فندق جار البيت بحي العزيزية في مكة المكرمة. تعرّف على الغرف الواسعة والأجنحة العائلية وخدمات المعتمرين والوصول للحرم والحجز المباشر.'
    },
    relatedSlugs: [
      'best-hotels-al-aziziyah-makkah-near-haram-mina',
      'family-suites-spacious-rooms-al-aziziyah-makkah',
      'umrah-accommodation-guide-al-aziziyah-makkah'
    ]
  },
  {
    day: 2,
    batch: 1,
    publishDate: '2026-12-06',
    slug: 'best-hotels-al-aziziyah-makkah-near-haram-mina',
    coverImage: '/assets/jar-al-bait-hero-poster-v2.jpg',
    category: { en: 'Makkah District Guide', ar: 'دليل أحياء مكة' },
    location: { en: 'Al Aziziyah, Makkah Al Mukarramah', ar: 'حي العزيزية، مكة المكرمة' },
    primaryKeyword: { en: 'best hotels in Al Aziziyah Makkah', ar: 'أفضل فنادق العزيزية مكة القريبة من الحرم' },
    title: {
      en: 'Best Hotels in Al Aziziyah, Makkah Near Masjid Al-Haram & Mina: District Comparison Guide',
      ar: 'أفضل فنادق العزيزية مكة القريبة من الحرم ومنى: دليل المقارنة الشامل للسكن'
    },
    metaTitle: {
      en: 'Best Hotels in Al Aziziyah Makkah | Jar Al Bait',
      ar: 'أفضل فنادق العزيزية مكة قريبة من الحرم ومنى | جار البيت'
    },
    metaDescription: {
      en: 'Compare staying in Al Aziziyah vs. the central Haram zone in Makkah. Discover proximity to Mina, Jamarat, and Masjid Al-Haram with Jar Al Bait Hotel Group.',
      ar: 'قارن بين السكن في فنادق العزيزية مكة والمنطقة المركزية للحرم. اكتشف القرب من منى والجمرات وسهولة الوصول للمسجد الحرام مع مجموعة فنادق جار البيت.'
    },
    relatedSlugs: [
      'jar-al-bait-hotel-al-aziziyah-makkah-complete-guide',
      'al-aziziyah-to-masjid-al-haram-transport-airport-guide',
      'hajj-hotels-al-aziziyah-near-mina-jamarat'
    ]
  },
  {
    day: 3,
    batch: 1,
    publishDate: '2026-12-05',
    slug: 'family-suites-spacious-rooms-al-aziziyah-makkah',
    coverImage: '/assets/jab-journey-2016.webp',
    category: { en: 'Rooms & Family Stays', ar: 'الغرف وإقامة العائلات' },
    location: { en: 'Al Aziziyah, Makkah Al Mukarramah', ar: 'حي العزيزية، مكة المكرمة' },
    primaryKeyword: { en: 'family suites Al Aziziyah Makkah', ar: 'أجنحة عائلية في العزيزية مكة' },
    title: {
      en: 'Family Suites & Spacious Multi-Bed Rooms in Al Aziziyah, Makkah: How to Choose the Right Layout',
      ar: 'الأجنحة العائلية والغرف الواسعة في العزيزية مكة: كيف تختار الغرفة المناسبة لعائلتك'
    },
    metaTitle: {
      en: 'Family Suites in Al Aziziyah Makkah | Jar Al Bait',
      ar: 'أجنحة عائلية وغرف واسعة بالعزيزية مكة | جار البيت'
    },
    metaDescription: {
      en: 'Compare twin, triple, spacious guest rooms, and multi-bed family suites in Al Aziziyah, Makkah at Jar Al Bait Hotel for families and pilgrim groups.',
      ar: 'قارن بين الغرف الثنائية والثلاثية والأجنحة العائلية الواسعة في فندق جار البيت بالعزيزية مكة المكرمة لاختيار الإقامة الأنسب لعائلتك ومجموعتك.'
    },
    relatedSlugs: [
      'jar-al-bait-hotel-al-aziziyah-makkah-complete-guide',
      'dedicated-ladies-services-family-privacy-makkah-hotels',
      'direct-hotel-booking-makkah-vs-ota-platforms'
    ]
  },
  {
    day: 4,
    batch: 1,
    publishDate: '2026-12-04',
    slug: 'umrah-accommodation-guide-al-aziziyah-makkah',
    coverImage: '/assets/jab-services-card-07.webp',
    category: { en: 'Umrah & Pilgrim Stays', ar: 'ضيافة العمرة والمعتمرين' },
    location: { en: 'Makkah Al Mukarramah, Saudi Arabia', ar: 'مكة المكرمة، المملكة العربية السعودية' },
    primaryKeyword: { en: 'Umrah hotel Al Aziziyah Makkah', ar: 'سكن المعتمرين العزيزية مكة' },
    title: {
      en: 'Complete Umrah Accommodation Guide in Makkah: Why Al Aziziyah Delivers Comfort & Value Year-Round',
      ar: 'دليل سكن المعتمرين في مكة المكرمة: لماذا يُعد حي العزيزية الخيار الأذكى طوال العام'
    },
    metaTitle: {
      en: 'Umrah Hotel Guide Al Aziziyah Makkah | Jar Al Bait',
      ar: 'دليل سكن وفنادق العمرة بالعزيزية مكة | جار البيت'
    },
    metaDescription: {
      en: 'Plan a calm, seamless Umrah stay in Makkah. Learn why Al Aziziyah hotels like Jar Al Bait deliver spacious comfort, transport access, and reliable hospitality.',
      ar: 'خطط لرحلة عمرة هادئة ومريحة في مكة المكرمة. اكتشف لماذا يمنحك السكن في فندق جار البيت بالعزيزية راحة أكبر وخدمات متكاملة للمعتمرين طوال العام.'
    },
    relatedSlugs: [
      'jar-al-bait-hotel-al-aziziyah-makkah-complete-guide',
      'al-aziziyah-to-masjid-al-haram-transport-airport-guide',
      'ramadan-last-ten-nights-hotel-planning-al-aziziyah'
    ]
  },
  {
    day: 5,
    batch: 1,
    publishDate: '2026-12-03',
    slug: 'hajj-hotels-al-aziziyah-near-mina-jamarat',
    coverImage: '/assets/jab-track-al-kiswah-towers.webp',
    category: { en: 'Hajj & Holy Sites', ar: 'ضيافة الحج والمشاعر' },
    location: { en: 'Al Aziziyah & Mina, Makkah', ar: 'العزيزية ومنى، مكة المكرمة' },
    primaryKeyword: { en: 'Hajj hotels Al Aziziyah near Mina Jamarat', ar: 'فنادق الحج العزيزية قريبة من منى والجمرات' },
    title: {
      en: 'Hajj Hotels in Al Aziziyah Near Mina & Jamarat Bridge: Planning Logistics, Proximity & Group Stays',
      ar: 'فنادق الحج في العزيزية القريبة من منى والجمرات: دليل التخطيط والقرب من المشاعر'
    },
    metaTitle: {
      en: 'Hajj Hotels Near Mina & Jamarat | Jar Al Bait',
      ar: 'فنادق الحج بالعزيزية قرب منى والجمرات | جار البيت'
    },
    metaDescription: {
      en: 'Discover why Al Aziziyah is the strategic base for Hajj near Mina and Jamarat Bridge, backed by Jar Al Bait Hotel Group’s 22-property Makkah operations legacy.',
      ar: 'تعرّف على أهمية حي العزيزية للسكن خلال موسم الحج لقربه من منى وجسر الجمرات، وكيف تدعم مجموعة فنادق جار البيت حملات الحج بخبرة 22 منشأة فندقية.'
    },
    relatedSlugs: [
      'corporate-travel-agency-group-room-blocks-makkah',
      'umrah-hajj-group-catering-hotel-dining-makkah',
      'scaling-high-capacity-hotel-operations-makkah-14480-rooms'
    ]
  },
  {
    day: 6,
    batch: 2,
    publishDate: '2026-12-02',
    slug: 'direct-hotel-booking-makkah-vs-ota-platforms',
    coverImage: '/assets/jab-services-card-03.webp',
    category: { en: 'Direct Booking Guide', ar: 'دليل الحجز المباشر' },
    location: { en: 'Makkah & Al Qunfudhah, Saudi Arabia', ar: 'مكة المكرمة والقنفذة، السعودية' },
    primaryKeyword: { en: 'direct hotel booking Makkah vs OTA', ar: 'الحجز المباشر في فنادق مكة المكرمة' },
    title: {
      en: 'Direct Hotel Booking in Makkah vs. OTA Platforms: 7 Reasons Families & Groups Book Directly',
      ar: 'الحجز المباشر في فنادق مكة مقابل منصات الحجز العالمية: 7 مزايا للعائلات والمجموعات'
    },
    metaTitle: {
      en: 'Direct Hotel Booking Makkah vs OTA | Jar Al Bait',
      ar: 'الحجز المباشر لفنادق مكة مقابل المواقع | جار البيت'
    },
    metaDescription: {
      en: 'Compare booking Jar Al Bait hotels directly vs. third-party OTAs in Makkah and Al Qunfudhah for adjoining family rooms, group coordination, and direct support.',
      ar: 'قارن بين الحجز المباشر في فنادق جار البيت بمكة والقنفذة ومنصات الحجز الخارجية لضمان الغرف المتجاورة للعائلات وتنسيق المجموعات والتواصل المباشر.'
    },
    relatedSlugs: [
      'jar-al-bait-hotel-al-aziziyah-makkah-complete-guide',
      'family-suites-spacious-rooms-al-aziziyah-makkah',
      'central-reservations-smart-hotel-booking-technology-ksa'
    ]
  },
  {
    day: 7,
    batch: 2,
    publishDate: '2026-12-01',
    slug: 'al-aziziyah-to-masjid-al-haram-transport-airport-guide',
    coverImage: '/assets/jab-services-card-08.webp',
    category: { en: 'Transport & Logistics', ar: 'النقل والخدمات اللوجستية' },
    location: { en: 'Al Aziziyah, Makkah & Jeddah Corridor', ar: 'العزيزية ومكة المكرمة ومحور جدة' },
    primaryKeyword: { en: 'Al Aziziyah to Masjid Al Haram transport', ar: 'توصيل من العزيزية إلى الحرم ومطار جدة' },
    title: {
      en: 'Al Aziziyah to Masjid Al-Haram, Mina & Jeddah Airport: Complete Makkah Transport & Transfer Guide',
      ar: 'المواصلات من العزيزية إلى المسجد الحرام ومنى ومطار جدة: دليل التنقل الشامل في مكة'
    },
    metaTitle: {
      en: 'Al Aziziyah to Haram & Airport Guide | Jar Al Bait',
      ar: 'دليل المواصلات من العزيزية للحرم وجدة | جار البيت'
    },
    metaDescription: {
      en: 'Navigate transfers between Jeddah Airport, Al Aziziyah, Masjid Al-Haram, and Mina smoothly with Jar Al Bait Hotel Group’s coordinated transport insights.',
      ar: 'دليل عملي للتنقل بين مطار جدة وحي العزيزية والمسجد الحرام ومشعر منى مع حلول النقل والتوصيل المنسقة من مجموعة فنادق جار البيت.'
    },
    relatedSlugs: [
      'best-hotels-al-aziziyah-makkah-near-haram-mina',
      'umrah-accommodation-guide-al-aziziyah-makkah',
      'hajj-hotels-al-aziziyah-near-mina-jamarat'
    ]
  },
  {
    day: 8,
    batch: 2,
    publishDate: '2026-11-30',
    slug: 'umrah-hajj-group-catering-hotel-dining-makkah',
    coverImage: '/assets/jab-services-card-09.webp',
    category: { en: 'Catering & Dining', ar: 'الإعاشة والتموين الفندقي' },
    location: { en: 'Makkah Al Mukarramah, Saudi Arabia', ar: 'مكة المكرمة، المملكة العربية السعودية' },
    primaryKeyword: { en: 'Umrah Hajj group catering Makkah', ar: 'إعاشة وتموين مجموعات العمرة والحج مكة' },
    title: {
      en: 'Group Catering & Multi-Nationality Hotel Dining in Makkah: Elevating Pilgrim Meal Planning',
      ar: 'الإعاشة والتموين الفندقي لمجموعات العمرة والحج في مكة: دليل تخطيط الوجبات المتكاملة'
    },
    metaTitle: {
      en: 'Umrah & Hajj Group Catering Makkah | Jar Al Bait',
      ar: 'إعاشة وتموين مجموعات العمرة والحج مكة | جار البيت'
    },
    metaDescription: {
      en: 'Learn how Jar Al Bait Hotel Group coordinates hygienic, multi-nationality catering and buffet meal service for Umrah, Hajj, and corporate groups in Makkah.',
      ar: 'تعرّف على حلول الإعاشة والتموين الفندقي متعددة الجنسيات من مجموعة فنادق جار البيت لخدمة مجموعات العمرة والحج والوفود في مكة المكرمة بأعلى معايير الجودة.'
    },
    relatedSlugs: [
      'saudi-hospitality-dining-diwan-mada-culinary-standards',
      'corporate-travel-agency-group-room-blocks-makkah',
      'hajj-hotels-al-aziziyah-near-mina-jamarat'
    ]
  },
  {
    day: 9,
    batch: 2,
    publishDate: '2026-11-29',
    slug: 'dedicated-ladies-services-family-privacy-makkah-hotels',
    coverImage: '/assets/jab-services-card-11.webp',
    category: { en: 'Family & Ladies Hospitality', ar: 'ضيافة العائلات والسيدات' },
    location: { en: 'Makkah & Al Qunfudhah, Saudi Arabia', ar: 'مكة المكرمة والقنفذة، السعودية' },
    primaryKeyword: { en: 'dedicated ladies services Makkah hotel', ar: 'خدمات ضيافة للسيدات وخصوصية العائلات مكة' },
    title: {
      en: 'Dedicated Ladies’ Services & Family Privacy Standards in Makkah Hospitality',
      ar: 'خدمات الضيافة المخصصة للسيدات ومعايير خصوصية العائلات في فنادق مكة المكرمة'
    },
    metaTitle: {
      en: 'Ladies Services & Family Privacy Makkah | Jar Al Bait',
      ar: 'خدمات السيدات وخصوصية العائلات بمكة | جار البيت'
    },
    metaDescription: {
      en: 'Explore Jar Al Bait Hotel Group’s dedicated ladies’ guest assistance and privacy-centered family accommodation standards in Makkah and Al Qunfudhah.',
      ar: 'اكتشف خدمات الضيافة المخصصة للسيدات ومعايير خصوصية العائلات التي تقدمها مجموعة فنادق جار البيت لتوفير إقامة آمنة ومريحة في مكة المكرمة والقنفذة.'
    },
    relatedSlugs: [
      'family-suites-spacious-rooms-al-aziziyah-makkah',
      'umrah-accommodation-guide-al-aziziyah-makkah',
      'jar-al-bait-hotel-al-aziziyah-makkah-complete-guide'
    ]
  },
  {
    day: 10,
    batch: 2,
    publishDate: '2026-11-28',
    slug: 'corporate-travel-agency-group-room-blocks-makkah',
    coverImage: '/assets/jab-services-card-06.webp',
    category: { en: 'Group & B2B Stays', ar: 'إقامة المجموعات والشركات' },
    location: { en: 'Makkah, Jeddah, Riyadh & Al Qunfudhah', ar: 'مكة وجدة والرياض والقنفذة' },
    primaryKeyword: { en: 'bulk hotel room blocks Makkah agencies', ar: 'حجز غرف للمجموعات وشركات العمرة مكة' },
    title: {
      en: 'Booking Large Hotel Room Blocks in Makkah: Complete B2B Playbook for Tour Operators & Agencies',
      ar: 'حجز الغرف للمجموعات والوفود في مكة: الدليل العملي لشركات السياحة ووكالات العمرة'
    },
    metaTitle: {
      en: 'Group Hotel Room Blocks Makkah B2B | Jar Al Bait',
      ar: 'حجز غرف المجموعات وشركات العمرة مكة | جار البيت'
    },
    metaDescription: {
      en: 'A practical B2B guide for travel agencies, Umrah operators, and corporate planners booking coordinated room blocks, catering, and transfers in Makkah.',
      ar: 'دليل عملي لوكالات السفر ومنظمي العمرة والشركات لحجز الغرف للمجموعات مع تنسيق الإعاشة والنقل وإجراءات الاستقبال السريع عبر مجموعة فنادق جار البيت.'
    },
    relatedSlugs: [
      'direct-hotel-booking-makkah-vs-ota-platforms',
      'umrah-hajj-group-catering-hotel-dining-makkah',
      'central-reservations-smart-hotel-booking-technology-ksa'
    ]
  },
  {
    day: 11,
    batch: 3,
    publishDate: '2026-11-27',
    slug: 'oz-park-hotel-al-qunfudhah-red-sea-waterfront-guide',
    coverImage: '/assets/jab-hotel-oz-park.webp',
    category: { en: 'Al Qunfudhah & Red Sea', ar: 'القنفذة والبحر الأحمر' },
    location: { en: 'Al Qunfudhah Waterfront, Red Sea', ar: 'الواجهة البحرية بالقنفذة، البحر الأحمر' },
    primaryKeyword: { en: 'Oz Park Hotel Al Qunfudhah waterfront', ar: 'فندق أوز بارك القنفذة الواجهة البحرية' },
    title: {
      en: 'Al Qunfudhah Red Sea Waterfront Hotels: Complete Stay Guide to Oz Park Hotel & the Corniche',
      ar: 'فنادق القنفذة على البحر الأحمر: الدليل الشامل للإقامة في فندق أوز بارك والواجهة البحرية'
    },
    metaTitle: {
      en: 'Oz Park Hotel Al Qunfudhah Guide | Jar Al Bait',
      ar: 'فندق أوز بارك القنفذة الواجهة البحرية | جار البيت'
    },
    metaDescription: {
      en: 'Discover Oz Park Hotel on the Al Qunfudhah Red Sea waterfront. Explore coastal family comfort, business hospitality, and corniche serenity with Jar Al Bait.',
      ar: 'اكتشف فندق أوز بارك على الواجهة البحرية بالقنفذة بإدارة مجموعة فنادق جار البيت، واستمتع بإطلالات البحر الأحمر والضيافة العائلية وخدمات رجال الأعمال.'
    },
    relatedSlugs: [
      'al-jawhara-hotel-al-qunfudhah-family-travel-guide',
      'makkah-to-al-qunfudhah-red-sea-combined-itinerary',
      'saudi-hospitality-dining-diwan-mada-culinary-standards'
    ]
  },
  {
    day: 12,
    batch: 3,
    publishDate: '2026-11-26',
    slug: 'al-jawhara-hotel-al-qunfudhah-family-travel-guide',
    coverImage: '/assets/jab-hotel-al-jawhara.webp',
    category: { en: 'Al Qunfudhah & Red Sea', ar: 'القنفذة والبحر الأحمر' },
    location: { en: 'Al Qunfudhah, Makkah Province', ar: 'محافظة القنفذة، منطقة مكة المكرمة' },
    primaryKeyword: { en: 'Al Jawhara Hotel Al Qunfudhah family', ar: 'فندق الجوهرة القنفذة فنادق عائلية' },
    title: {
      en: 'Best Family & Road-Trip Hotels in Al Qunfudhah: Inside Al Jawhara Hotel & Coastal Hospitality',
      ar: 'أفضل الفنادق العائلية في القنفذة: جولة داخل فندق الجوهرة والضيافة الساحلية'
    },
    metaTitle: {
      en: 'Al Jawhara Hotel Al Qunfudhah Stay | Jar Al Bait',
      ar: 'فندق الجوهرة القنفذة للعائلات والمسافرين | جار البيت'
    },
    metaDescription: {
      en: 'Explore Al Jawhara Hotel in Al Qunfudhah by Jar Al Bait Hotel Group—warm Arabian hospitality, family-ready comfort, and convenient Red Sea highway access.',
      ar: 'تعرّف على فندق الجوهرة في محافظة القنفذة التابع لمجموعة فنادق جار البيت، بضيافة سعودية أصيلة وغرف مريحة للعائلات والمسافرين على الساحل الغربي.'
    },
    relatedSlugs: [
      'oz-park-hotel-al-qunfudhah-red-sea-waterfront-guide',
      'makkah-to-al-qunfudhah-red-sea-combined-itinerary',
      'direct-hotel-booking-makkah-vs-ota-platforms'
    ]
  },
  {
    day: 13,
    batch: 3,
    publishDate: '2026-11-25',
    slug: 'saudi-hospitality-dining-diwan-mada-culinary-standards',
    coverImage: '/assets/jab-company-diwan-mada.webp',
    category: { en: 'Dining & Food Ecosystem', ar: 'المطاعم ومنظومة الغذاء' },
    location: { en: 'Saudi Arabia — Jar Al Bait Ecosystem', ar: 'المملكة العربية السعودية — منظومة جار البيت' },
    primaryKeyword: { en: 'Diwan Mada Saudi hospitality dining', ar: 'مطعم ديوان مدى والضيافة السعودية' },
    title: {
      en: 'Authentic Saudi Hospitality & Group Dining Standards: Inside Diwan Mada & Our Food Ecosystem',
      ar: 'أصالة الضيافة السعودية ومعايير المطاعم الفندقية: ديوان مدى ومنظومة الغذاء في جار البيت'
    },
    metaTitle: {
      en: 'Diwan Mada & Saudi Hotel Dining | Jar Al Bait',
      ar: 'مطعم ديوان مدى ومنظومة الغذاء | فنادق جار البيت'
    },
    metaDescription: {
      en: 'Discover how Diwan Mada Restaurant, Tilal Al Zaitoon, and Tilal Al Jaouf elevate dining quality and food supply reliability across Jar Al Bait hospitality.',
      ar: 'اكتشف كيف يسهم مطعم ديوان مدى ومصنع تلال الزيتون وتلال الجوف في الارتقاء بجودة الطعام وتجربة الضيافة المتكاملة ضمن منظومة مجموعة فنادق جار البيت.'
    },
    relatedSlugs: [
      'umrah-hajj-group-catering-hotel-dining-makkah',
      'oz-park-hotel-al-qunfudhah-red-sea-waterfront-guide',
      'iso-9001-2015-hotel-management-standards-saudi-arabia'
    ]
  },
  {
    day: 14,
    batch: 3,
    publishDate: '2026-11-24',
    slug: 'makkah-to-al-qunfudhah-red-sea-combined-itinerary',
    coverImage: '/assets/jab-journey-2026.webp',
    category: { en: 'Saudi Travel Itineraries', ar: 'برامج السفر في المملكة' },
    location: { en: 'Makkah to Al Qunfudhah Coastal Route', ar: 'مسار مكة المكرمة إلى ساحل القنفذة' },
    primaryKeyword: { en: 'Makkah to Al Qunfudhah travel itinerary', ar: 'السفر من مكة إلى القنفذة البحر الأحمر' },
    title: {
      en: 'Makkah to Al Qunfudhah Red Sea Itinerary: Combining Spiritual Umrah Stays with Coastal Relaxation',
      ar: 'برنامج السفر من مكة المكرمة إلى القنفذة: كيف تجمع بين روحانية العمرة واستجمام البحر الأحمر'
    },
    metaTitle: {
      en: 'Makkah to Al Qunfudhah Itinerary | Jar Al Bait',
      ar: 'برنامج رحلة مكة والقنفذة البحر الأحمر | جار البيت'
    },
    metaDescription: {
      en: 'Plan a rewarding journey linking Jar Al Bait Hotel in Al Aziziyah, Makkah with Red Sea coastal stays at Oz Park Hotel and Al Jawhara Hotel in Al Qunfudhah.',
      ar: 'خطط لرحلة عائلية مميزة تجمع بين العمرة والإقامة في فندق جار البيت بمكة، ثم الاستجمام على البحر الأحمر في فندق أوز بارك وفندق الجوهرة بالقنفذة.'
    },
    relatedSlugs: [
      'jar-al-bait-hotel-al-aziziyah-makkah-complete-guide',
      'oz-park-hotel-al-qunfudhah-red-sea-waterfront-guide',
      'al-jawhara-hotel-al-qunfudhah-family-travel-guide'
    ]
  },
  {
    day: 15,
    batch: 3,
    publishDate: '2026-11-23',
    slug: 'ramadan-last-ten-nights-hotel-planning-al-aziziyah',
    coverImage: '/assets/jab-services-hero.webp',
    category: { en: 'Seasonal Peak Planning', ar: 'تخطيط المواسم الذروة' },
    location: { en: 'Al Aziziyah, Makkah Al Mukarramah', ar: 'حي العزيزية، مكة المكرمة' },
    primaryKeyword: { en: 'Ramadan hotels Al Aziziyah Makkah', ar: 'فنادق رمضان والعشر الأواخر العزيزية مكة' },
    title: {
      en: 'Ramadan & Last 10 Nights Hotel Planning in Makkah: Securing Comfort & Value in Al Aziziyah',
      ar: 'دليل حجز فنادق رمضان والعشر الأواخر في مكة: كيف تضمن الراحة والقيمة في العزيزية'
    },
    metaTitle: {
      en: 'Ramadan Hotels Al Aziziyah Makkah | Jar Al Bait',
      ar: 'فنادق رمضان والعشر الأواخر بالعزيزية مكة | جار البيت'
    },
    metaDescription: {
      en: 'Prepare for Ramadan and the Last 10 Nights in Makkah. Learn booking timelines, Suhoor & Iftar logistics, and why Al Aziziyah offers calm family rest.',
      ar: 'استعد لحجز إقامتك في رمضان والعشر الأواخر بمكة المكرمة. تعرّف على أفضل توقيت للحجز وتنظيم السحور والإفطار ومزايا السكن الهادئ في حي العزيزية.'
    },
    relatedSlugs: [
      'umrah-accommodation-guide-al-aziziyah-makkah',
      'family-suites-spacious-rooms-al-aziziyah-makkah',
      'direct-hotel-booking-makkah-vs-ota-platforms'
    ]
  },
  {
    day: 16,
    batch: 4,
    publishDate: '2026-11-22',
    slug: 'iso-9001-2015-hotel-management-standards-saudi-arabia',
    coverImage: '/assets/jab-about-vision.webp',
    category: { en: 'Quality & Operations', ar: 'الجودة والتشغيل الفندقي' },
    location: { en: 'Makkah, Jeddah, Riyadh, Yanbu & Al Qunfudhah', ar: 'مكة وجدة والرياض وينبع والقنفذة' },
    primaryKeyword: { en: 'ISO 9001 hotel management Saudi Arabia', ar: 'معايير الجودة ISO 9001 إدارة الفنادق السعودية' },
    title: {
      en: 'ISO 9001:2015 Quality Standards in Saudi Hotel Management: How Operational Discipline Protects Guests & Owners',
      ar: 'معايير الجودة ISO 9001:2015 في إدارة الفنادق السعودية: كيف ترفع كفاءة التشغيل ورضا الضيوف'
    },
    metaTitle: {
      en: 'ISO 9001 Hotel Management in KSA | Jar Al Bait',
      ar: 'معايير ISO 9001 لإدارة الفنادق بالسعودية | جار البيت'
    },
    metaDescription: {
      en: 'See how ISO 9001:2015 certified hotel management processes at Jar Al Bait Hotel Group drive service consistency, guest satisfaction, and owner reporting.',
      ar: 'تعرّف على كيفية تطبيق شهادة الجودة ISO 9001:2015 في مجموعة فنادق جار البيت لضمان ثبات جودة الخدمات ورفع رضا الضيوف وشفافية التقارير لملاك الفنادق.'
    },
    relatedSlugs: [
      'five-flexible-hotel-operating-leasing-models-saudi-arabia',
      'scaling-high-capacity-hotel-operations-makkah-14480-rooms',
      'hospitality-investment-vision-2030-makkah-red-sea'
    ]
  },
  {
    day: 17,
    batch: 4,
    publishDate: '2026-11-21',
    slug: 'five-flexible-hotel-operating-leasing-models-saudi-arabia',
    coverImage: '/assets/jab-invest-tab-01.webp',
    category: { en: 'Hotel Investment & Models', ar: 'الاستثمار ونماذج التشغيل' },
    location: { en: 'Kingdom of Saudi Arabia', ar: 'المملكة العربية السعودية' },
    primaryKeyword: { en: 'hotel operating leasing models Makkah', ar: 'نماذج تشغيل وتأجير الفنادق السعودية' },
    title: {
      en: 'Five Flexible Hotel Operating & Leasing Models in Saudi Arabia: Owner Guide to Maximizing Asset Value',
      ar: 'خمسة نماذج مرنة لتشغيل وتأجير الفنادق في السعودية: دليل الملاك لتعظيم عوائد الأصول'
    },
    metaTitle: {
      en: '5 Hotel Operating & Leasing Models KSA | Jar Al Bait',
      ar: '5 نماذج لتشغيل وتأجير الفنادق بالسعودية | جار البيت'
    },
    metaDescription: {
      en: 'Compare Jar Al Bait’s five hotel partnership models—Management & Operations, Lease & Supervision, Lease & Marketing, Annual, and Seasonal Investment.',
      ar: 'قارن بين خمسة نماذج تشغيلية مرنة لدى مجموعة فنادق جار البيت: الإدارة والتشغيل، التأجير والإشراف، التأجير والتسويق، الاستثمار السنوي، والاستثمار الموسمي.'
    },
    relatedSlugs: [
      'hospitality-investment-vision-2030-makkah-red-sea',
      'iso-9001-2015-hotel-management-standards-saudi-arabia',
      'scaling-high-capacity-hotel-operations-makkah-14480-rooms'
    ]
  },
  {
    day: 18,
    batch: 4,
    publishDate: '2026-11-20',
    slug: 'scaling-high-capacity-hotel-operations-makkah-14480-rooms',
    coverImage: '/assets/jab-track-meridien-towers.webp',
    category: { en: 'Large-Scale Operations', ar: 'تشغيل المنشآت الكبرى' },
    location: { en: 'Makkah Al Mukarramah, Saudi Arabia', ar: 'مكة المكرمة، المملكة العربية السعودية' },
    primaryKeyword: { en: 'large scale hotel operations Makkah', ar: 'تشغيل الفنادق الكبرى مكة المكرمة' },
    title: {
      en: 'Scaling High-Capacity Hotel Operations in Makkah: Operational Lessons From 22 Properties & 14,480 Rooms',
      ar: 'إدارة المنشآت الفندقية الكبرى في مكة المكرمة: دروس تشغيلية من 22 منشأة و14,480 غرفة'
    },
    metaTitle: {
      en: 'High-Capacity Hotel Operations Makkah | Jar Al Bait',
      ar: 'إدارة وتشغيل الفنادق الكبرى في مكة | جار البيت'
    },
    metaDescription: {
      en: 'Explore how Jar Al Bait managed 22 hotel properties, 14,480 rooms, and 65,537 beds—including Al Kiswah Towers and Meridien Towers—during Makkah peak seasons.',
      ar: 'استكشف خبرة مجموعة فنادق جار البيت في تشغيل 22 منشأة فندقية و14,480 غرفة و65,537 سريراً، بما فيها أبراج الكسوة وأبراج الميريديان مكة خلال المواسم.'
    },
    relatedSlugs: [
      'hajj-hotels-al-aziziyah-near-mina-jamarat',
      'five-flexible-hotel-operating-leasing-models-saudi-arabia',
      'iso-9001-2015-hotel-management-standards-saudi-arabia'
    ]
  },
  {
    day: 19,
    batch: 4,
    publishDate: '2026-11-19',
    slug: 'central-reservations-smart-hotel-booking-technology-ksa',
    coverImage: '/assets/jab-company-oz-solutions.webp',
    category: { en: 'Hospitality Technology', ar: 'تقنيات الضيافة والحجوزات' },
    location: { en: 'Saudi Arabia — Oz for Solutions & Jar Al Bait', ar: 'السعودية — أوز للحلول وجار البيت' },
    primaryKeyword: { en: 'central hotel reservations technology KSA', ar: 'أنظمة الحجوزات الفندقية المركزية السعودية' },
    title: {
      en: 'Central Reservations & Smart Hospitality Technology in Saudi Arabia: Powering Direct & B2B Hotel Bookings',
      ar: 'الحجوزات المركزية وتقنيات الضيافة الذكية في السعودية: تطوير الحجز المباشر وحجوزات الشركات'
    },
    metaTitle: {
      en: 'Smart Hotel Reservations Tech KSA | Jar Al Bait',
      ar: 'تقنيات الحجوزات الفندقية المركزية بالسعودية | جار البيت'
    },
    metaDescription: {
      en: 'Learn how Jar Al Bait Hotel Group and Oz for Solutions combine central reservations, channel synchronization, and revenue analytics across Saudi hotels.',
      ar: 'تعرّف على كيفية تكامل مجموعة فنادق جار البيت مع أوز للحلول في تطوير أنظمة الحجوزات المركزية وإدارة الإيرادات وتسهيل حجوزات الضيوف والشركات بالمملكة.'
    },
    relatedSlugs: [
      'direct-hotel-booking-makkah-vs-ota-platforms',
      'corporate-travel-agency-group-room-blocks-makkah',
      'hospitality-investment-vision-2030-makkah-red-sea'
    ]
  },
  {
    day: 20,
    batch: 4,
    publishDate: '2026-11-18',
    slug: 'hospitality-investment-vision-2030-makkah-red-sea',
    coverImage: '/assets/jab-invest-hero.webp',
    category: { en: 'Investment & Vision 2030', ar: 'الاستثمار ورؤية 2030' },
    location: { en: 'Makkah, Al Qunfudhah & Across KSA', ar: 'مكة والقنفذة ومختلف مناطق المملكة' },
    primaryKeyword: { en: 'hospitality investment Makkah Vision 2030', ar: 'الاستثمار الفندقي مكة رؤية 2030' },
    title: {
      en: 'Hospitality Investment in Makkah & the Red Sea Coast Under Saudi Vision 2030: Strategic Partnership Outlook',
      ar: 'الاستثمار الفندقي في مكة وساحل البحر الأحمر ضمن رؤية السعودية 2030: آفاق الشراكات الاستراتيجية'
    },
    metaTitle: {
      en: 'Saudi Hospitality Investment 2030 | Jar Al Bait',
      ar: 'الاستثمار الفندقي ورؤية 2030 بالسعودية | جار البيت'
    },
    metaDescription: {
      en: 'Discover long-term hospitality investment opportunities across Makkah and the Red Sea coast with Jar Al Bait Hotel Group’s multi-sector Saudi ecosystem.',
      ar: 'اكتشف فرص الاستثمار الفندقي والشراكات الاستراتيجية في مكة المكرمة وساحل البحر الأحمر مع مجموعة فنادق جار البيت ومنظومتها متعددة القطاعات وفق رؤية 2030.'
    },
    relatedSlugs: [
      'five-flexible-hotel-operating-leasing-models-saudi-arabia',
      'scaling-high-capacity-hotel-operations-makkah-14480-rooms',
      'oz-park-hotel-al-qunfudhah-red-sea-waterfront-guide'
    ]
  }
];
