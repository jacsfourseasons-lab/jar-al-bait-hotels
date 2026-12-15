import { BLOGS } from './generate-blogs.mjs';

export const AR_MAP = {
  // Header & Navigation
  "English": "English",
  "عربي": "عربي",
  "Choose language": "اختر اللغة",
  "Search": "بحث",
  "opens in a new tab": "يفتح في علامة تبويب جديدة",
  "(opens in a new tab)": "(يفتح في علامة تبويب جديدة)",
  "About Us": "من نحن",
  "Our Business": "أعمالنا",
  "Our Services": "خدماتنا",
  "Our Companies": "شركاؤنا",
  "Our Portfolio": "فنادقنا",
  "Overview": "نظرة عامة",
  "Jar Al Bait Hotel": "فندق جار البيت",
  "Oz Park Hotel": "فندق أوز بارك",
  "Al Jawhara Hotel": "فندق الجوهرة",
  "Investment": "الاستثمار",
  "Media Center": "المركز الإعلامي",
  "Hospitality Journal": "المدونة الفندقية",
  "Latest News": "آخر أخبارنا",
  "Welcoming families, Umrah pilgrims, and group travellers to Jar Al Bait Hotel in Al Aziziyah, Makkah Al Mukarramah with spacious rooms and dedicated 24/7 hospitality.": "نرحب بالعائلات والمعتمرين والمجموعات في فندق جار البيت بحي العزيزية في مكة المكرمة بغرف واسعة وضيافة متواصلة على مدار الساعة.",
  "Enjoy serene Red Sea coastal views and modern Saudi hospitality at Oz Park Hotel on the Al Qunfudhah waterfront, crafted for families and business guests.": "استمتع بإطلالات ساحرة على البحر الأحمر وكرم الضيافة السعودية في فندق أوز بارك على الواجهة البحرية بالقنفذة للعائلات ورجال الأعمال.",
  "Al Jawhara Hotel in Al Qunfudhah combines classic Arabian warmth with attentive guest service for families and road-trip travellers across Makkah Province.": "يجمع فندق الجوهرة في القنفذة بين أصالة الضيافة العربية والخدمة الراقية للعائلات والمسافرين عبر منطقة مكة المكرمة.",
  "Backed by ISO 9001:2015 certified quality management, our operations span a documented track record of 22 hotel properties, 14,480 rooms, and 65,537 beds.": "بمعايير شهادة الجودة ISO 9001:2015 يمتد سجلنا التشغيلي ليشمل 22 منشأة فندقية و14,480 غرفة و65,537 سريراً.",
  "Integrated Hajj and Umrah accommodation, multi-nationality catering, coordinated transport, and dedicated ladies’ services designed around guest comfort.": "حلول متكاملة لإسكان الحجاج والمعتمرين والإعاشة متعددة الجنسيات والنقل المنسق وخدمات الضيافة المخصصة للسيدات.",
  "Five flexible hotel operating and investment models connecting Saudi property owners with experienced hospitality management aligned with Vision 2030.": "خمسة نماذج تشغيل واستثمار فندقي مرنة تربط ملاك الفنادق بخبرات تشغيلية متخصصة تتماشى مع رؤية السعودية 2030.",
  "Jar Al Bait Hotel Al Aziziyah Makkah": "فندق جار البيت العزيزية مكة المكرمة",
  "Oz Park Hotel Al Qunfudhah Waterfront": "فندق أوز بارك الواجهة البحرية بالقنفذة",
  "Al Jawhara Hotel Al Qunfudhah": "فندق الجوهرة محافظة القنفذة",
  "ISO 9001:2015 Hotel Operations": "عمليات فندقية معتمدة وفق ISO 9001:2015",
  "Integrated Umrah and Hajj Services": "خدمات العمرة والحج المتكاملة",
  "Five Flexible Hotel Operating Models": "خمسة نماذج تشغيل فندقي مرنة",
  "Hospitality highlight 1": "إضاءة فندقية 1",
  "Hospitality highlight 2": "إضاءة فندقية 2",
  "Hospitality highlight 3": "إضاءة فندقية 3",
  "Hospitality highlight 4": "إضاءة فندقية 4",
  "Hospitality highlight 5": "إضاءة فندقية 5",
  "Hospitality highlight 6": "إضاءة فندقية 6",
  "Contact Us": "تواصل معنا",
  "Contact us": "تواصل معنا",
  "Show menu button": "زر إظهار القائمة",
  "Tell us what you are looking for...": "أخبرنا عما تبحث عنه...",
  "Skip to main content": "انتقل إلى المحتوى الرئيسي",

  // Footer
  "Our Group": "مجموعتنا",
  "Our Leadership": "فريق القيادة",
  "Our Vision & Values": "رؤيتنا وقيمنا",
  "Our Journey": "رحلتنا",
  "Awards & Recognition": "الجوائز والاعتمادات",
  "Our Companies & Ventures": "شركاؤنا ومشاريعنا",
  "Investment & Partnerships": "الاستثمار والشراكات",
  "Our Hotels": "فنادقنا",
  "Jar Al Bait Hotel — Makkah": "فندق جار البيت — مكة المكرمة",
  "Oz Park Hotel — Al Qunfudhah": "فندق أوز بارك — القنفذة",
  "Al Jawhara Hotel — Al Qunfudhah": "فندق الجوهرة — القنفذة",
  "Quick Links": "روابط تهمك",
  "Home": "الرئيسية",
  "News & Updates": "الأخبار والتحديثات",
  "Business Enquiries": "استفسارات الأعمال",
  "Contact Information": "تواصل معنا",
  "Website:": "الموقع الإلكتروني:",
  "www.jaralbait.com": "www.jaralbait.com",
  "Email:": "البريد الإلكتروني:",
  "info@jaralbait.com": "info@jaralbait.com",
  "Business Contact:": "للتواصل والاستفسارات التجارية:",
  "© 2026 Jar Al Bait Hotel Management & Operations Group. All Rights Reserved.": "© 2026 مجموعة جار البيت لإدارة وتشغيل الفنادق جميع الحقوق محفوظة",
  "Terms & Conditions": "الشروط والأحكام",
  "Terms and Conditions": "الشروط والأحكام",
  "Privacy Policy": "سياسة الخصوصية",
  "Privacy Policy.": "سياسة الخصوصية",
  "Privacy Center": "مركز الخصوصية",
  "Jar Al Bait Hotel Management & Operations Group": "مجموعة جار البيت لإدارة وتشغيل الفنادق",
  "Jar Al Bait Hotel Group": "مجموعة فنادق جار البيت",
  "Linkedin Logo": "لينكدإن",
  "LinkedIn": "لينكدإن",
  "Youtube Logo": "يوتيوب",
  "YouTube": "يوتيوب",
  "Instagram Logo": "إنستغرام",
  "Instagram": "إنستغرام",
  "X Logo": "إكس",
  "X": "إكس",
  "Facebook Logo": "فيسبوك",
  "Facebook": "فيسبوك",
  "TikTok Logo": "تيك توك",
  "TikTok": "تيك توك",
  "Snapchat Logo": "سناب شات",
  "Snapchat": "سناب شات",
  "in.svg": "لينكدإن",
  "instagram.svg": "إنستغرام",

  // Homepage Hero & Sections
  "A Collection of Hospitality Experiences": "ضيافة سعودية ...وتجارب تستحق تعيشها",
  "Discover our diverse hotel portfolio, delivering comfort, quality, and exceptional hospitality.": "اكتشف فنادقنا واستمتع بإقامة تجمع بين الراحة وجودة الخدمات وكرم الضيافة السعودية الأصيلة.",
  "Explore Our Portfolio": "اكتشف فنادقنا",
  "Comprehensive Hospitality Solutions": "حلول ضيافة متكاملة وشاملة",
  "Integrated hotel management, operations, and hospitality services tailored to every need.": "نقدم حلول متكاملة في إدارة وتشغيل الفنادق وخدمات الضيافة المصممة لتلبية كافة الاحتياجات.",
  "Discover Our Services": "اكتشف خدماتنا",
  "Partner in the Future of Hospitality": "شراكات واعدة واستثمارات تصنع قيمة مستدامة",
  "Creating lasting value through strategic investments and trusted hospitality partnerships.": "اكتشف فرص الاستثمار والشراكة معنا في قطاع الضيافة لبناء شراكات ناجحة ومستدامة.",
  "Explore Opportunities": "اكتشف فرص الاستثمار",
  "Invest with Us": "استثمر معنا",
  "ABOUT US": "من نحن",
  "Shaping the Future of Hospitality": "نرتقي بالضيافة ونصنع تجارب استثنائية",
  "Jar Al Bait Hotel Group is a Saudi hospitality group specialising in hotel management, operations, reservations, and integrated accommodation solutions.": "مجموعة فنادق جار البيت هي مجموعة فندقية سعودية متخصصة في إدارة وتشغيل الفنادق وتقديم حلول متكاملة للضيافة والحجوزات لنمنح ضيوفنا تجربة إقامة تجمع بين الراحة والجودة وكرم الضيافة السعودية",
  "Rooted in Makkah and inspired by the Kingdom's Vision 2030, we are committed to delivering exceptional hospitality experiences, building trusted partnerships, and creating lasting value for guests, hotel owners, and businesses.": "من مكة المكرمة بدأت رحلتنا ومنها نواصل طموحنا نحو مستقبل أكثر تميزًا في قطاع الضيافة مستلهمين رؤيتنا من مستهدفات رؤية السعودية 2030 ونعمل على تطوير تجارب الإقامة وبناء شراكات موثوقة تحقق قيمة مستدامة لضيوفنا وشركائنا",
  "Through our operational expertise, hospitality portfolio, and network of partners, we strive to enhance service standards, support the evolving needs of travellers, and contribute to the future of Saudi Arabia's hospitality industry.": "بخبرتنا في إدارة وتشغيل الفنادق وتنوع خدماتنا وشراكاتنا نحرص على تقديم ضيافة تليق بتطلعات ضيوف الرحمن وزوار المملكة ونسعى لأن نكون جزءًا من تطور قطاع الضيافة السعودي ونموه",
  "Show more +": "عرض المزيد +",
  "Show More +": "عرض المزيد +",
  "Show less –": "عرض أقل",
  "More About Us": "اعرف عنا أكثر",
  "EXCELLENCE ACROSS OUR BUSINESSES": "التميز في كافة قطاعات أعمالنا",
  "Hospitality, Innovation, and Growth": "ضيافة متميزة ونمو مستدام",
  "Bringing together hospitality expertise, diverse businesses, and strategic partnerships, Jar Al Bait Hotel Group is committed to delivering exceptional services, creating lasting value, and driving sustainable growth.": "في مجموعة جار البيت الفندقية نجمع بين خبرتنا في قطاع الضيافة وتنوع أعمالنا وشراكاتنا الاستراتيجية لنقدم تجارب استثنائية لضيوفنا ونصنع فرص نمو مستدامة تعزز مكانتنا في قطاع الضيافة السعودي",
  "Discover our hotel management, operations, accommodation, transport, catering, and Hajj and Umrah hospitality solutions.": "نقدم حلول متكاملة في إدارة وتشغيل الفنادق وخدمات الإيواء والنقل والإعاشة وخدمة ضيوف الرحمن خلال رحلات الحج والعمرة",
  "Explore": "استكشف",
  "Discover the diverse businesses and ventures within our network, including Oz for Solutions, Tilal Al Zaitoon Factory, and other business initiatives.": "نفخر بشراكاتنا التي تجمعنا بجهات وشركات من مختلف القطاعات ونعمل معًا على تقديم حلول مبتكرة وتطوير خدماتنا وصناعة فرص جديدة للنمو والنجاح",
  "Explore our portfolio of hotels and hospitality properties, offering comfortable accommodation and memorable guest experiences.": "اكتشف مجموعة فنادقنا واستمتع بإقامة تجمع بين الراحة والمواقع المميزة والخدمات المصممة لتلبية احتياجاتك",
  "Explore opportunities for hospitality investment, hotel management collaboration, and long-term strategic business partnerships.": "اكتشف فرص الاستثمار والشراكة معنا في قطاع الضيافة واستفد من خبراتنا في إدارة وتشغيل الفنادق لبناء شراكات ناجحة ومستدامة",
  "Sunset over a desert golf course at Red Sea Residences": "الاستثمار والشراكات — مجموعة فنادق جار البيت",
  "Latest Updates": "جديد مجموعة جار البيت",
  "Our News": "آخر أخبارنا",
  "Stay informed with the latest news, company announcements, strategic partnerships, and hospitality industry insights from Jar Al Bait Hotel Group.": "تابع أحدث أخبار مجموعة جار البيت الفندقية وتعرف على آخر مشاريعنا وشراكاتنا وتطورات أعمالنا في قطاع الضيافة السعودي",
  "News": "أخبار",
  "NEWS": "أخبار",
  "Read more": "اقرأ المزيد",
  "OUR DESTINATIONS": "فنادقنا",
  "Explore the hospitality portfolio of Jar Al Bait Hotel Group across Makkah Al Mukarramah and Al Qunfudhah. Each property reflects our commitment to comfort, operational excellence, and genuine Saudi hospitality.": "اكتشف فنادق مجموعة جار البيت في مكة المكرمة والقنفذة واستمتع بإقامة تجمع بين الراحة وجودة الخدمات وكرم الضيافة السعودية حيث نحرص على تقديم تجربة مميزة تلبي احتياجات ضيوفنا وتطلعاتهم",
  "Explore the hospitality portfolio of Jar Al Bait Hotel Group, offering comfortable accommodation and welcoming experiences across Makkah and Al Qunfudhah. Each hotel reflects our commitment to quality, guest satisfaction, and genuine Saudi hospitality.": "اكتشف فنادق مجموعة جار البيت في مكة المكرمة والقنفذة واستمتع بإقامة تجمع بين الراحة وجودة الخدمات وكرم الضيافة السعودية حيث نحرص على تقديم تجربة مميزة تلبي احتياجات ضيوفنا وتطلعاتهم",
  "Makkah Al Mukarramah · 1 Hotel": "مكة المكرمة · فندق واحد",
  "Jar Al Bait Hotel (Al Aziziyah)": "فندق جار البيت (حي العزيزية)",
  "Al Qunfudhah · 2 Hotels": "القنفذة · فندقان",
  "Oz Park Hotel · Al Jawhara Hotel": "فندق أوز بارك · فندق الجوهرة",
  "Al Aziziyah, Makkah Al Mukarramah": "حي العزيزية مكة المكرمة",
  "Located in Al Aziziyah, Jar Al Bait Hotel offers spacious rooms, family suites, and convenient facilities, providing comfortable accommodation for pilgrims, families, and group travellers visiting Makkah.": "في قلب حي العزيزية بمكة المكرمة يستقبلك فندق جار البيت بإقامة مريحة وخيارات متنوعة من الغرف والأجنحة المصممة لتناسب الأفراد والعائلات والمجموعات من ضيوف الرحمن وزوار مكة المكرمة",
  "Explore Hotel": "اكتشف الفندق",
  "Al Qunfudhah, Saudi Arabia": "القنفذة",
  "Oz Park Hotel offers comfortable accommodation and welcoming hospitality in Al Qunfudhah, providing a pleasant stay for families, individuals, and business travellers.": "استمتع بإقامة مميزة في فندق أوز بارك على الواجهة البحرية بالقنفذة مع إطلالات ساحرة على البحر الأحمر وغرف مريحة وخدمات ضيافة تلبي تطلعاتك",
  "Al Jawhara Hotel combines comfortable accommodation with attentive service, providing a welcoming environment for families and travellers visiting Al Qunfudhah.": "يستقبلك فندق الجوهرة في محافظة القنفذة بإقامة مريحة وخدمات تلبي احتياجات العائلات والمسافرين الباحثين عن الراحة والضيافة السعودية الأصيلة",
  "Expand Map": "توسيع الخريطة",
  "Map of Jar Al Bait Group hotels in Makkah Al Mukarramah and Al Qunfudhah": "خريطة فنادق مجموعة جار البيت في مكة المكرمة والقنفذة",
  "Map of Jar Al Bait Group hotels in Makkah and Al Qunfudhah": "خريطة فنادق مجموعة جار البيت في مكة المكرمة والقنفذة",
  "Makkah Al Mukarramah": "مكة المكرمة",
  "OUR EXPERIENCE IN NUMBERS": "خبرتنا بالأرقام",
  "A Legacy of Hospitality Excellence": "مسيرة من الخبرة والتميز في الضيافة",
  "22 Hotel Properties": "22 منشأة فندقية",
  "A proven operational track record across 22 hotel properties.": "سجل حافل في إدارة وتشغيل 22 منشأة فندقية",
  "14,480 Rooms Managed & Operated": "14,480 غرفة تمت إدارتها وتشغيلها",
  "Extensive experience managing and operating hotel accommodation at scale.": "خبرة واسعة في إدارة وتشغيل آلاف الغرف الفندقية وتقديم خدمات إقامة بمعايير عالية",
  "65,537 Bed Capacity": "65,537 سريرًا",
  "Combined accommodation capacity across our operational track record.": "طاقة استيعابية كبيرة تعكس خبرتنا في إدارة مرافق الإيواء وخدمة أعداد متنوعة من الضيوف",
  "These figures represent the group's historical hotel operations portfolio, as documented in the Jar Al Bait B2B Company Profile, rather than its current hotel portfolio.": "تعكس هذه الأرقام إجمالي خبراتنا التشغيلية السابقة والحالية في إدارة الفنادق والمنشآت الفندقية وفق الملف التعريفي للمجموعة ولا تمثل عدد الفنادق التابعة للمجموعة حاليًا",
  "Stay Connected": "ابقَ على تواصل",
  "@theredsea": "@jaralbait",
  "@jaralbait": "@jaralbait",
  "Rosewood adds another distinct stay to AMAALA’s growing hospitality collection, with 110 pool villas, eight dining venues and a signature Asaya spa set between the Tabuk mountains and Saudi’s northwest coast. Discover @RosewoodAMAALA via the link in bio. @AMAALA_SA": "تجربة ضيافة استثنائية تجمع بين الأصالة السعودية وأعلى معايير الراحة والخدمة الفندقية المتكاملة لضيوفنا الكرام.",
  "Today, we welcomed the first @Etihad Airways flight from Abu Dhabi to #RedSeaInternationalAirport. The new service adds another international connection to RSI’s growing network, making travel to @VisitRedSea and @AMAALA_SA even easier, with flights increasing to twice weekly later this month.": "نرحب بضيوفنا المسافرين من مختلف أنحاء العالم ونحرص على تقديم خدمات استقبال وإقامة فندقية متكاملة تلبي كافة تطلعاتهم.",
  "A new distinction for @DesertRockResort. 🇸🇦 Conceived, designed and developed in Saudi Arabia, it has become the first resort in the Kingdom to earn Three MICHELIN Keys, the Guide’s highest hotel distinction, while also winning the 2026 MICHELIN Architecture & Design Award. @Shebara retained Two Keys, alongside @NujumaReserve and @SixSensesSouthernDunes. @TheStRegisRedSea retained One Key, while @EDITIONRedSeaResort enters this year’s selection with One. A proud milestone for our teams and partners, and another step in strengthening Saudi Arabia’s presence on the global tourism map. Explore our National Day offers via the link in bio.": "إنجاز جديد يعكس التزامنا الراسخ بالتميز الفندقي والجودة التشغيلية وفق أعلى المعايير المعتمدة في قطاع الضيافة بالمملكة العربية السعودية. 🇸🇦",
  "The Red Sea Hospital is now open, delivered in partnership with Dr. Sulaiman Al Habib Medical Services Group (@HMGhospitals), which will manage and operate the facility. From emergency and surgical care to specialized clinics and digital health services, the hospital will serve guests, employees, residents, and neighboring communities. Discover more via the link in bio.": "نواصل تعزيز شراكاتنا الاستراتيجية لتقديم خدمات متكاملة ترتقي بجودة الحياة وتدعم راحة وسلامة الضيوف والمجتمع.",
  "@AMAALAYachtClub is now open. 🛥️ With 119 berths, capacity for superyachts over 100 meters and a landmark clubhouse designed by @HKSarchitects, AYC brings a new international yachting hub to @AMAALA_SA on Saudi Arabia’s northwest coast. Now welcoming founding members and visiting yachts. Explore more via the link in bio.": "وجهات ضيافة متميزة على ساحل البحر الأحمر توفر تجارب إقامة عصرية وخدمات فندقية متكاملة للعائلات والمسافرين.",
  "Abu Dhabi to Red Sea International Airport in three hours. 🌊💚 From 4 October, @Etihad Airways will fly directly to Red Sea International Airport, with services increasing to twice weekly later that month. This new international connection means an easier journey to our destinations for travelers from around the world. Flights are available to book now via the link in bio.": "رحلات ميسّرة وخدمات نقل واستقبال متكاملة تضمن لضيوفنا تجربة سفر وإقامة سلسة ومريحة منذ لحظة الوصول.",
  "The second resort to welcome guests at AMAALA, @SixSenses.AMAALA brings together 100 suites and villas, 25 branded residences, a Six Senses Spa and a mangrove lagoon at the heart of Triple Bay – just 45 minutes by car from AlWajh International Airport. Designed by U+A Architects, with interiors by Studio Carter, the resort draws on traditional Saudi coastal communities to create a village-like setting that brings guests closer to the landscape and to one another. Book your stay via the link in bio. @AMAALA_SA": "تصاميم فندقية مستوحاة من أصالة الضيافة السعودية في المدن الساحلية، توفر أجواءً عائلية دافئة ومرافق متكاملة.",
  "Together with @DarkSky_Intl, we have launched the world’s first DarkSky Approved Resort certification. @DesertRockResort and @NujumaReserve, at @VisitRedSea are the first resorts globally to earn it. The certification recognizes responsible outdoor lighting that protects natural night skies and wildlife while supporting exceptional stargazing experiences, reflecting our approach to regenerative tourism. Discover more via the link in bio.": "نلتزم بتطبيق أعلى معايير الجودة والاستدامة في إدارة وتشغيل مرافقنا الفندقية لتقديم تجربة إقامة لا تُنسى.",
  "A first for AMAALA. @SixSenses.AMAALA is now the wellness destination’s first LEED Platinum-certified hotel. Built using natural materials and modular construction, the resort was designed to limit ground disturbance and reduce extensive on-site work. Seven additional hotels at the destination, plus AMAALA Yacht Club and Corallium Marine Life Institute, are also on track to achieve LEED Platinum status. @AMAALA_SA": "اعتمادات دولية وشهادات جودة تعكس التزامنا بالتميز المؤسسي والكفاءة التشغيلية عبر كافة منشآتنا الفندقية.",
  "One of five resorts currently welcoming guests on Shura Island, @InterContinentalRedSea features 210 rooms and suites, five distinctive restaurants, SPA InterContinental, and direct access to the destination’s unforgettable experiences. Book your InterContinental summer escape via the link in bio. @VisitRedSea": "غرف فسيحة وأجنحة عائلية ومطاعم متميزة وخدمات ضيافة متكاملة ترحب بضيوفنا في مكة المكرمة والقنفذة.",
  "CONNECT WITH US": "تواصل معنا",
  "Let's Create Better Hospitality Together": "معًا نصنع مستقبل الضيافة",
  "Whether you're looking for accommodation, hotel management expertise, or strategic partnership opportunities, Jar Al Bait Hotel Group is ready to connect.": "سواء كنت تبحث عن إقامة مميزة أو ترغب في التعاون معنا في إدارة وتشغيل الفنادق أو استكشاف فرص الاستثمار والشراكات يسعدنا تواصلك ونتطلع لأن نكون جزءًا من نجاحك",
  "Partner With Us": "شركاء النجاح",
  "Partner with us": "شركاء النجاح",
  "Our Services — Jar Al Bait Hotel Group": "خدماتنا — مجموعة فنادق جار البيت",
  "Investment & Partnerships — Jar Al Bait Hotel Group": "الاستثمار والشراكات — مجموعة فنادق جار البيت",
  "Our Companies — Jar Al Bait Hotel Group": "شركاؤنا — مجموعة فنادق جار البيت",
  "Our Portfolio — Jar Al Bait Hotel Group": "فنادقنا — مجموعة فنادق جار البيت",
  "Who We Are — Jar Al Bait Hotel Management & Operations Group": "من نحن — مجموعة جار البيت لإدارة وتشغيل الفنادق",
  "twitter": "منصة إكس",
  "Jar Al Bait Hospitality Investment": "الاستثمار الفندقي — مجموعة جار البيت",
  "Jar Al Bait Hotel Portfolio Overview": "نظرة عامة على فنادق مجموعة جار البيت",
  "Mr. Khalid Abdul Majeed Al Badani — Leadership That Inspires Excellence": "الأستاذ خالد عبدالمجيد البداني — قيادة بخبرة تصنع الفرق",
  "Our Vision — Jar Al Bait Hotel Group": "رؤيتنا — مجموعة فنادق جار البيت",
  "Our Mission — Jar Al Bait Hotel Group": "رسالتنا — مجموعة فنادق جار البيت",
  "Our Companies & Ventures — Jar Al Bait Hotel Group": "شركاؤنا ومشاريعنا — مجموعة فنادق جار البيت",
  "Overview — Jar Al Bait Hotel Group": "نظرة عامة — مجموعة فنادق جار البيت",
  "Previous slide": "الشريحة السابقة",
  "Next slide": "الشريحة التالية",
  "Hotel locations by city": "مواقع الفنادق حسب المدينة",
  "Scroll left": "التمرير لليسار",
  "Scroll right": "التمرير لليمين",

  // Newsletter & Forms
  "Subscribe to get the latest news and updates right to your inbox.": "اشترك في النشرة البريدية وتابع آخر أخبار مجموعة فنادق جار البيت ومشاريعنا وعروضنا وتحديثاتنا أولاً بأول",
  "First Name": "الاسم الأول",
  "Last Name": "اسم العائلة",
  "Last Name Error": "يرجى إدخال اسم العائلة",
  "E-mail address": "البريد الإلكتروني",
  "Email Address": "البريد الإلكتروني",
  "Email": "البريد الإلكتروني",
  "Error message": "يرجى التحقق من الحقل",
  "By submitting this form, you confirm that you have read and agreed to our": "بالضغط على إرسال فإنك توافق على",
  "and": "و",
  "reCaptcha Error": "خطأ في التحقق",
  "Submit": "اشترك الآن",
  "Submitting...": "جاري الإرسال...",
  "Subscription confirmed!": "تم تأكيد الاشتراك بنجاح!",
  "We’ll keep you posted with our latest news and updates.": "سنوافيك بأحدث أخبارنا وتحديثاتنا أولاً بأول.",
  "Subscribe Another Email": "تسجيل بريد إلكتروني آخر",
  "Something went wrong": "حدث خطأ غير متوقع",
  "Please try again in a moment.": "يرجى المحاولة مرة أخرى بعد قليل.",
  "Try Again": "حاول مرة أخرى",
  "Enquiry Type": "نوع الاستفسار",
  "Enquiry": "نوع الاستفسار",
  "Hotel Management & Operations": "إدارة وتشغيل الفنادق",
  "Hotel Marketing & Sales": "التسويق والمبيعات الفندقية",
  "Reservations & Revenue Management": "إدارة الحجوزات والإيرادات",
  "Group Accommodation": "إسكان المجموعات والشركات",
  "Operating & Investment Partnerships": "شراكات التشغيل والاستثمار",
  "Other Services": "خدمات أخرى",
  "Company / Hotel Name": "اسم الشركة / الفندق",
  "Company Name": "اسم الشركة",
  "Phone Number": "رقم الجوال",
  "Phone Error": "يرجى إدخال رقم جوال صحيح",
  "Message": "اكتب لنا تفاصيل استفسارك",
  "Type your message here": "اكتب لنا تفاصيل استفسارك",
  "Subscribe to receive our latest updates, exclusive offers, and personalized content delivered straight to you.": "أرغب في استقبال آخر أخبار المجموعة والعروض والتحديثات عبر البريد الإلكتروني",
  "Send Enquiry": "إرسال الاستفسار",
  "Submit Enquiry": "إرسال الاستفسار",
  "Thank you! Your request is submitted.": "شكراً لك! تم استلام استفسارك بنجاح.",
  "Thank you!\u2028Your request is submitted.": "شكراً لك! تم استلام استفسارك بنجاح.",
  "Our team regularly reviews all submissions. We will get back to you with the information or assistance you need.": "يقوم فريقنا بمراجعة جميع الاستفسارات بانتظام، وسنتواصل معك قريباً لتزويدك بالمعلومات والمساعدة المطلوبة.",
  "Send New Message": "إرسال استفسار جديد",
  "I would like to talk about": "كيف نقدر نخدمك؟",
  "Marketing": "التسويق",
  "Media": "الإعلام",
  "Other": "أخرى",
  "Business Partnership": "شراكة أعمال",
  "Investment Opportunities": "فرص استثمارية",
  "General Enquiry": "استفسار عام",
  "For more information about Jar Al Bait Hotel Management & Operations Group and to explore hospitality or partnership opportunities, please reach out to us using": "يسعدنا تواصلك، للمزيد عن مجموعة جار البيت وخدماتنا في إدارة وتشغيل الفنادق أو استكشاف فرص الاستثمار والشراكات – فريقنا جاهز للإجابة عن استفساراتك ومساعدتك في اختيار الحل الأنسب لاحتياجاتك",
  "For more information about Red Sea Global and to explore opportunities, please reach out to us using": "يسعدنا تواصلك، للمزيد عن مجموعة جار البيت وخدماتنا في إدارة وتشغيل الفنادق أو استكشاف فرص الاستثمار والشراكات – فريقنا جاهز للإجابة عن استفساراتك ومساعدتك في اختيار الحل الأنسب لاحتياجاتك",
  "the form or links below.": "",
  "Learn more": "اكتشف المزيد",

  // About Us Page
  "Who We Are": "من نحن",
  "A Legacy of Trust. A Commitment to Hospitality Excellence.": "إرث من الثقة.. والتزام راسخ بالتميز في الضيافة.",
  "LEADERSHIP": "القيادة",
  "Leadership That Inspires Excellence": "قيادة بخبرة تصنع الفرق",
  "Jar Al Bait Hotel Management & Operations Group is guided by the leadership of": "تقود مجموعة جار البيت لإدارة وتشغيل الفنادق رؤية طموحة بقيادة",
  ", alongside a team of experienced executives and board members committed to advancing the group's vision and long-term growth.": "إلى جانب فريق من القيادات التنفيذية والخبرات المتخصصة التي تعمل على تطوير أعمال المجموعة وتحقيق أهدافها الاستراتيجية",
  "Mr. Khalid Abdul Majeed Al Badani": "الأستاذ خالد عبدالمجيد البداني",
  "Mr. Khalid Abdul Majeed Al Badani — Leadership": "الأستاذ خالد عبدالمجيد البداني — القيادة",
  "Our executive leadership brings together expertise in hotel management, hospitality operations, business development, and strategic investments, ensuring that every aspect of our business reflects our commitment to quality, innovation, and operational excellence.": "تجمع قيادتنا بين الخبرة في إدارة وتشغيل الفنادق وتطوير الأعمال والاستثمارات الاستراتيجية ونعمل بروح الفريق الواحد على رفع كفاءة التشغيل وتطوير جودة الخدمات وتعزيز مكانة المجموعة في قطاع الضيافة السعودي",
  "Together, they continue to strengthen our hospitality portfolio, build trusted partnerships, and create new opportunities for sustainable growth.": "نؤمن بأن النجاح يبدأ بفريق متميز ورؤية واضحة لذلك نحرص على بناء بيئة عمل تشجع على الابتكار وتطوير الكفاءات وتعزيز الشراكات وفتح آفاق جديدة للنمو المستدام",
  "Our Vision": "رؤيتنا",
  "To become the most trusted hospitality management and operating partner, recognised for overcoming complex operational challenges, delivering exceptional guest experiences, and creating lasting value across Saudi Arabia's hospitality sector.": "أن نكون من أبرز المجموعات السعودية في إدارة وتشغيل الفنادق ونقدم تجارب ضيافة استثنائية ترتقي بتطلعات ضيوفنا وتساهم في تطوير قطاع الضيافة بالمملكة بما يتماشى مع رؤية السعودية 2030",
  "Our Mission": "رسالتنا",
  "To empower professional hospitality teams, deliver seamless experiences for pilgrims and travellers, and transform hotel properties into efficiently managed, high-performing assets through innovation, expertise, and operational excellence.": "نلتزم بتقديم خدمات ضيافة متكاملة تجمع بين الجودة والاحترافية وكرم الضيافة السعودية ونعمل على تطوير كفاءة التشغيل وتمكين الكوادر وابتكار حلول تلبي احتياجات ضيوفنا وشركائنا وتحقق قيمة مستدامة للجميع",
  "WHAT DEFINES US": "ما يميزنا",
  "Our Values": "قيمنا الراسخة",
  "Our values are the foundation of our business, guiding our decisions, shaping our partnerships, and defining the hospitality experiences we deliver.": "قيمنا هي الأساس الذي نبني عليه نجاحنا ونطور من خلاله أعمالنا وشراكاتنا ونحرص على تطبيقها في كل ما نقدمه لنصنع تجارب ضيافة مميزة ونحقق نجاحات مستدامة",
  "Trust": "الثقة",
  "Leadership": "الريادة",
  "Innovation": "الابتكار",
  "Collaboration": "التعاون",
  "01 — Trust": "01 — الثقة",
  "02 — Leadership": "02 — الريادة",
  "03 — Innovation": "03 — الابتكار",
  "04 — Collaboration": "04 — التعاون",
  "01 — Core Value": "01 — الثقة",
  "We build lasting relationships through transparency, integrity, and accountability, ensuring that our partners receive reliable information and clear operational reporting.": "نبني علاقات طويلة الأمد مع ضيوفنا وشركائنا تقوم على المصداقية والشفافية والوفاء بالالتزامات ونحرص على أن تكون الثقة أساس كل تعاملاتنا",
  "02 — Core Value": "02 — الريادة",
  "We approach every challenge with vision, experience, and strategic thinking, making informed decisions that support operational excellence and long-term success.": "نسعى دائمًا للتميز في قطاع الضيافة من خلال رؤية طموحة وقرارات مدروسة وخبرات متخصصة تساعدنا على تطوير أعمالنا وتحقيق نجاحات مستدامة",
  "03 — Core Value": "03 — الابتكار",
  "We embrace modern hospitality practices, new technologies, and creative solutions that improve guest satisfaction, enhance efficiency, and support business growth.": "نواكب التطورات في قطاع الضيافة ونتبنى الحلول التقنية والأفكار المبتكرة التي تساهم في تحسين جودة الخدمات ورفع كفاءة التشغيل وتقديم تجارب أفضل لضيوفنا",
  "04 — Core Value": "04 — التعاون",
  "We believe in working hand in hand with our clients, employees, and partners, combining expertise and shared ambitions to achieve meaningful results.": "نؤمن بأن النجاح يتحقق بتكامل الجهود لذلك نعمل بروح الفريق الواحد ونعزز التعاون مع موظفينا وشركائنا لتحقيق أهداف مشتركة وبناء علاقات ناجحة ومستدامة",
  "OUR STORY": "قصتنا",
  "A Journey Built on Trust and Hospitality": "مسيرة من الثقة والتميز في عالم الضيافة",
  "From our beginnings in Makkah to a growing hotel portfolio and extensive operational experience, Jar Al Bait's journey reflects years of dedication, ambition, and continuous growth.": "من مكة المكرمة بدأت رحلتنا ومنها انطلقنا نحو آفاق أوسع في قطاع الضيافة وعلى مدار السنوات تطورت خبراتنا وتوسعت أعمالنا لنواصل مسيرتنا بطموح يعكس أصالة الضيافة السعودية",
  "2010 — The Beginning of Our Journey": "2010 — بداية مسيرتنا",
  "Where It All Began": "من هنا بدأت الحكاية",
  "Jar Al Bait began its journey in 2010 at Al Rajhi Center in Makkah, establishing its presence in the hospitality industry through hotel reservations, accommodation marketing, and room sales.": "بدأت رحلة مجموعة جار البيت عام 2010 من قلب مكة المكرمة وتحديدًا من مركز البلدي حيث كانت انطلاقتنا في خدمات الحجوزات الفندقية وتسويق مرافق الإيواء والمبيعات الفندقية لخدمة ضيوف الرحمن",
  "During its first six years, the company worked with different hotels and accommodation properties, developing valuable industry relationships and building the foundation for its future growth.": "وخلال سنواتنا الأولى عملنا مع العديد من الفنادق ومنشآت الإيواء واكتسبنا خبرات عملية ساعدتنا على بناء علاقات قوية في قطاع الضيافة ووضع أساس متين لنمونا المستقبلي",
  "2016 — Our First Hotel": "2016 — أول فندق يحمل اسمنا",
  "A New Chapter in Hospitality": "بداية مرحلة جديدة في الضيافة",
  "In 2016, Jar Al Bait reached a significant milestone with the acquisition of its first hotel, officially named Jar Al Bait Hotel.": "في عام 2016 شهدت مسيرتنا محطة مهمة مع الاستحواذ على أول فندق للمجموعة والذي حمل رسميًا اسم فندق جار البيت لتبدأ مرحلة جديدة من النمو والتوسع",
  "This marked the company's transition from hotel reservation and marketing services toward hotel ownership and operations, strengthening its position in the hospitality sector.": "ومثلت هذه الخطوة انتقالنا من تقديم خدمات الحجوزات والتسويق الفندقي إلى إدارة وتشغيل الفنادق بشكل مباشر مما عزز خبراتنا في قطاع الضيافة",
  "2017 — A Milestone in Hotel Operations": "2017 — إنجاز بارز في العمليات الفندقية",
  "Expanding Our Operational Expertise": "توسع جديد وخبرات أكبر",
  "In 2017, Jar Al Bait took on the management and operation of Al Kiswah Towers in Makkah, marking a major step forward in the company's hospitality journey.": "في عام 2017 تولت مجموعة جار البيت إدارة وتشغيل أبراج الكسوة في مكة المكرمة في خطوة مهمة عززت حضورنا في قطاع الضيافة ووسعت نطاق خبراتنا التشغيلية",
  "With 5,500 rooms and a capacity of 25,500 beds, the project demonstrated Jar Al Bait's ability to handle large-scale hotel operations and accommodation requirements.": "وبطاقة استيعابية بلغت 5500 غرفة و25500 سرير شكل هذا المشروع محطة بارزة في مسيرتنا وأكد قدرتنا على إدارة المنشآت الفندقية الكبرى وتلبية احتياجات أعداد كبيرة من الضيوف",
  "2023 — Expanding to Al Qunfudhah": "2023 — التوسع نحو القنفذة",
  "The Launch of Al Jawhara Hotel": "انطلاقة فندق الجوهرة",
  "In 2023, Jar Al Bait expanded its hospitality portfolio with the establishment of Al Jawhara Hotel in Al Qunfudhah.": "في عام 2023 واصلت مجموعة جار البيت توسعها من خلال تأسيس فندق الجوهرة في محافظة القنفذة لتبدأ مرحلة جديدة من حضورنا في قطاع الضيافة خارج مكة المكرمة",
  "This milestone represented another important step in the group's growth, extending its hospitality presence beyond Makkah and creating new opportunities in the regional hotel market.": "ومثلت هذه الخطوة امتدادًا لطموحنا في تطوير محفظتنا الفندقية والوصول إلى وجهات جديدة وتقديم تجارب إقامة مميزة تلبي احتياجات مختلف الضيوف",
  "2026 — A New Era of Growth": "2026 — مرحلة جديدة من النمو والتوسع",
  "The Creation of Oz Park Hotel": "انطلاقة فندق أوز بارك",
  "In 2026, Jar Al Bait continued its expansion with the creation of Oz Park Hotel in Al Qunfudhah.": "في عام 2026 واصلت مجموعة جار البيت مسيرتها في التوسع من خلال تأسيس فندق أوز بارك على الواجهة البحرية بمحافظة القنفذة ليكون إضافة مميزة إلى محفظتنا الفندقية",
  "The addition of this new property reflects the group's ongoing ambition to develop its hospitality portfolio, strengthen its presence across Saudi Arabia, and create welcoming experiences for a wider range of travellers.": "ويعكس الفندق طموحنا في تطوير تجارب الضيافة والارتقاء بجودة الإقامة من خلال موقعه المميز وإطلالاته البحرية وخدماته المصممة لتلبية تطلعات ضيوفنا",
  "OUR COMMITMENT TO THE KINGDOM": "التزامنا تجاه المملكة",
  "Aligned With Saudi Vision 2030": "نساهم في تحقيق مستهدفات رؤية السعودية 2030",
  "Jar Al Bait Hotel Management & Operations Group is committed to supporting the ambitions of Saudi Vision 2030 through hospitality development, operational excellence, and improved accommodation services.": "في مجموعة جار البيت نواكب تطلعات المملكة من خلال تطوير خدمات الضيافة ورفع كفاءة إدارة وتشغيل الفنادق بما يساهم في تحسين تجربة الضيوف وتعزيز جودة الخدمات الفندقية",
  "By strengthening hotel management capabilities, supporting the needs of Hajj and Umrah visitors, creating opportunities for hospitality professionals, and contributing to tourism growth, we aspire to play a meaningful role in the Kingdom's evolving hospitality landscape.": "نعمل على تطوير الكفاءات الوطنية وتقديم خدمات مميزة لضيوف الرحمن ودعم نمو قطاع السياحة والضيافة بما يتماشى مع مستهدفات رؤية السعودية 2030",
  "Our continued focus on quality, innovation, and strategic partnerships reflects our commitment to a more dynamic and competitive Saudi hospitality industry.": "ومن خلال التزامنا بالجودة والابتكار وبناء شراكات استراتيجية نطمح إلى المساهمة في تطوير قطاع ضيافة سعودي أكثر تنافسية واستدامة",
  "OUR ACHIEVEMENTS": "إنجازاتنا واعتماداتنا",
  "Recognition Built on Excellence": "التميز والجودة أساس أعمالنا",
  "Over the years, Jar Al Bait's commitment to hospitality, quality management, and operational performance has been acknowledged through industry recognition and professional certifications.": "نحرص في مجموعة جار البيت على تطبيق معايير عالية في إدارة وتشغيل المنشآت الفندقية ونعمل باستمرار على تحسين جودة الخدمات وتطوير الأداء بما يلبي تطلعات ضيوفنا وشركائنا",
  "These achievements reflect our dedication to maintaining high standards, building trust, and continuously improving our services.": "وتعكس شهاداتنا وجوائزنا التزامنا بالجودة والتميز وحرصنا على تطوير خدماتنا وتعزيز ثقة ضيوفنا وشركائنا",
  "ISO 9001:2015 — Quality Management": "شهادة الأيزو ISO 9001:2015 لإدارة الجودة",
  "Our company profile records ISO 9001:2015 quality management certification and related accreditation references, reflecting our commitment to structured processes, operational consistency, and service quality.": "حصلت مجموعتنا على شهادة الأيزو ISO 9001:2015 التي تعكس التزامنا بتطبيق معايير إدارة الجودة وتطوير العمليات التشغيلية والتحسين المستمر لمستوى الخدمات",
  "Booking.com — Recognition of Excellence": "جائزة التميز من Booking.com",
  "Jar Al Bait Hotel received a Booking.com recognition award acknowledging its hospitality performance and contribution to guest satisfaction.": "حصل فندق جار البيت على جائزة تقدير الأداء المتميز من منصة Booking.com تقديرًا لجودة الخدمات الفندقية ومستوى رضا الضيوف",
  "GET IN TOUCH": "تواصل معنا",
  "Get in Touch": "تواصل معنا",
  "Get in touch": "تواصل معنا",
  "Let's Build the Future of Hospitality Together.": "معًا نصنع مستقبل الضيافة",
  "To learn more about Jar Al Bait Hotel Management & Operations Group, explore our hospitality portfolio, or discuss business opportunities, please get in touch.": "لمعرفة المزيد عن مجموعة جار البيت لإدارة وتشغيل الفنادق، أو استكشاف فنادقنا، أو مناقشة فرص التعاون والأعمال، يسعدنا تواصلكم معنا.",

  // Our Portfolio Page
  "OUR PORTFOLIO": "فنادقنا",
  "A Legacy of Hospitality. A Future of Possibilities.": "ضيافة سعودية تجمع بين الأصالة والتميز",
  "OVERVIEW": "نظرة عامة",
  "A Portfolio Built on Experience and Trust": "فنادق مميزة وتجارب إقامة متنوعة",
  "Jar Al Bait Hotel Management & Operations Group brings together a diverse hospitality portfolio backed by extensive experience in hotel management and operations across Makkah and the wider region.": "تضم مجموعة جار البيت محفظة فندقية متنوعة تجمع بين جودة الخدمات والمواقع المميزة وكرم الضيافة السعودية لنقدم لضيوفنا تجربة إقامة مريحة في مكة المكرمة والقنفذة",
  "Our track record includes hotel properties of different sizes and categories, from large-scale accommodation facilities to properties serving families, business travellers, and pilgrims.": "من مكة المكرمة التي تستقبل ضيوف الرحمن إلى القنفذة بإطلالاتها الساحرة على البحر الأحمر نقدم خيارات إقامة متنوعة تناسب الأفراد والعائلات والمجموعات وتلبي احتياجات الزوار ورجال الأعمال",
  "With a commitment to operational excellence and guest satisfaction, our portfolio reflects the experience, reliability, and dedication that define Jar Al Bait.": "نحرص في جميع فنادقنا على توفير بيئة مريحة وخدمات تلبي تطلعات ضيوفنا مع اهتمام مستمر بجودة التشغيل وتطوير تجربة الإقامة لنكون دائمًا جزءًا من ذكرياتهم الجميلة",
  "By the Numbers": "خبراتنا الفندقية بالأرقام",
  "Properties included in our operational track record.": "سجل حافل في إدارة وتشغيل 22 منشأة فندقية",
  "Hotel Properties": "منشأة فندقية",
  "Hotel rooms managed and operated across our portfolio history.": "خبرة واسعة في إدارة وتشغيل آلاف الغرف الفندقية وتقديم خدمات إقامة بمعايير عالية",
  "Rooms Operated": "غرفة فندقية",
  "Combined accommodation capacity across our historical operations.": "طاقة استيعابية كبيرة تعكس خبرتنا في إدارة مرافق الإيواء وخدمة أعداد متنوعة من الضيوف",
  "Bed Capacity": "سريرًا",
  "Flexible hotel operating and partnership models developed for different property requirements.": "حلول تشغيل مرنة تناسب احتياجات كل منشأة فندقية وتساعد على رفع كفاءة الأداء",
  "Operating Models": "نماذج تشغيلية",
  "Figures represent our historical operational track record.": "تعكس هذه الأرقام إجمالي خبراتنا التشغيلية السابقة والحالية في إدارة الفنادق والمنشآت الفندقية وفق الملف التعريفي للمجموعة ولا تمثل عدد الفنادق التابعة للمجموعة حاليًا",
  "Discover Our Hotels": "اكتشف فنادقنا",
  "Our hotel portfolio reflects our dedication to providing comfortable accommodation and exceptional hospitality experiences.": "تعكس فنادق مجموعة جار البيت التزامنا بتقديم تجارب إقامة تجمع بين الراحة وجودة الخدمات وكرم الضيافة السعودية",
  "With properties in Makkah and Al Qunfudhah, we welcome families, pilgrims, business travellers, and guests seeking convenience, quality, and genuine Saudi hospitality.": "من مكة المكرمة إلى القنفذة نستقبل ضيوف الرحمن والعائلات والمسافرين ورجال الأعمال في فنادق توفر خيارات إقامة متنوعة تناسب احتياجاتهم وتطلعاتهم",
  "MAKKAH AL MUKARRAMAH": "مكة المكرمة",
  "Located in Al Aziziyah, Jar Al Bait Hotel offers spacious rooms, family suites, and convenient facilities for pilgrims, families, and groups visiting Makkah.": "في حي العزيزية بمكة المكرمة يستقبلك فندق جار البيت بإقامة مريحة وخيارات متنوعة من الغرف والأجنحة المصممة لتناسب الأفراد والعائلات والمجموعات من ضيوف الرحمن وزوار مكة المكرمة",
  "AL QUNFUDHAH": "القنفذة",
  "A LEGACY OF HOTEL OPERATIONS": "إرث حافل في تشغيل الفنادق",
  "Experience Across Every Scale of Hospitality": "خبرات واسعة في إدارة وتشغيل مختلف المنشآت الفندقية",
  "Our operational history includes 22 hotel properties, reflecting our experience in managing accommodation requirements across different property sizes, operating models, and seasonal demands.": "يمتد سجلنا التشغيلي ليشمل 22 منشأة فندقية بمختلف أحجامها ومستوياتها مما يعكس خبرتنا في إدارة العمليات اليومية وتلبية احتياجات الضيوف خلال المواسم المختلفة",
  "From major hotel towers to individual hospitality properties, each assignment has contributed to our understanding of operational performance, guest expectations, and the complexities of large-scale accommodation.": "من الفنادق الكبرى ذات الطاقة الاستيعابية العالية إلى المنشآت الفندقية المتخصصة اكتسبنا خبرات متنوعة ساعدتنا على تطوير أساليب التشغيل ورفع كفاءة الخدمات وتحسين تجربة الضيوف",
  "Operating Model: Lease & Supervision": "التأجير والإشراف التشغيلي",
  "MAKKAH AL MUKARRAMAH • 5,500 Rooms | 25,500 Beds": "مكة المكرمة | 5,500 غرفة | 25,500 سرير",
  "Al Kiswah Towers Hotel": "أبراج الكسوة",
  "One of the largest properties in our documented operational portfolio, demonstrating our experience in supervising high-capacity hospitality facilities.": "من أبرز المشاريع في سجلنا التشغيلي حيث اكتسبنا خبرة واسعة في إدارة وتشغيل المنشآت الفندقية الكبرى والتعامل مع أعداد كبيرة من الضيوف خلال مواسم الحج والعمرة",
  "MAKKAH AL MUKARRAMAH • 1,321 Rooms | 8,000 Beds": "مكة المكرمة | 1,321 غرفة | 8,000 سرير",
  "Meridien Towers Makkah": "أبراج الميريديان مكة",
  "A major hotel property within our operational track record, reflecting our experience in large-scale hotel supervision and accommodation management.": "مشروع فندقي بارز ضمن سجل خبراتنا التشغيلية يعكس خبرتنا في الإشراف على المنشآت الفندقية الكبرى وتنسيق العمليات التشغيلية وتقديم خدمات إقامة تلبي احتياجات الضيوف",
  "Operating Model: Annual Investment": "الاستثمار السنوي",
  "MAKKAH AL MUKARRAMAH • 1,100 Rooms | 5,000 Beds": "مكة المكرمة | 1,100 غرفة | 5,000 سرير",
  "Al Rajhi Center Hotel": "فندق مركز الراجحي",
  "An extensive hotel operation within our historical portfolio, representing our experience in year-round hospitality investment and accommodation operations.": "أحد المشاريع الفندقية ضمن خبراتنا في الاستثمار والتشغيل السنوي حيث عملنا على إدارة العمليات الفندقية وتطوير الأداء التشغيلي وتلبية احتياجات الضيوف على مدار العام",
  "Operating Model: Lease & Marketing": "التأجير والتسويق",
  "MAKKAH AL MUKARRAMAH • 890 Rooms | 3,560 Beds": "مكة المكرمة | 890 غرفة | 3,560 سريرًا",
  "Anwar Al Aseel Hotel": "فندق أنوار الأصيل",
  "Part of our operational history, reflecting our experience in hotel leasing, accommodation marketing, and managing room inventory for different guest markets.": "أحد المشاريع ضمن سجلنا في التأجير والتسويق الفندقي حيث ساهمنا في تطوير أعمال الحجوزات وتعزيز الإشغال وإدارة قنوات البيع للوصول إلى شرائح متنوعة من الضيوف",
  "Discover the Experience Behind Our Portfolio": "ضيافة مميزة تبدأ من هنا",
  "Whether you are looking for comfortable accommodation, group bookings, or hospitality partnership opportunities, our team would be delighted to assist you.": "سواء كنت تبحث عن إقامة مريحة أو ترغب في حجز غرف للمجموعات أو استكشاف فرص التعاون والاستثمار في قطاع الضيافة يسعدنا تواصلك وفريقنا جاهز للإجابة عن استفساراتك ومساعدتك في اختيار ما يناسب احتياجاتك",
  "View": "استكشف",

  // Our Services Page
  "Integrated Hospitality Solutions, Built on Experience and Excellence.": "حلول ضيافة متكاملة.. بُنيت على الخبرة والتميز.",
  "OUR APPROACH": "منهجيتنا",
  "Complete Hospitality Management. One Trusted Partner.": "إدارة ضيافة متكاملة.. شريك واحد موثوق.",
  "At Jar Al Bait Hotel Management & Operations Group, we provide integrated hospitality solutions designed to support hotel owners, improve operational performance, and enhance the guest experience.": "في مجموعة جار البيت لإدارة وتشغيل الفنادق، نقدم حلول ضيافة متكاملة صُممت لدعم ملاك الفنادق، ورفع كفاءة الأداء التشغيلي، والارتقاء بتجربة الضيف.",
  "From complete hotel management and daily operations to marketing, reservations, and revenue optimisation, our expertise covers the essential aspects of running a successful hospitality business.": "بدءاً من الإدارة الفندقية الشاملة والعمليات اليومية وصولاً إلى التسويق والحجوزات وتعظيم الإيرادات، تغطي خبراتنا كافة الجوانب الأساسية لإدارة منشآت الضيافة بنجاح.",
  "With extensive experience across properties of different sizes and operating models, we combine professional management, market knowledge, and flexible partnerships to deliver lasting value.": "وبفضل خبرتنا الواسعة عبر منشآت فندقية متنوعة الأحجام ونماذج التشغيل، نجمع بين الإدارة الاحترافية والمعرفة العميقة بالسوق والشراكات المرنة لتحقيق قيمة مستدامة.",
  "IN NUMBERS": "في أرقام",
  "Our Core Capabilities": "قدراتنا الأساسية",
  "Properties included in our historical operational track record.": "منشأة فندقية ضمن سجلنا التشغيلي التاريخي الموثق.",
  "14,480 Rooms Operated": "14,480 غرفة مُشغّلة",
  "Experience managing and operating accommodation at scale.": "خبرة واسعة في إدارة وتشغيل مرافق الإيواء على نطاق كبير.",
  "5 Operating Models": "5 نماذج تشغيلية",
  "Flexible partnership structures designed around each property's needs.": "هياكل شراكة مرنة مصممة لتلائم احتياجات كل منشأة فندقية.",
  "End-to-End Hotel Management": "إدارة فندقية شاملة ومتكاملة",
  "Integrated support from reservations and marketing to daily operations and guest services.": "دعم متكامل يبدأ من الحجوزات والتسويق ويمتد إلى العمليات اليومية وخدمات الضيوف.",
  "Statistics reflect our documented operational track record.": "تعكس هذه الإحصائيات سجلنا التشغيلي الموثق.",
  "OUR EXPERTISE": "خبراتنا المتخصصة",
  "Expertise Across Every Aspect of Hospitality": "خبرة شاملة في كافة جوانب قطاع الضيافة",
  "Our integrated capabilities cover the key areas of hotel management, commercial performance, and guest services. We provide flexible solutions that help hotel owners and business partners operate efficiently, strengthen their market presence, and deliver exceptional hospitality.": "تغطي قدراتنا المتكاملة المجالات الرئيسية لإدارة الفنادق والأداء التجاري وخدمات الضيوف، حيث نقدم حلولاً مرنة تساعد ملاك الفنادق وشركاء الأعمال على التشغيل بكفاءة، وتعزيز حضورهم في السوق، وتقديم ضيافة استثنائية.",
  "01 — Hotel Management & Operations": "01 — إدارة وتشغيل الفنادق",
  "Operations • Staff Management • Guest Services": "العمليات اليومية • إدارة الكوادر • خدمات الضيوف",
  "02 — Hotel Marketing & Sales": "02 — التسويق والمبيعات الفندقية",
  "Digital Marketing • Distribution • Brand Visibility": "التسويق الرقمي • قنوات التوزيع • تعزيز العلامة التجارية",
  "03 — Reservations & Revenue Management": "03 — إدارة الحجوزات والإيرادات",
  "Booking Management • Pricing • Occupancy Optimisation": "إدارة الحجوزات • استراتيجيات التسعير • تعظيم نسب الإشغال",
  "04 — Integrated Hospitality Services": "04 — خدمات الضيافة المساندة المتكاملة",
  "Accommodation • Transportation • Catering • Hajj & Umrah": "الإيواء • النقل والمواصلات • الإعاشة • خدمات الحج والعمرة",
  "PROFESSIONAL HOSPITALITY SOLUTIONS": "حلول ضيافة احترافية",
  "Comprehensive solutions designed to manage, operate, market, and support hospitality properties while enhancing operational efficiency and guest satisfaction.": "حلول شاملة صُممت لإدارة وتشغيل وتسويق ودعم المنشآت الفندقية مع تعزيز الكفاءة التشغيلية ورفع مستوى رضا الضيوف.",
  "Complete hotel management solutions covering daily operations, staff supervision, service quality, guest experience, and operational performance.": "حلول متكاملة لإدارة الفنادق تشمل العمليات اليومية، والإشراف على الموظفين، وجودة الخدمة، وتجربة الضيف، والأداء التشغيلي.",
  "Strategic hotel marketing, digital campaigns, online visibility, and sales initiatives designed to attract guests, strengthen brand positioning, and increase booking opportunities.": "تسويق فندقي استراتيجي وحملات رقمية وتعزيز الظهور الإلكتروني ومبادرات مبيعات مصممة لاستقطاب الضيوف وترسيخ مكانة العلامة التجارية وزيادة فرص الحجوزات.",
  "03 — Reservations & Booking Management": "03 — إدارة الحجوزات وقنوات التوزيع",
  "Professional reservation management across direct booking channels, online travel agencies, and corporate accounts to streamline bookings and improve occupancy.": "إدارة احترافية للحجوزات عبر قنوات الحجز المباشر ووكالات السفر الإلكترونية وحسابات الشركات لتسهيل إجراءات الحجز ورفع معدلات الإشغال.",
  "04 — Revenue & Pricing Management": "04 — إدارة الإيرادات والتسعير",
  "Strategic room pricing, seasonal rate planning, occupancy analysis, and revenue optimisation designed to strengthen hotel profitability and commercial performance.": "تسعير استراتيجي للغرف، وتخطيط الأسعار الموسمية، وتحليل معدلات الإشغال، وتعظيم الإيرادات لتعزيز ربحية الفندق وأدائه التجاري.",
  "05 — Hotel Staff & Guest Services": "05 — الكوادر الفندقية وخدمات الضيوف",
  "Operational staffing, employee supervision, service coordination, and guest experience management focused on maintaining consistent hospitality standards.": "توفير الكوادر التشغيلية، والإشراف على الموظفين، وتنسيق الخدمات، وإدارة تجربة الضيف مع التركيز على الحفاظ على أعلى معايير الضيافة.",
  "06 — Corporate & Group Accommodation": "06 — إسكان الشركات والمجموعات",
  "Tailored accommodation solutions for travel agencies, tour operators, companies, institutions, and organised groups, supported by coordinated reservations and booking arrangements.": "حلول إيواء مخصصة لوكالات السفر ومنظمي الرحلات والشركات والمؤسسات والمجموعات المنظمة، مدعومة بترتيبات حجز وتنسيق متكاملة.",
  "07 — Hajj & Umrah Hospitality": "07 — ضيافة الحج والعمرة",
  "Integrated accommodation and hospitality coordination for pilgrims and group organisers, supporting smooth arrangements throughout their journeys to the Holy Cities.": "تنسيق متكامل لخدمات الإيواء والضيافة لضيوف الرحمن ومنظمي الحملات، بما يضمن سلاسة الترتيبات طوال رحلتهم إلى المدينتين المقدستين.",
  "08 — Transportation & Logistics": "08 — النقل والخدمات اللوجستية",
  "Coordinated transportation arrangements for individuals and groups, supporting airport transfers, hotel transportation, and scheduled travel requirements.": "ترتيبات نقل منسقة للأفراد والمجموعات، تشمل الاستقبال والتوديع في المطارات، والنقل الفندقي، ومتطلبات التنقل المجدولة.",
  "09 — Catering & Food Services": "09 — خدمات التموين والإعاشة",
  "Catering and meal coordination solutions designed to accommodate different guest preferences, nationalities, and group requirements.": "حلول متكاملة للتموين وتنسيق الوجبات الغذائية مصممة لتلبية مختلف أذواق الضيوف وجنسياتهم ومتطلبات المجموعات.",
  "10 — Tours & Travel Coordination": "10 — تنسيق الجولات السياحية والسفر",
  "Organised local tours, cultural experiences, and travel arrangements designed to enrich guests' stays and provide additional convenience.": "جولات محلية منظمة وتجارب ثقافية وترتيبات سفر مصممة لإثراء إقامة الضيوف وتوفير أعلى مستويات الراحة.",
  "11 — Dedicated Ladies' Services": "11 — خدمات مخصصة للسيدات",
  "Specialised guest assistance and request coordination provided with attention to privacy, comfort, and individual guest needs.": "خدمات مساندة وتنسيق طلبات مخصصة تُقدم بأعلى درجات العناية بالخصوصية والراحة وتلبية احتياجات الضيفات.",
  "FLEXIBLE HOSPITALITY PARTNERSHIPS": "شراكات ضيافة مرنة",
  "Five Models. One Commitment to Excellence.": "خمسة نماذج تشغيلية.. والتزام واحد بالتميز.",
  "Every hotel has unique operational requirements and business objectives. Our flexible partnership models are designed to align with each property's needs, operating season, and long-term goals.": "لكل فندق متطلباته التشغيلية وأهدافه التجارية الخاصة؛ ولذلك صممنا نماذج شراكة مرنة تتوافق مع احتياجات كل منشأة وموسمها التشغيلي وأهدافها طويلة الأمد.",
  "01 — Management & Operations": "01 — الإدارة والتشغيل",
  "Complete daily hotel management through our operational teams, allowing property owners to retain ownership while benefiting from professional hospitality expertise.": "إدارة يومية متكاملة للفندق عبر فرقنا التشغيلية المتخصصة، مما يتيح لملاك العقارات الاحتفاظ بالملكية مع الاستفادة من خبرتنا الفندقية الاحترافية.",
  "02 — Lease & Supervision": "02 — التأجير والإشراف التشغيلي",
  "Hotel leasing and operational supervision arrangements designed to provide property owners with agreed returns while reducing their direct operational responsibilities.": "اتفاقيات تأجير وإشراف تشغيلي فندقي صُممت لتزويد ملاك العقارات بعوائد متفق عليها مع تقليل أعباء المسؤوليات التشغيلية المباشرة عنهم.",
  "03 — Lease & Marketing": "03 — التأجير والتسويق",
  "Property leasing combined with dedicated marketing, reservations, and sales management to strengthen occupancy and commercial performance.": "تأجير المنشآت الفندقية مع إدارة متخصصة للتسويق والحجوزات والمبيعات لتعزيز معدلات الإشغال والأداء التجاري.",
  "04 — Annual Investment": "04 — الاستثمار السنوي",
  "Year-round hotel operating arrangements focused on sustainable occupancy, operational continuity, and long-term business performance.": "ترتيبات تشغيل واستثمار فندقي على مدار العام تركز على استدامة الإشغال والاستمرارية التشغيلية والأداء التجاري طويل الأمد.",
  "05 — Seasonal Investment": "05 — الاستثمار الموسمي",
  "Flexible hospitality investment arrangements focused on high-demand periods, including Ramadan and Hajj, to capture seasonal business opportunities.": "ترتيبات استثمار فندقي مرنة تركز على مواسم الذروة عالية الطلب مثل شهر رمضان المبارك وموسم الحج لاقتناص الفرص التجارية الموسمية.",
  "Let's Build Better Hospitality Together.": "لنبني معاً تجربة ضيافة أرقى.",
  "Whether you're seeking professional hotel management, marketing expertise, reservation support, or an operating partner, our team is ready to explore the right solution for your business.": "سواء كنت تبحث عن إدارة فندقية احترافية، أو خبرة تسويقية، أو دعم في الحجوزات، أو شريك تشغيلي موثوق، فإن فريقنا مستعد لبحث الحل الأنسب لأعمالك.",

  // Our Companies & Ventures Page
  "Diverse Businesses. Shared Ambitions. Endless Possibilities.": "أعمال متنوعة.. طموحات مشتركة.. وآفاق بلا حدود.",
  "Diversifying Opportunities. Creating Lasting Value.": "تنويع الفرص.. وصناعة قيمة مستدامة.",
  "Jar Al Bait Hotel Management & Operations Group brings together a growing network of businesses and ventures across technology, food production, hospitality, tourism, and construction.": "تجمع مجموعة جار البيت لإدارة وتشغيل الفنادق شبكة متنامية من الشركات والمشاريع عبر قطاعات التقنية، والصناعات الغذائية، والضيافة، والسياحة، والمقاولات والإنشاءات.",
  "Through innovation, strategic collaboration, and a shared commitment to excellence, our businesses contribute to different sectors while creating opportunities for long-term growth.": "ومن خلال الابتكار والتعاون الاستراتيجي والالتزام المشترك بالتميز، تسهم شركاتنا في تطوير قطاعات متعددة مع خلق فرص واعدة للنمو طويل الأمد.",
  "Our diversified business network reflects our ambition to develop meaningful partnerships, strengthen operational capabilities, and contribute to Saudi Arabia's evolving business landscape.": "وتعكس شبكة أعمالنا المتنوعة طموحنا لبناء شراكات هادفة، وتعزيز القدرات التشغيلية، والمساهمة الفاعلة في المشهد الاقتصادي المتطور بالمملكة العربية السعودية.",
  "LEADING SECTORS": "القطاعات الرئيسية",
  "Diverse Expertise. One Shared Vision.": "خبرات متنوعة.. تجمعها رؤية واحدة.",
  "Our business network brings together specialised companies and ventures across four key sectors, united by a commitment to quality, innovation, and sustainable growth.": "تضم شبكة أعمالنا شركات ومشاريع متخصصة في أربعة قطاعات رئيسية، يجمعها التزام راسخ بالجودة والابتكار والنمو المستدام.",
  "01 — Technology & IT Solutions": "01 — التقنية وحلول المعلومات",
  "Supporting digital transformation through software development, IT services, and innovative technology solutions that help businesses operate efficiently and grow.": "دعم التحول الرقمي من خلال تطوير البرمجيات وخدمات تقنية المعلومات والحلول التقنية المبتكرة التي تساعد الشركات على العمل بكفاءة والنمو.",
  "02 — Food Industry": "02 — الصناعات الغذائية والإعاشة",
  "Bringing together food manufacturing, production, and dining businesses focused on quality products, reliable services, and exceptional customer experiences.": "تطوير مشاريع تصنيع وإنتاج الأغذية والمطاعم التي تركز على جودة المنتجات وموثوقية الخدمات وتقديم تجارب متميزة للعملاء.",
  "03 — Hospitality": "03 — الضيافة والسياحة",
  "Creating meaningful travel and hospitality experiences through tourism services, destination experiences, and integrated travel solutions.": "ابتكار تجارب سفر وضيافة متكاملة من خلال الخدمات السياحية وتنظيم الرحلات وحلول السفر الشاملة.",
  "04 — Construction & Contracting": "04 — الإنشاءات والمقاولات",
  "Supporting construction and development through contracting services, project execution, and practical solutions designed to meet evolving business and infrastructure needs.": "دعم مشاريع البناء والتطوير عبر خدمات المقاولات وتنفيذ المشاريع وتقديم حلول عملية تلبي احتياجات الأعمال والبنية التحتية المتنامية.",
  "INTEGRATED EXCELLENCE": "تكامل التميز",
  "Discover the businesses and ventures within our wider network, each contributing specialised expertise, products, and services across different industries.": "تعرّف على الشركات والمشاريع ضمن شبكتنا الواسعة، حيث تسهم كل شركة بخبرات ومنتجات وخدمات متخصصة في قطاعها.",
  "All Companies": "جميع الشركات",
  "Technology & IT Solutions": "التقنية وحلول المعلومات",
  "Food Industry": "الصناعات الغذائية",
  "Hospitality": "الضيافة والسياحة",
  "Construction & Contracting": "الإنشاءات والمقاولات",
  "TECHNOLOGY & IT SOLUTIONS": "التقنية وحلول المعلومات",
  "Software Development & IT Solutions": "تطوير البرمجيات وحلول تقنية المعلومات",
  "Oz for Solutions": "شركة أوز للحلول (Oz for Solutions)",
  "Oz for Solutions delivers software development, digital solutions, and IT services designed to help businesses modernise their operations, enhance efficiency, and embrace new technologies.": "تقدم شركة أوز للحلول خدمات تطوير البرمجيات والحلول الرقمية وخدمات تقنية المعلومات المصممة لمساعدة الشركات على تحديث عملياتها ورفع كفاءتها وتبني التقنيات الحديثة.",
  "Discover More": "اكتشف المزيد",
  "FOOD INDUSTRY": "الصناعات الغذائية",
  "Food Manufacturing & Production": "تصنيع وإنتاج المواد الغذائية",
  "Tilal Al Zaitoon Oil Factory": "مصنع تلال الزيتون للزيوت",
  "Tilal Al Zaitoon Oil Factory focuses on food oil production and manufacturing, with an emphasis on product quality and dependable production practices.": "يتخصص مصنع تلال الزيتون في إنتاج وتصنيع الزيوت الغذائية، مع التركيز العالي على جودة المنتج وتطبيق أفضل ممارسات الإنتاج الموثوقة.",
  "Food & Dining Experiences": "تجارب الضيافة والمطاعم",
  "Diwan Mada Restaurant": "مطعم ديوان مدى",
  "Diwan Mada Restaurant brings together food and dining experiences, providing a welcoming environment centred around quality and customer satisfaction.": "يقدم مطعم ديوان مدى تجارب طعام وضيافة مميزة في أجواء ترحيبية تركز على الجودة العالية ورضا العملاء.",
  "Food Industry & Products": "الصناعات والمنتجات الغذائية",
  "Tilal Al Jaouf": "تلال الجوف",
  "Tilal Al Jaouf represents our wider interests in the food industry, focusing on opportunities in food products and related commercial activities.": "تمثل تلال الجوف امتداد استثماراتنا في قطاع الصناعات الغذائية، مع التركيز على الفرص الواعدة في المنتجات الغذائية والأنشطة التجارية المرتبطة بها.",
  "HOSPITALITY & TOURISM": "الضيافة والسياحة",
  "Travel & Tourism Services": "خدمات السفر والسياحة",
  "Mada Siyahi": "مدى سياحي",
  "Mada Siyahi focuses on hospitality and tourism services, supporting travel coordination, visitor experiences, and tourism-related opportunities.": "تتخصص مدى سياحي في خدمات الضيافة والسياحة، ودعم تنسيق السفر، وإثراء تجارب الزوار، وتطوير الفرص المرتبطة بالقطاع السياحي.",
  "CONSTRUCTION & CONTRACTING": "الإنشاءات والمقاولات",
  "Construction & Contracting Solutions": "حلول الإنشاءات والمقاولات",
  "JACS Company": "شركة جاكس للمقاولات (JACS)",
  "JACS Company operates in the construction and contracting sector, focusing on project execution, quality workmanship, and reliable solutions that support commercial and infrastructure development.": "تعمل شركة جاكس (JACS) في قطاع الإنشاءات والمقاولات، مع التركيز على تنفيذ المشاريع وجودة الإتقان وتقديم حلول موثوقة تدعم تطوير المشاريع التجارية والبنية التحتية.",
  "STRATEGIC RELATIONSHIPS": "علاقات استراتيجية",
  "Our Partners": "شركاء النجاح",
  "Building strong business relationships is central to our approach. Through collaboration with recognised brands and industry partners, we aim to strengthen our capabilities, expand opportunities, and deliver lasting value.": "يمثل بناء العلاقات التجارية القوية ركيزة أساسية في منهجيتنا؛ فمن خلال التعاون مع العلامات التجارية المرموقة وشركاء القطاع، نهدف إلى تعزيز قدراتنا وتوسيع الفرص وتقديم قيمة مستدامة.",
  "Holiday Inn": "هوليداي إن (Holiday Inn)",
  "Hospitality Partner": "شريك الضيافة",
  "OUR PRESENCE": "تواجدنا الجغرافي",
  "Our Offices": "مكاتبنا",
  "With a presence across key cities in Saudi Arabia, Jar Al Bait Hotel Management & Operations Group remains connected to business opportunities, hospitality markets, and partners throughout the Kingdom.": "من خلال تواجدنا في المدن الرئيسية بالمملكة العربية السعودية، تظل مجموعة جار البيت لإدارة وتشغيل الفنادق على اتصال وثيق بفرص الأعمال وأسواق الضيافة والشركاء في مختلف أنحاء المملكة.",
  "Makkah": "مكة المكرمة",
  "Makkah Al Mukarramah, Saudi Arabia": "مكة المكرمة، المملكة العربية السعودية",
  "Jeddah": "جدة",
  "Jeddah, Saudi Arabia": "جدة، المملكة العربية السعودية",
  "Riyadh": "الرياض",
  "Riyadh, Saudi Arabia": "الرياض، المملكة العربية السعودية",
  "Yanbu": "ينبع",
  "Yanbu, Saudi Arabia": "ينبع، المملكة العربية السعودية",
  "Al Qunfudhah": "القنفذة",
  "Let's Build New Opportunities Together.": "لنبني معاً فرصاً جديدة وواعدة.",
  "Whether you're exploring business collaborations, strategic partnerships, or opportunities across our companies and ventures, we'd be pleased to hear from you.": "سواء كنت تستكشف فرص التعاون التجاري أو الشراكات الاستراتيجية أو الفرص المتاحة عبر شركاتنا ومشاريعنا، يسعدنا تواصلك معنا.",

  // Investment & Partnerships Page
  "INVEST WITH US": "استثمر معنا",
  "INVEST IN THE FUTURE": "استثمر في المستقبل",
  "Building Lasting Value Through Hospitality Partnerships": "شراكات واعدة واستثمارات تصنع قيمة مستدامة",
  "Jar Al Bait Hotel Management & Operations Group offers a trusted platform for hospitality investment, hotel management collaboration, and strategic business partnerships across Makkah, Al Qunfudhah, and the wider Kingdom of Saudi Arabia.": "تقدم مجموعة جار البيت لإدارة وتشغيل الفنادق فرص استثمار وشراكات استراتيجية في قطاع الضيافة انطلاقًا من خبرتنا في مكة المكرمة والقنفذة ونسعى من خلالها إلى تطوير المنشآت الفندقية ورفع كفاءتها التشغيلية وتحقيق أفضل العوائد لشركائنا",
  "Backed by an operational track record since 2010 — spanning 22 hotel properties, 14,480 managed and operated rooms, and a combined accommodation capacity of 65,537 beds — alongside a diversified group ecosystem across hospitality, tourism, technology, food production, and construction, we help hotel owners and investors transform properties into high-performing assets.": "منذ عام 2010 بنينا خبرة تشغيلية تشمل إدارة وتشغيل 22 منشأة فندقية بإجمالي 14480 غرفة وطاقة استيعابية بلغت 65537 سريرًا وتعكس هذه الأرقام سجل أعمالنا التشغيلي السابق والحالي الذي ساعدنا على تطوير حلول تناسب احتياجات ملاك الفنادق والمستثمرين",
  "Every partnership is underpinned by structured operational processes (ISO 9001:2015 certified), transparent reporting, revenue optimization, and five flexible operating models tailored to each property’s commercial objectives and seasonal demand.": "نعتمد على أساليب تشغيل منظمة ومعايير جودة تتوافق مع شهادة ISO 9001:2015 ونقدم خمسة نماذج مرنة للإدارة والتشغيل والاستثمار مع التركيز على وضوح التقارير وتحسين الإيرادات وبناء شراكات طويلة الأمد تلبي تطلعات شركائنا",
  "Key Performance Milestones": "أبرز إنجازاتنا",
  "Operational & Partnership Highlights": "خبراتنا وأعمالنا بالأرقام",
  "22 Properties": "22 منشأة فندقية",
  "Hotel properties included in our historical operational track record across Makkah and Al Qunfudhah.": "سجل حافل في إدارة وتشغيل 22 منشأة فندقية ضمن خبراتنا التشغيلية السابقة والحالية في مكة المكرمة والقنفذة",
  "14,480 Rooms": "14,480 غرفة فندقية",
  "Hotel rooms managed and operated across our hospitality portfolio history.": "خبرة واسعة في إدارة وتشغيل آلاف الغرف الفندقية وتقديم خدمات إقامة بمعايير عالية",
  "65,537 Beds": "65,537 سريرًا",
  "Combined accommodation capacity managed across our historical operations, including major hotel towers.": "طاقة استيعابية كبيرة تعكس خبرتنا في إدارة مرافق الإيواء وخدمة أعداد متنوعة من الضيوف",
  "Flexible hotel operating and partnership frameworks: Management & Operations, Lease & Supervision, Lease & Marketing, Annual Investment, and Seasonal Investment.": "حلول مرنة تشمل الإدارة والتشغيل والتأجير والإشراف التشغيلي والتأجير والتسويق والاستثمار السنوي والموسمي لتناسب احتياجات كل منشأة فندقية",
  "3 Group Hotels": "3 فنادق ضمن المجموعة",
  "Owned and operated hospitality properties: Jar Al Bait Hotel (Makkah), Oz Park Hotel (Al Qunfudhah), and Al Jawhara Hotel (Al Qunfudhah).": "تضم محفظتنا الفندقية فندق جار البيت في مكة المكرمة وفندق أوز بارك وفندق الجوهرة في محافظة القنفذة",
  "4 Business Sectors": "4 قطاعات أعمال",
  "Diversified group capabilities spanning Hospitality & Tourism, Technology & IT Solutions, Food Industry, and Construction & Contracting.": "تتنوع أعمالنا وشراكاتنا بين الضيافة والسياحة والتقنية وحلول المعلومات والصناعات الغذائية والإنشاءات والمقاولات",
  "6 Sister Companies": "6 شركات شقيقة",
  "Specialized ventures supporting our ecosystem: Oz for Solutions, Tilal Al Zaitoon, Diwan Mada, Tilal Al Jaouf, Mada Siyahi, and JACS Company.": "تضم منظومتنا شركات ومشاريع متنوعة تشمل شركة أوز للحلول ومصنع تلال الزيتون ومطعم ديوان مدى وتلال الجوف ومدى سياحي وشركة جاكس للمقاولات",
  "ISO 9001:2015": "ISO 9001:2015",
  "Certified quality management system ensuring structured operational processes, accountability, and continuous improvement.": "نلتزم بتطبيق معايير إدارة الجودة وتطوير العمليات التشغيلية والتحسين المستمر للارتقاء بمستوى خدماتنا وتعزيز كفاءة أعمالنا",
  "Global Alliances": "شراكات وعلاقات استراتيجية",
  "Strategic hospitality collaborations including our partnership with Holiday Inn in Al Qunfudhah and Booking.com Recognition of Excellence.": "نعمل على بناء علاقات تعاون مع علامات تجارية وجهات رائدة في قطاع الضيافة بما يعزز خبراتنا ويفتح آفاقًا جديدة للنمو ومن أبرزها هوليداي إن ومنصة Booking.com",
  "Hospitality, Tourism, Innovation": "الضيافة والسياحة والابتكار",
  "Vision 2030 Alignment & Hospitality Growth": "نواكب رؤية السعودية 2030 ونساهم في نمو قطاع الضيافة",
  "Aligned with the ambitions of Saudi Vision 2030, Jar Al Bait Hotel Management & Operations Group is committed to strengthening hospitality capacity, elevating service standards, and creating sustainable investment opportunities across the Kingdom’s growing religious travel and regional tourism sectors.": "انطلاقًا من مستهدفات رؤية السعودية 2030 نعمل في مجموعة جار البيت على تطوير قطاع الضيافة من خلال رفع كفاءة إدارة وتشغيل الفنادق وتحسين جودة الخدمات وتقديم حلول استثمارية تساهم في نمو السياحة وتعزيز الطاقة الاستيعابية للمنشآت الفندقية في المملكة",
  "Through our integrated hotel management services, specialized sister companies, and strategic partnerships, we support the evolving accommodation needs of Hajj and Umrah pilgrims, families, and business travellers in Makkah and regional destinations such as Al Qunfudhah.": "ومن خلال خبراتنا التشغيلية وشراكاتنا الاستراتيجية نحرص على تلبية احتياجات ضيوف الرحمن والزوار ورجال الأعمال عبر تقديم حلول إقامة متكاملة وخدمات ضيافة تواكب تطلعاتهم في مكة المكرمة والقنفذة",
  "Every partnership we build is shaped by our values of trust, leadership, innovation, and collaboration — empowering hotel owners and investors to achieve sustainable asset performance and lasting value.": "ونواصل مسيرتنا مستندين إلى قيمنا في الثقة والريادة والابتكار والتعاون لبناء شراكات ناجحة وتطوير فرص استثمارية مستدامة تحقق قيمة طويلة الأمد لملاك الفنادق والمستثمرين وتساهم في مستقبل قطاع الضيافة السعودي",
  "Flexible Collaboration": "شراكات مرنة تناسب طموحاتك",
  "Investment & Partnership Opportunities": "فرص استثمارية وشراكات تصنع النجاح",
  "Hotel Operating Models": "نماذج تشغيل الفنادق",
  "Annual & Seasonal Investment": "الاستثمار السنوي والموسمي",
  "Strategic Partnerships": "الشراكات الاستراتيجية",
  "Hospitality Operations": "العمليات الفندقية",
  "Five Flexible Hotel Operating Models": "خمسة نماذج مرنة لإدارة وتشغيل الفنادق",
  "We offer hotel owners and real estate investors five proven operating and partnership frameworks: Full Hotel Management & Operations, Lease & Supervision, Lease & Marketing, Annual Investment Partnerships, and Seasonal Investment Partnerships tailored for peak Hajj and Umrah demand in Makkah and regional hospitality markets.": "نقدم لملاك الفنادق والمستثمرين خمسة نماذج تشغيلية مرنة تناسب احتياجات كل منشأة وتشمل الإدارة والتشغيل والتأجير والإشراف التشغيلي والتأجير والتسويق والاستثمار السنوي والموسمي بهدف رفع كفاءة التشغيل وتحسين العوائد وبناء شراكات مستدامة",
  "Asset Performance": "الاستثمار الفندقي",
  "Annual & Seasonal Hospitality Investments": "فرص استثمارية تناسب مختلف المواسم",
  "From year-round hotel investments such as our 1,100-room Al Rajhi Center Hotel operation to high-capacity lease and supervision assignments including Al Kiswah Towers (5,500 rooms) and Meridien Towers Makkah (1,321 rooms), we structure agreements that balance commercial returns, occupancy optimization, and professional property stewardship.": "نوفر حلول استثمار فندقي مرنة تشمل عقود التشغيل والاستثمار السنوي إلى جانب الفرص الموسمية خلال شهر رمضان المبارك وموسم الحج ونعمل على تطوير خطط تشغيل وتسعير مدروسة تساعد على رفع نسب الإشغال وتحسين الإيرادات وتحقيق أفضل استفادة من الأصول الفندقية",
  "Strategic Alliances & Multi-Sector Ventures": "شراكات متنوعة وفرص نمو مشتركة",
  "Beyond hotel management, Jar Al Bait collaborates with international hospitality brands such as Holiday Inn in Al Qunfudhah and develops specialized ventures across software and IT solutions (Oz for Solutions), food production and dining (Tilal Al Zaitoon, Diwan Mada, Tilal Al Jaouf), travel services (Mada Siyahi), and contracting (JACS Company).": "نوسع آفاق التعاون من خلال بناء شراكات استراتيجية في قطاعات الضيافة والسياحة والتقنية والصناعات الغذائية والإنشاءات ونعمل مع شركائنا على تبادل الخبرات وتطوير المشاريع والاستفادة من الفرص الواعدة بما يحقق قيمة مستدامة ويدعم نمو الأعمال",
  "Building Trusted Strategic Alliances": "شراكات موثوقة تصنع فرص النجاح",
  "We believe that strong partnerships are the cornerstone of sustainable hospitality growth. Our collaborations with hotel owners, institutional investors, travel operators, and global hospitality brands such as Holiday Inn reflect our commitment to transparency, operational reliability, and shared success.": "نؤمن في مجموعة جار البيت بأن الشراكات الناجحة هي أساس النمو المستدام لذلك نحرص على بناء علاقات استراتيجية مع ملاك الفنادق والمستثمرين وشركات السياحة والعلامات التجارية الرائدة ونعمل مع شركائنا على تبادل الخبرات وتطوير الأعمال وفتح آفاق جديدة للاستثمار",
  "By combining deep regional market expertise in Makkah and Al Qunfudhah with disciplined operational execution and ISO 9001:2015 certified management practices, we create enduring alliances that deliver consistent guest satisfaction and long-term commercial value.": "ومن خلال خبرتنا في إدارة وتشغيل الفنادق ومعرفتنا بالسوق السعودي نعمل على تطوير شراكات تقوم على الثقة والشفافية والالتزام بمعايير الجودة بما يساهم في تحسين الأداء وتحقيق قيمة مستدامة لجميع الأطراف",
  "Explore Our Companies": "تعرف على شركائنا",
  "Invest in the Future of Hospitality": "استثمر في مستقبل الضيافة",
  "Connect with Jar Al Bait Hotel Management & Operations Group to discuss hotel operating models, annual or seasonal investments, and strategic business partnerships.": "تواصل مع مجموعة جار البيت لإدارة وتشغيل الفنادق لمناقشة نماذج تشغيل الفنادق، أو فرص الاستثمار السنوي والموسمي، أو الشراكات الاستراتيجية.",

  // Search, Media Center, & Shared UI
  "All Results": "جميع النتائج",
  "View More": "عرض المزيد",
  "$ Results": "$ نتيجة",
  "0 Results": "0 نتيجة",
  "Most Relevant": "الأكثر صلة",
  "Newest": "الأحدث",
  "Oldest": "الأقدم",
  "Load More": "تحميل المزيد",
  "No results": "لا توجد نتائج",
  "Sorry, we couldn't find any matches": "عذراً، لم نتمكن من العثور على نتائج مطابقة",
  "Go Home": "العودة للرئيسية",
  "Popular search:": "عمليات البحث الشائعة:",
  "Destinations": "الوجهات",
  "Vision 2030": "رؤية 2030",
  "Investments": "الاستثمارات",
  "Clear search field": "مسح حقل البحث",
  "WELCOME": "مرحباً بكم",
  "Films": "الأفلام المرئية",
  "Watch": "مشاهدة",
  "All publications": "جميع المنشورات",
  "Blog": "المدونة",
  "Media coverage": "التغطية الإعلامية",
  "Insights": "رؤى وتقارير",
  "Resources": "الموارد والملفات",
  "Most recent": "الأحدث",
  "Least recent": "الأقدم",
  "Download": "تحميل",
  "Awards & Certifications": "الجوائز والشهادات",
  "All Awards": "جميع الجوائز",
  "DESIGN": "التصميم",
  "Image Gallery": "معرض الصور",
  "Close modal": "إغلاق النافذة",

  // News headlines on Home / Search / Media Center
  "Red Sea Global completes modernization of AlWajh International Airport": "استكمال مشروع تحديث وتطوير مطار الوجه الدولي لتعزيز الربط الجوي الإقليمي",
  "Red Sea Global achieves major carbon reduction milestone": "تحقيق إنجاز بارز في خفض الانبعاثات الكربونية وتعزيز الاستدامة التشغيلية",
  "The Red Sea EDITION Named on Condé Nast Traveler’s 2026 Hot List": "إدراج فندق ذا ريد سي إديشن ضمن قائمة أفضل الفنادق العالمية لعام 2026",
  "Red Sea Global unveils ‘Red Sea Health’ with first facility opening at new airport": "إطلاق منظومة الرعاية الصحية المتكاملة بافتتاح أول منشأة طبية حديثة",
  "Nujuma, a Ritz Carlton Reserve opens its doors at The Red Sea": "افتتاح منتجع نجومه ريتز كارلتون ريزيرف لاستقبال الضيوف",
  "Global leads community": "مبادرات تنمية المجتمع المحلي وتمكين الكفاءات الوطنية",

  // Legal Pages (Terms & Conditions, Privacy Policy, Privacy Center)
  "Terms and Conditions | Red Sea Global": "الشروط والأحكام | مجموعة جار البيت لإدارة وتشغيل الفنادق",
  "Privacy Policy | Red Sea Global": "سياسة الخصوصية | مجموعة جار البيت لإدارة وتشغيل الفنادق",
  "Privacy Center Red Sea Global": "مركز الخصوصية | مجموعة جار البيت لإدارة وتشغيل الفنادق",
  "Continue to the original privacy request service.": "المتابعة إلى خدمة طلبات الخصوصية وحماية البيانات.",
  "Open Privacy Center ↗": "فتح مركز الخصوصية ↗",
  "Red Sea Global (\"RSG\", \"We”, \"Our\", Us\") is registered in the Kingdom of Saudi Arabia and has its registered office address at 5th Floor, MU04 Tower, ITCC Complex, AlRaidah Digital City, Al Nakhil District 3807, Riyadh 12382 – 6726, Saudi Arabia These Terms & Conditions of Use (“Terms of Use”) govern your access to and use of this website and the Platforms (as defined below). RSG offers this website, including all information, tools, and services available from this website, to you conditioned upon your acceptance of these Terms of Use and Our Privacy Policy. These Terms of Use (together, with any documents referred to herein) set out the terms under which you may make use of, whether as a guest or as a registered user: (a) Our Website; (b) Our mobile application; (c) Any of Our social media pages; and (d) Any of Our other technological platforms in whatever form, (together referred to as \"Our Platforms\" or \"the Platforms\"). This Terms of Use is a legal document setting forth rights and obligations between you and RSG. The Terms of Use are to be read in conjunction with Our Privacy Policy, which sets out the terms on which. We process any personal data We collect from you, or that you provide to Us. Please read the Terms of Use and Our Privacy Policy carefully before you start using Our Platforms, as these documents will apply to your use of, including accessing, browsing or registering to use, Our Platforms. By using Our Platforms, you confirm that you accept these Terms of Use and Our Privacy Policy and that you agree to comply with them. If you do not agree to these Terms of Use or Our Privacy Policy, you must not use Our Platforms. By using Our Platforms, you warrant that all data provided by you is accurate.": "مجموعة جار البيت لإدارة وتشغيل الفنادق («المجموعة»، «نحن»، «لنا») مسجلة في المملكة العربية السعودية. تحكم شروط وأحكام الاستخدام هذه («شروط الاستخدام») وصولك إلى هذا الموقع الإلكتروني والمنصات التابعة له واستخدامك لها. تقدم المجموعة هذا الموقع الإلكتروني، بما في ذلك جميع المعلومات والخدمات المتاحة عليه، شريطة موافقتك على شروط الاستخدام هذه وسياسة الخصوصية الخاصة بنا. يرجى قراءة شروط الاستخدام وسياسة الخصوصية بعناية قبل البدء في استخدام منصاتنا؛ إذ إن استخدامك للموقع الإلكتروني يؤكد قبولك لهذه الشروط وموافقتك على الالتزام بها.",
  "Age Restriction": "القيود العمرية",
  "If you are under the age of 18 years, you may only use Our Platforms under the supervision of a person that exercises parental or guardianship authority over you (i.e. a parent or guardian).": "إذا كان عمرك أقل من 18 عاماً، فلا يجوز لك استخدام منصاتنا إلا تحت إشراف أحد الوالدين أو الوصي القانوني.",
  "Intellectual Property Rights": "حقوق الملكية الفكرية",
  "In these Terms of Use, \"Intellectual Property Rights\" means intellectual property rights and includes: Copyright, patents, database rights and rights in trademarks, designs, know-how and confidential information (whether registered or unregistered); Applications for registration, and the right to apply for registration, for any of these rights; All other intellectual property rights and equivalent or similar forms of protection existing anywhere in the world; Any licenses, permissions, or rights to use obtained by a third-party owner of intellectual property to use the Content on Our Platforms; \"Content\" means Our Platforms, including but not limited to the underlying HTML, text, graphics, logos, button icons and images, audio clips, video clips, digital downloads (as well as the organization and layout of Our Platforms), software and other content, including that which is provided by external Third Party Service providers, published and made available to you on Our Platforms. RSG owns (and where applicable is the licensee of) all Intellectual Property Rights in the Content. All rights, including those not expressly granted, in and to the Platforms and the Content accessible thereon, are reserved by RSG. Except as otherwise described herein, nothing on Our Platforms shall be construed as granting, by implication, estoppel, or otherwise, any license or right to use any trademark, logo displayed on the Platforms without the owner's prior written permission.": "في شروط الاستخدام هذه، تعني «حقوق الملكية الفكرية» جميع حقوق النشر والعلامات التجارية والتصاميم والشعارات والنصوص والصور والمحتوى المنشور على منصاتنا. تمتلك مجموعة جار البيت لإدارة وتشغيل الفنادق جميع حقوق الملكية الفكرية المتعلقة بالمحتوى المنشور على هذا الموقع، وجميع الحقوق محفوظة للمجموعة. ولا يجوز تفسير أي شيء على منصاتنا على أنه يمنح أي ترخيص أو حق لاستخدام أي علامة تجارية أو شعار معروض دون إذن كتابي مسبق.",
  "Use of Contents on the Platforms": "استخدام المحتوى على المنصات",
  "Limited license : You may access, copy, download and print the Content contained on Our Platforms for your personal and non-commercial use, provided you do not modify or delete any copyright, trademark or other proprietary notice that appears on the Content you access, copy, download or print. Any other use of Content on Our Platforms, including but not limited to the modification, distribution, transmission, performance, broadcast, publication, uploading, licensing is expressly prohibited. You agree to abide by all additional restrictions displayed on Our Platforms as may be updated from time to time. The limited license that is referred to above is revocable at any time in RSG’s sole discretion. RSG neither warrants nor represents that your use of Content on the Platforms will not infringe rights of third parties, not affiliated with RSG. You may not use contact information provided on Our Platforms for unauthorized purposes, including marketing. You may not use any hardware or software intended to damage or interfere with the proper working of the Platforms or to surreptitiously intercept any system, data or personal information from the Platforms. You agree not to interrupt or attempt to interrupt the operation of the site in any way.": "ترخيص محدود: يمكنك الوصول إلى المحتوى الوارد على منصاتنا ونسخه وتنزيله وطباعته لاستخدامك الشخصي وغير التجاري فقط، شريطة عدم تعديل أو حذف أي إشعار خاص بحقوق النشر أو العلامات التجارية. ويُحظر صراحةً أي استخدام آخر للمحتوى بما في ذلك التعديل أو التوزيع أو النشر أو الترخيص دون موافقة خطية مسبقة، كما لا يجوز استخدام معلومات التواصل المتاحة على منصاتنا لأغراض غير مصرح بها.",
  "Our Website Is Not an Offer to Sell Securities": "موقعنا الإلكتروني لا يمثل عرضاً لبيع أوراق مالية",
  "The material contained in this website is for informational purposes only. Nothing in this website is intended as an inducement or invitation for any person to acquire securities in any jurisdiction. Nothing in the website constitutes or forms a part of any offer for sale or subscription of, or any invitation to offer to buy or subscribe for, any securities, nor should it or any part of it form the basis of, or be relied upon in any connection with any contract or commitment whatsoever. The material is not to be construed as an offer or a recommendation to buy or sell a security.": "المواد والمعلومات الواردة في هذا الموقع الإلكتروني هي لأغراض تعريفية وإعلامية فقط، ولا يشكل أي جزء منها عرضاً للبيع أو الاكتتاب أو دعوة لشراء أي أوراق مالية في أي اختصاص قضائي.",
  "Accessing Our Platforms": "الوصول إلى منصاتنا",
  "We do not guarantee that Our Platforms, or any Content on them, will always be available or be uninterrupted. We may suspend, withdraw, discontinue or change all or any part of Our Platforms without notice. We will not be liable to you, if for any reason, Our Platforms are unavailable at any time or for any period. RSG reserves the right to refuse or cancel any person's registration for Our Platforms, or remove any person from or prohibit any person from using Our Platforms, at its sole discretion, at any time and without notice. Termination of your access or use will not waive or affect any other right or relief, to which RSG may be entitled to in law.": "نحن لا نضمن أن تكون منصاتنا أو أي محتوى عليها متاحاً دائماً أو دون انقطاع، ويجوز لنا تعليق أو سحب أو تغيير كل أو أي جزء من منصاتنا دون إشعار مسبق.",
  "Third-Party Services": "خدمات الأطراف الثالثة",
  "Certain links on Our Platform lead to content and resources that are located on websites and servers not under the control of RSG, or for which organizations other than RSG are responsible. Such websites, resources and any products and services offered through them are referred to as \"Third-Party Services\". Any links to Third-Party Services are provided as a convenience to you only. RSG takes no responsibility for the accuracy, content or any aspect of any Third-Party Service, whether linked to Our Platforms or not, and disclaims any and all liability to you therefor or for any consequence of your decision to use or your use of any such Third Party Service. You understand and agree that: Your use of any Third-Party Service through Our Platforms is subject to such terms, conditions and limitations that the Third-Party Service may impose as a condition of such use, and you agree to abide by all such restrictions; Either RSG or a provider of a Third-Party Service may restrict or terminate your access to such Third-Party Service at any time; and You shall not bring a suit or claim against RSG, its partners, employees, agents, contractors, suppliers, or any of them arising from or based on your purchase or use of resources, products or services through any Third Party Service.": "قد تؤدي بعض الروابط الموجودة على منصتنا إلى محتوى وموارد تقع على مواقع وخوادم خارجية لا تخضع لسيطرتنا. وتُقدم هذه الروابط لراحتك فقط، ولا نتحمل أي مسؤولية عن دقة أو محتوى أي خدمة يقدمها طرف ثالث.",
  "Changes and Updates to These Terms of Use": "التعديلات والتحديثات على شروط الاستخدام",
  "From time to time We may update, revise, or change these Terms of Use and Our Privacy Policy. These changes will be posted on Our website. Please regularly check these pages for the latest version of these Terms of Use and Our Privacy Policy. Third-Party Service providers may also change their terms of use from time to time. RSG may not always update these terms to reflect these changes immediately and cannot guarantee that the hyperlinks to the third-party websites are valid and usable.": "يجوز لنا من وقت لآخر تحديث أو مراجعة أو تعديل شروط الاستخدام هذه وسياسة الخصوصية الخاصة بنا، وسيتم نشر هذه التغييرات على موقعنا الإلكتروني. يرجى مراجعة هذه الصفحات بانتظام للاطلاع على أحدث نسخة.",
  "Changes and Updates to Our Platforms": "التغييرات والتحديثات على منصاتنا",
  "We may update Our Platforms from time to time and may change the Content at any time. Please note that any of the Content on Our Platforms may be out of date at any given time, and We are under no obligation to update it. We do not guarantee that Our Platforms, or any Content on them, will be free from errors, omissions, or defects, whether material or otherwise, and assume no responsibility or liability in relation thereto.": "يجوز لنا تحديث منصاتنا من وقت لآخر وتغيير المحتوى في أي وقت لتواكب تطور أعمالنا الفندقية وخدماتنا.",
  "Viruses": "الحماية من الفيروسات وأمن المعلومات",
  "We do not warrant or guarantee that Our Platforms will be secure or free from bugs or viruses. You are responsible for configuring your information technology, computer programmes and platform in order to access Our Platforms. You should use your own virus protection software. You must not misuse Our Platforms by knowingly introducing viruses, trojans, worms, logic bombs or other material which is malicious or technologically harmful. You must not attempt to gain unauthorized access to Our Platforms, the server on which Our Platforms are stored or any server, and computer or database connected to Our Platforms. By breaching this provision, you would commit an under the laws of the Kingdom of Saudi Arabia and other countries. We will report any such breach to the relevant law enforcement authorities, and We will cooperate with those authorities by disclosing your identity to them. In the event of such a breach, your right to use Our Platforms will cease, immediately. We do not warrant or guarantee that Our Platforms will be secure, including from cyber-attacks, which may either seek to disrupt access to Our Platforms or steal data contained on Our Platforms. You access Our Platforms and submit any data to the Platforms entirely at your own risk.": "يتعين عليك عدم إساءة استخدام منصاتنا عن طريق إدخال فيروسات أو مواد ضارة تقنياً، وعدم محاولة الوصول غير المصرح به إلى منصاتنا أو الخوادم المرتبطة بها؛ إذ يُعد ذلك مخالفة لأنظمة المملكة العربية السعودية.",
  "Exclusion of Liabilities": "إخلاء المسؤولية",
  "To the fullest extent permissible by the Laws of the Kingdom of Saudi Arabia, RSG excludes its liability arising from your access to and use of Our Platforms. You (and any others for whom you allow access to the Platforms) agree that in no event will We be liable to you or to any other person, whether in contract, tort or otherwise, for any loss, liability, cost, damage or other injury of any kind whatsoever, including for consequential, incidental, indirect, special, or punitive damages, including lost profits, business interruption, loss of programs or data on any information handling systems or otherwise, arising out of or resulting from: Any access to or use of the Platforms or Content, or due to any connectivity issues occurring at your premises, even if expressly advised of the possibility thereof; Any inability by you to access the Platforms or Content for any reason whatsoever; Any attack upon the Platforms or Content, including any theft or loss of data from the Platforms or Content; Any virus, distributed denial of service attack, or other technologically harmful material that may infect your computer equipment, computer programs, data or other proprietary material due to your use of the Platforms or the Content or to your downloading of any Content on it, or on any application, website or content linked to it. Without prejudice or limitation to any of the foregoing, to the fullest extent permissible by applicable laws, RSG excludes any liability on Our behalf and on behalf of any Our Affiliates for any claims or matters arising under or in connection with these Terms of Use. You may not make a claim or bring proceedings relating to the Platforms or Content or against any other RSG Affiliate to the extent that no direct contractual relationship exists between you and those entities. You shall make any claim or bring proceedings only against Us on the basis that We are the party with whom You have contracted under these Terms of Use. For the purposes of these Terms of Use, “Affiliate” means an entity or individual that controls, is controlled by, or is under common control with, the first entity, and \"control\" means the ability to direct the policies or operations of an entity, whether by contract, ownership of equity interests, or otherwise. Any claim made in relation to the Platform or Content or otherwise under these Terms of Use, must be brought no later than twelve (12) months from the date of the act or omission alleged to have caused the claim.": "إلى أقصى حد تسمح به أنظمة المملكة العربية السعودية، تخلي المجموعة مسؤوليتها عن أي خسائر أو أضرار غير مباشرة تنشأ عن الوصول إلى المنصات أو استخدامها.",
  "Applicable Law": "القانون الواجب التطبيق",
  "The Laws of the Kingdom of Saudi Arabia will govern these Terms of Use and the courts of the Kingdom of Saudi Arabia shall have exclusive jurisdiction over any disputes arising out of these.": "تخضع شروط الاستخدام هذه لأنظمة وقوانين المملكة العربية السعودية، وتختص محاكم المملكة العربية السعودية حصرياً بالنظر في أي نزاعات تنشأ عنها.",
  "1. The information we collect": "1. المعلومات التي نجمعها",
  "1.1 Information you provide to us": "1.1 المعلومات التي تقدمها لنا",
  "Full name": "الاسم الكامل",
  "Email address": "البريد الإلكتروني",
  "Phone number": "رقم الهاتف",
  "Nationality": "الجنسية",
  "Country of residence": "بلد الإقامة",
  "Preferred method of communication": "وسيلة التواصل المفضلة",
  "The content of your communications with us": "محتوى مراسلاتك معنا",
  "1.2 Information we collect automatically": "1.2 المعلومات التي نجمعها تلقائياً",
  "1.3 Information we collect from third parties": "1.3 المعلومات التي نجمعها من أطراف ثالثة",
  "2. How do we use your information?": "2. كيف نستخدم معلوماتك؟",
  "3. Cookies": "3. ملفات تعريف الارتباط (Cookies)",
  "4. How we share your information": "4. كيف نشارك معلوماتك",
  "5. Where we store your information": "5. أين نخزن معلوماتك",
  "6. How long do we store your information?": "6. ما هي مدة الاحتفاظ بمعلوماتك؟",
  "7. Security": "7. أمن المعلومات",
  "8. Your rights": "8. حقوقك",
  "Access": "حق الوصول",
  "Portability": "حق نقل البيانات",
  "Correction": "حق التصحيح",
  "Erasure": "حق الحذف",
  "Restriction of processing to storage only": "تقييد المعالجة بالتخزين فقط",
  "Objection": "حق الاعتراض",
  "Objection to marketing": "الاعتراض على الرسائل التسويقية",
  "Withdrawal of consent": "سحب الموافقة",
  "9. Third party links": "9. روابط الأطراف الثالثة",
  "10. Complaints": "10. الشكاوى",
  "11. Contact": "11. التواصل معنا",
  "12. Language": "12. اللغة المعتمدة",
  "Except as otherwise prescribed by applicable law, in the event of any inconsistency between the English language version and local language version of this Privacy Policy, the Arabic language version will prevail.": "ما لم ينص النظام المعمول به على خلاف ذلك، وفي حال وجود أي تعارض بين النسخة الإنجليزية والنسخة العربية من سياسة الخصوصية هذه، فإن النسخة العربية هي التي تسود ويُعمل بها.",

  // Route Titles & Descriptions
  "Jar Al Bait Hotel Management & Operations Group is a Saudi hospitality group specialising in hotel management, operations, reservations, and integrated accommodation solutions.": "مجموعة جار البيت لإدارة وتشغيل الفنادق هي مجموعة ضيافة سعودية متخصصة في إدارة وتشغيل الفنادق والحجوزات وحلول الإيواء المتكاملة.",
  "About Us | Jar Al Bait Hotel Management & Operations Group": "من نحن | مجموعة جار البيت لإدارة وتشغيل الفنادق",
  "Learn about Jar Al Bait Hotel Management & Operations Group — our leadership, vision, values, hospitality journey since 2010, and commitment to Saudi Vision 2030.": "تعرّف على مجموعة جار البيت لإدارة وتشغيل الفنادق — قيادتنا، رؤيتنا، قيمنا، مسيرتنا الفندقية منذ عام 2010، والتزامنا برؤية السعودية 2030.",
  "Our Portfolio | Jar Al Bait Hotel Group": "محفظتنا الفندقية | مجموعة فنادق جار البيت",
  "A Legacy of Hospitality. A Future of Possibilities. Discover the hotel portfolio and operational track record of Jar Al Bait Hotel Management & Operations Group.": "إرث عريق في الضيافة ومستقبل حافل بالفرص. اكتشف المحفظة الفندقية والسجل التشغيلي لمجموعة جار البيت لإدارة وتشغيل الفنادق.",
  "Our Services | Jar Al Bait Hotel Group": "خدماتنا | مجموعة فنادق جار البيت",
  "Integrated Hospitality Solutions, Built on Experience and Excellence — hotel management, operations, marketing, reservations, and flexible hospitality partnerships.": "حلول ضيافة متكاملة بُنيت على الخبرة والتميز — إدارة وتشغيل الفنادق، والتسويق، والحجوزات، وشراكات الضيافة المرنة.",
  "Our Companies & Ventures | Jar Al Bait Hotel Group": "شركاتنا ومشاريعنا | مجموعة فنادق جار البيت",
  "Diverse Businesses. Shared Ambitions. Endless Possibilities. Explore the companies and ventures of Jar Al Bait Hotel Management & Operations Group.": "أعمال متنوعة وطموحات مشتركة وآفاق بلا حدود. استكشف شركات ومشاريع مجموعة جار البيت لإدارة وتشغيل الفنادق.",
  "Investment & Partnerships | Jar Al Bait Hotel Management & Operations Group": "الاستثمار والشراكات | مجموعة جار البيت لإدارة وتشغيل الفنادق",
  "Explore opportunities for hospitality investment, hotel management collaboration, and long-term strategic business partnerships with Jar Al Bait Hotel Management & Operations Group.": "استكشف فرص الاستثمار الفندقي، والتعاون في إدارة الفنادق، والشراكات التجارية الاستراتيجية طويلة الأمد مع مجموعة جار البيت لإدارة وتشغيل الفنادق.",
  "Media Center | Red Sea Global": "المركز الإعلامي | مجموعة جار البيت لإدارة وتشغيل الفنادق",
  "Latest News | Jar Al Bait Hotel Management & Operations Group": "آخر الأخبار | مجموعة جار البيت لإدارة وتشغيل الفنادق",
  "Explore the latest news, Saudi Arabia hospitality insights, Makkah and Al Qunfudhah hotel guides, and Vision 2030 updates from Jar Al Bait Hotel Management & Operations Group.": "استكشف آخر الأخبار، ورؤى الضيافة في المملكة العربية السعودية، وأدلة فنادق مكة المكرمة والقنفذة، وتحديثات رؤية 2030 من مجموعة جار البيت لإدارة وتشغيل الفنادق.",
  "Discover how we handle and protect your information.": "تعرّف على كيفية تعاملنا مع معلوماتك وبياناتك الشخصية وحمايتها.",

  // Latest News & Blog Hub UI
  "MEDIA CENTER": "المركز الإعلامي",
  "Latest News — Jar Al Bait Hotel Management & Operations Group": "آخر الأخبار — مجموعة جار البيت لإدارة وتشغيل الفنادق",
  "FEATURED STORY": "المقال الرئيسي",
  "Explore how": "اكتشف كيف يجمع",
  "in Al Aziziyah, Makkah Al Mukarramah combines spacious guest rooms, family suites, and": "في حي العزيزية بمكة المكرمة بين الغرف الفندقية الرحبة والأجنحة العائلية و",
  "integrated pilgrim hospitality services": "خدمات ضيافة المعتمرين والحجاج المتكاملة",
  "for visitors across the Kingdom of Saudi Arabia.": "لزوار العاصمة المقدسة من كافة أنحاء المملكة العربية السعودية.",
  "Read Article": "اقرأ المقال",
  "SAUDI ARABIA HOSPITALITY BLOG": "مدونة الضيافة الفندقية في المملكة العربية السعودية",
  "Hospitality Insights, Guides & Group Updates": "رؤى الضيافة وأدلة الفنادق وأخبار المجموعة",
  "Discover in-depth articles covering hotel accommodation in Makkah Al Mukarramah, Red Sea coastal stays in Al Qunfudhah, Umrah and Hajj group services, and hotel investment partnerships aligned with Saudi Vision 2030.": "تصفح مقالات متخصصة تتناول الإقامة الفندقية في مكة المكرمة، والفنادق الساحلية على البحر الأحمر في القنفذة، وخدمات مجموعات العمرة والحج، وشراكات الاستثمار الفندقي المواكبة لرؤية السعودية 2030.",
  "Filter articles by category": "تصفية المقالات حسب الفئة",
  "All Articles": "جميع المقالات",
  "Makkah & Umrah Stays": "فنادق مكة والعمرة",
  "Red Sea & Al Qunfudhah": "البحر الأحمر والقنفذة",
  "Operations & Vision 2030": "التشغيل ورؤية 2030",
  "Investment & Partnerships": "الاستثمار والشراكات",
  "EXPLORE OUR GROUP": "استكشف مجموعتنا",
  "Discover Jar Al Bait Across Saudi Arabia": "اكتشف مجموعة جار البيت في المملكة العربية السعودية",
  "OUR HOTELS": "فنادقنا",
  "Explore Jar Al Bait Hotel in Makkah, Oz Park Hotel, and Al Jawhara Hotel in Al Qunfudhah.": "استكشف فندق جار البيت في مكة المكرمة، وفندق أوز بارك وفندق الجوهرة في القنفذة.",
  "HOSPITALITY SOLUTIONS": "حلول الضيافة",
  "Full hotel management, operations, central reservations, catering, and Umrah hospitality.": "إدارة وتشغيل الفنادق بالكامل، والحجوزات المركزية، والإعاشة، وضيافة العمرة والحج.",
  "STRATEGIC GROWTH": "النمو الاستراتيجي",
  "Five flexible hotel operating, leasing, and co-investment models across the Kingdom.": "خمسة نماذج مرنة للتشغيل الفندقي والتأجير والاستثمار المشترك في مختلف مناطق المملكة.",
  "GROUP ECOSYSTEM": "منظومة الشركات",
  "Discover Oz for Solutions, Tilal Al Zaitoon, Diwan Mada, and Tilal Al Jaouf.": "تعرّف على شركة أوز للحلول، ومصنع تلال الزيتون، وديوان مدى، وتلال الجوف.",
  "Back to Latest News": "العودة إلى آخر الأخبار",
  "Published": "تاريخ النشر",
  "Reading Time": "مدة القراءة",
  "Location Focus": "النطاق الجغرافي",
  "Explore Jar Al Bait": "استكشف جار البيت",
  "Our Hotel Portfolio": "محفظتنا الفندقية",
  "Hospitality Services": "الخدمات الفندقية",
  "Investment Models": "نماذج الاستثمار",
  "Group Companies": "شركات المجموعة",
  "Contact Our Team": "تواصل مع فريقنا",
  "JAR AL BAIT HOSPITALITY": "ضيافة مجموعة جار البيت",
  "About Jar Al Bait Hotel Management & Operations Group": "عن مجموعة جار البيت لإدارة وتشغيل الفنادق",
  "Jar Al Bait Hotel Management & Operations Group is a trusted Saudi hospitality group specializing in": "مجموعة جار البيت لإدارة وتشغيل الفنادق هي مجموعة ضيافة سعودية رائدة متخصصة في",
  "hotel management and operations": "إدارة وتشغيل الفنادق",
  ", central reservations, and pilgrim accommodation across Makkah Al Mukarramah and Al Qunfudhah. With an operational legacy spanning 22 hotel properties, 14,480 rooms, and 65,537 beds, we partner with": "، والحجوزات المركزية، وإسكان المعتمرين والزوار في مكة المكرمة والقنفذة. وبفضل سجل تشغيلي يمتد عبر 22 منشأة فندقية و14,480 غرفة و65,537 سريراً، نتعاون مع",
  "property owners and investors": "ملاك العقارات والمستثمرين",
  "to deliver lasting hospitality value aligned with Saudi Vision 2030. Learn more": "لتقديم قيمة فندقية مستدامة تواكب رؤية السعودية 2030. تعرّف على المزيد",
  "about our group": "عن مجموعتنا",
  "or": "أو",
  "contact our team": "تواصل مع فريقنا",
  "LATEST NEWS": "آخر الأخبار",
  "More Hospitality Insights": "المزيد من مقالات ورؤى الضيافة",
  "Continue exploring Saudi hospitality guides, Makkah and Al Qunfudhah hotel updates, and strategic insights from Jar Al Bait Hotel Group.": "واصل استكشاف أدلة الضيافة السعودية، وتحديثات فنادق مكة المكرمة والقنفذة، والرؤى الاستراتيجية من مجموعة فنادق جار البيت.",
  "View All Latest News": "عرض جميع الأخبار والمقالات",

  // Legal, Privacy Center & Search Pages (100% Jar Al Bait)
  "Jar Al Bait Hotel Management & Operations Group is committed to safeguarding the personal data of our guests, hotel partners, investors, and website visitors across the Kingdom of Saudi Arabia in accordance with applicable Saudi Personal Data Protection Law (PDPL) standards.": "تلتزم مجموعة جار البيت لإدارة وتشغيل الفنادق بحماية البيانات الشخصية لضيوفنا وشركائنا والمستثمرين وزوار موقعنا في المملكة العربية السعودية وفقاً لنظام حماية البيانات الشخصية المعتمد في المملكة.",
  "Through this Privacy Center, you can request access to, correction of, or deletion of personal information submitted through jaralbait.com, or update your communication preferences with our reservations and hospitality teams.": "يمكنكم عبر مركز الخصوصية طلب الوصول إلى بياناتكم الشخصية المقدمة عبر موقع jaralbait.com أو تصحيحها أو حذفها، أو تحديث تفضيلات التواصل مع فرق الحجوزات والضيافة لدينا.",
  "Submit a Privacy or Data Request": "تقديم طلب خصوصية أو بيانات شخصية",
  "To exercise your data protection rights or ask a question about how Jar Al Bait Hotel Group handles personal data, please contact our privacy and guest relations desk directly:": "لممارسة حقوقكم المتعلقة بحماية البيانات أو للاستفسار حول آلية معالجة مجموعة فنادق جار البيت للبيانات الشخصية، يرجى التواصل مباشرة مع مكتب الخصوصية وعلاقات الضيوف:",
  "Phone:": "الهاتف:",
  "Location: Makkah Al Mukarramah, Kingdom of Saudi Arabia": "الموقع: مكة المكرمة، المملكة العربية السعودية",
  "Read our Privacy Policy": "اقرأ سياسة الخصوصية",
  "Jar Al Bait Hotel Management & Operations Group is committed to protecting and respecting the privacy of guests, partners, and visitors using jaralbait.com and our hospitality services across Makkah Al Mukarramah, Al Qunfudhah, and the Kingdom of Saudi Arabia.": "تلتزم مجموعة جار البيت لإدارة وتشغيل الفنادق بحماية واحترام خصوصية الضيوف والشركاء والزوار المستخدمين لموقع jaralbait.com وخدماتنا الفندقية في مكة المكرمة والقنفذة والمملكة العربية السعودية.",
  "This Privacy Policy explains what information we collect when you browse our website, submit an accommodation or partnership enquiry, or subscribe to our updates, and how we safeguard that information in alignment with Saudi Arabia's Personal Data Protection Law (PDPL).": "توضح سياسة الخصوصية هذه نوعية المعلومات التي نجمعها عند تصفحكم لموقعنا أو إرسال استفسار حجز أو شراكة أو الاشتراك في التحديثات، وكيفية حمايتها وفقاً لنظام حماية البيانات الشخصية في المملكة العربية السعودية.",
  "1. Information We Collect": "1. المعلومات التي نجمعها",
  "We collect only the personal details you voluntarily provide when contacting our reservations, hospitality management, or investment teams—such as your name, email address, phone number, organization name, and enquiry details—along with basic technical logs needed to keep jaralbait.com secure and reliable.": "نجمع فقط البيانات الشخصية التي تقدمونها طواعية عند التواصل مع فرق الحجوزات أو الإدارة الفندقية أو الاستثمار، مثل الاسم والبريد الإلكتروني ورقم الهاتف واسم الجهة وتفاصيل الاستفسار، إضافة إلى السجلات التقنية الأساسية لضمان أمان وموثوقية الموقع.",
  "2. How We Use Your Information": "2. كيفية استخدام المعلومات",
  "Your information is used strictly to respond to hotel reservations, family and pilgrim group enquiries, hotel management or investment proposals, and news updates you request. We do not sell your personal information to third parties.": "تُستخدم معلوماتكم حصراً للرد على استفسارات حجوزات الفنادق، وطلبات العائلات ومجموعات المعتمرين، ومقترحات إدارة واستثمار الفنادق، وإرسال التحديثات التي تطلبونها. ونؤكد عدم بيع بياناتكم الشخصية لأي طرف ثالث.",
  "3. Data Security & Your Rights": "3. أمن البيانات وحقوقكم",
  "We apply appropriate administrative and technical safeguards to protect personal records from unauthorized access or disclosure. You may request access, correction, or deletion of your personal data at any time by contacting": "نطبق التدابير الإدارية والتقنية المناسبة لحماية سجلات البيانات الشخصية من أي وصول غير مصرح به. ويمكنكم طلب الوصول إلى بياناتكم أو تصحيحها أو حذفها في أي وقت عبر التواصل مع",
  "or visiting our": "أو زيارة",
  "These Terms & Conditions govern your access to and use of jaralbait.com, operated by Jar Al Bait Hotel Management & Operations Group in the Kingdom of Saudi Arabia. By accessing or browsing this website, you agree to comply with these Terms & Conditions and our Privacy Policy.": "تنظم هذه الشروط والأحكام دخولكم واستخدامكم لموقع jaralbait.com التابع لمجموعة جار البيت لإدارة وتشغيل الفنادق في المملكة العربية السعودية. وباستخدامكم للموقع فإنكم توافقون على الالتزام بهذه الشروط وسياسة الخصوصية.",
  "1. Website Content & Hospitality Information": "1. محتوى الموقع والمعلومات الفندقية",
  "Information displayed on jaralbait.com regarding our hotels in Makkah Al Mukarramah and Al Qunfudhah, hospitality management services, and investment partnership models is provided for general informational purposes. Confirmed bookings, group allocations, and commercial operating agreements are governed by formal written confirmations issued by Jar Al Bait Hotel Group.": "تُقدَّم المعلومات المعروضة على موقع jaralbait.com حول فنادقنا في مكة المكرمة والقنفذة وخدمات الإدارة الفندقية ونماذج الشراكة والاستثمار لأغراض إعلامية عامة. وتخضع الحجوزات المؤكدة وتخصيص المجموعات واتفاقيات التشغيل التجارية للتأكيدات الرسمية الصادرة عن مجموعة فنادق جار البيت.",
  "2. Intellectual Property": "2. حقوق الملكية الفكرية",
  "All brand names, emblems, photographs, editorial guides, and materials published on jaralbait.com are the property of Jar Al Bait Hotel Management & Operations Group or its authorized partners and may not be reproduced or redistributed without prior written permission.": "تُعد جميع العلامات التجارية والشعارات والصور والأدلة التحريرية والمواد المنشورة على موقع jaralbait.com ملكاً لمجموعة جار البيت لإدارة وتشغيل الفنادق أو شركائها المعتمدين، ولا يجوز نسخها أو إعادة نشرها دون إذن خطي مسبق.",
  "3. Governing Law & Contact": "3. النظام الواجب التطبيق والتواصل",
  "These Terms & Conditions are governed by the laws and regulations of the Kingdom of Saudi Arabia. For any enquiries regarding these terms, please contact": "تخضع هذه الشروط والأحكام للأنظمة واللوائح المعمول بها في المملكة العربية السعودية. ولأي استفسارات تتعلق بهذه الشروط، يرجى التواصل عبر",
  "page.": ".",
  "GUIDE": "دليل",
  "INSIGHTS": "رؤى",
  "Jar Al Bait Hotel in Al Aziziyah, Makkah: Complete Guest Guide": "فندق جار البيت في العزيزية مكة المكرمة: الدليل الشامل للضيوف",
  "Oz Park Hotel & Al Qunfudhah Waterfront Stay Guide": "فندق أوز بارك ودليل الإقامة على الواجهة البحرية بالقنفذة",
  "Five Flexible Hotel Operating & Leasing Models in Saudi Arabia": "خمسة نماذج مرنة لإدارة وتشغيل وتأجير الفنادق في السعودية",
  "Jar Al Bait Hotel Al Aziziyah Makkah": "فندق جار البيت حي العزيزية مكة المكرمة",
  "Oz Park Hotel Al Qunfudhah": "فندق أوز بارك القنفذة",
  "Hotel Management & Investment Saudi Arabia": "إدارة واستثمار الفنادق في المملكة العربية السعودية",
  "Makkah": "مكة المكرمة",
  "Saudi Arabia": "المملكة العربية السعودية"
};

