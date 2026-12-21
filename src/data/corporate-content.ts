import type { LocalizedStringList, LocalizedText } from '@/types';

export interface ProjectApproachStep {
  stepNumber: string;
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: LocalizedStringList;
}

export interface AdditionalSupportItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  iconName: string;
}

export interface ServiceProcessStep {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ServiceDetailExtra {
  processSteps: ServiceProcessStep[];
  safetyNotes: LocalizedStringList;
  faqs: FaqItem[];
  relatedSlugs: string[];
}

export interface CareerRoleCategory {
  id: string;
  title: LocalizedText;
  department: LocalizedText;
  statusLabel: LocalizedText;
  summary: LocalizedText;
}

export interface QualitySafetyPillar {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedStringList;
  iconName: string;
}

export interface CertificationPlaceholder {
  id: string;
  title: LocalizedText;
  authorityOrStandard: LocalizedText;
  description: LocalizedText;
  status: 'awaiting_documents';
  statusLabel: LocalizedText;
}

export interface OverviewServiceCategory {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  includedTrades: LocalizedText;
  iconName: string;
  pendingApproval: boolean;
}

export const PROJECT_APPROACH_STEPS: ProjectApproachStep[] = [
  {
    stepNumber: '01',
    slug: 'understand',
    title: {
      en: 'Understand',
      ar: 'الفهم والمعاينة',
    },
    summary: {
      en: 'Listen to client objectives, review drawings or site conditions in Doha, and assess how the property is used.',
      ar: 'الاستماع لأهداف العميل ومراجعة المخططات أو معاينة الموقع في الدوحة وفهم طبيعة استخدام العقار.',
    },
    deliverables: {
      en: ['Site inspection & measurements', 'Review of drawings & access constraints'],
      ar: ['معاينة الموقع وأخذ المقاسات', 'مراجعة المخططات وظروف الوصول للموقع'],
    },
  },
  {
    stepNumber: '02',
    slug: 'define',
    title: {
      en: 'Define',
      ar: 'تحديد النطاق',
    },
    summary: {
      en: 'Establish a clear scope of work, material standards, trade boundaries, and transparent quotation terms.',
      ar: 'تحديد نطاق عمل واضح ومواصفات المواد وحدود التخصصات الفنية وتفاصيل عرض السعر بشفافية.',
    },
    deliverables: {
      en: ['Itemized scope definition', 'Material & finish specifications'],
      ar: ['تحديد بنود العمل بوضوح', 'تحديد مواصفات المواد والتشطيبات'],
    },
  },
  {
    stepNumber: '03',
    slug: 'plan',
    title: {
      en: 'Plan',
      ar: 'التخطيط والتنسيق',
    },
    summary: {
      en: 'Sequence civil, MEP, waterproofing, and finishing crews, schedule deliveries, and prepare site safety controls.',
      ar: 'جدولة فرق الأعمال المدنية والكهروميكانيك والعزل والتشطيبات وتنظيم توريد المواد وإجراءات السلامة.',
    },
    deliverables: {
      en: ['Trade coordination schedule', 'Material procurement & safety briefing'],
      ar: ['جدول تنسيق التخصصات', 'تأمين المواد وإحاطة السلامة الميدانية'],
    },
  },
  {
    stepNumber: '04',
    slug: 'execute',
    title: {
      en: 'Execute',
      ar: 'التنفيذ المنضبط',
    },
    summary: {
      en: 'Deliver coordinated site execution under active supervision with in-progress checks and tidy property care.',
      ar: 'تنفيذ الأعمال تحت إشراف ميداني مباشر مع الفحوصات المرحلية والمحافظة على نظافة وحماية العقار.',
    },
    deliverables: {
      en: ['Supervised multi-trade work', 'Stage inspections & quality testing'],
      ar: ['تنفيذ متعدد التخصصات بإشراف مباشر', 'فحوصات الجودة والاختبارات المرحلية'],
    },
  },
  {
    stepNumber: '05',
    slug: 'review',
    title: {
      en: 'Review',
      ar: 'المراجعة والتسليم',
    },
    summary: {
      en: 'Conduct final walkthrough, verify snags and cleanliness, and hand over a dependable, ready-to-use space.',
      ar: 'إجراء الفحص النهائي ومعالجة الملاحظات وتسليم المساحة جاهزة للاستخدام بثقة.',
    },
    deliverables: {
      en: ['Client walkthrough & snag closure', 'Clean handover & maintenance guidance'],
      ar: ['جولة الاستلام وإغلاق الملاحظات', 'تسليم نظيف وإرشادات الصيانة'],
    },
  },
];

export const ADDITIONAL_PROJECT_SUPPORT: AdditionalSupportItem[] = [
  {
    id: 'sup-paving-interlock',
    title: {
      en: 'Paving & Interlock Repairs',
      ar: 'إصلاحات الرصف والإنترلوك',
    },
    description: {
      en: 'Re-leveling sunken interlock bays, replacing damaged pavers, resetting kerbstones, and restoring compact sub-base edges.',
      ar: 'إعادة تسوية بلاط الإنترلوك الهابط واستبدال القطع التالفة وتثبيت البردورات ومعالجة الحواف.',
    },
    iconName: 'Grid3x3',
  },
  {
    id: 'sup-minor-concrete',
    title: {
      en: 'Minor Concrete Repairs',
      ar: 'الإصلاحات الخرسانية البسيطة',
    },
    description: {
      en: 'Patching spalled edges, repairing non-structural plinths, steps, equipment pads, and restoring concrete surface integrity.',
      ar: 'معالجة تشققات وتآكل الحواف وإصلاح القواعد البسيطة والدرج وأرصفة المعدات الخرسانية.',
    },
    iconName: 'Hammer',
  },
  {
    id: 'sup-sealant-replacement',
    title: {
      en: 'Sealant Replacement',
      ar: 'استبدال الفواصل والمواد المانعة للتسرب',
    },
    description: {
      en: 'Removal of perished joint sealants and re-application of weather-resistant silicone, polyurethane, or wet-area sanitary sealants.',
      ar: 'إزالة فواصل السيليكون التالفة وإعادة تطبيق المواد العازلة المقاومة للعوامل الجوية والرطوبة.',
    },
    iconName: 'Droplets',
  },
  {
    id: 'sup-interior-refurbishment',
    title: {
      en: 'Interior Refurbishment',
      ar: 'تجديد وإعادة تأهيل المساحات الداخلية',
    },
    description: {
      en: 'Targeted wall repairs, repainting, ceiling tile replacement, hardware adjustments, and refreshing occupied or vacant units.',
      ar: 'معالجة الجدران وإعادة الدهان واستبدال ألواح الأسقف وصيانة الأبواب لتجديد الوحدات السكنية والمكتبية.',
    },
    iconName: 'PaintRoller',
  },
  {
    id: 'sup-reinstatement-after-maintenance',
    title: {
      en: 'Reinstatement After Maintenance',
      ar: 'إعادة الأسطح لحالتها بعد أعمال الصيانة',
    },
    description: {
      en: 'Clean closing, plastering, waterproofing, tiling, and repainting of walls, ceilings, or floors opened during MEP fault repairs.',
      ar: 'إغلاق ومعالجة اللياسة والعزل والبلاط والدهان للجدران أو الأسقف التي تم فتحها أثناء إصلاحات الكهرباء والسباكة.',
    },
    iconName: 'Wrench',
  },
];

export const OVERVIEW_SERVICE_CATEGORIES: OverviewServiceCategory[] = [
  {
    id: 'cat-general-contracting',
    slug: 'general-contracting',
    title: { en: 'General Contracting', ar: 'المقاولات العامة' },
    description: {
      en: 'Unified coordination across civil, structural, MEP, and finishing packages.',
      ar: 'تنسيق موحد للأعمال المدنية والإنشائية والكهروميكانيكية والتشطيبات.',
    },
    includedTrades: {
      en: 'Covers multi-trade execution across all 12 core services',
      ar: 'يغطي التنفيذ المتكامل عبر الخدمات الاثنتي عشرة الأساسية',
    },
    iconName: 'ClipboardCheck',
    pendingApproval: true,
  },
  {
    id: 'cat-civil-construction',
    slug: 'civil-construction',
    title: { en: 'Civil Construction', ar: 'الأعمال المدنية والإنشائية' },
    description: {
      en: 'Building construction, masonry, plastering, steel works, and shuttering carpentry.',
      ar: 'البناء والتشييد والمباني واللياسة والأعمال الحديدية والطوبار.',
    },
    includedTrades: {
      en: 'Building Construction, Masonry, Steel & Shuttering',
      ar: 'البناء واللياسة والأعمال الحديدية والطوبار',
    },
    iconName: 'Building2',
    pendingApproval: true,
  },
  {
    id: 'cat-renovation-fitout',
    slug: 'renovation-and-fit-out',
    title: { en: 'Renovation & Fit-Out', ar: 'التجديد والتشطيبات الداخلية' },
    description: {
      en: 'Gypsum partitions, painting, tiling, waterproofing, and custom furniture carpentry.',
      ar: 'قواطع الجبس والدهانات والبلاط والعزل المائي وأعمال النجارة.',
    },
    includedTrades: {
      en: 'Gypsum, Painting & Tiles, Joinery Carpentry',
      ar: 'الجبس والدهانات والبلاط والنجارة',
    },
    iconName: 'Layers',
    pendingApproval: true,
  },
  {
    id: 'cat-mep-works',
    slug: 'mep-works',
    title: { en: 'MEP Works', ar: 'الأعمال الكهروميكانيكية' },
    description: {
      en: 'Coordinated electrical installations, plumbing networks, testing, and commissioning.',
      ar: 'التمديدات الكهربائية وشبكات السباكة والصرف الصحي والاختبارات.',
    },
    includedTrades: {
      en: 'Electrical Works & Plumbing Works',
      ar: 'الأعمال الكهربائية وأعمال السباكة',
    },
    iconName: 'Zap',
    pendingApproval: true,
  },
  {
    id: 'cat-facility-maintenance',
    slug: 'facility-maintenance',
    title: { en: 'Facility Maintenance', ar: 'صيانة المرافق والعقارات' },
    description: {
      en: 'Preventive and corrective civil, waterproofing, and MEP upkeep for active properties.',
      ar: 'صيانة وقائية وعلاجية للأعمال المدنية والعزل والكهرباء والسباكة.',
    },
    includedTrades: {
      en: 'Building Maintenance, Waterproofing & Support Works',
      ar: 'صيانة المباني والعزل وأعمال الدعم الإضافية',
    },
    iconName: 'Wrench',
    pendingApproval: true,
  },
  {
    id: 'cat-cleaning-manpower',
    slug: 'cleaning-and-manpower-supply',
    title: { en: 'Cleaning & Manpower Supply', ar: 'النظافة وتوريد العمالة الفنية' },
    description: {
      en: 'Post-construction handover cleaning and trade support pending licensing confirmation.',
      ar: 'تنظيف ما بعد البناء ودعم الكوادر الفنية بانتظار اعتماد التراخيص.',
    },
    includedTrades: {
      en: 'Template awaiting formal management licensing approval',
      ar: 'نموذج بانتظار الاعتماد الرسمي للتراخيص',
    },
    iconName: 'Sparkles',
    pendingApproval: true,
  },
];

export const INDUSTRY_SERVICE_SLUGS: Record<string, string[]> = {
  'residential-villas-compounds': [
    'building-construction',
    'waterproofing',
    'car-parking-works',
    'painting-tiles',
    'furniture-carpentry',
  ],
  'commercial-buildings': [
    'building-construction',
    'building-maintenance',
    'car-parking-works',
    'electrical-works',
    'gypsum-partitions',
  ],
  'hospitality-hotels': [
    'gypsum-partitions',
    'painting-tiles',
    'furniture-carpentry',
    'waterproofing',
    'plumbing-works',
  ],
  'retail-showrooms': [
    'gypsum-partitions',
    'painting-tiles',
    'electrical-works',
    'furniture-carpentry',
  ],
  'industrial-facilities': [
    'steel-metal-works',
    'masonry-plastering',
    'electrical-works',
    'plumbing-works',
    'building-maintenance',
  ],
  'warehouses-logistics': [
    'steel-metal-works',
    'waterproofing',
    'car-parking-works',
    'building-maintenance',
  ],
  'corporate-offices': [
    'gypsum-partitions',
    'electrical-works',
    'painting-tiles',
    'furniture-carpentry',
    'building-maintenance',
  ],
  'education-healthcare': [
    'painting-tiles',
    'plumbing-works',
    'electrical-works',
    'gypsum-partitions',
    'building-maintenance',
  ],
};

function makeStandardTemplateExtras(
  relatedSlugs: string[],
  tradeLabelEn: string,
  tradeLabelAr: string
): ServiceDetailExtra {
  return {
    processSteps: [
      {
        step: '01',
        title: { en: 'Scope Review & Site Visit', ar: 'مراجعة النطاق ومعاينة الموقع' },
        description: {
          en: `Inspect site conditions and confirm technical requirements for ${tradeLabelEn}.`,
          ar: `معاينة ظروف الموقع وتأكيد المتطلبات الفنية لأعمال ${tradeLabelAr}.`,
        },
      },
      {
        step: '02',
        title: { en: 'Material & Method Confirmation', ar: 'اعتماد المواد وطريقة التنفيذ' },
        description: {
          en: 'Agree on material specifications, sequencing, access, and safety controls.',
          ar: 'الاتفاق على مواصفات المواد وتسلسل العمل وإجراءات الوصول والسلامة.',
        },
      },
      {
        step: '03',
        title: { en: 'Supervised Execution & Testing', ar: 'التنفيذ تحت الإشراف والفحص' },
        description: {
          en: 'Deliver coordinated work on site with dimensional, functional, and finish checks.',
          ar: 'تنفيذ الأعمال في الموقع مع الفحص المرحلي للأبعاد والأداء والتشطيب.',
        },
      },
      {
        step: '04',
        title: { en: 'Clean Handover', ar: 'التسليم النظيف' },
        description: {
          en: 'Complete snag verification, site housekeeping, and client walkthrough.',
          ar: 'استكمال مراجعة الملاحظات وتنظيف الموقع وجولة التسليم مع العميل.',
        },
      },
    ],
    safetyNotes: {
      en: [
        'Mandatory PPE and organized material staging on site',
        'Protection of adjacent finishes and existing property surfaces',
        'Daily housekeeping and safe disposal of construction waste',
      ],
      ar: [
        'الالتزام بمعدات الحماية الشخصية وتنظيم تخزين المواد في الموقع',
        'حماية التشطيبات المجاورة والأسطح القائمة أثناء العمل',
        'النظافة اليومية والتخلص الآمن من المخلفات الإنشائية',
      ],
    },
    faqs: [
      {
        question: {
          en: `How do I request a quotation for ${tradeLabelEn} in Doha?`,
          ar: `كيف أطلب عرض سعر لأعمال ${tradeLabelAr} في الدوحة؟`,
        },
        answer: {
          en: 'Use our Request a Quote page to share your location, scope summary, and any drawings or photos, or call +974 7064 9127 to arrange a site visit.',
          ar: 'يمكنك استخدام صفحة طلب عرض السعر لإرسال الموقع ووصف العمل والمخططات أو الصور، أو الاتصال على ‎+974 7064 9127 لترتيب معاينة للموقع.',
        },
      },
      {
        question: {
          en: 'Can this service be combined with other contracting trades?',
          ar: 'هل يمكن دمج هذه الخدمة مع تخصصات مقاولات أخرى؟',
        },
        answer: {
          en: 'Yes. Our 12 core trades are structured to work together under coordinated site supervision for single-source convenience.',
          ar: 'نعم، تتكامل خدماتنا الاثنتا عشرة الأساسية تحت إشراف ميداني موحد لتسهيل التنفيذ وجودة التنسيق.',
        },
      },
    ],
    relatedSlugs,
  };
}

export const SERVICE_DETAIL_EXTRAS: Record<string, ServiceDetailExtra> = {
  'building-construction': {
    processSteps: [
      {
        step: '01',
        title: { en: 'Drawings & Site Survey', ar: 'دراسة المخططات ومسح الموقع' },
        description: {
          en: 'Review architectural and structural drawings, boundary conditions, and mobilization access.',
          ar: 'مراجعة المخططات المعمارية والإنشائية وحدود الموقع ومتطلبات التجهيز.',
        },
      },
      {
        step: '02',
        title: { en: 'Substructure & Foundations', ar: 'الأساسات والأعمال التحتية' },
        description: {
          en: 'Execute setting out, excavation, blinding, reinforcement, formwork, and foundation concrete.',
          ar: 'أعمال التخطيط والحفر وخرسانة النظافة والحديد والطوبار وصب القواعد.',
        },
      },
      {
        step: '03',
        title: { en: 'Superstructure & Masonry', ar: 'الهيكل الإنشائي والمباني' },
        description: {
          en: 'Construct columns, beams, suspended slabs, staircases, and enclosing blockwork.',
          ar: 'تنفيذ الأعمدة والجسور والأسقف الخرسانية والسلالم وأعمال البلوك.',
        },
      },
      {
        step: '04',
        title: { en: 'MEP & Finishing Handover', ar: 'تنسيق الخدمات والتسليم' },
        description: {
          en: 'Integrate waterproofing, electrical, plumbing, and architectural finishes prior to client inspection.',
          ar: 'دمج العزل المائي وأعمال الكهرباء والسباكة والتشطيبات قبل الفحص النهائي.',
        },
      },
    ],
    safetyNotes: {
      en: [
        'Controlled excavation shoring, perimeter barriers, and safe site access',
        'Verified rebar placement, cover spacers, and formwork propping checks before concrete pours',
        'Strict PPE compliance and certified scaffolding inspections',
      ],
      ar: [
        'تأمين الحفريات والحواجز المحيطية ومسارات الدخول الآمنة في الموقع',
        'فحص حديد التسليح والغطاء الخرساني وتدعيم الشدات قبل الصب الخرساني',
        'الالتزام بمعدات الحماية الشخصية وفحص السقالات بشكل منتظم',
      ],
    },
    faqs: [
      {
        question: {
          en: 'What types of building construction projects do you undertake?',
          ar: 'ما أنواع مشاريع البناء والتشييد التي تنفذونها؟',
        },
        answer: {
          en: 'We undertake residential villas, extensions, commercial units, outbuildings, and structural civil packages in Doha, Qatar.',
          ar: 'ننفذ أعمال الفلل السكنية والتوسعات والوحدات التجارية والملاحق والحزم الإنشائية المدنية في الدوحة، قطر.',
        },
      },
      {
        question: {
          en: 'Do you coordinate MEP and finishing trades within building construction?',
          ar: 'هل تنسقون أعمال الكهرباء والسباكة والتشطيبات ضمن مشاريع البناء؟',
        },
        answer: {
          en: 'Yes. Shams Al Diyar Contracting executes civil, structural, waterproofing, electrical, plumbing, and finishing scopes in house.',
          ar: 'نعم، تنفذ شمس الديار للمقاولات الأعمال المدنية والإنشائية والعزل والكهرباء والسباكة والتشطيبات بشكل متكامل.',
        },
      },
    ],
    relatedSlugs: ['masonry-plastering', 'shuttering-carpentry', 'steel-metal-works'],
  },
  'masonry-plastering': makeStandardTemplateExtras(
    ['building-construction', 'painting-tiles', 'waterproofing'],
    'Masonry & Plastering',
    'البناء واللياسة'
  ),
  'steel-metal-works': makeStandardTemplateExtras(
    ['building-construction', 'car-parking-works', 'shuttering-carpentry'],
    'Steel & Metal Works',
    'الأعمال الحديدية والمعدنية'
  ),
  'shuttering-carpentry': makeStandardTemplateExtras(
    ['building-construction', 'steel-metal-works', 'masonry-plastering'],
    'Shuttering Carpentry',
    'نجارة الشدات والطوبار'
  ),
  'car-parking-works': makeStandardTemplateExtras(
    ['steel-metal-works', 'building-construction', 'building-maintenance'],
    'Car Parking Works',
    'أعمال مواقف ومظلات السيارات'
  ),
  waterproofing: {
    processSteps: [
      {
        step: '01',
        title: { en: 'Substrate Inspection & Repair', ar: 'فحص السطح ومعالجة التشققات' },
        description: {
          en: 'Clean dust, laitance, and loose debris, then repair cracks and form fillet angles at upstands.',
          ar: 'تنظيف السطح من الأتربة والشوائب ومعالجة الشقوق وتشكيل زوايا الربط.',
        },
      },
      {
        step: '02',
        title: { en: 'Priming & Membrane / Coating Application', ar: 'التأسيس وتطبيق العزل' },
        description: {
          en: 'Apply bitumen primer or bonding coat followed by torch-applied membranes or multi-coat liquid systems.',
          ar: 'تطبيق طبقة التأسيس يليها فرد اللفائف البيتومينية أو دهانات العزل السائلة.',
        },
      },
      {
        step: '03',
        title: { en: 'Water Ponding Test', ar: 'اختبار الغمر المائي' },
        description: {
          en: 'Conduct controlled flood testing to verify watertight integrity at joints, drains, and terminations.',
          ar: 'إجراء اختبار الغمر المائي للتحقق من عدم وجود أي تسرب عند الفواصل ونقاط التصريف.',
        },
      },
      {
        step: '04',
        title: { en: 'Protection Layer & Handover', ar: 'طبقة الحماية والتسليم' },
        description: {
          en: 'Install protection board or screed to safeguard the membrane before tiling or subsequent trades.',
          ar: 'تنفيذ طبقة الحماية أو اللياسة الرغوية لحماية العزل قبل أعمال البلاط.',
        },
      },
    ],
    safetyNotes: {
      en: [
        'Fire-watch extinguishers and safe LPG cylinder handling during torch-applied membrane works',
        'Adequate ventilation for primers, polyurethane coatings, and confined tank spaces',
        'Roof edge protection and non-slip footwear on wet test surfaces',
      ],
      ar: [
        'توفير طفايات الحريق وتداول آمن لأسطوانات الغاز أثناء لحام اللفائف البيتومينية',
        'التهوية الكافية عند تطبيق المواد التأسيسية أو العوازل داخل الخزانات والأماكن المغلقة',
        'حماية حواف الأسطح وارتداء أحذية مانعة للانزلاق أثناء اختبارات المياه',
      ],
    },
    faqs: [
      {
        question: {
          en: 'Which areas can Shams Al Diyar waterproof?',
          ar: 'ما هي المناطق التي تقوم شمس الديار بعزلها مائياً؟',
        },
        answer: {
          en: 'Roofs, terraces, bathrooms, kitchens, balconies, basement walls, planter boxes, and concrete water tanks.',
          ar: 'الأسطح والتراسات والحمامات والمطابخ والشرفات وجدران الأقبية وخزانات المياه الخرسانية.',
        },
      },
      {
        question: {
          en: 'Do you test waterproofing before tiling or screed?',
          ar: 'هل يتم اختبار العزل المائي قبل أعمال البلاط أو الحماية؟',
        },
        answer: {
          en: 'Yes. Controlled water ponding checks are performed to verify watertightness before covering the system.',
          ar: 'نعم، يتم إجراء اختبار الغمر المائي للتحقق من سلامة العزل قبل تغطيته بطبقات الحماية أو البلاط.',
        },
      },
    ],
    relatedSlugs: ['building-maintenance', 'painting-tiles', 'plumbing-works'],
  },
  'building-maintenance': makeStandardTemplateExtras(
    ['electrical-works', 'plumbing-works', 'waterproofing', 'painting-tiles'],
    'Building Maintenance',
    'صيانة المباني'
  ),
  'electrical-works': makeStandardTemplateExtras(
    ['plumbing-works', 'gypsum-partitions', 'building-maintenance'],
    'Electrical Works',
    'الأعمال الكهربائية'
  ),
  'plumbing-works': makeStandardTemplateExtras(
    ['waterproofing', 'electrical-works', 'building-maintenance'],
    'Plumbing Works',
    'أعمال السباكة والصرف الصحي'
  ),
  'gypsum-partitions': makeStandardTemplateExtras(
    ['painting-tiles', 'electrical-works', 'furniture-carpentry'],
    'Gypsum & Partitions',
    'أعمال الجبس والقواطع'
  ),
  'painting-tiles': makeStandardTemplateExtras(
    ['masonry-plastering', 'gypsum-partitions', 'waterproofing'],
    'Painting & Tiles',
    'أعمال الدهانات والبلاط'
  ),
  'furniture-carpentry': makeStandardTemplateExtras(
    ['gypsum-partitions', 'painting-tiles', 'building-maintenance'],
    'Furniture Carpentry',
    'أعمال النجارة والأثاث'
  ),
  // 6 Pending Approval broad category templates
  'general-contracting': makeStandardTemplateExtras(
    ['building-construction', 'building-maintenance', 'electrical-works'],
    'General Contracting',
    'المقاولات العامة'
  ),
  'civil-construction': makeStandardTemplateExtras(
    ['building-construction', 'masonry-plastering', 'shuttering-carpentry', 'steel-metal-works'],
    'Civil Construction',
    'الأعمال المدنية والإنشائية'
  ),
  'renovation-and-fit-out': makeStandardTemplateExtras(
    ['gypsum-partitions', 'painting-tiles', 'furniture-carpentry'],
    'Renovation & Fit-Out',
    'التجديد والتشطيبات الداخلية'
  ),
  'mep-works': makeStandardTemplateExtras(
    ['electrical-works', 'plumbing-works', 'building-maintenance'],
    'MEP Works',
    'الأعمال الكهروميكانيكية'
  ),
  'facility-maintenance': makeStandardTemplateExtras(
    ['building-maintenance', 'waterproofing', 'electrical-works', 'plumbing-works'],
    'Facility Maintenance',
    'صيانة المرافق والعقارات'
  ),
  'cleaning-and-manpower-supply': makeStandardTemplateExtras(
    ['building-maintenance', 'painting-tiles'],
    'Cleaning & Manpower Supply',
    'النظافة وتوريد العمالة الفنية'
  ),
};

export const CAREER_ROLE_CATEGORIES: CareerRoleCategory[] = [
  {
    id: 'role-civil-engineer',
    title: { en: 'Civil Engineer', ar: 'مهندس مدني' },
    department: { en: 'Engineering & Planning', ar: 'الهندسة والتخطيط' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'Structural coordination, drawing verification, and technical site execution.',
      ar: 'التنسيق الإنشائي ومراجعة المخططات والإشراف الفني على التنفيذ.',
    },
  },
  {
    id: 'role-site-engineer',
    title: { en: 'Site Engineer', ar: 'مهندس موقع' },
    department: { en: 'Site Operations', ar: 'عمليات المواقع' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'Daily site supervision, material scheduling, and multi-trade alignment.',
      ar: 'الإشراف اليومي على الموقع وجدولة المواد وتنسيق التخصصات.',
    },
  },
  {
    id: 'role-site-supervisor',
    title: { en: 'Site Supervisor', ar: 'مشرف موقع' },
    department: { en: 'Site Operations', ar: 'عمليات المواقع' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'Hands-on crew coordination, quality checks, and daily progress reporting.',
      ar: 'توجيه الفرق الميدانية وفحوصات الجودة وتقارير التقدم اليومية.',
    },
  },
  {
    id: 'role-construction-foreman',
    title: { en: 'Construction Foreman', ar: 'مراقب عمال بناء' },
    department: { en: 'Civil & Finishing', ar: 'الأعمال المدنية والتشطيبات' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'Leading skilled trade crews across concrete, masonry, and finishing works.',
      ar: 'قيادة فرق العمل الفنية في الخرسانة والمباني والتشطيبات.',
    },
  },
  {
    id: 'role-electrician',
    title: { en: 'Electrician', ar: 'فني كهرباء' },
    department: { en: 'MEP & Maintenance', ar: 'الكهروميكانيك والصيانة' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'Conduit, cabling, distribution boards, lighting installation, and fault repair.',
      ar: 'تمديد المواسير والكابلات ولوحات التوزيع والإنارة وإصلاح الأعطال.',
    },
  },
  {
    id: 'role-plumber',
    title: { en: 'Plumber', ar: 'فني سباكة' },
    department: { en: 'MEP & Maintenance', ar: 'الكهروميكانيك والصيانة' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'Water supply piping, drainage lines, pumps, and sanitary installations.',
      ar: 'شبكات تغذية المياه والصرف الصحي والمضخات والأدوات الصحية.',
    },
  },
  {
    id: 'role-mason',
    title: { en: 'Mason', ar: 'بناء ومليس' },
    department: { en: 'Civil & Finishing', ar: 'الأعمال المدنية والتشطيبات' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'Blockwork, plastering, screed laying, tiling prep, and civil repairs.',
      ar: 'أعمال الطابوق واللياسة والميول وتجهيز الأسطح والإصلاحات المدنية.',
    },
  },
  {
    id: 'role-painter',
    title: { en: 'Painter', ar: 'فني دهانات' },
    department: { en: 'Interior Fit-Out', ar: 'التشطيبات الداخلية' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'Surface skimming, priming, interior decorative paints, and facade coatings.',
      ar: 'المعجون والتأسيس والدهانات الداخلية والخارجية المقاومة للعوامل الجوية.',
    },
  },
  {
    id: 'role-gypsum-technician',
    title: { en: 'Gypsum Technician', ar: 'فني جبس وقواطع' },
    department: { en: 'Interior Fit-Out', ar: 'التشطيبات الداخلية' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'Drywall partitions, suspended ceilings, bulkheads, and joint finishing.',
      ar: 'تركيب قواطع الجبس والأسقف المستعارة والديكورات ومعالجة الفواصل.',
    },
  },
  {
    id: 'role-carpenter',
    title: { en: 'Carpenter', ar: 'نجار (طوبار وأثاث)' },
    department: { en: 'Formwork & Joinery', ar: 'الطوبار والنجارة' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'Structural shuttering carpentry as well as interior doors and joinery.',
      ar: 'أعمال نجارة الشدات الخشبية والطوبار أو الأبواب والأثاث الخشبي.',
    },
  },
  {
    id: 'role-steel-fabricator',
    title: { en: 'Steel Fabricator', ar: 'حداد وفني تشكيل معادن' },
    department: { en: 'Steel & Metal Works', ar: 'الأعمال الحديدية والمعدنية' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'Rebar fixing, welding, structural steel assembly, gates, and parking canopies.',
      ar: 'حديد التسليح واللحام وتجميع الهياكل الفولاذية والبوابات والمظلات.',
    },
  },
  {
    id: 'role-quantity-surveyor',
    title: { en: 'Quantity Surveyor', ar: 'حاسـب كميات' },
    department: { en: 'Commercial & Estimating', ar: 'العقود والتسعير' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'BOQ take-offs, quotation costing, material quantities, and valuation tracking.',
      ar: 'حصر الكميات وإعداد عروض الأسعار ومتابعة التكاليف والمستخلصات.',
    },
  },
  {
    id: 'role-hse-personnel',
    title: { en: 'HSE Personnel', ar: 'مسؤول السلامة والصحة المهنية' },
    department: { en: 'Quality & Safety', ar: 'الجودة والسلامة' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'Site hazard checks, toolbox briefings, PPE compliance, and incident prevention.',
      ar: 'فحص مخاطر المواقع وإحاطات السلامة ومراقبة الالتزام بمعدات الوقاية.',
    },
  },
  {
    id: 'role-administrative',
    title: { en: 'Administrative Personnel', ar: 'موظف إداري وتنسيق' },
    department: { en: 'Office & Administration', ar: 'الإدارة والمكتب الرئيسي' },
    statusLabel: {
      en: 'Example Category — Subject to Management Approval',
      ar: 'فئة استرشادية — خاضعة لاعتماد الإدارة',
    },
    summary: {
      en: 'Document control, procurement coordination, HR records, and client support.',
      ar: 'إدارة الوثائق وتنسيق المشتريات وشؤون الموظفين ودعم التواصل مع العملاء.',
    },
  },
];

export const QUALITY_SAFETY_PILLARS: QualitySafetyPillar[] = [
  {
    id: 'qs-quality-assurance',
    title: { en: 'Quality Assurance & Inspections', ar: 'ضمان الجودة والفحص المرحلي' },
    description: {
      en: 'Every stage—substructure, masonry, waterproofing, MEP rough-in, and finishing—is inspected before the next trade proceeds.',
      ar: 'تخضع كل مرحلة عمل — من الأساسات والمباني والعزل إلى التمديدات والتشطيبات — للفحص قبل بدء المرحلة التالية.',
    },
    highlights: {
      en: [
        'Dimensional, plumb, and level verification',
        'Hydrostatic pressure & water ponding checks',
        'Electrical continuity & insulation testing',
      ],
      ar: [
        'التحقق من الأبعاد والاستقامة والمناسيب',
        'اختبارات الضغط الهيدروستاتيكي والغمر المائي',
        'فحص الاستمرارية والعزل للدوائر الكهربائية',
      ],
    },
    iconName: 'ClipboardCheck',
  },
  {
    id: 'qs-workmanship-materials',
    title: { en: 'Workmanship & Material Standards', ar: 'معايير الإتقان والمواد' },
    description: {
      en: 'Clean surface preparation, proper curing, correct fasteners, and reliable materials suited to Qatar’s climate.',
      ar: 'تجهيز الأسطح بنظافة ومعالجة الخرسانة والالتزام بالمثبتات والمواد الملائمة لمناخ قطر.',
    },
    highlights: {
      en: [
        'UV-resistant exterior membranes & coatings',
        'Proper mortar mixes, spacers, and sealants',
        'Clean joint detailing and hardware alignment',
      ],
      ar: [
        'استخدام عوازل ودهانات خارجية مقاومة للحرارة والأشعة',
        'الالتزام بنسب الخلط والفواصل ومواد الترويب المعتمدة',
        'دقة تفاصيل التشطيب وضبط الأبواب والاكسسوارات',
      ],
    },
    iconName: 'Award',
  },
  {
    id: 'qs-workplace-safety',
    title: { en: 'Workplace Safety (HSE)', ar: 'السلامة المهنية في مواقع العمل' },
    description: {
      en: 'Organized work zones, mandatory PPE, safe ladder and scaffolding use, and electrical lockout discipline.',
      ar: 'تنظيم مناطق العمل والالتزام بمعدات الحماية الشخصية والاستخدام الآمن للسقالات وعزل الكهرباء.',
    },
    highlights: {
      en: [
        'Helmets, safety boots, gloves, and eye protection',
        'Pre-task hazard briefings & tool inspections',
        'Clear walkways and safe material stacking',
      ],
      ar: [
        'الخوذات وأحذية السلامة والقفازات ونظارات الحماية',
        'إحاطات السلامة قبل العمل وفحص المعدات',
        'إبقاء الممرات خالية وتخزين المواد بأمان',
      ],
    },
    iconName: 'ShieldCheck',
  },
  {
    id: 'qs-property-environment',
    title: { en: 'Property & Environmental Care', ar: 'حماية الممتلكات والبيئة' },
    description: {
      en: 'Thoughtful dust control, protective floor/furniture sheeting, controlled noise hours, and responsible waste removal.',
      ar: 'التحكم بالغبار وتغطية الأرضيات والأثاث المجاور وتقليل الإزعاج والتخلص المنظم من المخلفات.',
    },
    highlights: {
      en: [
        'Surface masking & dust containment in active buildings',
        'Respectful coordination with tenants and neighbors',
        'Segregated debris removal and daily cleanup',
      ],
      ar: [
        'تغطية وحماية الأسطح في المباني المأهولة',
        'التنسيق المحترم مع الشاغلين والجيران',
        'إزالة المخلفات وتنظيف الموقع يومياً',
      ],
    },
    iconName: 'Building2',
  },
];

export const CERTIFICATION_PLACEHOLDERS: CertificationPlaceholder[] = [
  {
    id: 'cert-cr',
    title: {
      en: 'Qatar Commercial Registration (CR)',
      ar: 'السجل التجاري لدولة قطر',
    },
    authorityOrStandard: {
      en: 'Ministry of Commerce and Industry (Qatar)',
      ar: 'وزارة التجارة والصناعة (قطر)',
    },
    description: {
      en: 'Official company registration extract and authorized contracting activities.',
      ar: 'مستخرج السجل التجاري الرسمي وأنشطة المقاولات المعتمدة.',
    },
    status: 'awaiting_documents',
    statusLabel: {
      en: 'Awaiting Management Document',
      ar: 'بانتظار مستند الإدارة',
    },
  },
  {
    id: 'cert-municipality',
    title: {
      en: 'Trade License & Municipal Approvals',
      ar: 'الرخصة التجارية وموافقات البلدية',
    },
    authorityOrStandard: {
      en: 'Doha Municipality / Licensing Authority',
      ar: 'بلدية الدوحة / الجهات التنظيمية',
    },
    description: {
      en: 'Active commercial permit and premises documentation for Doha operations.',
      ar: 'التصاريح التجارية السارية ووثائق المقر في الدوحة.',
    },
    status: 'awaiting_documents',
    statusLabel: {
      en: 'Awaiting Management Document',
      ar: 'بانتظار مستند الإدارة',
    },
  },
  {
    id: 'cert-quality-hse',
    title: {
      en: 'Quality, HSE & Insurance Certificates',
      ar: 'شهادات الجودة والسلامة والتأمين',
    },
    authorityOrStandard: {
      en: 'Third-Party Accreditation & Insurance Records',
      ar: 'جهات الاعتماد والتأمين المعتمدة',
    },
    description: {
      en: 'Dedicated repository for formal ISO, HSE, or workmen insurance certificates upon management issuance.',
      ar: 'مساحة مخصصة لنشر شهادات الجودة أو السلامة أو التأمين الرسمية فور صدورها واعتمادها.',
    },
    status: 'awaiting_documents',
    statusLabel: {
      en: 'Awaiting Management Document',
      ar: 'بانتظار مستند الإدارة',
    },
  },
];

export const GENERAL_FAQS: FaqItem[] = [
  {
    question: {
      en: 'When was Shams Al Diyar Contracting established in Qatar?',
      ar: 'متى تأسست شركة شمس الديار للمقاولات في قطر؟',
    },
    answer: {
      en: 'Shams Al Diyar Contracting was established in Doha, Qatar in 2026 under Owner Anura Thotawattage, building on hands-on construction experience that began in Sri Lanka in 2004.',
      ar: 'تأسست شمس الديار للمقاولات في الدوحة، قطر عام 2026 على يد المالك أنورا ثوتاواتاج، استناداً إلى خبرة عملية في مجال البناء بدأت في سريلانكا عام 2004.',
    },
  },
  {
    question: {
      en: 'What core services are confirmed in your Company Profile?',
      ar: 'ما هي الخدمات الأساسية المعتمدة في ملف الشركة؟',
    },
    answer: {
      en: 'Our 12 confirmed services cover Building Construction, Masonry & Plastering, Steel & Metal Works, Shuttering Carpentry, Car Parking Works, Waterproofing, Building Maintenance, Electrical Works, Plumbing Works, Gypsum & Partitions, Painting & Tiles, and Furniture Carpentry.',
      ar: 'تشمل خدماتنا الاثنتا عشرة المعتمدة: البناء والتشييد، البناء واللياسة، الأعمال الحديدية والمعدنية، نجارة الشدات والطوبار، أعمال مواقف السيارات، العزل المائي، صيانة المباني، الأعمال الكهربائية، أعمال السباكة، الجبس والقواطع، الدهانات والبلاط، وأعمال النجارة والأثاث.',
    },
  },
  {
    question: {
      en: 'How does the quotation process work?',
      ar: 'كيف تتم آلية طلب والحصول على عرض السعر؟',
    },
    answer: {
      en: 'Submit your project details and any drawings or photos via our Request a Quote form (or contact +974 7064 9127). Our team reviews the scope, arranges a Doha site assessment if required, and prepares a clear, itemized proposal.',
      ar: 'أرسل تفاصيل المشروع والمخططات أو الصور عبر نموذج طلب عرض السعر (أو اتصل على ‎+974 7064 9127). يقوم فريقنا بمراجعة النطاق وترتيب معاينة للموقع في الدوحة عند الحاجة لإعداد عرض سعر واضح ومفصل.',
    },
  },
  {
    question: {
      en: 'Do you handle both small maintenance repairs and full construction works?',
      ar: 'هل تنفذون أعمال الصيانة البسيطة إلى جانب مشاريع البناء المتكاملة؟',
    },
    answer: {
      en: 'Yes. We deliver both full civil/finishing packages and targeted project support works such as paving & interlock repairs, minor concrete patching, sealant replacement, interior refurbishment, and reinstatement after MEP maintenance.',
      ar: 'نعم، ننفذ مشاريع البناء والتشطيب المتكاملة إضافة إلى أعمال الدعم المحددة مثل إصلاح الإنترلوك، المعالجات الخرسانية البسيطة، استبدال الفواصل، التجديد الداخلي، وإعادة الأسطح لحالتها بعد أعمال الصيانة.',
    },
  },
  {
    question: {
      en: 'Where is Shams Al Diyar Contracting located?',
      ar: 'أين يقع مكتب شمس الديار للمقاولات؟',
    },
    answer: {
      en: 'Our Doha office is located at Floor 1, Apartment 3, Building 6, Street 652, Doha, Qatar. You can reach us at +974 7064 9127 or shamsaldiyar2026@gmail.com.',
      ar: 'يقع مكتبنا في الطابق 1، شقة 3، مبنى 6، شارع 652، الدوحة، قطر. ويمكنكم التواصل معنا عبر ‎+974 7064 9127 أو shamsaldiyar2026@gmail.com.',
    },
  },
];
