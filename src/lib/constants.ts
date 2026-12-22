import type {
  BannerItem,
  IndustryItem,
  ProjectItem,
  SeoSettings,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
  VacancyItem,
} from '@/types';

/**
 * Global runtime mode flag.
 * While `true`, forms and admin actions operate safely in browser demo mode
 * using non-sensitive localStorage persistence and typed integration contracts.
 */
export const DEMO_MODE = true;

export const BRAND_COLORS = {
  primaryNavy: '#082840',
  champagneGold: '#C49A35',
  white: '#FFFFFF',
  lightSurface: '#F4F5F6',
  bodyText: '#485563',
  deepContrast: '#061B2C',
} as const;

export const BRAND_ASSETS = {
  logo: '/images/brand/shams-al-diyar-logo.jpeg',
  businessCard: '/images/brand/shams-al-diyar-business-card.jpeg',
  whatsappLogo: '/images/brand/whatsapp-logo.png',
  heroDohaSkyline: '/images/hero/hero-doha-skyline.jpg',
  heroConstructionSite: '/images/hero/hero-construction-site.jpg',
  aboutArchitecture: '/images/about/about-architecture.jpg',
  qualityInspection: '/images/quality/quality-inspection.jpg',
} as const;

export const COMPANY_FACTS = {
  nameEn: 'Shams Al Diyar Contracting',
  nameAr: 'شمس الديار للمقاولات',
  sloganEn: 'BUILT ON EXPERIENCE.',
  sloganAr: 'مبنية على الخبرة.',
  sriLankaRootsYear: 2004,
  qatarEstablishedYear: 2026,
  ownerName: 'Anura Thotawattage',
  ownerTitleEn: 'Owner',
  ownerTitleAr: 'المالك',
  cityCountryEn: 'Doha, Qatar',
  cityCountryAr: 'الدوحة، قطر',
  phoneDisplay: '+974 7064 9127',
  phoneHref: 'tel:+97470649127',
  whatsappNumber: '97470649127',
  whatsappUrl: 'https://wa.me/97470649127',
  email: 'shamsaldiyar2026@gmail.com',
  emailHref: 'mailto:shamsaldiyar2026@gmail.com',
  addressEn: 'Floor 1, Apartment 3, Building 6, Street 652, Doha, Qatar',
  addressAr: 'الطابق 1، شقة 3، مبنى 6، شارع 652، الدوحة، قطر',
} as const;

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: {
    en: COMPANY_FACTS.nameEn,
    ar: COMPANY_FACTS.nameAr,
  },
  slogan: {
    en: COMPANY_FACTS.sloganEn,
    ar: COMPANY_FACTS.sloganAr,
  },
  phone: COMPANY_FACTS.phoneDisplay,
  whatsappUrl: COMPANY_FACTS.whatsappUrl,
  email: COMPANY_FACTS.email,
  address: {
    en: COMPANY_FACTS.addressEn,
    ar: COMPANY_FACTS.addressAr,
  },
  cityCountry: {
    en: COMPANY_FACTS.cityCountryEn,
    ar: COMPANY_FACTS.cityCountryAr,
  },
  foundedSriLankaYear: COMPANY_FACTS.sriLankaRootsYear,
  establishedQatarYear: COMPANY_FACTS.qatarEstablishedYear,
  ownerName: COMPANY_FACTS.ownerName,
  showDemoBanner: true,
  defaultLocale: 'en',
  workingHours: undefined,
  socialLinks: {},
  contentOverrides: undefined,
};

export const DEFAULT_SEO_SETTINGS: SeoSettings = {
  defaultTitle: {
    en: 'Shams Al Diyar Contracting | Built On Experience — Doha, Qatar',
    ar: 'شمس الديار للمقاولات | مبنية على الخبرة — الدوحة، قطر',
  },
  titleTemplate: '%s | Shams Al Diyar Contracting',
  defaultDescription: {
    en: 'Shams Al Diyar Contracting in Doha, Qatar. Civil construction, masonry & plastering, steel & metal works, waterproofing, MEP, interior finishing, and building maintenance.',
    ar: 'شمس الديار للمقاولات في الدوحة، قطر. أعمال البناء المدني واللياسة والأعمال الحديدية والعزل المائي والكهرباء والسباكة والتشطيبات الداخلية وصيانة المباني.',
  },
  keywords: {
    en: [
      'Shams Al Diyar Contracting',
      'Contracting Company Doha Qatar',
      'Building Construction Qatar',
      'Building Maintenance Doha',
      'MEP Electrical Plumbing Qatar',
      'Waterproofing Car Parking Works Doha',
    ],
    ar: [
      'شمس الديار للمقاولات',
      'شركة مقاولات في الدوحة قطر',
      'بناء وتشييد قطر',
      'صيانة مباني الدوحة',
      'أعمال كهرباء وسباكة قطر',
    ],
  },
  ogImage: BRAND_ASSETS.logo,
  canonicalBaseUrl: 'https://shamsaldiyar.qa',
};

function normalizeBaseUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

/**
 * Resolves the active site base URL for metadataBase, OpenGraph, sitemap, and robots:
 * NEXT_PUBLIC_SITE_URL -> VERCEL_PROJECT_PRODUCTION_URL -> VERCEL_URL -> DEFAULT_SEO_SETTINGS.canonicalBaseUrl
 */