for (const blog of BLOGS) {
  AR_MAP[blog.categoryEn] = blog.categoryAr;
  AR_MAP[blog.locationEn] = blog.locationAr;
  AR_MAP[blog.dateEn] = blog.dateAr;
  AR_MAP[blog.readTimeEn] = blog.readTimeAr;
  blog.badgesEn.forEach((b, i) => {
    if (blog.badgesAr[i]) AR_MAP[b] = blog.badgesAr[i];
  });
  AR_MAP[blog.titleEn] = blog.titleAr;
  AR_MAP[blog.metaTitleEn] = blog.metaTitleAr;
  AR_MAP[blog.excerptEn] = blog.excerptAr;
  AR_MAP[blog.featuredImageAltEn] = blog.featuredImageAltAr;
  AR_MAP[blog.inlineImage1AltEn] = blog.inlineImage1AltAr;
  AR_MAP[blog.inlineImage1CaptionEn] = blog.inlineImage1CaptionAr;
  AR_MAP[blog.inlineImage2AltEn] = blog.inlineImage2AltAr;
  AR_MAP[blog.inlineImage2CaptionEn] = blog.inlineImage2CaptionAr;
  AR_MAP[blog.quoteEn] = blog.quoteAr;
  AR_MAP[blog.quoteAuthorEn] = blog.quoteAuthorAr;
  AR_MAP[blog.ctaHeadingEn] = blog.ctaHeadingAr;
  AR_MAP[blog.ctaTextEn] = blog.ctaTextAr;
  AR_MAP[blog.ctaPrimaryLabelEn] = blog.ctaPrimaryLabelAr;
  AR_MAP[blog.ctaSecondaryLabelEn] = blog.ctaSecondaryLabelAr;
  for (const sec of blog.sections) {
    AR_MAP[sec.h2En] = sec.h2Ar;
    if (sec.bulletsEn && sec.bulletsAr) {
      sec.bulletsEn.forEach((item, i) => {
        if (sec.bulletsAr[i]) AR_MAP[item] = sec.bulletsAr[i];
      });
    }
    for (const p of sec.paragraphs) {
      if (p.en && p.ar) AR_MAP[p.en.trim()] = p.ar.trim();
      if (p.linkTextEn && p.linkTextAr) AR_MAP[p.linkTextEn.trim()] = p.linkTextAr.trim();
      if (p.afterEn && p.afterAr) AR_MAP[p.afterEn.trim()] = p.afterAr.trim();
      if (p.link2TextEn && p.link2TextAr) AR_MAP[p.link2TextEn.trim()] = p.link2TextAr.trim();
      if (p.after2En && p.after2Ar) AR_MAP[p.after2En.trim()] = p.after2Ar.trim();
      if (p.link3TextEn && p.link3TextAr) AR_MAP[p.link3TextEn.trim()] = p.link3TextAr.trim();
      if (p.after3En && p.after3Ar) AR_MAP[p.after3En.trim()] = p.after3Ar.trim();
    }
  }
}

const MONTHS_AR = {
  January: 'يناير', February: 'فبراير', March: 'مارس', April: 'أبريل',
  May: 'مايو', June: 'يونيو', July: 'يوليو', August: 'أغسطس',
  September: 'سبتمبر', October: 'أكتوبر', November: 'نوفمبر', December: 'ديسمبر',
  Jan: 'يناير', Feb: 'فبراير', Mar: 'مارس', Apr: 'أبريل',
  Jun: 'يونيو', Jul: 'يوليو', Aug: 'أغسطس', Sep: 'سبتمبر',
  Oct: 'أكتوبر', Nov: 'نوفمبر', Dec: 'ديسمبر'
};

export function translateText(raw) {
  if (!raw || typeof raw !== 'string') return raw;
  const trimmed = raw.trim().replace(/\s+/g, ' ');
  if (!trimmed) return raw;

  // Direct lookup (exact or normalized whitespace)
  const direct = AR_MAP[raw.trim()] || AR_MAP[trimmed];
  if (direct) {
    const lead = raw.match(/^\s*/)?.[0] || '';
    const trail = raw.match(/\s*$/)?.[0] || '';
    return `${lead}${direct}${trail}`;
  }

  // Dynamic patterns: e.g. "408 results" -> "408 نتيجة"
  const resultsMatch = trimmed.match(/^(\d+)\s+results$/i);
  if (resultsMatch) return `${resultsMatch[1]} نتيجة`;

  // Dynamic patterns: e.g. "06 July 2025" or "14 October 2026"
  const dateMatch = trimmed.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (dateMatch && MONTHS_AR[dateMatch[2]]) {
    return `${dateMatch[1]} ${MONTHS_AR[dateMatch[2]]} ${dateMatch[3]}`;
  }

  // Dynamic file size: e.g. "50.6 mb" -> "50.6 ميجابايت"
  const sizeMatch = trimmed.match(/^([\d.]+)\s*mb$/i);
  if (sizeMatch) return `${sizeMatch[1]} ميجابايت`;

  // Dynamic Instagram post aria-label
  if (trimmed.startsWith('Open Instagram post:')) {
    return 'عرض منشور إنستغرام';
  }

  return raw;
}