export function getSiteBaseUrl(): string {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicitUrl) {
    return normalizeBaseUrl(explicitUrl);
  }

  const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProdUrl) {
    return normalizeBaseUrl(vercelProdUrl);
  }

  const vercelPreviewUrl = process.env.VERCEL_URL?.trim();
  if (vercelPreviewUrl) {
    return normalizeBaseUrl(vercelPreviewUrl);
  }

  return normalizeBaseUrl(DEFAULT_SEO_SETTINGS.canonicalBaseUrl);
}

/**
 * 12 documented Company Profile services (`published`) followed by
 * 6 broader brief categories (`pending_approval`) subject to management confirmation.
 */
export const SEED_SERVICES: ServiceItem[] = [
  {
    id: 'srv-building-construction',
    slug: 'building-construction',
    order: 1,
    title: {
      en: 'Building Construction',
      ar: 'البناء والتشييد',
    },
    shortDescription: {
      en: 'Complete building construction covering site preparation, foundations, reinforced concrete structures, and coordinated civil execution.',
      ar: 'أعمال بناء متكاملة تشمل تجهيز الموقع والأساسات والهياكل الخرسانية المسلحة والتنفيذ المدني المنسق.',
    },
    fullDescription: {
      en: 'Disciplined execution of residential, commercial, and mixed-use building structures from excavation, substructure, and concrete framing through masonry and final finishing coordination in Doha, Qatar.',
      ar: 'تنفيذ منضبط للمباني السكنية والتجارية ومتعددة الاستخدامات بدءاً من أعمال الحفر والأساسات والهيكل الخرساني وصولاً إلى البناء والتشطيبات النهائية في الدوحة، قطر.',
    },
    category: {
      en: 'Core Civil & Structural',
      ar: 'الأعمال المدنية والإنشائية',
    },
    deliverables: {
      en: [
        'Site clearing, setting out & excavation',
        'Substructure foundations & ground beams',
        'Reinforced concrete columns, slabs & framing',
        'Coordinated civil & finishing handover',
      ],
      ar: [
        'تجهيز الموقع والتخطيط وأعمال الحفر',
        'الأساسات والجسور الأرضية',
        'الأعمدة والأسقف والهياكل الخرسانية المسلحة',
        'التنسيق المتكامل للأعمال المدنية والتسليم',
      ],
    },
    image: '/images/services/building-construction.jpg',
    iconName: 'Building2',
    status: 'published',
    featured: true,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-masonry-plastering',
    slug: 'masonry-plastering',
    order: 2,
    title: {
      en: 'Masonry & Plastering',
      ar: 'أعمال البناء واللياسة',
    },
    shortDescription: {
      en: 'Accurate concrete blockwork, partition masonry, and smooth internal and external sand-cement plastering.',
      ar: 'أعمال طابوق خرساني دقيقة وقواطع مبنية ولياسة إسمنتية ناعمة للواجهات الداخلية والخارجية.',
    },
    fullDescription: {
      en: 'Precision block laying, structural infill walls, joint reinforcement, and plumbed internal/external plastering prepared cleanly for waterproofing, tiling, and architectural paint.',
      ar: 'تنفيذ دقيق لأعمال البلوك والجدران الفاصلة وتدعيم الفواصل واللياسة الداخلية والخارجية الموزونة لتجهيز الأسطح للعزل والبلاط والدهانات.',
    },
    category: {
      en: 'Core Civil & Structural',
      ar: 'الأعمال المدنية والإنشائية',
    },
    deliverables: {
      en: [
        'Solid, hollow & thermal block masonry',
        'Lintel installation & wall tie anchoring',
        'Internal & external sand-cement plastering',
        'Mesh reinforcement & plumb surface preparation',
      ],
      ar: [
        'بناء البلوك المصمت والمفرغ والعازل',
        'تركيب الأعتاب وتثبيت الروابط المعدنية',
        'اللياسة الإسمنتية الداخلية والخارجية',
        'تدعيم الشبك وتجهيز استواء الأسطح',
      ],
    },
    image: '/images/services/masonry-plastering.jpg',
    iconName: 'BrickWall',
    status: 'published',
    featured: true,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-steel-metal',
    slug: 'steel-metal-works',
    order: 3,
    title: {
      en: 'Steel & Metal Works',
      ar: 'الأعمال الحديدية والمعدنية',
    },
    shortDescription: {
      en: 'Reinforcement steel fixing, structural steel fabrication, gates, handrails, staircases, and custom metalwork.',
      ar: 'تجهيز وتركيب حديد التسليح والهياكل الفولاذية والبوابات والدرابزين والسلالم والأعمال المعدنية.',
    },
    fullDescription: {
      en: 'Structural rebar cutting, bending, and tying alongside custom steel fabrication for frames, mezzanines, security gates, safety railings, and corrosion-protected architectural metalwork.',
      ar: 'قص وثني وربط حديد التسليح إلى جانب تصنيع وتركيب الهياكل الحديدية والميزانين والبوابات والحواجز الواقية المعالجة ضد الصدأ.',
    },
    category: {
      en: 'Core Civil & Structural',
      ar: 'الأعمال المدنية والإنشائية',
    },
    deliverables: {
      en: [
        'Rebar cutting, bending & structural fixing',
        'Steel frames, trusses & mezzanine supports',
        'Architectural gates, railings & staircases',
        'Anti-corrosion primer & protective coatings',
      ],
      ar: [
        'تجهيز وتركيب حديد التسليح الإنشائي',
        'الهياكل الفولاذية والجمالونات ومنصات الميزانين',
        'البوابات والدرابزين والسلالم المعدنية',
        'الطلاء التأسيسي والحماية من التآكل',
      ],
    },
    image: '/images/services/steel-metal.jpg',
    iconName: 'Hammer',
    status: 'published',
    featured: true,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-shuttering-carpentry',
    slug: 'shuttering-carpentry',
    order: 4,
    title: {
      en: 'Shuttering Carpentry',
      ar: 'نجارة الشدات الخشبية والطوبار',
    },
    shortDescription: {
      en: 'Safe, dimensionally accurate timber and modular concrete formwork for columns, beams, slabs, and foundations.',
      ar: 'نجارة شدات خشبية وطوبار دقيقة الأبعاد وآمنة للأعمدة والجسور والأسقف والقواعد الخرسانية.',
    },
    fullDescription: {
      en: 'Engineered shuttering carpentry and propping systems erected to strict dimensional tolerances, ensuring clean concrete geometry, tight joints, and disciplined site safety prior to pouring.',
      ar: 'أعمال الطوبار والشدات الخشبية وأنظمة التدعيم المنفذة وفق دقة الأبعاد لضمان سلامة الصب الخرساني واستقامة العناصر الإنشائية.',
    },
    category: {
      en: 'Core Civil & Structural',
      ar: 'الأعمال المدنية والإنشائية',
    },
    deliverables: {
      en: [
        'Footings, plinth & retaining wall formwork',
        'Column, beam & suspended slab shuttering',
        'Props, bracing & alignment verification',
        'Safe striking & clean concrete finish prep',
      ],
      ar: [
        'طوبار القواعد والميدات والجدران الاستنادية',
        'شدات الأعمدة والجسور والأسقف',
        'التدعيم والضبط الموزون قبل الصب',
        'فك الشدات بأمان والحفاظ على جودة الخرسانة',
      ],
    },
    image: '/images/services/shuttering-carpentry.jpg',
    iconName: 'Ruler',
    status: 'published',
    featured: false,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-car-parking',
    slug: 'car-parking-works',
    order: 5,
    title: {
      en: 'Car Parking Works',
      ar: 'أعمال مواقف ومظلات السيارات',
    },
    shortDescription: {
      en: 'Car parking shade structures, steel canopies, wheel stops, kerbstones, and parking bay surface works.',
      ar: 'تنفيذ مظلات مواقف السيارات والهياكل المعدنية ومصدات العجلات والبردورات وتجهيز أرضيات المواقف.',
    },
    fullDescription: {
      en: 'Complete car parking infrastructure including UV-resistant tensile/cantilever parking shades, concrete pad footings, interlock or concrete bay surfacing, kerbstones, and safety markings.',
      ar: 'حلول متكاملة لمواقف السيارات تشمل المظلات الكابولية والمشدودة المقاومة للشمس والقواعد الخرسانية وأرضيات الإنترلوك والبردورات ومصدات الوقوف.',
    },
    category: {
      en: 'Specialized Exterior Works',
      ar: 'الأعمال الخارجية المتخصصة',
    },
    deliverables: {
      en: [
        'Cantilever & arch steel parking shades',
        'UV-stabilized PVC / HDPE shade membranes',
        'Reinforced concrete base footings & anchor bolts',
        'Interlock paving, kerbstones & wheel stoppers',
      ],
      ar: [
        'مظلات مواقف كابولية ومقوسة',
        'أغطية مقاومة للأشعة فوق البنفسجية',
        'قواعد خرسانية ومثبتات فولاذية',
        'رصف الإنترلوك والبردورات ومصدات السيارات',
      ],
    },
    image: '/images/services/car-parking.jpg',
    iconName: 'CarFront',
    status: 'published',
    featured: true,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-waterproofing',
    slug: 'waterproofing',
    order: 6,
    title: {
      en: 'Waterproofing',
      ar: 'أعمال العزل المائي',
    },
    shortDescription: {
      en: 'Protective roof, wet-area, basement, and water-tank waterproofing systems built to prevent moisture ingress.',
      ar: 'أنظمة عزل مائي متكاملة للأسطح والحمامات والأقبية وخزانات المياه لحماية المباني من التسربات.',
    },
    fullDescription: {
      en: 'Application of torch-applied bituminous membranes, liquid polyurethane coatings, cementitious slurries, and protective screeds verified through disciplined water-ponding checks.',
      ar: 'تطبيق لفائف العزل البيتومينية وعوازل البولي يوريثان والعزل الأسمنتي وطبقات الحماية مع إجراء اختبارات الغمر المائي للتحقق من الجودة.',
    },
    category: {
      en: 'Specialized Exterior Works',
      ar: 'الأعمال الخارجية المتخصصة',
    },
    deliverables: {
      en: [
        'Roof waterproofing & protective screed works',
        'Bathroom, kitchen & wet-area sealing',
        'Substructure & water-tank protective coatings',
        'Flood-testing & joint sealant detailing',
      ],
      ar: [
        'عزل الأسطح وتنفيذ طبقات الحماية والميول',
        'عزل الحمامات والمطابخ والمناطق الرطبة',
        'عزل الأساسات وخزانات المياه',
        'اختبار الغمر المائي ومعالجة الفواصل',
      ],
    },
    image: '/images/services/waterproofing.jpg',
    iconName: 'Droplets',
    status: 'published',
    featured: true,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-building-maintenance',
    slug: 'building-maintenance',
    order: 7,
    title: {
      en: 'Building Maintenance',
      ar: 'صيانة المباني',
    },
    shortDescription: {
      en: 'Structured preventive and corrective building maintenance protecting residential, commercial, and operational properties.',
      ar: 'صيانة وقائية وعلاجية منظمة للمباني لحماية العقارات السكنية والتجارية والتشغيلية.',
    },
    fullDescription: {
      en: 'Responsive repair and preventive upkeep covering civil rectifications, facade and roof repairs, MEP fault resolution, repainting, and unit refurbishment.',
      ar: 'خدمات صيانة سريعة ووقائية تشمل المعالجات المدنية وإصلاح الأسطح والواجهات والأعطال الكهروميكانيكية وإعادة الدهان وتجهيز الوحدات.',
    },
    category: {
      en: 'Facility & MEP Services',
      ar: 'خدمات الصيانة والكهروميكانيك',
    },
    deliverables: {
      en: [
        'Scheduled preventive maintenance inspections',
        'Civil, masonry, tiling & plaster repairs',
        'Corrective electrical & plumbing rectification',
        'Move-in / move-out unit refurbishment',
      ],
      ar: [
        'فحوصات الصيانة الوقائية المجدولة',
        'إصلاحات الأعمال المدنية والبلاط واللياسة',
        'معالجة أعطال الكهرباء والسباكة',
        'إعادة تأهيل وتجهيز الوحدات العقارية',
      ],
    },
    image: '/images/services/building-maintenance.jpg',
    iconName: 'Wrench',
    status: 'published',
    featured: true,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-electrical-works',
    slug: 'electrical-works',
    order: 8,
    title: {
      en: 'Electrical Works',
      ar: 'الأعمال الكهربائية',
    },
    shortDescription: {
      en: 'Conduit installation, cabling, distribution boards, indoor/outdoor lighting, and electrical testing.',
      ar: 'تمديد المواسير والكابلات ولوحات التوزيع والإنارة الداخلية والخارجية والاختبار الكهربائي الآمن.',
    },
    fullDescription: {
      en: 'Safe low-voltage electrical installations, circuit wiring, DB dressing, earthing connections, lighting fixture mounting, and continuity/insulation checks.',
      ar: 'تنفيذ تمديدات الجهد المنخفض وتجميع لوحات التوزيع وأنظمة التأريض وتركيب وحدات الإنارة وفحص العزل والاستمرارية.',
    },
    category: {
      en: 'Facility & MEP Services',
      ar: 'خدمات الصيانة والكهروميكانيك',
    },
    deliverables: {
      en: [
        'PVC/GI conduit & cable containment',
        'Distribution boards & circuit breakers',
        'Indoor, architectural & exterior lighting',
        'Earthing, testing & fault troubleshooting',
      ],
      ar: [
        'تمديد المواسير وحوامل الكابلات',
        'لوحات التوزيع والقواطع الكهربائية',
        'تركيب الإنارة الداخلية والخارجية',
        'التأريض والاختبار ومعالجة الأعطال',
      ],
    },
    image: '/images/services/electrical-works.jpg',
    iconName: 'Zap',
    status: 'published',
    featured: false,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-plumbing-works',
    slug: 'plumbing-works',
    order: 9,
    title: {
      en: 'Plumbing Works',
      ar: 'أعمال السباكة والصرف الصحي',
    },
    shortDescription: {
      en: 'Water supply piping, drainage lines, pump connections, and sanitary fixture installations with pressure checks.',
      ar: 'تمديدات تغذية المياه وشبكات الصرف الصحي وتوصيل المضخات والأدوات الصحية مع اختبارات الضغط.',
    },
    fullDescription: {
      en: 'Installation and maintenance of hot/cold PPR water supply networks, UPVC soil/waste drainage, booster pumps, water heaters, and sanitary ware.',
      ar: 'تركيب وصيانة شبكات المياه الباردة والساخنة وخطوط الصرف الصحي ومضخات المياه والسخانات وتجهيزات الحمامات والمطابخ.',
    },
    category: {
      en: 'Facility & MEP Services',
      ar: 'خدمات الصيانة والكهروميكانيك',
    },
    deliverables: {
      en: [
        'Hot & cold water supply piping networks',
        'Soil, waste & storm drainage piping',
        'Booster pumps, valves & tank hookups',
        'Sanitary ware installation & pressure tests',
      ],
      ar: [
        'شبكات تغذية المياه الباردة والساخنة',
        'خطوط الصرف وتصريف المياه',
        'المضخات والمحابس وتوصيلات الخزانات',
        'تركيب الأدوات الصحية واختبارات الضغط',
      ],
    },
    image: '/images/services/plumbing-works.jpg',
    iconName: 'Pipette',
    status: 'published',
    featured: false,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-gypsum-partitions',
    slug: 'gypsum-partitions',
    order: 10,
    title: {
      en: 'Gypsum & Partitions',
      ar: 'أعمال الجبس والقواطع',
    },
    shortDescription: {
      en: 'Gypsum board partitions, acoustic drywalls, suspended ceilings, and clean architectural bulkheads.',
      ar: 'قواطع ألواح الجبس والجدران العازلة للصوت والأسقف المستعارة والديكورات الجبسية الدقيقة.',
    },
    fullDescription: {
      en: 'Interior space division and ceiling systems using standard, moisture-resistant, and acoustic gypsum boards, galvanized framing, 60x60 grid tiles, and recessed lighting coves.',
      ar: 'تقسيم المساحات الداخلية وتنفيذ الأسقف المستعارة بألواح الجبس العادية والمقاومة للرطوبة والأسقف الشبكية وبيوت الإنارة المخفية.',
    },
    category: {
      en: 'Interior Fit-Out & Finishing',
      ar: 'التشطيبات الداخلية والديكور',
    },
    deliverables: {
      en: [
        'Metal-stud gypsum board partitions',
        'Moisture-resistant & acoustic wall assemblies',
        'Plain, coffered & 60x60 suspended ceilings',
        'Tape, joint compound & shadow-gap finishing',
      ],
      ar: [
        'قواطع جبسية بهياكل معدنية',
        'جدران عازلة للصوت ومقاومة للرطوبة',
        'أسقف جبسية مستعارة وشبكية 60×60',
        'معالجة الفواصل والزوايا وتجهيز الدهان',
      ],
    },
    image: '/images/services/gypsum-partitions.jpg',
    iconName: 'Layers',
    status: 'published',
    featured: false,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-painting-tiles',
    slug: 'painting-tiles',
    order: 11,
    title: {
      en: 'Painting & Tiles',
      ar: 'أعمال الدهانات والبلاط',
    },
    shortDescription: {
      en: 'Interior and exterior architectural painting, surface preparation, porcelain/ceramic tiling, and marble fixing.',
      ar: 'الدهانات المعمارية الداخلية والخارجية وتجهيز الأسطح وتركيب البورسلان والسيراميك والرخام.',
    },
    fullDescription: {
      en: 'Multi-coat interior and weather-resistant exterior paint systems alongside precision floor and wall tiling in porcelain, ceramic, marble, and granite with clean grouting.',
      ar: 'أنظمة دهانات داخلية وخارجية مقاومة للعوامل الجوية مع تركيب دقيق لأرضيات وجدران البورسلان والسيراميك والرخام والجرانيت.',
    },
    category: {
      en: 'Interior Fit-Out & Finishing',
      ar: 'التشطيبات الداخلية والديكور',
    },
    deliverables: {
      en: [
        'Putty skimming, priming & multi-coat paint',
        'Exterior weather-shield facade coatings',
        'Porcelain, ceramic & natural stone tiling',
        'Precision leveling, spacers & epoxy grouting',
      ],
      ar: [
        'المعجون والتأسيس والدهانات متعددة الطبقات',
        'دهانات الواجهات الخارجية المقاومة للحرارة',
        'تركيب البورسلان والسيراميك والرخام',
        'ضبط المناسيب والترويب بالإيبوكسي',
      ],
    },
    image: '/images/services/painting-tiles.jpg',
    iconName: 'PaintRoller',
    status: 'published',
    featured: false,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-furniture-carpentry',
    slug: 'furniture-carpentry',
    order: 12,
    title: {
      en: 'Furniture Carpentry',
      ar: 'أعمال النجارة والأثاث',
    },
    shortDescription: {
      en: 'Timber doors, built-in cabinetry, office workstations, reception counters, and bespoke interior joinery.',
      ar: 'تفصيل وتركيب الأبواب الخشبية والخزائن المدمجة ومكاتب العمل وكاونترات الاستقبال والنجارة الداخلية.',
    },
    fullDescription: {
      en: 'Custom architectural carpentry and furniture installation for residences and commercial spaces—covering doors, wardrobes, kitchen cabinets, shelving, and hardware fitting.',
      ar: 'أعمال نجارة معمارية وتفصيل أثاث للمباني السكنية والتجارية تشمل الأبواب والخزائن والمطابخ والأرفف وتثبيت الاكسسوارات.',
    },
    category: {
      en: 'Interior Fit-Out & Finishing',
      ar: 'التشطيبات الداخلية والديكور',
    },
    deliverables: {
      en: [
        'Timber doors, frames & architraves',
        'Built-in wardrobes & kitchen cabinetry',
        'Office desks, partitions & reception counters',
        'Hinges, locks & precision joinery alignment',
      ],
      ar: [
        'تركيب الأبواب الخشبية والحلوق',
        'الخزائن المدمجة وتجهيزات المطابخ',
        'مكاتب العمل وكاونترات الاستقبال',
        'تثبيت المفصلات والأقفال والتشطيب الدقيق',
      ],
    },
    image: '/images/services/furniture-carpentry.jpg',
    iconName: 'Armchair',
    status: 'published',
    featured: false,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },

  // --------------------------------------------------------------------------
  // 6 Broader Brief Categories — Structured Templates Pending Management Approval
  // --------------------------------------------------------------------------
  {
    id: 'srv-tpl-general-contracting',
    slug: 'general-contracting',
    order: 13,
    title: {
      en: 'General Contracting',
      ar: 'المقاولات العامة',
    },
    shortDescription: {
      en: 'Structured template covering integrated multi-trade general contracting coordination across civil, MEP, and finishing scopes.',
      ar: 'نموذج مبدئي للمقاولات العامة يغطي تنسيق الأعمال المدنية والكهروميكانيكية والتشطيبات المتكاملة.',
    },
    fullDescription: {
      en: 'This broad category template is pending final management approval and consolidates multi-discipline project delivery across Shams Al Diyar Contracting’s confirmed trades.',
      ar: 'هذا التصنيف العام بانتظار اعتماد الإدارة النهائي ويجمع خدمات التنفيذ متعددة التخصصات ضمن أعمال شمس الديار للمقاولات.',
    },
    category: {
      en: 'Broad Category (Pending Approval)',
      ar: 'تصنيف عام (بانتظار الاعتماد)',
    },
    deliverables: {
      en: [
        'Single-point trade coordination',
        'Schedule, material & site supervision',
        'Civil, MEP & finishing package integration',
      ],
      ar: [
        'تنسيق موحد لجميع التخصصات',
        'متابعة الجدول الزمني والمواد والإشراف',
        'دمج حزم الأعمال المدنية والخدمات والتشطيبات',
      ],
    },
    image: '/images/services/building-construction.jpg',
    iconName: 'ClipboardCheck',
    status: 'pending_approval',
    featured: false,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-tpl-civil-construction',
    slug: 'civil-construction',
    order: 14,
    title: {
      en: 'Civil Construction',
      ar: 'الأعمال المدنية والإنشائية',
    },
    shortDescription: {
      en: 'Structured template grouping building construction, masonry, shuttering carpentry, steel works, and exterior civil works.',
      ar: 'نموذج مبدئي يجمع البناء والتشييد واللياسة والطوبار والأعمال الحديدية والأعمال المدنية الخارجية.',
    },
    fullDescription: {
      en: 'This broad category template is pending final management approval and maps directly to Shams Al Diyar Contracting’s published structural and masonry services.',
      ar: 'هذا التصنيف بانتظار اعتماد الإدارة ويرتبط مباشرة بخدمات البناء والهيكل الإنشائي والمباني المعتمدة في ملف الشركة.',
    },
    category: {
      en: 'Broad Category (Pending Approval)',
      ar: 'تصنيف عام (بانتظار الاعتماد)',
    },
    deliverables: {
      en: [
        'Structural concrete & shuttering works',
        'Masonry, plastering & reinforcement steel',
        'Boundary walls, slabs & external civil pads',
      ],
      ar: [
        'الأعمال الخرسانية والطوبار',
        'المباني واللياسة وحديد التسليح',
        'الأسوار والقواعد والأعمال المدنية الخارجية',
      ],
    },
    image: '/images/services/masonry-plastering.jpg',
    iconName: 'HardHat',
    status: 'pending_approval',
    featured: false,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-tpl-renovation-fit-out',
    slug: 'renovation-and-fit-out',
    order: 15,
    title: {
      en: 'Renovation & Fit-Out',
      ar: 'التجديد والتشطيبات الداخلية',
    },
    shortDescription: {
      en: 'Structured template grouping gypsum partitions, painting, tiling, waterproofing, and custom furniture carpentry.',
      ar: 'نموذج مبدئي يجمع قواطع الجبس والدهانات والبلاط والعزل المائي وأعمال النجارة والأثاث.',
    },
    fullDescription: {
      en: 'This broad category template is pending final management approval and brings together interior remodeling, partitioning, surface finishes, and joinery packages.',
      ar: 'هذا التصنيف بانتظار اعتماد الإدارة ويجمع أعمال إعادة التأهيل والقواطع والتشطيبات السطحية والنجارة.',
    },
    category: {
      en: 'Broad Category (Pending Approval)',
      ar: 'تصنيف عام (بانتظار الاعتماد)',
    },
    deliverables: {
      en: [
        'Interior space reconfiguration & drywalls',
        'Porcelain tiling, plastering & painting',
        'Custom joinery & cabinet installations',
      ],
      ar: [
        'إعادة تقسيم المساحات والقواطع الجبسية',
        'تركيب البلاط واللياسة والدهان',
        'أعمال النجارة والخزائن المخصصة',
      ],
    },
    image: '/images/services/gypsum-partitions.jpg',
    iconName: 'Compass',
    status: 'pending_approval',
    featured: false,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-tpl-mep-works',
    slug: 'mep-works',
    order: 16,
    title: {
      en: 'MEP Works',
      ar: 'الأعمال الكهروميكانيكية',
    },
    shortDescription: {
      en: 'Structured template combining electrical installations, plumbing networks, and coordinated building service utilities.',
      ar: 'نموذج مبدئي يجمع التمديدات الكهربائية وشبكات السباكة والصرف الصحي وأنظمة الخدمات المبنية.',
    },
    fullDescription: {
      en: 'This broad category template is pending final management approval and consolidates electrical and plumbing execution with testing and commissioning.',
      ar: 'هذا التصنيف بانتظار اعتماد الإدارة ويوحد أعمال الكهرباء والسباكة مع إجراءات الاختبار والتشغيل.',
    },
    category: {
      en: 'Broad Category (Pending Approval)',
      ar: 'تصنيف عام (بانتظار الاعتماد)',
    },
    deliverables: {
      en: [
        'LV electrical wiring, DBs & lighting',
        'Water supply & drainage plumbing networks',
        'Integrated MEP testing & rectification',
      ],
      ar: [
        'التمديدات الكهربائية ولوحات التوزيع والإنارة',
        'شبكات المياه والصرف الصحي',
        'فحص ومعالجة الأنظمة الكهروميكانيكية',
      ],
    },
    image: '/images/services/electrical-works.jpg',
    iconName: 'Cpu',
    status: 'pending_approval',
    featured: false,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-tpl-facility-maintenance',
    slug: 'facility-maintenance',
    order: 17,
    title: {
      en: 'Facility Maintenance',
      ar: 'صيانة المرافق والعقارات',
    },
    shortDescription: {
      en: 'Structured template for ongoing facility care, preventive civil/MEP upkeep, waterproofing checks, and minor repairs.',
      ar: 'نموذج مبدئي لخدمات صيانة المرافق الوقائية والتصحيحية للأعمال المدنية والكهروميكانيكية والعزل.',
    },
    fullDescription: {
      en: 'This broad category template is pending final management approval for structured ongoing building and property maintenance programs.',
      ar: 'هذا التصنيف بانتظار اعتماد الإدارة لبرامج الصيانة الدورية للمباني والمرافق.',
    },
    category: {
      en: 'Broad Category (Pending Approval)',
      ar: 'تصنيف عام (بانتظار الاعتماد)',
    },
    deliverables: {
      en: [
        'Preventive inspection & upkeep checklists',
        'Civil, tile, paint & sealant rectification',
        'Electrical & plumbing call-out support',
      ],
      ar: [
        'قوائم فحص وصيانة وقائية دورية',
        'معالجة البلاط والدهان والفواصل المدنية',
        'دعم أعطال الكهرباء والسباكة',
      ],
    },
    image: '/images/services/building-maintenance.jpg',
    iconName: 'ShieldCheck',
    status: 'pending_approval',
    featured: false,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'srv-tpl-cleaning-manpower',
    slug: 'cleaning-and-manpower-supply',
    order: 18,
    title: {
      en: 'Cleaning & Manpower Supply',
      ar: 'خدمات النظافة وتوريد الأيدي العاملة',
    },
    shortDescription: {
      en: 'Structured template for post-construction site cleaning and skilled trade support subject to management licensing confirmation.',
      ar: 'نموذج مبدئي لخدمات تنظيف المواقع بعد البناء وتوفير العمالة الفنية الماهرة بانتظار اعتماد الإدارة والتراخيص.',
    },
    fullDescription: {
      en: 'This broad category template is pending final management approval and licensing confirmation before public service activation.',
      ar: 'هذا التصنيف بانتظار اعتماد الإدارة وتأكيد التراخيص ذات الصلة قبل التفعيل الرسمي للخدمة.',
    },
    category: {
      en: 'Broad Category (Pending Approval)',
      ar: 'تصنيف عام (بانتظار الاعتماد)',
    },
    deliverables: {
      en: [
        'Post-construction & handover deep cleaning',
        'Site housekeeping & debris clearance',
        'Trade support subject to formal scope approval',
      ],
      ar: [
        'تنظيف المواقع بعد البناء وقبل التسليم',
        'ترتيب المواقع وإزالة المخلفات الإنشائية',
        'دعم الكوادر الفنية وفق الاعتماد الرسمي',
      ],
    },
    image: '/images/services/painting-tiles.jpg',
    iconName: 'Sparkles',
    status: 'pending_approval',
    featured: false,
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
];

export const SEED_INDUSTRIES: IndustryItem[] = [
  {
    id: 'ind-residential',
    slug: 'residential-villas-compounds',
    title: { en: 'Residential & Villas', ar: 'المباني السكنية والفلل' },
    description: {
      en: 'Target service sector for private villas, residential compounds, and apartment upgrades with clean finishing and reliable upkeep.',
      ar: 'قطاع مستهدف لخدمات بناء وصيانة الفلل الخاصة والمجمعات السكنية وتجديد الشقق بأعلى جودة في التشطيب.',
    },
    highlights: {
      en: ['Villa construction & extensions', 'Roof waterproofing & parking shades', 'Turnkey interior finishing'],
      ar: ['بناء وتوسعة الفلل', 'عزل الأسطح ومظلات السيارات', 'تشطيبات داخلية متكاملة'],
    },
    image: '/images/industries/residential.jpg',
    iconName: 'Home',
  },
  {
    id: 'ind-commercial',
    slug: 'commercial-buildings',
    title: { en: 'Commercial Buildings', ar: 'المباني التجارية' },
    description: {
      en: 'Intended sector coverage for multi-tenant commercial premises, showrooms, and mixed-use properties requiring durable execution.',
      ar: 'تغطية مستهدفة للمباني التجارية وصالات العرض والعقارات متعددة الاستخدامات التي تتطلب تنفيذاً متيناً.',
    },
    highlights: {
      en: ['Civil & MEP fit-out coordination', 'Car parking works & facade upkeep', 'Scheduled building maintenance'],
      ar: ['تنسيق الأعمال المدنية والكهروميكانيكية', 'أعمال المواقف وصيانة الواجهات', 'صيانة المباني الدورية'],
    },
    image: '/images/industries/commercial.jpg',
    iconName: 'Building',
  },
  {
    id: 'ind-hospitality',
    slug: 'hospitality-hotels',
    title: { en: 'Hospitality & Leisure', ar: 'الضيافة والفنادق' },
    description: {
      en: 'Intended sector focus for guestroom refurbishments, acoustic gypsum partitioning, custom joinery, and quiet maintenance.',
      ar: 'قطاع مستهدف لأعمال تجديد الغرف الفندقية والقواطع الجبسية العازلة للصوت والنجارة المخصصة والصيانة الهادئة.',
    },
    highlights: {
      en: ['Bespoke furniture carpentry', 'Wet-area waterproofing', 'Unit painting & tiling'],
      ar: ['أعمال النجارة والأثاث المخصصة', 'عزل المناطق الرطبة', 'أعمال الدهانات والبلاط'],
    },
    image: '/images/industries/hospitality.jpg',
    iconName: 'Hotel',
  },
  {
    id: 'ind-retail',
    slug: 'retail-showrooms',
    title: { en: 'Retail & Showrooms', ar: 'التجزئة وصالات العرض' },
    description: {
      en: 'Intended market for retail interiors, feature ceilings, porcelain flooring, lighting fit-outs, and timely handover.',
      ar: 'قطاع مستهدف لتجهيز المحلات التجارية وصالات العرض بالأسقف الجبسية وأرضيات البورسلان والإنارة في الوقت المحدد.',
    },
    highlights: {
      en: ['Gypsum ceilings & partitions', 'Porcelain & marble tiling', 'Custom display joinery'],
      ar: ['أسقف وقواطع جبسية', 'تركيب البورسلان والرخام', 'تجهيزات عرض خشبية'],
    },
    image: '/images/industries/retail.jpg',
    iconName: 'Store',
  },
  {
    id: 'ind-industrial',
    slug: 'industrial-facilities',
    title: { en: 'Industrial Facilities', ar: 'المنشآت الصناعية' },
    description: {
      en: 'Intended market for heavy-duty civil foundations, steel & metal works, protective coatings, and utility plumbing/electrical.',
      ar: 'قطاع مستهدف للقواعد الخرسانية الثقيلة والأعمال الحديدية والمعدنية والدهانات الواقية وتمديدات الكهرباء والسباكة.',
    },
    highlights: {
      en: ['Steel & metal fabrication', 'Electrical & plumbing works', 'Disciplined site safety'],
      ar: ['تصنيع وتركيب الأعمال الحديدية', 'أعمال الكهرباء والسباكة', 'التزام منضبط بسلامة الموقع'],
    },
    image: '/images/industries/industrial.jpg',
    iconName: 'Factory',
  },
  {
    id: 'ind-warehouses',
    slug: 'warehouses-logistics',
    title: { en: 'Warehouses & Logistics', ar: 'المستودعات والخدمات اللوجستية' },
    description: {
      en: 'Intended sector for warehouse civil repairs, steel mezzanines, parking canopies, roof waterproofing, and upkeep.',
      ar: 'قطاع مستهدف لأعمال المستودعات ومنصات الميزانين الحديدية ومظلات المواقف وعزل الأسطح والصيانة.',
    },
    highlights: {
      en: ['Steel works & metal partitions', 'Roof waterproofing', 'Car & fleet parking works'],
      ar: ['أعمال حديدية وقواطع معدنية', 'عزل أسطح المستودعات', 'مواقف ومظلات المركبات'],
    },
    image: '/images/industries/warehouses.jpg',
    iconName: 'Warehouse',
  },
  {
    id: 'ind-offices',
    slug: 'corporate-offices',
    title: { en: 'Corporate Offices', ar: 'المكاتب الإدارية' },
    description: {
      en: 'Intended sector for executive workspaces featuring gypsum partitions, suspended ceilings, MEP distribution, and office carpentry.',
      ar: 'قطاع مستهدف للمكاتب الإدارية بقواطع الجبس والأسقف المستعارة وتمديدات الكهرباء وأعمال النجارة المكتبية.',
    },
    highlights: {
      en: ['Gypsum & acoustic partitions', 'Electrical & lighting installation', 'Workstation & reception carpentry'],
      ar: ['قواطع جبسية وعازلة للصوت', 'تمديدات كهربائية وإنارة', 'نجارة مكاتب وكاونترات استقبال'],
    },
    image: '/images/industries/offices.jpg',
    iconName: 'Briefcase',
  },
  {
    id: 'ind-education-healthcare',
    slug: 'education-healthcare',
    title: { en: 'Education & Healthcare', ar: 'التعليم والرعاية الصحية' },
    description: {
      en: 'Intended market requiring clean finishes, reliable plumbing and electrical systems, and attentive building maintenance.',
      ar: 'قطاع مستهدف يتطلب تشطيبات نظيفة وأنظمة سباكة وكهرباء موثوقة وصيانة دقيقة للمباني.',
    },
    highlights: {
      en: ['Clean painting & tile finishes', 'Plumbing & electrical systems', 'Preventive building maintenance'],
      ar: ['دهانات وبلاط نظيف ومتين', 'أعمال سباكة وكهرباء دقيقة', 'صيانة وقائية منتظمة'],
    },
    image: '/images/industries/education-healthcare.jpg',
    iconName: 'HeartPulse',
  },
];

/**
 * Strict no-fabrication policy:
 * Portfolio starts empty until management adds real projects via /admin-preview or backend.
 */
export const SEED_PROJECTS: ProjectItem[] = [];

/**
 * Strict no-fabrication policy:
 * Vacancies start empty until management publishes real openings.
 */
export const SEED_VACANCIES: VacancyItem[] = [];

/**
 * Strict no-fabrication policy:
 * Testimonials start empty until management adds verified client endorsements.
 */
export const SEED_TESTIMONIALS: TestimonialItem[] = [];

export const SEED_BANNERS: BannerItem[] = [
  {
    id: 'bnr-qatar-launch',
    placement: 'hero_highlight',
    title: {
      en: 'Sri Lanka Roots Since 2004 — Established in Qatar in 2026',
      ar: 'جذور في سريلانكا منذ عام 2004 — وتأسيس في قطر عام 2026',
    },
    subtitle: {
      en: 'Shams Al Diyar Contracting — Built On Experience, serving residential, commercial, and industrial clients in Doha.',
      ar: 'شمس الديار للمقاولات — مبنية على الخبرة، نخدم المشاريع السكنية والتجارية والصناعية في الدوحة.',
    },
    ctaLabel: {
      en: 'Request a Quote',
      ar: 'اطلب عرض سعر',
    },
    ctaHref: '/en/request-quote',
    active: true,
    variant: 'gold',
  },
];