export function toArRoute(enRoute) {
  if (!enRoute || typeof enRoute !== 'string') return enRoute;
  if (enRoute === '/en/' || enRoute === '/en') return '/ar/';
  if (enRoute.startsWith('/en/')) return '/ar/' + enRoute.slice(4);
  return enRoute;
}

const JAB_SOCIAL_POSTS_AR = [
  'نرحب بضيوف الرحمن والزوار في فندق جار البيت بحي العزيزية بمكة المكرمة بإقامة مريحة وغرف وأجنحة متنوعة وكرم ضيافة سعودية أصيلة.',
  'إطلالات بحرية ساحرة وإقامة هادئة تنتظركم في فندق أوز بارك على الواجهة البحرية بمحافظة القنفذة، حيث تلتقي الراحة بجودة الخدمات.',
  'يستقبلكم فندق الجوهرة في محافظة القنفذة بخدمات ضيافة متكاملة وأجواء مريحة تلبي تطلعات العائلات والمسافرين ورجال الأعمال.',
  'منذ عام 2010 ومجموعة جار البيت تواصل مسيرتها في إدارة وتشغيل المنشآت الفندقية بسجل حافل يشمل 22 منشأة فندقية و14,480 غرفة.',
  'نلتزم بتطبيق أعلى معايير إدارة الجودة وفق شهادة الأيزو ISO 9001:2015 للارتقاء بالعمليات التشغيلية وتعزيز رضا ضيوفنا وشركائنا.',
  'خمسة نماذج تشغيلية واستثمارية مرنة مصممة لتلبية احتياجات ملاك الفنادق والمستثمرين وتحقيق نمو مستدام وقيمة طويلة الأمد.',
  'نفخر بحصول فندق جار البيت على جائزة تقدير الأداء المتميز من منصة Booking.com تقديرًا لجودة خدماتنا الفندقية وثقة ضيوفنا.',
  'نواكب مستهدفات رؤية السعودية 2030 عبر تطوير تجارب الإقامة الفندقية ورفع كفاءة التشغيل وخدمة ضيوف الرحمن وزوار المملكة.',
  'حلول ضيافة متكاملة تشمل إدارة وتشغيل الفنادق وخدمات الإيواء والنقل والإعاشة وتنسيق رحلات الحج والعمرة باحترافية عالية.',
  'تتكامل أعمالنا وشراكاتنا عبر قطاعات الضيافة والسياحة والتقنية والصناعات الغذائية والإنشاءات لصناعة فرص جديدة للنمو والنجاح.',
  'في قلب مكة المكرمة وعلى ساحل البحر الأحمر بالقنفذة، نصنع تجارب إقامة تجمع بين الأصالة السعودية والراحة العصرية.',
  'شراكات استراتيجية موثوقة مع ملاك الفنادق والمستثمرين والعلامات الرائدة لتعزيز الأداء التشغيلي وتنمية القطاع الفندقي السعودي.',
  'نعتني بأدق تفاصيل إقامتكم منذ لحظة الوصول وحتى المغادرة لنكون دائمًا جزءًا من ذكرياتكم الجميلة في مكة المكرمة والقنفذة.',
  'طاقة استيعابية تجاوزت 65,537 سريرًا في سجلنا التشغيلي تعكس خبرتنا الواسعة في إدارة المنشآت الفندقية الكبرى خلال المواسم.',
  'بروح الفريق الواحد وقيمنا الراسخة في الثقة والريادة والابتكار والتعاون، نواصل تطوير خدماتنا الفندقية لتليق بتطلعات ضيوفنا.',
  'تواصلوا معنا لاستكشاف خيارات الإقامة للمجموعات والعائلات أو لبحث فرص التعاون في إدارة وتشغيل الفنادق والاستثمار الفندقي.'
];

function setDirectTextPreservingElements($, el, newText) {
  if (!el || !el.length) return;
  if (el.children().length === 0) {
    el.text(newText);
    return;
  }
  let replaced = false;
  el.contents().each((_, node) => {
    if (node.type === 'text' && node.data && node.data.trim()) {
      if (!replaced) {
        node.data = ` ${newText} `;
        replaced = true;
      } else {
        node.data = '';
      }
    }
  });
  if (!replaced) {
    el.append(` ${newText}`);
  }
}

function applyOfficialPdfArabicOverrides($, enRoute = '') {
  // --- A. GLOBAL HEADER, NEWSLETTER & FOOTER OVERRIDES (ALL ROUTES) ---
  // 1. Header Mega Menu
  $('.header .mega-menu__list-item__title[href="/ar/about-us/"]').text('من نحن');
  $('.header .mega-menu__list-item__title[href="/ar/investment/"]').text('فرص الاستثمار');

  const bizMenu = $('.header .cmp-experiencefragment--our-business').closest('.mega-menu__list-item');
  bizMenu.find('> .js-level-1-button').text('أعمالنا');
  bizMenu.find('.js-return-button').text('أعمالنا');
  bizMenu.find('a[href="/ar/services/"]').text('خدماتنا');
  bizMenu.find('a[href="/ar/subsidiaries/"]').text('شركاؤنا');

  const portMenu = $('.header .cmp-experiencefragment--portfolio').closest('.mega-menu__list-item');
  portMenu.find('> .js-level-1-button').text('فنادقنا');
  portMenu.find('.js-return-button').text('فنادقنا');
  portMenu.find('a[href="/ar/portfolio/"]').text('نظرة عامة');

  const mediaMenu = $('.header .cmp-experiencefragment--media-center').closest('.mega-menu__list-item');
  mediaMenu.find('> .js-level-1-button').text('المركز الإعلامي');
  mediaMenu.find('.js-return-button').text('المركز الإعلامي');
  mediaMenu.find('a[href="/ar/media-center/"]').text('آخر أخبارنا');
  mediaMenu.find('a[href="/ar/contact-us/"]').text('تواصل معنا');

  $('.header .header__topBar-search__text').text('بحث');

  // 2. Newsletter Section (.rsg-newsletter)
  $('.rsg-newsletter').each((_, nlEl) => {
    const nl = $(nlEl);
    nl.find('.rsg-newsletter__title .cmp-title__text').text('الأخبار والتحديثات');
    const nlSubtitle =
      enRoute === '/en/portfolio/'
        ? 'اشترك في نشرتنا البريدية وتابع آخر أخبار مجموعة فنادق جار البيت ومشاريعنا وعروضنا وتحديثاتنا أول بأول'
        : 'اشترك في النشرة البريدية وتابع آخر أخبار مجموعة فنادق جار البيت ومشاريعنا وعروضنا وتحديثاتنا أولاً بأول';
    nl.find('.rsg-newsletter__subtitle p').text(nlSubtitle);
    nl.find('label[for="nl-first-name"]').text('الاسم الأول');
    nl.find('input[name="nl-firstName"]').attr('aria-label', 'الاسم الأول');
    nl.find('label[for="nl-last-name"]').text('اسم العائلة');
    nl.find('input[name="nl-lastName"]').attr('aria-label', 'اسم العائلة');
    nl.find('label[for="nl-email"]').text('البريد الإلكتروني');
    nl.find('input[name="nl-email"]').attr('aria-label', 'البريد الإلكتروني');
    nl.find('.rsg-newsletter__note-text .cmp-text').html(
      '<p>بالضغط على إرسال فإنك توافق على <a href="/ar/terms-and-conditions/">الشروط والأحكام</a> و<a href="/ar/privacy-policy/">سياسة الخصوصية</a> الخاصة بنا</p>'
    );
    nl.find('.rsg-newsletter__submit-button').each((__, btn) => {
      setDirectTextPreservingElements($, $(btn), 'اشترك الآن');
    });
  });

  // 3. Footer (.footer)
  const fGroup = $('#accordion-jab-our-group');
  fGroup.find('.cmp-accordion__title').text('مجموعتنا');
  fGroup.find('a[href="/ar/about-us/"]').text('من نحن');
  fGroup.find('a[href="/ar/leadership/"]').text('فريق القيادة');
  fGroup.find('a[href="/ar/about-us/#our-values"]').text('رؤيتنا وقيمنا');
  fGroup.find('a[href="/ar/about-us/#our-journey"]').text('رحلتنا');
  fGroup.find('a[href="/ar/about-us/#awards-recognition"]').text('الجوائز والاعتمادات');

  const fBiz = $('#accordion-jab-our-business');
  fBiz.find('.cmp-accordion__title').text('أعمالنا');
  fBiz.find('a[href="/ar/portfolio/"]').text('فنادقنا');
  fBiz.find('a[href="/ar/services/"]').text('خدماتنا');
  fBiz.find('a[href="/ar/subsidiaries/"]').text('شركاؤنا ومشاريعنا');
  fBiz.find('a[href="/ar/investment/"]').text('الاستثمار والشراكات');

  const fHotels = $('#accordion-jab-our-hotels');
  fHotels.find('.cmp-accordion__title').text('فنادقنا');
  const hotelLinks = fHotels.find('.cmp-accordion__panel a');
  if (hotelLinks.length >= 3) {
    $(hotelLinks[0]).text('فندق جار البيت — مكة المكرمة');
    $(hotelLinks[1]).text('فندق أوز بارك — القنفذة');
    $(hotelLinks[2]).text('فندق الجوهرة — القنفذة');
  }

  const fQuick = $('#accordion-jab-quick-links');
  fQuick.find('.cmp-accordion__title').text('روابط تهمك');
  const quickLinks = fQuick.find('.cmp-accordion__panel a');
  if (quickLinks.length >= 4) {
    $(quickLinks[0]).text('الرئيسية');
    $(quickLinks[1]).text('آخر أخبارنا');
    $(quickLinks[2]).text('تواصل معنا');
    $(quickLinks[3]).text('استفسارات الأعمال');
  }

  const fContact = $('#accordion-jab-contact');
  fContact.find('.cmp-accordion__title').text('تواصل معنا');
  const contactParas = fContact.find('.cmp-accordion__panel .cmp-text p');
  if (contactParas.length >= 3) {
    $(contactParas[0]).html('الموقع الإلكتروني: <a href="/ar/" dir="ltr">www.jaralbait.com</a>');
    $(contactParas[1]).html('البريد الإلكتروني: <a href="mailto:info@jaralbait.com" dir="ltr">info@jaralbait.com</a>');
    $(contactParas[2]).html('للتواصل والاستفسارات التجارية: <a href="tel:+966508070616" dir="ltr">+966 50 807 0616</a>');
  }

  $('#text-dc5561095c p').text('© 2026 مجموعة جار البيت لإدارة وتشغيل الفنادق جميع الحقوق محفوظة');
  $('#text-581c15d59a a').text('الشروط والأحكام');
  $('#text-bd5457631b a').text('سياسة الخصوصية');
  $('#text-31262abb9c a').text('مركز الخصوصية');

  // 4. Social Media Cards (ensure zero leftover English/AMAALA posts on any Arabic page)
  $('.mod--social-media-card').each((idx, cardEl) => {
    const card = $(cardEl);
    card.attr('aria-label', 'عرض منشور إنستغرام');
    card.find('.rsg-card__img img').attr('alt', `منشور مجموعة فنادق جار البيت ${idx + 1}`);
    card.find('.rsg-card__badge img').attr('alt', 'مجموعة فنادق جار البيت');
    card.find('.rsg-card__account p').attr('dir', 'ltr').text('@jaralbait');
    card.find('.rsg-card__heading p').text(JAB_SOCIAL_POSTS_AR[idx % JAB_SOCIAL_POSTS_AR.length]);
  });

  // 5. Expansible "Show more +" / "Show less" buttons
  $('.rsg-text-section__expansible-text__btn').each((_, btnEl) => {
    const btn = $(btnEl);
    btn.text('عرض المزيد +');
    btn.attr('data-text-show-less', 'عرض أقل');
  });

  // --- B. ROUTE-SPECIFIC OFFICIAL PDF OVERRIDES ---
  if (enRoute === '/en/') {
    // PDF 1: Homepage (Translation.pdf)
    $('#title-b2ddea883d h1').text('ضيافة سعودية ...وتجارب تستحق تعيشها');
    $('#text-547756fb5a p').text('اكتشف فنادقنا واستمتع بإقامة تجمع بين الراحة وجودة الخدمات وكرم الضيافة السعودية الأصيلة.');
    $('#button-de97a5a281 .cmp-button__text').text('اكتشف فنادقنا');

    const heroIndexBtns = $('.rsg-hero-section__indexes__item');
    const heroTabLabels = ['فنادقنا ووجهاتنا', 'خدماتنا', 'استثمر معنا'];
    heroIndexBtns.each((i, btn) => {
      if (heroTabLabels[i]) setDirectTextPreservingElements($, $(btn), heroTabLabels[i]);
    });

    // About Us section on Homepage
    $('#title-73fe0ab243').closest('.rsg-heading__wrapper').find('.rsg-heading__pretitle p').text('من نحن');
    $('#title-73fe0ab243 h2').text('نرتقي بالضيافة ونصنع تجارب استثنائية');
    $('#text-e220906530').html(
      '<p>مجموعة فنادق جار البيت هي مجموعة فندقية سعودية متخصصة في إدارة وتشغيل الفنادق وتقديم حلول متكاملة للضيافة والحجوزات لنمنح ضيوفنا تجربة إقامة تجمع بين الراحة والجودة وكرم الضيافة السعودية</p><p>&nbsp;</p><p>من مكة المكرمة بدأت رحلتنا ومنها نواصل طموحنا نحو مستقبل أكثر تميزًا في قطاع الضيافة مستلهمين رؤيتنا من مستهدفات رؤية السعودية 2030 ونعمل على تطوير تجارب الإقامة وبناء شراكات موثوقة تحقق قيمة مستدامة لضيوفنا وشركائنا</p><p>&nbsp;</p>'
    );
    $('#text-6ab35bc0aa').html(
      '<p>بخبرتنا في إدارة وتشغيل الفنادق وتنوع خدماتنا وشراكاتنا نحرص على تقديم ضيافة تليق بتطلعات ضيوف الرحمن وزوار المملكة ونسعى لأن نكون جزءًا من تطور قطاع الضيافة السعودي ونموه</p>'
    );
    $('#button-2735229744 .cmp-button__text').text('اعرف عنا أكثر');

    // Business Excellence section
    $('#text-0c7e48e992 p').text('التميز في كافة قطاعات أعمالنا');
    $('#title-de77213b7e h2').text('ضيافة متميزة ونمو مستدام');
    $('#text-c5d861deb4 p').text('في مجموعة جار البيت الفندقية نجمع بين خبرتنا في قطاع الضيافة وتنوع أعمالنا وشراكاتنا الاستراتيجية لنقدم تجارب استثنائية لضيوفنا ونصنع فرص نمو مستدامة تعزز مكانتنا في قطاع الضيافة السعودي');

    $('#title-7936186f5f h3').text('خدماتنا');
    $('#text-8a4f6654d4 p').text('نقدم حلول متكاملة في إدارة وتشغيل الفنادق وخدمات الإيواء والنقل والإعاشة وخدمة ضيوف الرحمن خلال رحلات الحج والعمرة');
    $('#button-a22655e184 .cmp-button__text').text('اكتشف خدماتنا');

    $('#title-4e0e54a746 h3').text('شركاؤنا');
    $('#text-e3e36e7035 p').text('نفخر بشراكاتنا التي تجمعنا بجهات وشركات من مختلف القطاعات ونعمل معًا على تقديم حلول مبتكرة وتطوير خدماتنا وصناعة فرص جديدة للنمو والنجاح');
    $('#button-17d05f573c .cmp-button__text').text('تعرف على شركائنا');

    $('#title-6515df3146 h3').text('فنادقنا');
    $('#text-b8cd3c35ae p').text('اكتشف مجموعة فنادقنا واستمتع بإقامة تجمع بين الراحة والمواقع المميزة والخدمات المصممة لتلبية احتياجاتك');
    $('#button-7d1dcd33e6 .cmp-button__text').text('استكشف فنادقنا');

    $('#title-b548870d02 h3').text('الاستثمار');
    $('#text-6abfa7a729 p').text('اكتشف فرص الاستثمار والشراكة معنا في قطاع الضيافة واستفد من خبراتنا في إدارة وتشغيل الفنادق لبناء شراكات ناجحة ومستدامة');
    $('#button-9ae36324de .cmp-button__text').text('اكتشف فرص الاستثمار');

    // Latest News section
    $('#text-1e037dd4fa p').text('جديد مجموعة جار البيت');
    $('#title-1e52cc7231 h2').text('آخر أخبارنا');
    $('#text-d0a9ae28fc p').text('تابع أحدث أخبار مجموعة جار البيت الفندقية وتعرف على آخر مشاريعنا وشراكاتنا وتطورات أعمالنا في قطاع الضيافة السعودي');
    $('.rsg-carousel__btn a[href="/ar/media-center/"] .cmp-button__text').text('تصفح جميع الأخبار والمقالات');

    // Our Hotels Map section
    $('#title-7226331400 h2').text('فنادقنا');
    $('#text-e3838f9b0b p').text('اكتشف فنادق مجموعة جار البيت في مكة المكرمة والقنفذة واستمتع بإقامة تجمع بين الراحة وجودة الخدمات وكرم الضيافة السعودية حيث نحرص على تقديم تجربة مميزة تلبي احتياجات ضيوفنا وتطلعاتهم');

    const mapSlides = [
      {
        idx: 0,
        label: 'حي العزيزية مكة المكرمة',
        heading: 'فندق جار البيت',
        desc: 'في قلب حي العزيزية بمكة المكرمة يستقبلك فندق جار البيت بإقامة مريحة وخيارات متنوعة من الغرف والأجنحة المصممة لتناسب الأفراد والعائلات والمجموعات من ضيوف الرحمن وزوار مكة المكرمة'
      },
      {
        idx: 1,
        label: 'القنفذة',
        heading: 'فندق أوز بارك',
        desc: 'استمتع بإقامة مميزة في فندق أوز بارك على الواجهة البحرية بالقنفذة مع إطلالات ساحرة على البحر الأحمر وغرف مريحة وخدمات ضيافة تلبي تطلعاتك'
      },
      {
        idx: 2,
        label: 'القنفذة',
        heading: 'فندق الجوهرة',
        desc: 'يستقبلك فندق الجوهرة في محافظة القنفذة بإقامة مريحة وخدمات تلبي احتياجات العائلات والمسافرين الباحثين عن الراحة والضيافة السعودية الأصيلة'
      }
    ];
    for (const s of mapSlides) {
      const slide = $(`.map-box__carousel-item[data-marker-index="${s.idx}"]`);
      slide.find('.map-box__carousel-item__label').text(s.label);
      slide.find('.map-box__carousel-item__heading').text(s.heading);
      slide.find('.map-box__carousel-item__description').text(s.desc);
      setDirectTextPreservingElements($, slide.find('.map-box__carousel-item__cta-button'), 'اكتشف الفندق');
    }

    // Experience in Numbers section
    $('#text-8ba4772817 p').text('خبرتنا بالأرقام');
    $('#title-c38dca903f h2').text('مسيرة من الخبرة والتميز في الضيافة');
    $('#title-1434aef7ea h3').text('22 منشأة فندقية');
    $('#text-ec9671d7ed p').text('سجل حافل في إدارة وتشغيل 22 منشأة فندقية');
    $('#title-3ff823d43f h3').text('14,480 غرفة تمت إدارتها وتشغيلها');
    $('#text-1550013ff8 p').text('خبرة واسعة في إدارة وتشغيل آلاف الغرف الفندقية وتقديم خدمات إقامة بمعايير عالية');
    $('#title-740f579adf h3').text('65,537 سريرًا');
    $('#text-e1dc42f2f4 p').text('طاقة استيعابية كبيرة تعكس خبرتنا في إدارة مرافق الإيواء وخدمة أعداد متنوعة من الضيوف');
    $('.rsg-stats-section__note em').text('تعكس هذه الأرقام إجمالي خبراتنا التشغيلية السابقة والحالية في إدارة الفنادق والمنشآت الفندقية وفق الملف التعريفي للمجموعة ولا تمثل عدد الفنادق التابعة للمجموعة حاليًا');

    // Bottom Contact Us CTA section
    $('#text-home-cta-pretitle p').text('تواصل معنا');
    $('#title-1a0b956c7f h4').text('معًا نصنع مستقبل الضيافة');
    $('#text-341f6790cc p').text('سواء كنت تبحث عن إقامة مميزة أو ترغب في التعاون معنا في إدارة وتشغيل الفنادق أو استكشاف فرص الاستثمار والشراكات يسعدنا تواصلك ونتطلع لأن نكون جزءًا من نجاحك');
    $('#button-7013f42728 .cmp-button__text').text('تواصل معنا');
    $('#button-7013f42728')
      .closest('.rsg-text-section__btn__wrapper')
      .find('a[href="/ar/investment/"] .cmp-button__text')
      .text('شركاء النجاح');
  }

  if (enRoute === '/en/investment/') {
    // PDF 2: Investment & Partnerships (Investment.pdf)
    $('.rsg-hero-section-item__pretitle p').first().text('استثمر معنا');
    $('#title-6f307350ed h1').text('الاستثمار والشراكات');
    $('#text-6ad1217965 p').text('اكتشف فرص الاستثمار في قطاع الضيافة وتعاون معنا في إدارة وتشغيل الفنادق وبناء شراكات استراتيجية تحقق نمو مستدام وقيمة طويلة الأمد');

    // Investment Overview (4 paragraphs per PDF 2 Pages 1-2)
    $('#text-aecc9bc7d0 p').text('استثمر في المستقبل');
    $('#text-33ecb491e5 p').text('شراكات واعدة واستثمارات تصنع قيمة مستدامة');
    $('#text-8c9709f080').html(
      '<p>تقدم مجموعة جار البيت لإدارة وتشغيل الفنادق فرص استثمار وشراكات استراتيجية في قطاع الضيافة انطلاقًا من خبرتنا في مكة المكرمة والقنفذة ونسعى من خلالها إلى تطوير المنشآت الفندقية ورفع كفاءتها التشغيلية وتحقيق أفضل العوائد لشركائنا</p>' +
        '<p>&nbsp;</p>' +
        '<p>منذ عام 2010 بنينا خبرة تشغيلية تشمل إدارة وتشغيل 22 منشأة فندقية بإجمالي 14480 غرفة وطاقة استيعابية بلغت 65537 سريرًا وتعكس هذه الأرقام سجل أعمالنا التشغيلي السابق والحالي الذي ساعدنا على تطوير حلول تناسب احتياجات ملاك الفنادق والمستثمرين</p>' +
        '<p>&nbsp;</p>' +
        '<p>نستفيد من تنوع أعمالنا وشراكاتنا في قطاعات الضيافة والسياحة والتقنية والصناعات الغذائية والإنشاءات لتقديم حلول متكاملة تساعد على تطوير المشاريع وتحسين الأداء وتحويل الفرص الاستثمارية إلى مشاريع ناجحة</p>' +
        '<p>&nbsp;</p>' +
        '<p>نعتمد على أساليب تشغيل منظمة ومعايير جودة تتوافق مع شهادة ISO 9001:2015 ونقدم خمسة نماذج مرنة للإدارة والتشغيل والاستثمار مع التركيز على وضوح التقارير وتحسين الإيرادات وبناء شراكات طويلة الأمد تلبي تطلعات شركائنا</p>'
    );

    // 9 Key Highlights
    $('#text-35756cf40f p').text('أبرز إنجازاتنا');
    $('#title-26b59604e5 h2').text('خبراتنا وأعمالنا بالأرقام');
    $('#title-b2692338a8 h3').text('22 منشأة فندقية');
    $('#text-22018e337c p').text('سجل حافل في إدارة وتشغيل 22 منشأة فندقية ضمن خبراتنا التشغيلية السابقة والحالية في مكة المكرمة والقنفذة');
    $('#title-1b86c0a6da h3').text('14,480 غرفة فندقية');
    $('#text-ae4272cbf0 p').text('خبرة واسعة في إدارة وتشغيل آلاف الغرف الفندقية وتقديم خدمات إقامة بمعايير عالية');
    $('#title-f275aac510 h3').text('65,537 سريرًا');
    $('#text-8c2de7562d p').text('طاقة استيعابية كبيرة تعكس خبرتنا في إدارة مرافق الإيواء وخدمة أعداد متنوعة من الضيوف');
    $('#title-d95009805f h3').text('5 نماذج تشغيلية');
    $('#text-7d2eed0162 p').text('حلول مرنة تشمل الإدارة والتشغيل والتأجير والإشراف التشغيلي والتأجير والتسويق والاستثمار السنوي والموسمي لتناسب احتياجات كل منشأة فندقية');
    $('#title-848c389da3 h3').text('3 فنادق ضمن المجموعة');
    $('#text-4f6d76d9d9 p').text('تضم محفظتنا الفندقية فندق جار البيت في مكة المكرمة وفندق أوز بارك وفندق الجوهرة في محافظة القنفذة');
    $('#title-65a4ccca71 h3').text('4 قطاعات أعمال');
    $('#text-65c671ed50 p').text('تتنوع أعمالنا وشراكاتنا بين الضيافة والسياحة والتقنية وحلول المعلومات والصناعات الغذائية والإنشاءات والمقاولات');
    $('#title-9be86a1ed3 h3').text('6 شركات شقيقة');
    $('#text-b9dfbe467a p').text('تضم منظومتنا شركات ومشاريع متنوعة تشمل شركة أوز للحلول ومصنع تلال الزيتون ومطعم ديوان مدى وتلال الجوف ومدى سياحي وشركة جاكس للمقاولات');
    $('#title-b212d5b4ed h3').text('ISO 9001:2015');
    $('#text-4aee893e4c p').text('نلتزم بتطبيق معايير إدارة الجودة وتطوير العمليات التشغيلية والتحسين المستمر للارتقاء بمستوى خدماتنا وتعزيز كفاءة أعمالنا');
    $('#title-102724bd9f h3').text('شراكات وعلاقات استراتيجية');
    $('#text-9624b9f3dc p').text('نعمل على بناء علاقات تعاون مع علامات تجارية وجهات رائدة في قطاع الضيافة بما يعزز خبراتنا ويفتح آفاقًا جديدة للنمو ومن أبرزها هوليداي إن ومنصة Booking.com');

    // Vision 2030 Alignment section
    $('#text-adb956c7a3 p').text('الضيافة والسياحة والابتكار');
    $('#title-9ba04a4dc5 h2').text('نواكب رؤية السعودية 2030 ونساهم في نمو قطاع الضيافة');
    $('#text-53dafa6702').html(
      '<p>انطلاقًا من مستهدفات رؤية السعودية 2030 نعمل في مجموعة جار البيت على تطوير قطاع الضيافة من خلال رفع كفاءة إدارة وتشغيل الفنادق وتحسين جودة الخدمات وتقديم حلول استثمارية تساهم في نمو السياحة وتعزيز الطاقة الاستيعابية للمنشآت الفندقية في المملكة</p><p>&nbsp;</p>'
    );
    $('#text-535a9e86a7').html(
      '<p>ومن خلال خبراتنا التشغيلية وشراكاتنا الاستراتيجية نحرص على تلبية احتياجات ضيوف الرحمن والزوار ورجال الأعمال عبر تقديم حلول إقامة متكاملة وخدمات ضيافة تواكب تطلعاتهم في مكة المكرمة والقنفذة</p><p>&nbsp;</p><p>ونواصل مسيرتنا مستندين إلى قيمنا في الثقة والريادة والابتكار والتعاون لبناء شراكات ناجحة وتطوير فرص استثمارية مستدامة تحقق قيمة طويلة الأمد لملاك الفنادق والمستثمرين وتساهم في مستقبل قطاع الضيافة السعودي</p>'
    );

    // Switcher Carousel Tabs & Slides
    $('#text-switcher-pretitle p').text('شراكات مرنة تناسب طموحاتك');
    $('#title-ea5d19e30d h2').text('فرص استثمارية وشراكات تصنع النجاح');
    $('[data-group-tab="Hotel Operating Models"]').text('نماذج تشغيل الفنادق');
    $('[data-group-tab="Annual & Seasonal Investment"]').text('الاستثمار السنوي والموسمي');
    $('[data-group-tab="Strategic Partnerships"]').text('الشراكات الاستراتيجية');

    $('#text-807ddc01fe p').text('العمليات الفندقية');
    $('#title-2b3e01f707 h2').text('خمسة نماذج مرنة لإدارة وتشغيل الفنادق');
    $('#text-9ffa65fe9f p').text('نقدم لملاك الفنادق والمستثمرين خمسة نماذج تشغيلية مرنة تناسب احتياجات كل منشأة وتشمل الإدارة والتشغيل والتأجير والإشراف التشغيلي والتأجير والتسويق والاستثمار السنوي والموسمي بهدف رفع كفاءة التشغيل وتحسين العوائد وبناء شراكات مستدامة');
    $('#button-1a2671fd99 .cmp-button__text').text('استكشف نماذج الشراكة');

    $('#text-3ffbebf6f2 p').text('الاستثمار الفندقي');
    $('#title-67c4b0b73c h2').text('فرص استثمارية تناسب مختلف المواسم');
    $('#text-e815bcc8c8 p').text('نوفر حلول استثمار فندقي مرنة تشمل عقود التشغيل والاستثمار السنوي إلى جانب الفرص الموسمية خلال شهر رمضان المبارك وموسم الحج ونعمل على تطوير خطط تشغيل وتسعير مدروسة تساعد على رفع نسب الإشغال وتحسين الإيرادات وتحقيق أفضل استفادة من الأصول الفندقية');
    $('#button-0163e0383a .cmp-button__text').text('استكشف فرص الاستثمار');

    $('#text-f11a425823 p').text('الشراكات الاستراتيجية');
    $('#title-e6c4cf635c h2').text('شراكات متنوعة وفرص نمو مشتركة');
    $('#text-130f1f8fc2 p').text('نوسع آفاق التعاون من خلال بناء شراكات استراتيجية في قطاعات الضيافة والسياحة والتقنية والصناعات الغذائية والإنشاءات ونعمل مع شركائنا على تبادل الخبرات وتطوير المشاريع والاستفادة من الفرص الواعدة بما يحقق قيمة مستدامة ويدعم نمو الأعمال');
    $('#button-de7a560c93 .cmp-button__text').text('اكتشف شركاءنا ومشاريعنا');

    // Partners Image Banner
    $('#text-33302a4bde p').text('شركاء النجاح');
    $('#title-20b3edea82 h2').text('شراكات موثوقة تصنع فرص النجاح');
    $('#text-d2a87dad09').html(
      '<p>نؤمن في مجموعة جار البيت بأن الشراكات الناجحة هي أساس النمو المستدام لذلك نحرص على بناء علاقات استراتيجية مع ملاك الفنادق والمستثمرين وشركات السياحة والعلامات التجارية الرائدة ونعمل مع شركائنا على تبادل الخبرات وتطوير الأعمال وفتح آفاق جديدة للاستثمار</p><p>&nbsp;</p><p>ومن خلال خبرتنا في إدارة وتشغيل الفنادق ومعرفتنا بالسوق السعودي نعمل على تطوير شراكات تقوم على الثقة والشفافية والالتزام بمعايير الجودة بما يساهم في تحسين الأداء وتحقيق قيمة مستدامة لجميع الأطراف</p>'
    );
    $('#button-35165d09e5 .cmp-button__text').text('تعرف على شركائنا');

    // Explore Group Small Banners (3 cards with distinct CTAs per PDF 2 Page 7)
    $('#text-1aa8425472 p').text('استكشف المجموعه بشكل اوسع');
    $('#title-47a42aa2be h3').text('اكتشف مجموعة جار البيت');
    $('#text-8f3dfc9bc9 p').text('فنادقنا');
    $('#text-8f3dfc9bc9').closest('.rsg-card__content').find('.rsg-link__label').text('استكشف الفنادق');
    $('#text-1670c680aa p').text('شركاؤنا ومشاريعنا');
    $('#text-1670c680aa').closest('.rsg-card__content').find('.rsg-link__label').text('استكشف أعمالنا');
    $('#text-bf2a33afa3 p').text('خدماتنا');
    $('#text-bf2a33afa3').closest('.rsg-card__content').find('.rsg-link__label').text('استكشف خدماتنا');
  }

  if (enRoute === '/en/contact-us/') {
    // PDF 3: Contact Us (Contact_Us.pdf)
    $('#title-6df4ca66ca h1').text('تواصل معنا');
    $('#text-5a502bcabf').html(
      '<p>يسعدنا تواصلك، للمزيد عن مجموعة جار البيت وخدماتنا في إدارة وتشغيل الفنادق أو استكشاف فرص الاستثمار والشراكات – فريقنا جاهز للإجابة عن استفساراتك ومساعدتك في اختيار الحل الأنسب لاحتياجاتك</p>'
    );

    // 3 Explore More Cards
    $('#text-61251843f7 p').text('فنادقنا');
    $('#text-61251843f7').closest('.rsg-card__content').find('.rsg-link__label').text('اكتشف المزيد');
    $('#text-9a4ab98935 p').text('خدماتنا');
    $('#text-9a4ab98935').closest('.rsg-card__content').find('.rsg-link__label').text('اكتشف المزيد');
    $('#text-0af028708e p').text('الاستثمار والشراكات');
    $('#text-0af028708e').closest('.rsg-card__content').find('.rsg-link__label').text('اكتشف المزيد');

    // Contact Us Form
    $('#text-1d0907e42d p').text('كيف نقدر نخدمك؟');
    $('.contact-us-form label[for="enquiry"]').text('نوع الاستفسار');
    $('.contact-us-form label[for="phone"]').text('رقم الجوال');
    $('.contact-us-form #phone').attr('aria-label', 'رقم الجوال');
    $('.contact-us-form label[for="email"]').text('البريد الإلكتروني');
    $('.contact-us-form #email').attr('aria-label', 'البريد الإلكتروني');
    $('.contact-us-form label[for="first-name"]').text('الاسم الأول');
    $('.contact-us-form #first-name').attr('aria-label', 'الاسم الأول');
    $('.contact-us-form label[for="last-name"]').text('اسم العائلة');
    $('.contact-us-form #last-name').attr('aria-label', 'اسم العائلة');
    $('.contact-us-form label[for="comments"]').text('اكتب لنا تفاصيل استفسارك');
    $('.contact-us-form #comments').attr('aria-label', 'اكتب لنا تفاصيل استفسارك');
    $('#text-00f1f3de9c .cmp-text__paragraph').text('أرغب في استقبال آخر أخبار المجموعة والعروض والتحديثات عبر البريد الإلكتروني');
    $('#text-65bddf0523').html(
      '<p>بالضغط على إرسال فإنك توافق على <a href="/ar/terms-and-conditions/">الشروط والأحكام</a> و<a href="/ar/privacy-policy/">سياسة الخصوصية</a></p>'
    );
    $('.contact-us-form__submit-button').each((_, btn) => {
      setDirectTextPreservingElements($, $(btn), 'إرسال الاستفسار');
    });
  }

  if (enRoute === '/en/portfolio/') {
    // PDF 4: Our Portfolio / Our Hotels (Overview.pdf)
    $('.rsg-hero-section-item__pretitle p').first().text('فنادقنا');
    $('#title-414bcb6925 h1').text('ضيافة سعودية تجمع بين الأصالة والتميز');

    // Hotel Portfolio Overview
    $('#text-d6597ca03b p').text('نظرة عامة');
    $('#text-1874a855e4 p').text('فنادق مميزة وتجارب إقامة متنوعة');
    $('#text-26f86092cb').html(
      '<p>تضم مجموعة جار البيت محفظة فندقية متنوعة تجمع بين جودة الخدمات والمواقع المميزة وكرم الضيافة السعودية لنقدم لضيوفنا تجربة إقامة مريحة في مكة المكرمة والقنفذة</p>' +
        '<p>&nbsp;</p>' +
        '<p>من مكة المكرمة التي تستقبل ضيوف الرحمن إلى القنفذة بإطلالاتها الساحرة على البحر الأحمر نقدم خيارات إقامة متنوعة تناسب الأفراد والعائلات والمجموعات وتلبي احتياجات الزوار ورجال الأعمال</p>' +
        '<p>&nbsp;</p>' +
        '<p>نحرص في جميع فنادقنا على توفير بيئة مريحة وخدمات تلبي تطلعات ضيوفنا مع اهتمام مستمر بجودة التشغيل وتطوير تجربة الإقامة لنكون دائمًا جزءًا من ذكرياتهم الجميلة</p>'
    );

    // Our Hotel Experience in Numbers
    $('#title-6c265efc9e h2').text('خبراتنا الفندقية بالأرقام');
    $('#text-28460fc0b4').html('<p><strong>منشأة فندقية</strong><br>سجل حافل في إدارة وتشغيل 22 منشأة فندقية</p>');
    $('#text-890502f486').html('<p><strong>غرفة فندقية</strong><br>خبرة واسعة في إدارة وتشغيل آلاف الغرف الفندقية وتقديم خدمات إقامة بمعايير عالية</p>');
    $('#text-c3aef371da').html('<p><strong>سريرًا</strong><br>طاقة استيعابية كبيرة تعكس خبرتنا في إدارة مرافق الإيواء وخدمة أعداد متنوعة من الضيوف</p>');
    $('#text-7e703ff398').html('<p><strong>نماذج تشغيلية</strong><br>حلول تشغيل مرنة تناسب احتياجات كل منشأة فندقية وتساعد على رفع كفاءة الأداء</p>');
    $('.rsg-stats-section__note em').text('تعكس هذه الأرقام إجمالي خبراتنا التشغيلية السابقة والحالية في إدارة الفنادق والمنشآت الفندقية وفق الملف التعريفي للمجموعة ولا تمثل عدد الفنادق التابعة للمجموعة حاليًا');

    // Discover Our Hotels
    $('#title-58a16b337a h2').text('اكتشف فنادقنا');
    $('#text-6c0746a8ea').html(
      '<p>تعكس فنادق مجموعة جار البيت التزامنا بتقديم تجارب إقامة تجمع بين الراحة وجودة الخدمات وكرم الضيافة السعودية</p><p>&nbsp;</p><p>من مكة المكرمة إلى القنفذة نستقبل ضيوف الرحمن والعائلات والمسافرين ورجال الأعمال في فنادق توفر خيارات إقامة متنوعة تناسب احتياجاتهم وتطلعاتهم</p>'
    );

    $('#title-ab657d4462').closest('.rsg-card__content').find('.rsg-tile-location-label').text('مكة المكرمة');
    $('#title-ab657d4462 h3').text('فندق جار البيت');
    $('#text-959c24f58e p').text('في حي العزيزية بمكة المكرمة يستقبلك فندق جار البيت بإقامة مريحة وخيارات متنوعة من الغرف والأجنحة المصممة لتناسب الأفراد والعائلات والمجموعات من ضيوف الرحمن وزوار مكة المكرمة');
    $('#button-2c4a1eca08 .cmp-button__text').text('اكتشف الفندق');

    $('#title-40b808e815').closest('.rsg-card__content').find('.rsg-tile-location-label').text('القنفذة');
    $('#title-40b808e815 h3').text('فندق أوز بارك');
    $('#text-fdaa531bd8 p').text('استمتع بإقامة مميزة في فندق أوز بارك على الواجهة البحرية بالقنفذة مع إطلالات ساحرة على البحر الأحمر وغرف مريحة وخدمات ضيافة تلبي تطلعاتك');
    $('#button-9a8461ac25 .cmp-button__text').text('اكتشف الفندق');

    $('#title-8860717313').closest('.rsg-card__content').find('.rsg-tile-location-label').text('القنفذة');
    $('#title-8860717313 h3').text('فندق الجوهرة');
    $('#text-eaf4cc344a p').text('يستقبلك فندق الجوهرة في محافظة القنفذة بإقامة مريحة وخدمات تلبي احتياجات العائلات والمسافرين الباحثين عن الراحة والضيافة السعودية الأصيلة');

    // Operational Track Record
    $('#text-6db3cc6ad1 p').text('إرث حافل في تشغيل الفنادق');
    $('#title-33dc5b127b h2').text('خبرات واسعة في إدارة وتشغيل مختلف المنشآت الفندقية');
    $('#text-dc6863c751').html(
      '<p>يمتد سجلنا التشغيلي ليشمل 22 منشأة فندقية بمختلف أحجامها ومستوياتها مما يعكس خبرتنا في إدارة العمليات اليومية وتلبية احتياجات الضيوف خلال المواسم المختلفة</p><p>&nbsp;</p><p>من الفنادق الكبرى ذات الطاقة الاستيعابية العالية إلى المنشآت الفندقية المتخصصة اكتسبنا خبرات متنوعة ساعدتنا على تطوير أساليب التشغيل ورفع كفاءة الخدمات وتحسين تجربة الضيوف</p>'
    );

    const trackItems = [
      {
        num: '01',
        badge: 'التأجير والإشراف التشغيلي',
        loc: 'مكة المكرمة | 5,500 غرفة | 25,500 سرير',
        title: 'أبراج الكسوة',
        desc: 'من أبرز المشاريع في سجلنا التشغيلي حيث اكتسبنا خبرة واسعة في إدارة وتشغيل المنشآت الفندقية الكبرى والتعامل مع أعداد كبيرة من الضيوف خلال مواسم الحج والعمرة'
      },
      {
        num: '02',
        badge: 'التأجير والإشراف التشغيلي',
        loc: 'مكة المكرمة | 1,321 غرفة | 8,000 سرير',
        title: 'أبراج الميريديان مكة',
        desc: 'مشروع فندقي بارز ضمن سجل خبراتنا التشغيلية يعكس خبرتنا في الإشراف على المنشآت الفندقية الكبرى وتنسيق العمليات التشغيلية وتقديم خدمات إقامة تلبي احتياجات الضيوف'
      },
      {
        num: '03',
        badge: 'الاستثمار السنوي',
        loc: 'مكة المكرمة | 1,100 غرفة | 5,000 سرير',
        title: 'فندق مركز الراجحي',
        desc: 'أحد المشاريع الفندقية ضمن خبراتنا في الاستثمار والتشغيل السنوي حيث عملنا على إدارة العمليات الفندقية وتطوير الأداء التشغيلي وتلبية احتياجات الضيوف على مدار العام'
      },
      {
        num: '04',
        badge: 'التأجير والتسويق',
        loc: 'مكة المكرمة | 890 غرفة | 3,560 سريرًا',
        title: 'فندق أنوار الأصيل',
        desc: 'أحد المشاريع ضمن سجلنا في التأجير والتسويق الفندقي حيث ساهمنا في تطوير أعمال الحجوزات وتعزيز الإشغال وإدارة قنوات البيع للوصول إلى شرائح متنوعة من الضيوف'
      }
    ];
    for (const t of trackItems) {
      $(`#title-track-${t.num}`).closest('.rsg-services-section-item__content').find('.rsg-company-sector-badge').text(t.badge);
      $(`#pretitle-track-${t.num} p`).text(t.loc);
      $(`#title-track-${t.num} h3`).text(t.title);
      $(`#text-track-${t.num} p`).text(t.desc);
    }

    // Bottom Contact Us CTA
    $('#text-portfolio-cta-pretitle p').text('تواصل معنا');
    $('#title-2331a3971c h2').text('ضيافة مميزة تبدأ من هنا');
    $('#text-portfolio-cta-desc p').text('سواء كنت تبحث عن إقامة مريحة أو ترغب في حجز غرف للمجموعات أو استكشاف فرص التعاون والاستثمار في قطاع الضيافة يسعدنا تواصلك وفريقنا جاهز للإجابة عن استفساراتك ومساعدتك في اختيار ما يناسب احتياجاتك');
    $('#button-8ae70e3857 .cmp-button__text').text('تواصل معنا');
  }

  if (enRoute === '/en/about-us/') {
    // PDF 5: Who We Are / About Us (Who_we_are.pdf)
    $('#title-31d443f18a h1').text('من نحن');
    $('#text-9d0e4d5451 p').text('من نحن');
    $('#title-69dd0f2045 h2').text('نرتقي بالضيافة ونصنع تجارب استثنائية');
    $('#text-3aa851c2e5').html(
      '<p>مجموعة فنادق جار البيت هي مجموعة فندقية سعودية متخصصة في إدارة وتشغيل الفنادق وتقديم حلول متكاملة للضيافة والحجوزات لنمنح ضيوفنا تجربة إقامة تجمع بين الراحة والجودة وكرم الضيافة السعودية</p>' +
        '<p>&nbsp;</p>' +
        '<p>من مكة المكرمة بدأت رحلتنا ومنها نواصل طموحنا نحو مستقبل أكثر تميزًا في قطاع الضيافة مستلهمين رؤيتنا من مستهدفات رؤية السعودية 2030 ونعمل على تطوير تجارب الإقامة وبناء شراكات موثوقة تحقق قيمة مستدامة لضيوفنا وشركائنا</p>' +
        '<p>&nbsp;</p>' +
        '<p>بخبرتنا في إدارة وتشغيل الفنادق وتنوع خدماتنا وشراكاتنا نحرص على تقديم ضيافة تليق بتطلعات ضيوف الرحمن وزوار المملكة ونسعى لأن نكون جزءًا من تطور قطاع الضيافة السعودي ونموه</p>'
    );
    $('#button-about-portfolio .cmp-button__text').text('اكتشف فنادقنا');

    // Leadership Section
    $('#text-4490a07062 p').text('القيادة');
    $('#text-9c6f243dc9 p').text('قيادة بخبرة تصنع الفرق');
    $('#text-17ecf583cb').html(
      '<p>تقود مجموعة جار البيت لإدارة وتشغيل الفنادق رؤية طموحة بقيادة <strong>الأستاذ خالد عبدالمجيد البداني</strong> إلى جانب فريق من القيادات التنفيذية والخبرات المتخصصة التي تعمل على تطوير أعمال المجموعة وتحقيق أهدافها الاستراتيجية</p>' +
        '<p>&nbsp;</p>' +
        '<p>تجمع قيادتنا بين الخبرة في إدارة وتشغيل الفنادق وتطوير الأعمال والاستثمارات الاستراتيجية ونعمل بروح الفريق الواحد على رفع كفاءة التشغيل وتطوير جودة الخدمات وتعزيز مكانة المجموعة في قطاع الضيافة السعودي</p>' +
        '<p>&nbsp;</p>' +
        '<p>نؤمن بأن النجاح يبدأ بفريق متميز ورؤية واضحة لذلك نحرص على بناء بيئة عمل تشجع على الابتكار وتطوير الكفاءات وتعزيز الشراكات وفتح آفاق جديدة للنمو المستدام</p>'
    );

    // Our Vision & Our Mission
    $('#title-0e5ed0ba46 h3').text('رؤيتنا');
    $('#text-e8654b08e3').html(
      '<p>&nbsp;</p><p>أن نكون من أبرز المجموعات السعودية في إدارة وتشغيل الفنادق ونقدم تجارب ضيافة استثنائية ترتقي بتطلعات ضيوفنا وتساهم في تطوير قطاع الضيافة بالمملكة بما يتماشى مع رؤية السعودية 2030</p>'
    );
    $('#title-a08f96eaa3 h3').text('رسالتنا');
    $('#text-4a9062b166').html(
      '<p>&nbsp;</p><p>نلتزم بتقديم خدمات ضيافة متكاملة تجمع بين الجودة والاحترافية وكرم الضيافة السعودية ونعمل على تطوير كفاءة التشغيل وتمكين الكوادر وابتكار حلول تلبي احتياجات ضيوفنا وشركائنا وتحقق قيمة مستدامة للجميع</p>'
    );

    // Our Values
    $('#text-values-pretitle p').text('ما يميزنا');
    $('#title-80bbb1eee8 h2').text('قيمنا الراسخة');
    $('#text-values-intro p').text('قيمنا هي الأساس الذي نبني عليه نجاحنا ونطور من خلاله أعمالنا وشراكاتنا ونحرص على تطبيقها في كل ما نقدمه لنصنع تجارب ضيافة مميزة ونحقق نجاحات مستدامة');
    $('[data-group-tab="Trust"]').text('الثقة');
    $('[data-group-tab="Leadership"]').text('الريادة');
    $('[data-group-tab="Innovation"]').text('الابتكار');
    $('[data-group-tab="Collaboration"]').text('التعاون');

    $('#text-value-pre-01 p').text('01 — الثقة');
    $('#title-value-01 h3').text('الثقة');
    $('#text-value-01 p').text('نبني علاقات طويلة الأمد مع ضيوفنا وشركائنا تقوم على المصداقية والشفافية والوفاء بالالتزامات ونحرص على أن تكون الثقة أساس كل تعاملاتنا');

    $('#text-value-pre-02 p').text('02 — الريادة');
    $('#title-value-02 h3').text('الريادة');
    $('#text-value-02 p').text('نسعى دائمًا للتميز في قطاع الضيافة من خلال رؤية طموحة وقرارات مدروسة وخبرات متخصصة تساعدنا على تطوير أعمالنا وتحقيق نجاحات مستدامة');

    $('#text-value-pre-03 p').text('03 — الابتكار');
    $('#title-value-03 h3').text('الابتكار');
    $('#text-value-03 p').text('نواكب التطورات في قطاع الضيافة ونتبنى الحلول التقنية والأفكار المبتكرة التي تساهم في تحسين جودة الخدمات ورفع كفاءة التشغيل وتقديم تجارب أفضل لضيوفنا');

    $('#text-value-pre-04 p').text('04 — التعاون');
    $('#title-value-04 h3').text('التعاون');
    $('#text-value-04 p').text('نؤمن بأن النجاح يتحقق بتكامل الجهود لذلك نعمل بروح الفريق الواحد ونعزز التعاون مع موظفينا وشركائنا لتحقيق أهداف مشتركة وبناء علاقات ناجحة ومستدامة');

    // Our Story Timeline (2010, 2016, 2017, 2023, 2026)
    $('#text-journey-pretitle p').text('قصتنا');
    $('#title-c178520717 h2').text('مسيرة من الثقة والتميز في عالم الضيافة');
    $('#text-journey-intro p').text('من مكة المكرمة بدأت رحلتنا ومنها انطلقنا نحو آفاق أوسع في قطاع الضيافة وعلى مدار السنوات تطورت خبراتنا وتوسعت أعمالنا لنواصل مسيرتنا بطموح يعكس أصالة الضيافة السعودية');

    $('#text-4d1a5c174b p').text('2010 — بداية مسيرتنا');
    $('#title-ea7432e0d9 h3').text('من هنا بدأت الحكاية');
    $('#text-de5b1f2855').html(
      '<p>بدأت رحلة مجموعة جار البيت عام 2010 من قلب مكة المكرمة وتحديدًا من مركز البلدي حيث كانت انطلاقتنا في خدمات الحجوزات الفندقية وتسويق مرافق الإيواء والمبيعات الفندقية لخدمة ضيوف الرحمن</p><p>&nbsp;</p><p>وخلال سنواتنا الأولى عملنا مع العديد من الفنادق ومنشآت الإيواء واكتسبنا خبرات عملية ساعدتنا على بناء علاقات قوية في قطاع الضيافة ووضع أساس متين لنمونا المستقبلي</p>'
    );

    $('#text-0afc923095 p').text('2016 — أول فندق يحمل اسمنا');
    $('#title-f66d330109 h3').text('بداية مرحلة جديدة في الضيافة');
    $('#text-8e58f4ed16').html(
      '<p>في عام 2016 شهدت مسيرتنا محطة مهمة مع الاستحواذ على أول فندق للمجموعة والذي حمل رسميًا اسم فندق جار البيت لتبدأ مرحلة جديدة من النمو والتوسع</p><p>&nbsp;</p><p>ومثلت هذه الخطوة انتقالنا من تقديم خدمات الحجوزات والتسويق الفندقي إلى إدارة وتشغيل الفنادق بشكل مباشر مما عزز خبراتنا في قطاع الضيافة</p>'
    );

    $('#text-2017-pretitle p').text('2017 — إنجاز بارز في العمليات الفندقية');
    $('#title-2017-title h3').text('توسع جديد وخبرات أكبر');
    $('#text-2017-desc').html(
      '<p>في عام 2017 تولت مجموعة جار البيت إدارة وتشغيل أبراج الكسوة في مكة المكرمة في خطوة مهمة عززت حضورنا في قطاع الضيافة ووسعت نطاق خبراتنا التشغيلية</p><p>&nbsp;</p><p>وبطاقة استيعابية بلغت 5500 غرفة و25500 سرير شكل هذا المشروع محطة بارزة في مسيرتنا وأكد قدرتنا على إدارة المنشآت الفندقية الكبرى وتلبية احتياجات أعداد كبيرة من الضيوف</p>'
    );

    $('#text-2023-pretitle p').text('2023 — التوسع نحو القنفذة');
    $('#title-2023-title h3').text('انطلاقة فندق الجوهرة');
    $('#text-2023-desc').html(
      '<p>في عام 2023 واصلت مجموعة جار البيت توسعها من خلال تأسيس فندق الجوهرة في محافظة القنفذة لتبدأ مرحلة جديدة من حضورنا في قطاع الضيافة خارج مكة المكرمة</p><p>&nbsp;</p><p>ومثلت هذه الخطوة امتدادًا لطموحنا في تطوير محفظتنا الفندقية والوصول إلى وجهات جديدة وتقديم تجارب إقامة مميزة تلبي احتياجات مختلف الضيوف</p>'
    );

    $('#text-b40fc62727 p').text('2026 — مرحلة جديدة من النمو والتوسع');
    $('#title-f68cd1d741 h3').text('انطلاقة فندق أوز بارك');
    $('#text-40fff2a734').html(
      '<p>في عام 2026 واصلت مجموعة جار البيت مسيرتها في التوسع من خلال تأسيس فندق أوز بارك على الواجهة البحرية بمحافظة القنفذة ليكون إضافة مميزة إلى محفظتنا الفندقية</p><p>&nbsp;</p><p>ويعكس الفندق طموحنا في تطوير تجارب الضيافة والارتقاء بجودة الإقامة من خلال موقعه المميز وإطلالاته البحرية وخدماته المصممة لتلبية تطلعات ضيوفنا</p>'
    );

    // Our Commitment to the Kingdom (Vision 2030)
    $('#text-vision2030-pretitle p').text('التزامنا تجاه المملكة');
    $('#title-869492bfbc h2').text('نساهم في تحقيق مستهدفات رؤية السعودية 2030');
    $('#text-d609266034').html(
      '<p>في مجموعة جار البيت نواكب تطلعات المملكة من خلال تطوير خدمات الضيافة ورفع كفاءة إدارة وتشغيل الفنادق بما يساهم في تحسين تجربة الضيوف وتعزيز جودة الخدمات الفندقية</p>' +
        '<p>&nbsp;</p>' +
        '<p>نعمل على تطوير الكفاءات الوطنية وتقديم خدمات مميزة لضيوف الرحمن ودعم نمو قطاع السياحة والضيافة بما يتماشى مع مستهدفات رؤية السعودية 2030</p>' +
        '<p>&nbsp;</p>' +
        '<p>ومن خلال التزامنا بالجودة والابتكار وبناء شراكات استراتيجية نطمح إلى المساهمة في تطوير قطاع ضيافة سعودي أكثر تنافسية واستدامة</p>'
    );

    // Awards & Certifications
    $('#text-awards-pretitle p').text('إنجازاتنا واعتماداتنا');
    $('#title-awards-heading h2').text('التميز والجودة أساس أعمالنا');
    $('#text-awards-intro').html(
      '<p>نحرص في مجموعة جار البيت على تطبيق معايير عالية في إدارة وتشغيل المنشآت الفندقية ونعمل باستمرار على تحسين جودة الخدمات وتطوير الأداء بما يلبي تطلعات ضيوفنا وشركائنا</p><p>&nbsp;</p><p>وتعكس شهاداتنا وجوائزنا التزامنا بالجودة والتميز وحرصنا على تطوير خدماتنا وتعزيز ثقة ضيوفنا وشركائنا</p>'
    );
    $('#title-award-iso h3').text('شهادة الأيزو ISO 9001:2015 لإدارة الجودة');
    $('#text-award-iso p').text('حصلت مجموعتنا على شهادة الأيزو ISO 9001:2015 التي تعكس التزامنا بتطبيق معايير إدارة الجودة وتطوير العمليات التشغيلية والتحسين المستمر لمستوى الخدمات');
    $('#title-award-booking h3').text('جائزة التميز من Booking.com');
    $('#text-award-booking p').text('حصل فندق جار البيت على جائزة تقدير الأداء المتميز من منصة Booking.com تقديرًا لجودة الخدمات الفندقية ومستوى رضا الضيوف');
  }
}

export function localizeDomToArabic($, enRoute = '') {
  // 1. Rewrite internal /en/... links to /ar/...
  $('a[href]').each((_, el) => {
    const a = $(el);
    const href = a.attr('href') || '';
    // Skip the language switcher link that explicitly points back to English
    if (a.attr('hreflang') === 'en') return;
    if (href === '/en/' || href === '/en') {
      a.attr('href', '/ar/');
    } else if (href.startsWith('/en/')) {
      a.attr('href', '/ar/' + href.slice(4));
    } else if (href.startsWith('?search=')) {
      const q = decodeURIComponent(href.slice(8));
      const arQ = translateText(q);
      a.attr('href', `?search=${encodeURIComponent(arQ)}`);
    }
    // Ensure phone, mailto, and website URLs keep LTR direction inside RTL layout
    if (
      href.startsWith('tel:') ||
      href.startsWith('mailto:') ||
      href.includes('jaralbait.com')
    ) {
      a.attr('dir', 'ltr');
    }
  });

  // 2. Localize data-local-map & data-map-config JSON on homepage map
  $('[data-local-map]').each((_, el) => {
    const mapEl = $(el);
    try {
      const cfg = JSON.parse(mapEl.attr('data-local-map'));
      if (cfg.image === '/assets/jar-al-bait-hotels-map.svg') {
        cfg.image = '/assets/jar-al-bait-hotels-map-ar.svg';
      }
      if (cfg.label) cfg.label = translateText(cfg.label);
      if (Array.isArray(cfg.markers)) {
        cfg.markers = cfg.markers.map((m) => ({
          ...m,
          name: translateText(m.name),
          city: translateText(m.city)
        }));
      }
      mapEl.attr('data-local-map', JSON.stringify(cfg));
    } catch {}
  });

  $('[data-map-config]').each((_, el) => {
    const mapEl = $(el);
    try {
      const cfg = JSON.parse(mapEl.attr('data-map-config'));
      if (Array.isArray(cfg.items)) {
        cfg.items = cfg.items.map((item) => ({
          ...item,
          tooltip_label: translateText(item.tooltip_label),
          tooltip_title: translateText(item.tooltip_title)
        }));
      }
      mapEl.attr('data-map-config', JSON.stringify(cfg));
    } catch {}
  });

  // 3. Translate translatable attributes
  const attrs = [
    'placeholder',
    'aria-label',
    'title',
    'alt',
    'data-submit-state',
    'data-text-show-less',
    'data-label-all-results',
    'data-label-link-result',
    'data-template'
  ];
  $('*').each((_, el) => {
    const node = $(el);
    for (const attr of attrs) {
      const val = node.attr(attr);
      if (val) {
        const translated = translateText(val);
        if (translated !== val) node.attr(attr, translated);
      }
    }
    if (el.name === 'meta' && node.attr('itemprop') === 'caption') {
      const val = node.attr('content');
      if (val) {
        const translated = translateText(val);
        if (translated !== val) node.attr('content', translated);
      }
    }
  });

  // 4. Walk and translate all text nodes
  function walk(nodes) {
    for (const node of nodes) {
      if (node.type === 'text') {
        const parentTag = node.parent?.name?.toLowerCase();
        if (parentTag === 'script' || parentTag === 'style') continue;
        const original = node.data;
        if (!original || !original.trim()) continue;
        const normalized = original.replace(/\u00a0/g, ' ');
        const translated = translateText(normalized);
        if (translated !== normalized) {
          const hasLeadingNbsp = /^\s*\u00a0/.test(original);
          const hasTrailingNbsp = /\u00a0\s*$/.test(original);
          const hasLeadingSpace = !hasLeadingNbsp && /^\s+/.test(original);
          const hasTrailingSpace = !hasTrailingNbsp && /\s+$/.test(original);
          node.data = `${hasLeadingNbsp ? '\u00a0' : hasLeadingSpace ? ' ' : ''}${translated.trim()}${hasTrailingNbsp ? '\u00a0' : hasTrailingSpace ? ' ' : ''}`;
        }
      } else if (node.children && node.children.length) {
        walk(node.children);
      }
    }
  }
  walk($.root().children());

  // 5. Apply authoritative official PDF overrides for Header, Newsletter, Footer, and Core Pages
  applyOfficialPdfArabicOverrides($, enRoute);
}
