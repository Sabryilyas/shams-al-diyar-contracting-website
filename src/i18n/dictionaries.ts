import type { Locale } from '@/types';

export interface Dictionary {
  common: {
    brandName: string;
    slogan: string;
    languageLabel: string;
    english: string;
    arabic: string;
    switchLanguage: string;
    requestQuote: string;
    contactUs: string;
    learnMore: string;
    viewAll: string;
    viewDetails: string;
    backToServices: string;
    backToProjects: string;
    callNow: string;
    whatsapp: string;
    emailUs: string;
    submit: string;
    submitting: string;
    reset: string;
    close: string;
    openMenu: string;
    closeMenu: string;
    all: string;
    publishedBadge: string;
    pendingApprovalBadge: string;
    demoBanner: string;
    toBeConfirmed: string;
    dohaQatar: string;
    optional: string;
    required: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    projects: string;
    industries: string;
    qualitySafety: string;
    careers: string;
    contact: string;
    requestQuote: string;
  };
  breadcrumbs: {
    home: string;
    about: string;
    services: string;
    projects: string;
    industries: string;
    qualitySafety: string;
    careers: string;
    requestQuote: string;
    contact: string;
    legal: string;
    privacy: string;
    terms: string;
  };
  home: {
    hero: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      trustItems: {
        rootsLabel: string;
        rootsValue: string;
        qatarLabel: string;
        qatarValue: string;
        ownerLabel: string;
        ownerValue: string;
      };
    };
    companyIntro: {
      eyebrow: string;
      headline: string;
      leadParagraph: string;
      bodyParagraph: string;
      facts: {
        sriLankaLabel: string;
        sriLankaValue: string;
        qatarLabel: string;
        qatarValue: string;
        leadershipLabel: string;
        leadershipValue: string;
        locationLabel: string;
        locationValue: string;
      };
      cta: string;
    };
    servicesOverview: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      categoriesHeading: string;
      categoriesNote: string;
      coreServicesHeading: string;
      viewAllCta: string;
      learnMoreCta: string;
    };
    whyChoose: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      items: {
        title: string;
        description: string;
        iconName: string;
      }[];
    };
    featuredProjects: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      filters: {
        all: string;
        ongoing: string;
        completed: string;
        upcoming: string;
      };
      emptyTitle: string;
      emptyDescription: string;
      emptyCta: string;
      viewAllCta: string;
    };
    industries: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      marketDisclaimer: string;
      viewAllCta: string;
    };
    qualitySafety: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      highlights: string[];
      cta: string;
    };
    approach: {
      eyebrow: string;
      headline: string;
      subheadline: string;
    };
    careerCta: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      cta: string;
    };
    finalCta: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
    };
    footer: {
      tagline: string;
      rootsSummary: string;
      quickLinksTitle: string;
      servicesTitle: string;
      contactTitle: string;
      legalTitle: string;
      privacyPolicy: string;
      termsOfUse: string;
      adminPreview: string;
      copyright: string;
      demoNote: string;
    };
  };
  about: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    story: {
      eyebrow: string;
      title: string;
      paragraph1: string;
      paragraph2: string;
      paragraph3: string;
    };
    missionVision: {
      eyebrow: string;
      title: string;
      missionTitle: string;
      missionText: string;
      visionTitle: string;
      visionText: string;
    };
    leadership: {
      eyebrow: string;
      title: string;
      ownerName: string;
      ownerRole: string;
      ownerBio: string;
      managementNote: string;
    };
    timeline: {
      eyebrow: string;
      title: string;
      milestones: {
        year: string;
        location: string;
        title: string;
        description: string;
      }[];
    };
    values: {
      eyebrow: string;
      title: string;
      items: {
        title: string;
        description: string;
      }[];
    };
    licenses: {
      eyebrow: string;
      title: string;
      subtitle: string;
      statusNote: string;
      items: {
        title: string;
        description: string;
        status: string;
      }[];
    };
  };
  services: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    overview: {
      publishedTitle: string;
      publishedSubtitle: string;
      additionalSupportTitle: string;
      additionalSupportSubtitle: string;
      pendingTitle: string;
      pendingSubtitle: string;
      viewService: string;
      requestQuote: string;
    };
    detail: {
      overviewLabel: string;
      capabilitiesLabel: string;
      deliverablesLabel: string;
      processLabel: string;
      safetyLabel: string;
      faqsLabel: string;
      relatedProjectsLabel: string;
      relatedServicesLabel: string;
      noRelatedProjects: string;
      pendingBannerTitle: string;
      pendingBannerDescription: string;
      ctaTitle: string;
      ctaSubtitle: string;
      ctaButton: string;
    };
  };
  projects: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    filters: {
      all: string;
      ongoing: string;
      completed: string;
      upcoming: string;
      residential: string;
      commercial: string;
      industrial: string;
      renovation: string;
    };
    emptyState: {
      title: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
    };
    detail: {
      locationLabel: string;
      sectorLabel: string;
      statusLabel: string;
      yearLabel: string;
      clientLabel: string;
      startDateLabel: string;
      completionDateLabel: string;
      scopeLabel: string;
      summaryLabel: string;
      galleryLabel: string;
      beforeAfterLabel: string;
      beforeLabel: string;
      afterLabel: string;
      enquiryTitle: string;
      enquiryDescription: string;
      enquiryCta: string;
      statusLabels: {
        completed: string;
        ongoing: string;
        upcoming: string;
      };
    };
  };
  industries: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    disclaimer: {
      title: string;
      description: string;
    };
    relevantServicesLabel: string;
    requestQuoteCta: string;
  };
  qualitySafety: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    intro: {
      title: string;
      description: string;
    };
    pillarsTitle: string;
    proceduresTitle: string;
    proceduresSubtitle: string;
    procedures: {
      step: string;
      title: string;
      description: string;
    }[];
    trainingTitle: string;
    trainingDescription: string;
    certificationsTitle: string;
    certificationsSubtitle: string;
    certificationsDisclaimer: string;
  };
  careers: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    whyJoin: {
      title: string;
      subtitle: string;
      items: {
        title: string;
        description: string;
      }[];
    };
    environment: {
      title: string;
      description: string;
    };
    vacancies: {
      title: string;
      emptyTitle: string;
      emptySubtitle: string;
      emptyDescription: string;
      applyButton: string;
      experienceLabel: string;
      responsibilitiesLabel: string;
      requirementsLabel: string;
      employmentTypes: {
        full_time: string;
        contract: string;
        part_time: string;
      };
    };
    roleCategories: {
      title: string;
      badge: string;
      subtitle: string;
    };
    recruitmentProcess: {
      title: string;
      steps: {
        step: string;
        title: string;
        description: string;
      }[];
    };
    form: {
      title: string;
      subtitle: string;
      privacyTitle: string;
      privacyText: string;
      fields: {
        applicantName: string;
        applicantNamePlaceholder: string;
        email: string;
        emailPlaceholder: string;
        phone: string;
        phonePlaceholder: string;
        whatsapp: string;
        whatsappPlaceholder: string;
        vacancyTitle: string;
        vacancyTitlePlaceholder: string;
        department: string;
        departmentPlaceholder: string;
        nationality: string;
        nationalityPlaceholder: string;
        yearsExperience: string;
        currentLocation: string;
        currentLocationPlaceholder: string;
        qualifications: string;
        qualificationsPlaceholder: string;
        coverNote: string;
        coverNotePlaceholder: string;
        cvFile: string;
        consent: string;
      };
      cvDropzoneTitle: string;
      cvDropzoneHint: string;
      cvRemove: string;
      submitButton: string;
      submittingButton: string;
      successTitle: string;
      successBody: string;
      submitAnother: string;
      errorBanner: string;
    };
  };
  quotation: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    form: {
      title: string;
      subtitle: string;
      fields: {
        companyOrClient: string;
        companyOrClientPlaceholder: string;
        contactPerson: string;
        contactPersonPlaceholder: string;
        phone: string;
        phonePlaceholder: string;
        whatsapp: string;
        whatsappPlaceholder: string;
        email: string;
        emailPlaceholder: string;
        projectLocation: string;
        projectLocationPlaceholder: string;
        industrySector: string;
        industrySectorPlaceholder: string;
        serviceIds: string;
        serviceHint: string;
        estimatedAreaSqm: string;
        estimatedAreaSqmPlaceholder: string;
        expectedStartDate: string;
        budgetRange: string;
        budgetRangePlaceholder: string;
        scopeDetails: string;
        scopeDetailsPlaceholder: string;
        attachments: string;
        consent: string;
      };
      budgetOptions: string[];
      attachmentDropzoneTitle: string;
      attachmentDropzoneHint: string;
      attachmentCategories: {
        document: string;
        drawing: string;
        photograph: string;
        video: string;
      };
      removeFile: string;
      submitButton: string;
      submittingButton: string;
      successTitle: string;
      successBody: string;
      referenceLabel: string;
      submitAnother: string;
      errorBanner: string;
    };
    sidebar: {
      title: string;
      subtitle: string;
      callLabel: string;
      whatsappLabel: string;
      emailLabel: string;
      addressLabel: string;
      faqsTitle: string;
    };
  };
  contact: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    details: {
      title: string;
      subtitle: string;
      addressLabel: string;
      phoneLabel: string;
      whatsappLabel: string;
      emailLabel: string;
      hoursLabel: string;
      hoursPending: string;
      socialLabel: string;
      socialPending: string;
      mapTitle: string;
      openInMaps: string;
    };
    form: {
      title: string;
      subtitle: string;
      fields: {
        name: string;
        namePlaceholder: string;
        email: string;
        emailPlaceholder: string;
        phone: string;
        phonePlaceholder: string;
        preferredChannel: string;
        subject: string;
        subjectPlaceholder: string;
        message: string;
        messagePlaceholder: string;
        consent: string;
      };
      channels: {
        phone: string;
        email: string;
        whatsapp: string;
      };
      submitButton: string;
      submittingButton: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
      errorBanner: string;
    };
  };
  legal: {
    pendingTitle: string;
    pendingDescription: string;
    privacy: {
      eyebrow: string;
      title: string;
      lastUpdated: string;
      sections: {
        heading: string;
        body: string;
      }[];
    };
    terms: {
      eyebrow: string;
      title: string;
      lastUpdated: string;
      sections: {
        heading: string;
        body: string;
      }[];
    };
  };
  validation: {
    nameMin: string;
    contactPersonMin: string;
    invalidEmail: string;
    invalidPhone: string;
    invalidWhatsapp: string;
    locationRequired: string;
    serviceRequired: string;
    scopeMin: string;
    subjectMin: string;
    messageMin: string;
    vacancyRequired: string;
    experienceInvalid: string;
    consentRequired: string;
    cvInvalidType: string;
    cvTooLarge: string;
    attachmentInvalidType: string;
    attachmentTooLarge: string;
    attachmentMaxCount: string;
  };
}

export const EN_DICTIONARY: Dictionary = {
  common: {
    brandName: 'Shams Al Diyar Contracting',
    slogan: 'BUILT ON EXPERIENCE.',
    languageLabel: 'Language',
    english: 'English',
    arabic: 'العربية',
    switchLanguage: 'العربية',
    requestQuote: 'Request a Quote',
    contactUs: 'Contact Us',
    learnMore: 'Learn More',
    viewAll: 'View All',
    viewDetails: 'View Details',
    backToServices: 'Back to All Services',
    backToProjects: 'Back to Projects',
    callNow: 'Call Now',
    whatsapp: 'WhatsApp',
    emailUs: 'Email Us',
    submit: 'Submit',
    submitting: 'Submitting...',
    reset: 'Reset',
    close: 'Close',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    all: 'All',
    publishedBadge: 'Confirmed Scope',
    pendingApprovalBadge: 'Pending Management Approval',
    demoBanner:
      'Demonstration Preview — Submissions are stored locally in your browser without sending external emails or storing raw CV files.',
    toBeConfirmed: 'To be confirmed by management',
    dohaQatar: 'Doha, Qatar',
    optional: 'Optional',
    required: 'Required',
  },
  nav: {
    home: 'Home',
    about: 'About Us',
    services: 'Services',
    projects: 'Projects',
    industries: 'Industries',
    qualitySafety: 'Quality & Safety',
    careers: 'Careers',
    contact: 'Contact Us',
    requestQuote: 'Request a Quote',
  },
  breadcrumbs: {
    home: 'Home',
    about: 'About Us',
    services: 'Services',
    projects: 'Projects',
    industries: 'Industries',
    qualitySafety: 'Quality & Safety',
    careers: 'Careers',
    requestQuote: 'Request a Quote',
    contact: 'Contact Us',
    legal: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
  },
  home: {
    hero: {
      eyebrow: 'DOHA, QATAR — ESTABLISHED IN QATAR 2026',
      headline: 'BUILT ON EXPERIENCE. COMMITTED TO QUALITY.',
      subheadline:
        'Shams Al Diyar Contracting delivers civil construction, structural works, MEP services, waterproofing, interior finishing, and dependable building maintenance in Doha, Qatar—guided by practical construction roots since 2004 in Sri Lanka.',
      primaryCta: 'Request a Quote',
      secondaryCta: 'Explore Our Services',
      trustItems: {
        rootsLabel: 'Industry Roots',
        rootsValue: 'Since 2004 (Sri Lanka)',
        qatarLabel: 'Qatar Establishment',
        qatarValue: '2026 (Doha, Qatar)',
        ownerLabel: 'Leadership',
        ownerValue: 'Anura Thotawattage — Owner',
      },
    },
    companyIntro: {
      eyebrow: 'WHO WE ARE',
      headline: 'A CONSTRUCTION PARTNER BUILT ON EXPERIENCE.',
      leadParagraph:
        'Shams Al Diyar Contracting was established in Doha, Qatar in 2026 by Owner Anura Thotawattage, building upon hands-on construction and trade experience that began in Sri Lanka in 2004.',
      bodyParagraph:
        'We focus on practical engineering execution, transparent scopes, coordinated trades, and respectful care for every property and its occupants—supporting residential, commercial, and operational premises across Qatar.',
      facts: {
        sriLankaLabel: 'Construction Roots',
        sriLankaValue: '2004 — Sri Lanka',
        qatarLabel: 'Established in Qatar',
        qatarValue: '2026 — Doha',
        leadershipLabel: 'Owner',
        leadershipValue: 'Anura Thotawattage',
        locationLabel: 'Head Office',
        locationValue: 'Street 652, Doha, Qatar',
      },
      cta: 'Read Our Full Story',
    },
    servicesOverview: {
      eyebrow: 'OUR CAPABILITIES',
      headline: 'PRACTICAL CONTRACTING & MAINTENANCE SERVICES',
      subheadline:
        'From structural concrete, masonry, and steel works to waterproofing, MEP installations, and bespoke interior finishing, our twelve core trades work together under coordinated site supervision.',
      categoriesHeading: 'Broad Service Categories (Structured Templates)',
      categoriesNote:
        'High-level service groupings are structured below for navigation and are subject to final management confirmation alongside our 12 documented profile trades.',
      coreServicesHeading: '12 Documented Company Profile Services',
      viewAllCta: 'View All Services',
      learnMoreCta: 'Explore Scope',
    },
    whyChoose: {
      eyebrow: 'OUR APPROACH TO DELIVERY',
      headline: 'WHY CHOOSE SHAMS AL DIYAR',
      subheadline:
        'Clients rely on disciplined site coordination, honest scope definition, and workmanship built for lasting daily performance.',
      items: [
        {
          title: 'Practical Solutions',
          description:
            'Site-tested construction and maintenance methods selected to solve real building conditions efficiently.',
          iconName: 'Compass',
        },
        {
          title: 'Clear Scopes',
          description:
            'Well-defined deliverables, materials, and sequencing agreed upfront before mobilization begins.',
          iconName: 'FileCheck2',
        },
        {
          title: 'Coordinated Execution',
          description:
            'Seamless alignment across civil, structural, MEP, waterproofing, and finishing trades on site.',
          iconName: 'Layers',
        },
        {
          title: 'Disciplined Workmanship',
          description:
            'Careful attention to plumb lines, surface preparation, waterproofing details, and finishing tolerances.',
          iconName: 'Award',
        },
        {
          title: 'Property & Occupant Care',
          description:
            'Respectful housekeeping, surface protection, and minimal disruption around active homes and workplaces.',
          iconName: 'Building2',
        },
        {
          title: 'Direct Communication',
          description:
            'Responsive site updates and straightforward coordination directly with management and supervisors.',
          iconName: 'MessageSquare',
        },
        {
          title: 'Site Safety Focus',
          description:
            'Organized work zones, proper PPE usage, and safe handling of tools, scaffolding, and electrical systems.',
          iconName: 'ShieldCheck',
        },
      ],
    },
    featuredProjects: {
      eyebrow: 'PORTFOLIO & SITE WORK',
      headline: 'PROJECTS & EXECUTION RECORD',
      subheadline:
        'Verified Doha project case studies and photographic documentation will be published here as completed works are approved by management.',
      filters: {
        all: 'All',
        ongoing: 'Ongoing',
        completed: 'Completed',
        upcoming: 'Upcoming',
      },
      emptyTitle: 'Project Portfolio Ready for Verified Case Studies',
      emptyDescription:
        'Shams Al Diyar Contracting publishes only genuine, client-approved project records. Our portfolio is ready to display ongoing and completed works in Qatar—meanwhile, speak with our team about your upcoming build, fit-out, or maintenance requirement.',
      emptyCta: 'Enquire About Your Project',
      viewAllCta: 'Visit Projects Portfolio',
    },
    industries: {
      eyebrow: 'TARGET SECTORS',
      headline: 'INDUSTRIES WE AIM TO SERVE',
      subheadline:
        'Our trade capabilities are structured to support residential, commercial, industrial, and institutional properties across Doha.',
      marketDisclaimer:
        'Sectors shown represent intended service markets aligned with our 12 core capabilities, pending sector-specific project documentation.',
      viewAllCta: 'Explore Target Industries',
    },
    qualitySafety: {
      eyebrow: 'STANDARDS & SITE GOVERNANCE',
      headline: 'QUALITY WORKMANSHIP. RESPONSIBLE EXECUTION.',
      subheadline:
        'Every stage of work—from setting out and material inspection to flood testing and final handover—is governed by practical quality checks and disciplined site safety.',
      highlights: [
        'Material verification and clean surface preparation prior to installation',
        'Stage-by-stage workmanship checks across civil, MEP, and finishing works',
        'Organized site housekeeping, PPE compliance, and protection of existing property',
        'Formal licensing and certification documents managed transparently as issued',
      ],
      cta: 'Quality & Safety Standards',
    },
    approach: {
      eyebrow: 'HOW WE WORK',
      headline: 'FIVE-STEP PROJECT APPROACH',
      subheadline:
        'A structured, accountable workflow from initial site assessment through final handover and review.',
    },
    careerCta: {
      eyebrow: 'CAREERS IN DOHA',
      headline: 'BUILD YOUR CAREER WITH US.',
      subheadline:
        'While there are currently no open vacancies listed, skilled engineers, supervisors, and trade technicians are welcome to submit their CV for upcoming Doha projects.',
      cta: 'View Careers & Submit CV',
    },
    finalCta: {
      eyebrow: 'START A CONVERSATION',
      headline: "LET'S BUILD YOUR NEXT STEP.",
      subheadline:
        'Share your drawings, site requirements, or maintenance scope with our Doha team to receive a practical, clearly structured quotation.',
      primaryCta: 'Request a Quotation',
      secondaryCta: 'Contact Our Office',
    },
    footer: {
      tagline:
        'Practical civil construction, MEP services, waterproofing, interior finishing, and building maintenance in Doha, Qatar.',
      rootsSummary:
        'Building on construction roots since 2004 in Sri Lanka — Established in Doha, Qatar in 2026.',
      quickLinksTitle: 'Quick Links',
      servicesTitle: 'Core Services',
      contactTitle: 'Doha Office',
      legalTitle: 'Governance & Legal',
      privacyPolicy: 'Privacy Policy',
      termsOfUse: 'Terms of Use',
      adminPreview: 'Admin Dashboard Preview',
      copyright: 'Shams Al Diyar Contracting. All rights reserved.',
      demoNote:
        'Frontend Demonstration Mode — Forms and admin updates run locally in your browser without external backend persistence.',
    },
  },
  about: {
    hero: {
      eyebrow: 'ABOUT SHAMS AL DIYAR CONTRACTING',
      title: 'BUILT ON EXPERIENCE.',
      subtitle:
        'Combining practical construction experience dating back to 2004 in Sri Lanka with our 2026 establishment in Doha, Qatar.',
    },
    story: {
      eyebrow: 'OUR STORY',
      title: 'PRACTICAL HERITAGE, QATAR COMMITMENT',
      paragraph1:
        'Shams Al Diyar Contracting was established in Doha, Qatar in 2026 under the ownership of Anura Thotawattage. While the company is newly established in Qatar, its foundation rests on practical building and trade experience forged in Sri Lanka beginning in 2004.',
      paragraph2:
        'Across more than two decades of hands-on involvement in civil works, masonry, formwork, waterproofing, MEP utilities, and interior finishing, our leadership developed a straightforward philosophy: build cleanly, specify clearly, and respect the property and people using it.',
      paragraph3:
        'Today in Doha, Shams Al Diyar Contracting brings together twelve core contracting and maintenance trades—delivering coordinated execution for villas, commercial spaces, offices, and operational facilities.',
    },
    missionVision: {
      eyebrow: 'PURPOSE & DIRECTION',
      title: 'MISSION & VISION',
      missionTitle: 'Our Mission',
      missionText:
        'Practical solutions, clear scopes and coordinated work that responds to each property and its users.',
      visionTitle: 'Our Vision',
      visionText:
        'Lasting client relationships built through dependable service and continuous improvement.',
    },
    leadership: {
      eyebrow: 'LEADERSHIP',
      title: 'OWNERSHIP & ACCOUNTABILITY',
      ownerName: 'Anura Thotawattage',
      ownerRole: 'Owner',
      ownerBio:
        'Leading Shams Al Diyar Contracting in Doha with hands-on construction experience beginning in Sri Lanka in 2004. Directly involved in project scoping, workmanship oversight, and client communication to ensure dependable delivery.',
      managementNote:
        'Additional organizational chart details and technical leadership profiles will be published upon management confirmation.',
    },
    timeline: {
      eyebrow: 'MILESTONES',
      title: 'OUR JOURNEY',
      milestones: [
        {
          year: '2004',
          location: 'Sri Lanka',
          title: 'Construction Beginnings in Sri Lanka',
          description:
            'Foundational hands-on involvement in civil construction, masonry, carpentry, and practical site execution began in Sri Lanka.',
        },
        {
          year: '2004 – 2025',
          location: 'Multi-Trade Craft Mastery',
          title: 'Expanding Technical & Maintenance Capabilities',
          description:
            'Accumulated broad practical experience across structural works, waterproofing, electrical and plumbing systems, and interior fit-out.',
        },
        {
          year: '2026',
          location: 'Doha, Qatar',
          title: 'Establishment of Shams Al Diyar Contracting in Qatar',
          description:
            'Formally established in Doha, Qatar by Owner Anura Thotawattage to serve residential, commercial, and operational property needs.',
        },
      ],
    },
    values: {
      eyebrow: 'CORE PRINCIPLES',
      title: 'WHAT GUIDES EVERY SITE',
      items: [
        {
          title: 'Clarity of Scope',
          description:
            'Transparent deliverables, honest timelines, and straightforward communication from quotation through handover.',
        },
        {
          title: 'Sound Workmanship',
          description:
            'Careful execution of foundational, structural, MEP, and finishing details without shortcuts.',
        },
        {
          title: 'Respect for Properties',
          description:
            'Clean site organization, protective coverings, and consideration for neighbors, tenants, and occupants.',
        },
        {
          title: 'Continuous Improvement',
          description:
            'Learning from every handover, refining site coordination, and strengthening technical capability.',
        },
      ],
    },
    licenses: {
      eyebrow: 'GOVERNANCE & CREDENTIALS',
      title: 'LICENSES & CERTIFICATIONS',
      subtitle:
        'Documentation placeholders prepared for official company registrations and regulatory approvals.',
      statusNote:
        'Official Commercial Registration (CR), municipality trade classifications, and third-party certifications are awaiting formal document upload by management. No unverified badges or registration numbers are displayed.',
      items: [
        {
          title: 'Qatar Commercial Registration (CR)',
          description: 'Official Ministry of Commerce and Industry registration record.',
          status: 'Awaiting Management Document',
        },
        {
          title: 'Trade & Contracting Licenses',
          description: 'Applicable Doha municipality and contracting activity permits.',
          status: 'Awaiting Management Document',
        },
        {
          title: 'HSE & Quality Certifications',
          description: 'Formal safety, insurance, and quality system certificates once issued.',
          status: 'Awaiting Management Document',
        },
      ],
    },
  },
  services: {
    hero: {
      eyebrow: 'SERVICES & TECHNICAL CAPABILITIES',
      title: 'CONTRACTING & MAINTENANCE SERVICES',
      subtitle:
        'Twelve core civil, structural, exterior, MEP, and interior finishing services documented in our Company Profile, supported by structured broad-category navigation.',
    },
    overview: {
      publishedTitle: 'Confirmed Company Profile Services',
      publishedSubtitle:
        'Twelve core services actively offered by Shams Al Diyar Contracting in Doha, Qatar.',
      additionalSupportTitle: 'Additional Project Support Works',
      additionalSupportSubtitle:
        'Targeted civil, exterior, and reinstatement works regularly executed alongside our core maintenance and contracting packages.',
      pendingTitle: 'Broader Service Categories (Pending Management Approval)',
      pendingSubtitle:
        'These broader category templates organize related trades and are marked pending final management confirmation before being presented as standalone packages.',
      viewService: 'View Service Scope',
      requestQuote: 'Request a Quote',
    },
    detail: {
      overviewLabel: 'Service Overview',
      capabilitiesLabel: 'Key Capabilities & Deliverables',
      deliverablesLabel: 'Scope of Work',
      processLabel: 'Execution Process',
      safetyLabel: 'Quality & Site Safety Considerations',
      faqsLabel: 'Frequently Asked Questions',
      relatedProjectsLabel: 'Related Verified Projects',
      relatedServicesLabel: 'Related Services',
      noRelatedProjects:
        'No verified project case studies are published for this service yet. Contact our Doha team to discuss your site requirements.',
      pendingBannerTitle: 'Template Category — Pending Management Approval',
      pendingBannerDescription:
        'This broad service category is currently structured as a navigation template awaiting formal management approval. Please review our 12 confirmed Company Profile services or contact us directly to confirm scope availability.',
      ctaTitle: 'Need This Service for Your Property or Site?',
      ctaSubtitle:
        'Share your drawings, site location, and scope details to receive a tailored quotation.',
      ctaButton: 'Request a Quotation',
    },
  },
  projects: {
    hero: {
      eyebrow: 'PORTFOLIO',
      title: 'OUR PROJECTS',
      subtitle:
        'A transparent record of Shams Al Diyar Contracting’s ongoing and completed works in Qatar.',
    },
    filters: {
      all: 'All',
      ongoing: 'Ongoing',
      completed: 'Completed',
      upcoming: 'Upcoming',
      residential: 'Residential',
      commercial: 'Commercial',
      industrial: 'Industrial',
      renovation: 'Renovation',
    },
    emptyState: {
      title: 'No Published Projects Yet',
      description:
        'Following our strict accuracy policy, we publish only verified, management-approved projects with authentic site photography. As our Doha engagements are documented and approved, they will appear here—or can be previewed via the Admin Dashboard.',
      primaryCta: 'Request a Consultation',
      secondaryCta: 'Browse Our 12 Services',
    },
    detail: {
      locationLabel: 'Location',
      sectorLabel: 'Sector',
      statusLabel: 'Status',
      yearLabel: 'Year',
      clientLabel: 'Client',
      startDateLabel: 'Start Date',
      completionDateLabel: 'Completion Date',
      scopeLabel: 'Executed Scope',
      summaryLabel: 'Project Summary',
      galleryLabel: 'Project Gallery',
      beforeAfterLabel: 'Before & After Comparison',
      beforeLabel: 'Before',
      afterLabel: 'After',
      enquiryTitle: 'Planning a Similar Scope in Doha?',
      enquiryDescription:
        'Speak with Shams Al Diyar Contracting to review site conditions, timelines, and budget requirements.',
      enquiryCta: 'Request a Quote',
      statusLabels: {
        completed: 'Completed',
        ongoing: 'Ongoing',
        upcoming: 'Upcoming',
      },
    },
  },
  industries: {
    hero: {
      eyebrow: 'TARGET SECTORS',
      title: 'INDUSTRIES WE SERVE',
      subtitle:
        'Property types and operational sectors aligned with our civil, MEP, waterproofing, finishing, and maintenance capabilities in Doha, Qatar.',
    },
    disclaimer: {
      title: 'Intended Service Markets',
      description:
        'The sectors listed below represent the target property markets Shams Al Diyar Contracting is equipped to support in Qatar, rather than claims of completed sector portfolios.',
    },
    relevantServicesLabel: 'Aligned Services',
    requestQuoteCta: 'Enquire for This Sector',
  },
  qualitySafety: {
    hero: {
      eyebrow: 'QUALITY & HSE',
      title: 'QUALITY WORKMANSHIP. RESPONSIBLE EXECUTION.',
      subtitle:
        'Disciplined site supervision, verified materials, safe working practices, and respect for every occupied or active building.',
    },
    intro: {
      title: 'Accountable Standards on Every Site',
      description:
        'Quality and safety are built into daily site preparation, tool selection, sequencing, and supervisor sign-offs—ensuring durable results for property owners and safe conditions for every worker and occupant.',
    },
    pillarsTitle: 'Quality & Safety Pillars',
    proceduresTitle: 'On-Site Quality & Safety Procedures',
    proceduresSubtitle:
      'Consistent site routines followed from mobilization to final handover.',
    procedures: [
      {
        step: '01',
        title: 'Pre-Work Briefing & Hazard Check',
        description:
          'Review scope, access routes, live utilities, and required PPE before starting daily work.',
      },
      {
        step: '02',
        title: 'Material & Surface Inspection',
        description:
          'Verify approved materials, substrate cleanliness, moisture conditions, and alignment tolerances.',
      },
      {
        step: '03',
        title: 'In-Progress Supervision & Testing',
        description:
          'Conduct level checks, pressure tests for plumbing, continuity checks for electrical, and ponding tests for waterproofing.',
      },
      {
        step: '04',
        title: 'Housekeeping & Final Sign-Off',
        description:
          'Protect adjacent finishes, clear debris daily, and walk the completed scope with the client.',
      },
    ],
    trainingTitle: 'Crew Readiness & Supervision Structure',
    trainingDescription:
      'Trade teams work under experienced site supervision with regular toolbox briefings covering safe scaffolding use, electrical isolation, personal protective equipment, and tidy work practices.',
    certificationsTitle: 'Certifications & Approvals',
    certificationsSubtitle:
      'Structured status of official registrations and quality or safety accreditations.',
    certificationsDisclaimer:
      'Shams Al Diyar Contracting does not display unverified ISO or regulatory badges. Official documents will be published in this section once issued and approved by management.',
  },
  careers: {
    hero: {
      eyebrow: 'CAREERS & RECRUITMENT',
      title: 'BUILD YOUR FUTURE WITH SHAMS AL DIYAR.',
      subtitle:
        'Join a contracting team in Doha, Qatar built on practical experience, respectful teamwork, and dependable craftsmanship.',
    },
    whyJoin: {
      title: 'Why Join Our Team',
      subtitle: 'A practical, hands-on work culture focused on craftsmanship and reliability.',
      items: [
        {
          title: 'Multi-Trade Exposure',
          description:
            'Collaborate across civil, structural, waterproofing, MEP, and interior finishing scopes.',
        },
        {
          title: 'Direct Leadership',
          description:
            'Work closely with hands-on management and experienced site supervisors who value quality.',
        },
        {
          title: 'Safety & Respect',
          description:
            'Disciplined site organization, proper protective gear, and fair communication on every site.',
        },
      ],
    },
    environment: {
      title: 'Our Working Environment',
      description:
        'We maintain clear site responsibilities, coordinated daily schedules, and a supportive atmosphere where skilled tradespeople and engineers take pride in clean, durable work.',
    },
    vacancies: {
      title: 'Available Positions',
      emptyTitle: 'NO CURRENT VACANCIES',
      emptySubtitle: 'Submit your CV for future opportunities.',
      emptyDescription:
        'There are currently no open active vacancies. However, we welcome CVs from qualified engineers, site supervisors, MEP technicians, and finishing trades for upcoming projects in Doha.',
      applyButton: 'Apply for This Position',
      experienceLabel: 'Experience Required',
      responsibilitiesLabel: 'Key Responsibilities',
      requirementsLabel: 'Requirements',
      employmentTypes: {
        full_time: 'Full-Time',
        contract: 'Contract',
        part_time: 'Part-Time',
      },
    },
    roleCategories: {
      title: 'Departments & Role Categories',
      badge: 'Example Role Categories — Subject to Management Approval',
      subtitle:
        'The categories below illustrate trade and professional disciplines we may recruit for as projects mobilize. They are not active job openings unless listed under Available Positions above.',
    },
    recruitmentProcess: {
      title: 'Recruitment Process',
      steps: [
        {
          step: '01',
          title: 'CV Submission',
          description: 'Submit your profile and CV online using the application form below.',
        },
        {
          step: '02',
          title: 'Profile Screening',
          description: 'Our team reviews relevant trade skills, Qatar experience, and availability.',
        },
        {
          step: '03',
          title: 'Technical Interview',
          description: 'Shortlisted candidates are contacted for an in-person or phone discussion.',
        },
        {
          step: '04',
          title: 'Onboarding & Site Briefing',
          description: 'Selected personnel complete safety induction and mobilization.',
        },
      ],
    },
    form: {
      title: 'Submit Your Application / General CV',
      subtitle:
        'Complete the form below to submit your details for current openings or future opportunities.',
      privacyTitle: 'Recruitment Privacy Notice',
      privacyText:
        'Your application information and CV are collected strictly for recruitment evaluation by Shams Al Diyar Contracting. In this browser demonstration mode, raw CV files and full personal contact details are NOT saved to browser storage or transmitted externally.',
      fields: {
        applicantName: 'Full Name',
        applicantNamePlaceholder: 'Enter your full name',
        email: 'Email Address',
        emailPlaceholder: 'you@example.com',
        phone: 'Mobile Number',
        phonePlaceholder: '+974 XXXX XXXX',
        whatsapp: 'WhatsApp Number',
        whatsappPlaceholder: '+974 XXXX XXXX (optional)',
        vacancyTitle: 'Position Applying For',
        vacancyTitlePlaceholder: 'e.g. Site Supervisor or General CV',
        department: 'Preferred Department / Role Category',
        departmentPlaceholder: 'Select or enter trade/department',
        nationality: 'Nationality',
        nationalityPlaceholder: 'Optional',
        yearsExperience: 'Years of Experience',
        currentLocation: 'Current Location',
        currentLocationPlaceholder: 'e.g. Doha, Qatar',
        qualifications: 'Relevant Qualifications & Certifications',
        qualificationsPlaceholder: 'Diplomas, trade certificates, or safety training',
        coverNote: 'Additional Message / Summary',
        coverNotePlaceholder: 'Briefly summarize your trade experience and availability...',
        cvFile: 'Upload CV (PDF, DOC, DOCX — Max 5MB)',
        consent:
          'I confirm the information provided is accurate and consent to Shams Al Diyar Contracting reviewing my profile for recruitment purposes.',
      },
      cvDropzoneTitle: 'Drag & drop your CV here, or click to browse',
      cvDropzoneHint: 'Accepted formats: PDF, DOC, DOCX up to 5 MB',
      cvRemove: 'Remove file',
      submitButton: 'Submit Application',
      submittingButton: 'Submitting Application...',
      successTitle: 'Application Recorded (Demo Mode)',
      successBody:
        'Your application has been recorded locally in this browser demonstration. In Demo Mode, your CV file is not persisted to disk and no external email has been sent.',
      submitAnother: 'Submit Another Application',
      errorBanner: 'Please review the highlighted fields before submitting.',
    },
  },
  quotation: {
    hero: {
      eyebrow: 'REQUEST A QUOTATION',
      title: 'TELL US ABOUT YOUR NEXT PROJECT.',
      subtitle:
        'Share your required services, project location, timeline, and supporting files to help our Doha team prepare a clear and practical quotation.',
    },
    form: {
      title: 'Project Quotation Form',
      subtitle:
        'Provide as much scope detail as available. Our team reviews every enquiry directly.',
      fields: {
        companyOrClient: 'Customer / Company Name',
        companyOrClientPlaceholder: 'Individual or organization name',
        contactPerson: 'Contact Person',
        contactPersonPlaceholder: 'Full name of primary contact',
        phone: 'Mobile Number',
        phonePlaceholder: '+974 XXXX XXXX',
        whatsapp: 'WhatsApp Number',
        whatsappPlaceholder: '+974 XXXX XXXX (optional)',
        email: 'Email Address',
        emailPlaceholder: 'name@company.com',
        projectLocation: 'Project Location',
        projectLocationPlaceholder: 'e.g. Al Sadd, West Bay, Industrial Area, Doha',
        industrySector: 'Property / Industry Sector',
        industrySectorPlaceholder: 'Select sector (optional)',
        serviceIds: 'Required Services',
        serviceHint: 'Select one or more services required for your project.',
        estimatedAreaSqm: 'Approximate Area / Size',
        estimatedAreaSqmPlaceholder: 'e.g. 250 sqm or 2-storey villa (optional)',
        expectedStartDate: 'Expected Starting Date',
        budgetRange: 'Estimated Budget Range',
        budgetRangePlaceholder: 'Select approximate range (optional)',
        scopeDetails: 'Project Description & Scope Details',
        scopeDetailsPlaceholder:
          'Describe the work required, site condition, and any specific materials or access considerations...',
        attachments: 'Supporting Attachments (Drawings, Photos, Documents, Videos)',
        consent:
          'I agree to Shams Al Diyar Contracting using these details to respond to my quotation enquiry.',
      },
      budgetOptions: [
        'Under QAR 25,000',
        'QAR 25,000 – 100,000',
        'QAR 100,000 – 300,000',
        'QAR 300,000+',
        'To be assessed after site visit',
      ],
      attachmentDropzoneTitle: 'Drag & drop files here, or click to upload',
      attachmentDropzoneHint:
        'Documents (PDF/DOC/XLS), Drawings (DWG/DXF/PDF), Photos (JPG/PNG/WEBP), or Videos (MP4/MOV/WEBM) — up to 10 MB each (max 10 files).',
      attachmentCategories: {
        document: 'Document',
        drawing: 'Drawing',
        photograph: 'Photo',
        video: 'Video',
      },
      removeFile: 'Remove',
      submitButton: 'Submit Quotation Request',
      submittingButton: 'Submitting Request...',
      successTitle: 'Quotation Request Saved in Browser Demo Mode',
      successBody:
        'Thank you. Your quotation request has been saved locally in this browser demonstration for preview in the Admin Dashboard. No external email or backend submission has been sent—please call or WhatsApp +974 7064 9127 for immediate live assistance.',
      referenceLabel: 'Demo Reference Code',
      submitAnother: 'Submit Another Request',
      errorBanner: 'Please review the highlighted fields before submitting.',
    },
    sidebar: {
      title: 'Direct Contact Options',
      subtitle: 'Prefer to speak directly or share drawings via WhatsApp?',
      callLabel: 'Direct Phone',
      whatsappLabel: 'WhatsApp Engineering Desk',
      emailLabel: 'Official Email',
      addressLabel: 'Doha Office',
      faqsTitle: 'Quotation FAQs',
    },
  },
  contact: {
    hero: {
      eyebrow: 'CONTACT SHAMS AL DIYAR',
      title: 'GET IN TOUCH WITH OUR DOHA OFFICE',
      subtitle:
        'Reach us directly by phone, WhatsApp, email, or visit our office in Doha, Qatar.',
    },
    details: {
      title: 'Official Contact Information',
      subtitle: 'Verified company contact details for Shams Al Diyar Contracting.',
      addressLabel: 'Office Address',
      phoneLabel: 'Phone Number',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Email Address',
      hoursLabel: 'Working Hours',
      hoursPending: 'To be confirmed by management',
      socialLabel: 'Social Media Channels',
      socialPending: 'Official social media links to be confirmed by management',
      mapTitle: 'Doha Office Location Map',
      openInMaps: 'Open Address in Google Maps',
    },
    form: {
      title: 'Send an Enquiry',
      subtitle: 'Have a question or need to arrange a site visit? Send us a message.',
      fields: {
        name: 'Your Name',
        namePlaceholder: 'Enter your full name',
        email: 'Email Address',
        emailPlaceholder: 'you@example.com',
        phone: 'Phone / WhatsApp Number',
        phonePlaceholder: '+974 XXXX XXXX (optional)',
        preferredChannel: 'Preferred Reply Channel',
        subject: 'Subject',
        subjectPlaceholder: 'How can we help you?',
        message: 'Message',
        messagePlaceholder: 'Write your message or site enquiry details...',
        consent:
          'I consent to Shams Al Diyar Contracting using this information to respond to my enquiry.',
      },
      channels: {
        phone: 'Phone Call',
        email: 'Email',
        whatsapp: 'WhatsApp',
      },
      submitButton: 'Send Message',
      submittingButton: 'Sending...',
      successTitle: 'Enquiry Saved in Browser Demo Mode',
      successBody:
        'Your enquiry has been recorded locally in this browser demonstration and can be viewed in the Admin Dashboard preview. No external email has been sent—for direct contact, please call +974 7064 9127 or email shamsaldiyar2026@gmail.com.',
      sendAnother: 'Send Another Message',
      errorBanner: 'Please review the highlighted fields before sending.',
    },
  },
  legal: {
    pendingTitle: 'Corporate Template — Pending Management & Legal Approval',
    pendingDescription:
      'This legal notice is provided as a structured corporate template and is subject to formal review and approval by Shams Al Diyar Contracting management.',
    privacy: {
      eyebrow: 'LEGAL & PRIVACY',
      title: 'PRIVACY POLICY',
      lastUpdated: 'Template Version — Pending Formal Publication Date',
      sections: [
        {
          heading: '1. Information We Collect',
          body: 'When you submit a quotation enquiry, contact message, or career application, Shams Al Diyar Contracting collects the contact, project, or qualification details you voluntarily provide so we can respond to your request.',
        },
        {
          heading: '2. Browser Demonstration Mode Notice',
          body: 'In the current frontend demonstration environment, form submissions are stored locally in your browser for preview purposes. Raw CV files and full private contact identifiers are not persisted to browser storage or transmitted to external servers.',
        },
        {
          heading: '3. How Information Is Used',
          body: 'Submitted details are intended strictly for preparing project quotations, scheduling site assessments, answering client enquiries, and evaluating recruitment candidates.',
        },
        {
          heading: '4. Contact for Privacy Enquiries',
          body: 'For questions regarding your information, contact Shams Al Diyar Contracting at shamsaldiyar2026@gmail.com or +974 7064 9127.',
        },
      ],
    },
    terms: {
      eyebrow: 'LEGAL & GOVERNANCE',
      title: 'TERMS OF USE',
      lastUpdated: 'Template Version — Pending Formal Publication Date',
      sections: [
        {
          heading: '1. Website Purpose',
          body: 'This website provides corporate information about Shams Al Diyar Contracting, its core contracting and maintenance services, and enquiry channels in Doha, Qatar.',
        },
        {
          heading: '2. Quotations & Project Scopes',
          body: 'Submitting an online quotation form initiates an enquiry only and does not constitute a binding contract. Formal pricing, timelines, and technical specifications require site verification and written agreement.',
        },
        {
          heading: '3. Accuracy of Published Content',
          body: 'Service templates marked pending management approval and sector overviews are informational. Verified project records, licenses, and vacancies are published only upon management confirmation.',
        },
        {
          heading: '4. Intellectual Property',
          body: 'The Shams Al Diyar Contracting name, logo, and original corporate content remain the property of Shams Al Diyar Contracting.',
        },
      ],
    },
  },
  validation: {
    nameMin: 'Please enter at least 2 characters.',
    contactPersonMin: 'Please enter the contact person name (at least 2 characters).',
    invalidEmail: 'Please enter a valid email address.',
    invalidPhone: 'Please enter a valid phone number (7 to 20 digits).',
    invalidWhatsapp: 'Please enter a valid WhatsApp number.',
    locationRequired: 'Please enter the project location.',
    serviceRequired: 'Please select at least one required service.',
    scopeMin: 'Please describe your project scope (at least 15 characters).',
    subjectMin: 'Please enter a subject (at least 3 characters).',
    messageMin: 'Please enter your message (at least 10 characters).',
    vacancyRequired: 'Please specify the position you are applying for.',
    experienceInvalid: 'Please enter valid years of experience (0 to 60).',
    consentRequired: 'Please confirm your consent before submitting.',
    cvInvalidType: 'Unsupported CV format. Please upload a PDF, DOC, or DOCX file.',
    cvTooLarge: 'CV file exceeds the 5 MB maximum limit.',
    attachmentInvalidType:
      'Unsupported file format. Allowed: PDF, DOC/DOCX, XLS/XLSX, DWG/DXF, JPG/PNG/WEBP, MP4/MOV/WEBM.',
    attachmentTooLarge: 'One or more attachments exceed the 10 MB per-file limit.',
    attachmentMaxCount: 'You can attach up to 10 files per quotation request.',
  },
};

export const AR_DICTIONARY: Dictionary = {
  common: {
    brandName: 'شمس الديار للمقاولات',
    slogan: 'مبنية على الخبرة.',
    languageLabel: 'اللغة',
    english: 'English',
    arabic: 'العربية',
    switchLanguage: 'English',
    requestQuote: 'اطلب عرض سعر',
    contactUs: 'تواصل معنا',
    learnMore: 'اعرف المزيد',
    viewAll: 'عرض الكل',
    viewDetails: 'عرض التفاصيل',
    backToServices: 'العودة إلى جميع الخدمات',
    backToProjects: 'العودة إلى المشاريع',
    callNow: 'اتصل الآن',
    whatsapp: 'واتساب',
    emailUs: 'راسلنا عبر البريد',
    submit: 'إرسال',
    submitting: 'جارٍ الإرسال...',
    reset: 'إعادة تعيين',
    close: 'إغلاق',
    openMenu: 'فتح قائمة التنقل',
    closeMenu: 'إغلاق قائمة التنقل',
    all: 'الكل',
    publishedBadge: 'نطاق عمل معتمد',
    pendingApprovalBadge: 'بانتظار اعتماد الإدارة',
    demoBanner:
      'وضع العرض التجريبي — يتم حفظ البيانات محلياً في المتصفح فقط دون إرسال بريد إلكتروني خارجي أو تخزين ملفات السيرة الذاتية.',
    toBeConfirmed: 'سيتم تأكيده من قبل الإدارة',
    dohaQatar: 'الدوحة، قطر',
    optional: 'اختياري',
    required: 'مطلوب',
  },
  nav: {
    home: 'الرئيسية',
    about: 'من نحن',
    services: 'الخدمات',
    projects: 'المشاريع',
    industries: 'القطاعات',
    qualitySafety: 'الجودة والسلامة',
    careers: 'الوظائف',
    contact: 'تواصل معنا',
    requestQuote: 'اطلب عرض سعر',
  },
  breadcrumbs: {
    home: 'الرئيسية',
    about: 'من نحن',
    services: 'الخدمات',
    projects: 'المشاريع',
    industries: 'القطاعات',
    qualitySafety: 'الجودة والسلامة',
    careers: 'الوظائف',
    requestQuote: 'اطلب عرض سعر',
    contact: 'تواصل معنا',
    legal: 'الشؤون القانونية',
    privacy: 'سياسة الخصوصية',
    terms: 'شروط الاستخدام',
  },
  home: {
    hero: {
      eyebrow: 'الدوحة، قطر — تأسست في قطر عام 2026',
      headline: 'مبنية على الخبرة. ملتزمون بالجودة.',
      subheadline:
        'تقدم شمس الديار للمقاولات أعمال البناء المدني والهياكل الإنشائية والخدمات الكهروميكانيكية والعزل المائي والتشطيبات الداخلية وصيانة المباني في الدوحة، قطر — استناداً إلى جذور عملية في قطاع البناء منذ عام 2004 في سريلانكا.',
      primaryCta: 'اطلب عرض سعر',
      secondaryCta: 'استكشف خدماتنا',
      trustItems: {
        rootsLabel: 'جذور الخبرة',
        rootsValue: 'منذ عام 2004 (سريلانكا)',
        qatarLabel: 'التأسيس في قطر',
        qatarValue: '2026 (الدوحة، قطر)',
        ownerLabel: 'الإدارة والملكية',
        ownerValue: 'أنورا ثوتاواتاج — المالك',
      },
    },
    companyIntro: {
      eyebrow: 'نبذة عن الشركة',
      headline: 'شريك مقاولات مبني على الخبرة.',
      leadParagraph:
        'تأسست شركة شمس الديار للمقاولات في الدوحة، قطر عام 2026 على يد المالك أنورا ثوتاواتاج، مستندةً إلى خبرة عملية وميدانية في أعمال البناء والمقاولات بدأت في سريلانكا منذ عام 2004.',
      bodyParagraph:
        'نركز على الحلول الهندسية العملية، ووضوح نطاق العمل، وتنسيق التخصصات الفنية، والعناية الكاملة بكل عقار ومستخدميه — لخدمة المباني السكنية والتجارية والتشغيلية في دولة قطر.',
      facts: {
        sriLankaLabel: 'بداية الخبرة الإنشائية',
        sriLankaValue: '2004 — سريلانكا',
        qatarLabel: 'التأسيس في قطر',
        qatarValue: '2026 — الدوحة',
        leadershipLabel: 'المالك',
        leadershipValue: 'أنورا ثوتاواتاج',
        locationLabel: 'المقر الرئيسي',
        locationValue: 'شارع 652، الدوحة، قطر',
      },
      cta: 'اقرأ قصتنا الكاملة',
    },
    servicesOverview: {
      eyebrow: 'قدراتنا التنفيذية',
      headline: 'خدمات المقاولات والصيانة العملية',
      subheadline:
        'من الخرسانة المسلحة والمباني والأعمال الحديدية إلى العزل المائي والكهرباء والسباكة والتشطيبات الداخلية، تعمل فرقنا الاثنتا عشرة تحت إشراف ميداني منسق.',
      categoriesHeading: 'التصنيفات العامة للخدمات (نماذج مهيكلة)',
      categoriesNote:
        'تعرض التصنيفات العامة أدناه لتسهيل التصفح وهي بانتظار الاعتماد النهائي من الإدارة إلى جانب خدماتنا الاثنتي عشرة المعتمدة في ملف الشركة.',
      coreServicesHeading: 'الخدمات الاثنتا عشرة المعتمدة في ملف الشركة',
      viewAllCta: 'عرض جميع الخدمات',
      learnMoreCta: 'تفاصيل الخدمة',
    },
    whyChoose: {
      eyebrow: 'منهجية العمل',
      headline: 'لماذا تختار شمس الديار للمقاولات',
      subheadline:
        'يعتمد عملاؤنا على الانضباط الميداني، ووضوح نطاق العمل، وجودة التنفيذ المصممة للاستدامة اليومية.',
      items: [
        {
          title: 'حلول عملية',
          description:
            'أساليب تنفيذ وصيانة مجربة ميدانياً لمعالجة متطلبات المباني الواقعية بكفاءة.',
          iconName: 'Compass',
        },
        {
          title: 'نطاق عمل واضح',
          description:
            'تحديد دقيق للمخرجات والمواد ومراحل التنفيذ بالاتفاق المسبق قبل بدء العمل في الموقع.',
          iconName: 'FileCheck2',
        },
        {
          title: 'تنفيذ متناغم ومنسق',
          description:
            'تكامل منظم بين الأعمال المدنية والإنشائية والكهروميكانيكية والعزل والتشطيبات.',
          iconName: 'Layers',
        },
        {
          title: 'جودة الصنعة والاتقان',
          description:
            'عناية دقيقة باستقامة الجدران وتجهيز الأسطح وتفاصيل العزل والتشطيب النهائي.',
          iconName: 'Award',
        },
        {
          title: 'العناية بالعقار وشاغليه',
          description:
            'حماية الممتلكات والأسطح المجاورة وتنظيم الموقع لتقليل الإزعاج في المباني القائمة.',
          iconName: 'Building2',
        },
        {
          title: 'تواصل مباشر وشفاف',
          description:
            'متابعة مستمرة وتنسيق مباشر مع الإدارة ومشرفي المواقع دون تعقيدات.',
          iconName: 'MessageSquare',
        },
        {
          title: 'الالتزام بسلامة الموقع',
          description:
            'تنظيم مناطق العمل، والالتزام بمعدات الحماية الشخصية، والاستخدام الآمن للسقالات والأدوات.',
          iconName: 'ShieldCheck',
        },
      ],
    },
    featuredProjects: {
      eyebrow: 'سجل الأعمال والمشاريع',
      headline: 'المشاريع والتنفيذ الميداني',
      subheadline:
        'سيتم نشر دراسات الحالة والتوثيق الفوتوغرافي لمشاريعنا في الدوحة هنا فور اعتمادها رسمياً من الإدارة.',
      filters: {
        all: 'الكل',
        ongoing: 'قيد التنفيذ',
        completed: 'مكتملة',
        upcoming: 'قادمة',
      },
      emptyTitle: 'سجل المشاريع جاهز لعرض الأعمال الموثقة',
      emptyDescription:
        'تلتزم شمس الديار للمقاولات بنشر المشاريع الحقيقية المعتمدة فقط. هذه المساحة مخصصة لعرض مشاريعنا الجارية والمكتملة في قطر — ويمكنك التواصل معنا الآن لمناقشة مشروعك القادم.',
      emptyCta: 'استفسر عن مشروعك',
      viewAllCta: 'زيارة صفحة المشاريع',
    },
    industries: {
      eyebrow: 'القطاعات المستهدفة',
      headline: 'القطاعات التي نخدمها',
      subheadline:
        'صُممت قدراتنا الفنية لتلبية احتياجات العقارات السكنية والتجارية والصناعية والمؤسسية في الدوحة.',
      marketDisclaimer:
        'تمثل القطاعات المعروضة الأسواق المستهدفة لخدماتنا الاثنتي عشرة، وتخضع للتأكيد حسب كل مشروع.',
      viewAllCta: 'استعراض جميع القطاعات',
    },
    qualitySafety: {
      eyebrow: 'المعايير والحوكمة الميدانية',
      headline: 'إتقان في التنفيذ. مسؤولية في الأداء.',
      subheadline:
        'تخضع كل مرحلة عمل — من التخطيط وفحص المواد إلى اختبارات العزل والتسليم النهائي — لفحوصات جودة عملية وإجراءات سلامة منضبطة.',
      highlights: [
        'التحقق من مطابقة المواد وتجهيز الأسطح قبل التركيب',
        'فحوصات مرحلية للأعمال المدنية والكهروميكانيكية والتشطيبات',
        'نظافة الموقع والالتزام بمعدات السلامة وحماية العقارات القائمة',
        'إدارة التراخيص والشهادات الرسمية بشفافية كاملة فور صدورها',
      ],
      cta: 'معايير الجودة والسلامة',
    },
    approach: {
      eyebrow: 'آلية العمل',
      headline: 'منهجية المشروع من خمس خطوات',
      subheadline:
        'مسار عمل منظم وواضح من المعاينة الأولية للموقع وحتى التسليم والمراجعة النهائية.',
    },
    careerCta: {
      eyebrow: 'الوظائف في الدوحة',
      headline: 'ابنِ مسيرتك المهنية معنا.',
      subheadline:
        'لا توجد شواغر معلنة حالياً، ولكننا نرحب بالسير الذاتية للمهندسين والمشرفين والفنيين المهتمين بالعمل في مشاريع الدوحة القادمة.',
      cta: 'صفحة الوظائف وإرسال السيرة الذاتية',
    },
    finalCta: {
      eyebrow: 'ابدأ مشروعك',
      headline: 'لنبني خطوتك القادمة معاً.',
      subheadline:
        'شاركنا مخططاتك أو متطلبات موقعك أو نطاق الصيانة المطلوب للحصول على عرض سعر عملي وواضح من فريقنا في الدوحة.',
      primaryCta: 'اطلب عرض سعر',
      secondaryCta: 'تواصل مع مكتبنا',
    },
    footer: {
      tagline:
        'أعمال البناء المدني والخدمات الكهروميكانيكية والعزل المائي والتشطيبات الداخلية وصيانة المباني في الدوحة، قطر.',
      rootsSummary:
        'جذور عملية في البناء منذ عام 2004 في سريلانكا — وتأسيس في الدوحة، قطر عام 2026.',
      quickLinksTitle: 'روابط سريعة',
      servicesTitle: 'الخدمات الرئيسية',
      contactTitle: 'مكتب الدوحة',
      legalTitle: 'الشؤون القانونية',
      privacyPolicy: 'سياسة الخصوصية',
      termsOfUse: 'شروط الاستخدام',
      adminPreview: 'معاينة لوحة التحكم',
      copyright: 'شمس الديار للمقاولات. جميع الحقوق محفوظة.',
      demoNote:
        'وضع العرض التجريبي للواجهة — يتم حفظ النماذج والتعديلات محلياً في المتصفح دون خادم خلفي.',
    },
  },
  about: {
    hero: {
      eyebrow: 'عن شمس الديار للمقاولات',
      title: 'مبنية على الخبرة.',
      subtitle:
        'نجمع بين الخبرة الإنشائية العملية التي بدأت في سريلانكا عام 2004 وتأسيسنا في الدوحة، قطر عام 2026.',
    },
    story: {
      eyebrow: 'قصتنا',
      title: 'إرث عملي والتزام راسخ في قطر',
      paragraph1:
        'تأسست شركة شمس الديار للمقاولات في الدوحة، قطر عام 2026 بملكية وإدارة أنورا ثوتاواتاج. وبينما تم تأسيس الشركة حديثاً في قطر، فإنها تستند إلى خبرة ميدانية وتنفيذية في البناء بدأت في سريلانكا منذ عام 2004.',
      paragraph2:
        'على مدار سنوات من العمل المباشر في الأعمال المدنية والمباني والطوبار والعزل المائي والكهرباء والسباكة والتشطيبات، تشكلت لدينا قناعة راسخة: التنفيذ النظيف، ووضوح الاتفاق، واحترام العقار ومستخدميه.',
      paragraph3:
        'واليوم في الدوحة، تضم شمس الديار للمقاولات اثنتي عشرة خدمة أساسية في المقاولات والصيانة لتنفيذ أعمال الفلل والمباني التجارية والمكاتب والمرافق التشغيلية بتنسيق دقيق.',
    },
    missionVision: {
      eyebrow: 'الرسالة والرؤية',
      title: 'رسالتنا ورؤيتنا',
      missionTitle: 'رسالتنا',
      missionText:
        'حلول عملية ونطاقات عمل واضحة وتنفيذ منسق يستجيب لمتطلبات كل عقار ومستخدميه.',
      visionTitle: 'رؤيتنا',
      visionText:
        'علاقات طويلة الأمد مع العملاء تُبنى على الخدمة الموثوقة والتحسين المستمر.',
    },
    leadership: {
      eyebrow: 'القيادة',
      title: 'الملكية والمسؤولية المباشرة',
      ownerName: 'أنورا ثوتاواتاج',
      ownerRole: 'المالك',
      ownerBio:
        'يقود أنورا ثوتاواتاج شركة شمس الديار للمقاولات في الدوحة مستنداً إلى خبرة عملية في البناء بدأت في سريلانكا عام 2004، مع إشراف مباشر على تسعير النطاقات ومتابعة جودة التنفيذ والتواصل مع العملاء.',
      managementNote:
        'سيتم نشر الهيكل الإداري الإضافي وملفات الكوادر الهندسية فور اعتمادها من الإدارة.',
    },
    timeline: {
      eyebrow: 'محطات المسيرة',
      title: 'مسيرتنا',
      milestones: [
        {
          year: '2004',
          location: 'سريلانكا',
          title: 'البدايات العملية في قطاع البناء بسريلانكا',
          description:
            'انطلاق الخبرة الميدانية في البناء المدني والمباني والنجارة الإنشائية وأعمال المواقع.',
        },
        {
          year: '2004 – 2025',
          location: 'تطوير المهارات المتكاملة',
          title: 'توسيع الخبرة الفنية وأعمال الصيانة',
          description:
            'تراكم الخبرة العملية في الهياكل الإنشائية والعزل المائي وأنظمة الكهرباء والسباكة والتشطيبات الداخلية.',
        },
        {
          year: '2026',
          location: 'الدوحة، قطر',
          title: 'تأسيس شمس الديار للمقاولات في قطر',
          description:
            'التأسيس الرسمي في الدوحة، قطر على يد المالك أنورا ثوتاواتاج لخدمة المشاريع السكنية والتجارية والتشغيلية.',
        },
      ],
    },
    values: {
      eyebrow: 'قيمنا الأساسية',
      title: 'المبادئ التي تحكم عملنا في كل موقع',
      items: [
        {
          title: 'وضوح النطاق',
          description:
            'مخرجات محددة وجداول زمنية واقعية وتواصل شفاف من مرحلة التسعير وحتى التسليم.',
        },
        {
          title: 'إتقان الصنعة',
          description:
            'تنفيذ دقيق للتفاصيل الإنشائية والكهروميكانيكية والتشطيبات دون اختصارات.',
        },
        {
          title: 'احترام العقار',
          description:
            'تنظيم الموقع وحماية الأسطح المجاورة ومراعاة السكان والعاملين في المباني القائمة.',
        },
        {
          title: 'التحسين المستمر',
          description:
            'تطوير إجراءات التنفيذ والتنسيق الميداني مع كل مشروع جديد.',
        },
      ],
    },
    licenses: {
      eyebrow: 'الوثائق والتراخيص',
      title: 'التراخيص والشهادات',
      subtitle:
        'سجل مهيكل لتوثيق السجلات الرسمية والتراخيص المعتمدة فور توفرها من الإدارة.',
      statusNote:
        'السجل التجاري الرسمي وتصنيفات المقاولات وشهادات الجودة أو السلامة بانتظار رفع المستندات الرسمية من الإدارة. لا يتم عرض أي أرقام أو شعارات غير مؤكدة.',
      items: [
        {
          title: 'السجل التجاري القطري',
          description: 'وثيقة التسجيل الرسمية الصادرة عن وزارة التجارة والصناعة.',
          status: 'بانتظار مستند الإدارة',
        },
        {
          title: 'تراخيص الأنشطة والبلدية',
          description: 'التراخيص التنظيمية المعتمدة لمزاولة أنشطة المقاولات في الدوحة.',
          status: 'بانتظار مستند الإدارة',
        },
        {
          title: 'شهادات السلامة والجودة',
          description: 'شهادات أنظمة السلامة والجودة والتأمين الرسمية عند صدورها.',
          status: 'بانتظار مستند الإدارة',
        },
      ],
    },
  },
  services: {
    hero: {
      eyebrow: 'الخدمات والقدرات الفنية',
      title: 'خدمات المقاولات والصيانة',
      subtitle:
        'اثنتا عشرة خدمة أساسية في الأعمال المدنية والإنشائية والخارجية والكهروميكانيكية والتشطيبات موثقة في ملف الشركة، مدعومة بتصنيفات عامة منظمة.',
    },
    overview: {
      publishedTitle: 'الخدمات المعتمدة في ملف الشركة',
      publishedSubtitle:
        'الخدمات الاثنتا عشرة الأساسية التي تقدمها شمس الديار للمقاولات في الدوحة، قطر.',
      additionalSupportTitle: 'أعمال الدعم الإضافية للمشاريع',
      additionalSupportSubtitle:
        'أعمال مدنية وخارجية ومعالجات تكميلية تُنفذ ضمن باقات المقاولات والصيانة.',
      pendingTitle: 'التصنيفات العامة للخدمات (بانتظار اعتماد الإدارة)',
      pendingSubtitle:
        'تجمع هذه النماذج التخصصات المترابطة وهي معروضة بانتظار الاعتماد الإداري النهائي قبل تفعيلها كحزم مستقلة.',
      viewService: 'عرض نطاق الخدمة',
      requestQuote: 'اطلب عرض سعر',
    },
    detail: {
      overviewLabel: 'نظرة عامة على الخدمة',
      capabilitiesLabel: 'القدرات والمخرجات الرئيسية',
      deliverablesLabel: 'نطاق العمل',
      processLabel: 'خطوات التنفيذ',
      safetyLabel: 'اعتبارات الجودة وسلامة الموقع',
      faqsLabel: 'الأسئلة الشائعة',
      relatedProjectsLabel: 'مشاريع موثقة ذات صلة',
      relatedServicesLabel: 'خدمات ذات صلة',
      noRelatedProjects:
        'لا توجد مشاريع منشورة لهذه الخدمة حالياً. تواصل مع فريقنا في الدوحة لمناقشة متطلبات موقعك.',
      pendingBannerTitle: 'تصنيف نموذجي — بانتظار اعتماد الإدارة',
      pendingBannerDescription:
        'هذا التصنيف العام معروض حالياً كنموذج تنظيمي بانتظار الاعتماد الإداري النهائي. يرجى مراجعة خدماتنا الاثنتي عشرة المعتمدة أو التواصل معنا مباشرة لتأكيد نطاق العمل.',
      ctaTitle: 'هل تحتاج إلى هذه الخدمة لمشروعك أو عقارك؟',
      ctaSubtitle:
        'شاركنا المخططات أو موقع المشروع وتفاصيل النطاق للحصول على عرض سعر مخصص.',
      ctaButton: 'اطلب عرض سعر',
    },
  },
  projects: {
    hero: {
      eyebrow: 'معرض الأعمال',
      title: 'مشاريعنا',
      subtitle:
        'سجل شفاف لمشاريع شمس الديار للمقاولات الجارية والمكتملة في دولة قطر.',
    },
    filters: {
      all: 'الكل',
      ongoing: 'قيد التنفيذ',
      completed: 'مكتمل',
      upcoming: 'قادم',
      residential: 'سكني',
      commercial: 'تجاري',
      industrial: 'صناعي',
      renovation: 'تجديد وتأهيل',
    },
    emptyState: {
      title: 'لا توجد مشاريع منشورة بعد',
      description:
        'التزاماً بسياسة الدقة الكاملة، لا ننشر إلا المشاريع الحقيقية المعتمدة من الإدارة مع صورها الفعلية. عند توثيق واعتماد مشاريعنا في الدوحة ستظهر هنا — ويمكن معاينة إضافتها عبر لوحة التحكم التجريبية.',
      primaryCta: 'اطلب استشارة لمشروعك',
      secondaryCta: 'تصفح خدماتنا الاثنتي عشرة',
    },
    detail: {
      locationLabel: 'الموقع',
      sectorLabel: 'القطاع',
      statusLabel: 'الحالة',
      yearLabel: 'السنة',
      clientLabel: 'العميل',
      startDateLabel: 'تاريخ البدء',
      completionDateLabel: 'تاريخ الإنجاز',
      scopeLabel: 'نطاق العمل المنفذ',
      summaryLabel: 'ملخص المشروع',
      galleryLabel: 'معرض صور المشروع',
      beforeAfterLabel: 'مقارنة قبل وبعد التنفيذ',
      beforeLabel: 'قبل',
      afterLabel: 'بعد',
      enquiryTitle: 'هل تخطط لنطاق عمل مماثل في الدوحة؟',
      enquiryDescription:
        'تواصل مع شمس الديار للمقاولات لمراجعة ظروف الموقع والجدول الزمني والميزانية.',
      enquiryCta: 'اطلب عرض سعر',
      statusLabels: {
        completed: 'مكتمل',
        ongoing: 'قيد التنفيذ',
        upcoming: 'قادم',
      },
    },
  },
  industries: {
    hero: {
      eyebrow: 'القطاعات المستهدفة',
      title: 'القطاعات التي نخدمها',
      subtitle:
        'أنواع العقارات والقطاعات التشغيلية المتوافقة مع خدماتنا المدنية والكهروميكانيكية والعزل والتشطيبات والصيانة في الدوحة.',
    },
    disclaimer: {
      title: 'أسواق الخدمة المستهدفة',
      description:
        'تمثل القطاعات التالية الأسواق التي صُممت خدمات شمس الديار للمقاولات لتلبيتها في قطر، ولا تعني بالضرورة وجود سجل مشاريع مكتملة في كل قطاع.',
    },
    relevantServicesLabel: 'الخدمات المتوافقة',
    requestQuoteCta: 'استفسر لهذا القطاع',
  },
  qualitySafety: {
    hero: {
      eyebrow: 'الجودة والسلامة المهنية',
      title: 'إتقان في التنفيذ. مسؤولية في الأداء.',
      subtitle:
        'إشراف ميداني منضبط، ومواد مطابقة، وممارسات عمل آمنة، واحترام كامل لكل مبنى قائم أو قيد الإنشاء.',
    },
    intro: {
      title: 'معايير واضحة ومساءلة في كل موقع',
      description:
        'تبدأ الجودة والسلامة من التخطيط اليومي وتجهيز الأدوات واختيار المواد وتسلسل الأعمال واعتماد المشرف — لضمان نتائج متينة للمالك وبيئة عمل آمنة للجميع.',
    },
    pillarsTitle: 'ركائز الجودة والسلامة',
    proceduresTitle: 'إجراءات الجودة والسلامة في الموقع',
    proceduresSubtitle:
      'خطوات ميدانية ثابتة نلتزم بها من لحظة تجهيز الموقع وحتى التسليم النهائي.',
    procedures: [
      {
        step: '01',
        title: 'فحص المخاطر وإحاطة ما قبل العمل',
        description:
          'مراجعة نطاق العمل ومسارات الوصول والتمديدات القائمة ومعدات الحماية الشخصية قبل البدء.',
      },
      {
        step: '02',
        title: 'فحص المواد وتجهيز الأسطح',
        description:
          'التأكد من جودة المواد المعتمدة ونظافة الأسطح وجفافها وضبط الاستقامة والمناسيب.',
      },
      {
        step: '03',
        title: 'الإشراف المرحلي والاختبارات',
        description:
          'إجراء اختبارات الضغط للسباكة، وفحص الدوائر للكهرباء، واختبار الغمر المائي للعزل.',
      },
      {
        step: '04',
        title: 'نظافة الموقع والاستلام النهائي',
        description:
          'حماية التشطيبات المجاورة، وإزالة المخلفات يومياً، ومعاينة العمل المنجز مع العميل.',
      },
    ],
    trainingTitle: 'جاهزية الفرق وهيكل الإشراف',
    trainingDescription:
      'تعمل الفرق الفنية تحت إشراف مباشر مع إحاطات سلامة دورية حول استخدام السقالات، وعزل مصادر الكهرباء، والالتزام بمعدات الحماية، والمحافظة على نظافة الموقع.',
    certificationsTitle: 'الشهادات والاعتمادات',
    certificationsSubtitle:
      'الوضع المنظم للتسجيلات الرسمية وشهادات الجودة والسلامة.',
    certificationsDisclaimer:
      'لا تعرض شمس الديار للمقاولات أي شارات أيزو أو اعتمادات غير موثقة. سيتم نشر الوثائق الرسمية هنا فور صدورها واعتمادها من الإدارة.',
  },
  careers: {
    hero: {
      eyebrow: 'الوظائف والتوظيف',
      title: 'ابنِ مستقبلك مع شمس الديار.',
      subtitle:
        'انضم إلى فريق مقاولات في الدوحة، قطر يقوم على الخبرة العملية والعمل الجماعي المنضبط وإتقان الحرفة.',
    },
    whyJoin: {
      title: 'لماذا تنضم إلى فريقنا',
      subtitle: 'بيئة عمل ميدانية تقدر المهارة الفنية والالتزام والعمل المنظم.',
      items: [
        {
          title: 'خبرة متعددة التخصصات',
          description:
            'العمل ضمن مشاريع تجمع الأعمال المدنية والإنشائية والعزل والكهروميكانيك والتشطيبات.',
        },
        {
          title: 'تواصل مباشر مع الإدارة',
          description:
            'العمل عن قرب مع قيادة ميدانية ومشرفين يقدرون جودة الإنجاز والانضباط.',
        },
        {
          title: 'السلامة والاحترام',
          description:
            'تنظيم واضح للمواقع، وتوفير متطلبات السلامة، وتعامل مهني عادل في جميع المشاريع.',
        },
      ],
    },
    environment: {
      title: 'بيئة العمل لدينا',
      description:
        'نحرص على وضوح المسؤوليات، وتنسيق الجداول اليومية، وتوفير بيئة داعمة تتيح للفنيين والمهندسين تقديم عمل نظيف ومتين.',
    },
    vacancies: {
      title: 'الوظائف المتاحة',
      emptyTitle: 'لا توجد شواغر حالياً',
      emptySubtitle: 'أرسل سيرتك الذاتية للفرص المستقبلية.',
      emptyDescription:
        'لا توجد وظائف شاغرة معلنة في الوقت الحالي. مع ذلك، نرحب باستلام السير الذاتية للمهندسين ومشرفي المواقع وفنيي الكهرباء والسباكة والتشطيبات للنظر فيها عند توفر فرص قادمة في الدوحة.',
      applyButton: 'التقديم لهذه الوظيفة',
      experienceLabel: 'الخبرة المطلوبة',
      responsibilitiesLabel: 'المسؤوليات الرئيسية',
      requirementsLabel: 'المتطلبات',
      employmentTypes: {
        full_time: 'دوام كامل',
        contract: 'عقد مؤقت',
        part_time: 'دوام جزئي',
      },
    },
    roleCategories: {
      title: 'الأقسام وفئات الوظائف',
      badge: 'فئات وظيفية استرشادية — خاضعة لاعتماد الإدارة',
      subtitle:
        'توضح الفئات التالية التخصصات الهندسية والفنية التي قد نستقطبها مع توسع المشاريع، ولا تمثل شواغر فورية ما لم تُدرج ضمن الوظائف المتاحة أعلاه.',
    },
    recruitmentProcess: {
      title: 'مراحل التوظيف',
      steps: [
        {
          step: '01',
          title: 'إرسال السيرة الذاتية',
          description: 'تعبئة نموذج التقديم الإلكتروني وإرفاق السيرة الذاتية أدناه.',
        },
        {
          step: '02',
          title: 'مراجعة الخبرات',
          description: 'مراجعة المهارات الفنية والخبرة العملية والتواجد في قطر.',
        },
        {
          step: '03',
          title: 'المقابلة الفنية',
          description: 'التواصل مع المرشحين المؤهلين لإجراء مقابلة هاتفية أو شخصية.',
        },
        {
          step: '04',
          title: 'الاعتماد والتوجيه الميداني',
          description: 'استكمال إجراءات الالتحاق وإحاطة السلامة المهنية.',
        },
      ],
    },
    form: {
      title: 'نموذج التقديم وإرسال السيرة الذاتية',
      subtitle:
        'املأ البيانات التالية للتقديم على الوظائف المعلنة أو لتسجيل سيرتك الذاتية للفرص المستقبلية.',
      privacyTitle: 'إشعار خصوصية التوظيف',
      privacyText:
        'تُجمع بيانات التقديم والسيرة الذاتية حصراً لغرض التقييم الوظيفي لدى شمس الديار للمقاولات. في وضع العرض التجريبي بالمتصفح حالياً، لا يتم حفظ ملف السيرة الذاتية أو البيانات الشخصية الحساسة على القرص ولا إرسالها خارجياً.',
      fields: {
        applicantName: 'الاسم الكامل',
        applicantNamePlaceholder: 'أدخل اسمك الكامل',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',
        phone: 'رقم الجوال',
        phonePlaceholder: '+974 XXXX XXXX',
        whatsapp: 'رقم الواتساب',
        whatsappPlaceholder: '+974 XXXX XXXX (اختياري)',
        vacancyTitle: 'الوظيفة المتقدم لها',
        vacancyTitlePlaceholder: 'مثال: مشرف موقع أو سيرة ذاتية عامة',
        department: 'القسم / الفئة الوظيفية المفضلة',
        departmentPlaceholder: 'اختر التخصص أو القسم',
        nationality: 'الجنسية',
        nationalityPlaceholder: 'اختياري',
        yearsExperience: 'سنوات الخبرة',
        currentLocation: 'مكان الإقامة الحالي',
        currentLocationPlaceholder: 'مثال: الدوحة، قطر',
        qualifications: 'المؤهلات والشهادات ذات الصلة',
        qualificationsPlaceholder: 'الشهادات الدراسية أو المهنية أو دورات السلامة',
        coverNote: 'رسالة إضافية / ملخص الخبرة',
        coverNotePlaceholder: 'اكتب نبذة مختصرة عن خبرتك الفنية وموعد جاهزيتك...',
        cvFile: 'إرفاق السيرة الذاتية (PDF, DOC, DOCX — بحد أقصى 5 ميجابايت)',
        consent:
          'أقر بصحة البيانات المقدمة وأوافق على مراجعة شمس الديار للمقاولات لملفي لأغراض التوظيف.',
      },
      cvDropzoneTitle: 'اسحب السيرة الذاتية وأفلتها هنا، أو انقر للاختيار',
      cvDropzoneHint: 'الصيغ المقبولة: PDF, DOC, DOCX بحد أقصى 5 ميجابايت',
      cvRemove: 'إزالة الملف',
      submitButton: 'إرسال الطلب',
      submittingButton: 'جارٍ إرسال الطلب...',
      successTitle: 'تم تسجيل الطلب (وضع العرض التجريبي)',
      successBody:
        'تم تسجيل طلبك محلياً في وضع العرض التجريبي بالمتصفح. لا يتم تخزين ملف السيرة الذاتية فعلياً ولا إرسال بريد إلكتروني خارجي في هذا الوضع.',
      submitAnother: 'تقديم طلب آخر',
      errorBanner: 'يرجى مراجعة الحقول الموضحة قبل الإرسال.',
    },
  },
  quotation: {
    hero: {
      eyebrow: 'طلب عرض سعر',
      title: 'أخبرنا عن مشروعك القادم.',
      subtitle:
        'شاركنا الخدمات المطلوبة وموقع المشروع والجدول المتوقع والملفات الداعمة ليتمكن فريقنا في الدوحة من إعداد عرض سعر عملي وواضح.',
    },
    form: {
      title: 'نموذج طلب عرض سعر',
      subtitle: 'أضف تفاصيل النطاق المتوفرة لديك ليقوم فريقنا بمراجعتها.',
      fields: {
        companyOrClient: 'اسم العميل / الشركة',
        companyOrClientPlaceholder: 'اسم الفرد أو الجهة',
        contactPerson: 'الشخص المسؤول للتواصل',
        contactPersonPlaceholder: 'الاسم الكامل للمسؤول',
        phone: 'رقم الجوال',
        phonePlaceholder: '+974 XXXX XXXX',
        whatsapp: 'رقم الواتساب',
        whatsappPlaceholder: '+974 XXXX XXXX (اختياري)',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'name@company.com',
        projectLocation: 'موقع المشروع',
        projectLocationPlaceholder: 'مثال: السد، الخليج الغربي، المنطقة الصناعية، الدوحة',
        industrySector: 'نوع العقار / القطاع',
        industrySectorPlaceholder: 'اختر القطاع (اختياري)',
        serviceIds: 'الخدمات المطلوبة',
        serviceHint: 'اختر خدمة واحدة أو أكثر حسب متطلبات مشروعك.',
        estimatedAreaSqm: 'المساحة أو الحجم التقريبي',
        estimatedAreaSqmPlaceholder: 'مثال: 250 متر مربع أو فيلا من طابقين (اختياري)',
        expectedStartDate: 'تاريخ البدء المتوقع',
        budgetRange: 'الميزانية التقديرية',
        budgetRangePlaceholder: 'اختر النطاق التقريبي (اختياري)',
        scopeDetails: 'وصف المشروع وتفاصيل النطاق',
        scopeDetailsPlaceholder:
          'صف الأعمال المطلوبة وحالة الموقع وأي ملاحظات حول المواد أو مواعيد الدخول...',
        attachments: 'المرفقات الداعمة (مخططات، صور، مستندات، فيديو)',
        consent:
          'أوافق على استخدام شمس الديار للمقاولات لهذه البيانات للتواصل معي بخصوص طلب التسعير.',
      },
      budgetOptions: [
        'أقل من 25,000 ر.ق',
        '25,000 – 100,000 ر.ق',
        '100,000 – 300,000 ر.ق',
        'أكثر من 300,000 ر.ق',
        'يُحدد بعد معاينة الموقع',
      ],
      attachmentDropzoneTitle: 'اسحب الملفات وأفلتها هنا، أو انقر للرفع',
      attachmentDropzoneHint:
        'مستندات (PDF/DOC/XLS)، مخططات (DWG/DXF/PDF)، صور (JPG/PNG/WEBP)، أو فيديو (MP4/MOV/WEBM) — بحد أقصى 10 ميجابايت للملف (حتى 10 ملفات).',
      attachmentCategories: {
        document: 'مستند',
        drawing: 'مخطط',
        photograph: 'صورة',
        video: 'فيديو',
      },
      removeFile: 'حذف',
      submitButton: 'إرسال طلب التسعير',
      submittingButton: 'جارٍ إرسال الطلب...',
      successTitle: 'تم حفظ طلب عرض السعر في الوضع التجريبي',
      successBody:
        'شكراً لتواصلك. تم حفظ طلبك محلياً في وضع العرض التجريبي لمعاينته في لوحة التحكم. لم يتم إرسال بريد إلكتروني فعلي — للتواصل الفوري يرجى الاتصال أو مراسلتنا عبر واتساب على ‎+974 7064 9127.',
      referenceLabel: 'الرقم المرجعي التجريبي',
      submitAnother: 'إرسال طلب آخر',
      errorBanner: 'يرجى مراجعة الحقول الموضحة قبل الإرسال.',
    },
    sidebar: {
      title: 'قنوات التواصل المباشر',
      subtitle: 'تفضل التحدث مباشرة أو إرسال المخططات عبر واتساب؟',
      callLabel: 'الهاتف المباشر',
      whatsappLabel: 'واتساب المشاريع',
      emailLabel: 'البريد الإلكتروني الرسمي',
      addressLabel: 'مكتب الدوحة',
      faqsTitle: 'الأسئلة الشائعة حول التسعير',
    },
  },
  contact: {
    hero: {
      eyebrow: 'تواصل مع شمس الديار',
      title: 'تواصل مع مكتبنا في الدوحة',
      subtitle:
        'اتصل بنا مباشرة عبر الهاتف أو واتساب أو البريد الإلكتروني، أو تفضل بزيارة مكتبنا في الدوحة، قطر.',
    },
    details: {
      title: 'بيانات التواصل الرسمية',
      subtitle: 'قنوات الاتصال المعتمدة لشركة شمس الديار للمقاولات.',
      addressLabel: 'عنوان المكتب',
      phoneLabel: 'رقم الهاتف',
      whatsappLabel: 'واتساب',
      emailLabel: 'البريد الإلكتروني',
      hoursLabel: 'ساعات العمل',
      hoursPending: 'سيتم تأكيد ساعات العمل من قبل الإدارة',
      socialLabel: 'حسابات التواصل الاجتماعي',
      socialPending: 'سيتم إضافة الروابط الرسمية فور اعتمادها من الإدارة',
      mapTitle: 'موقع مكتب الدوحة على الخريطة',
      openInMaps: 'فتح العنوان في خرائط جوجل',
    },
    form: {
      title: 'أرسل استفسارك',
      subtitle: 'هل لديك استفسار أو ترغب في ترتيب معاينة للموقع؟ اترك رسالتك هنا.',
      fields: {
        name: 'الاسم الكامل',
        namePlaceholder: 'أدخل اسمك الكامل',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',
        phone: 'رقم الهاتف / الواتساب',
        phonePlaceholder: '+974 XXXX XXXX (اختياري)',
        preferredChannel: 'وسيلة الرد المفضلة',
        subject: 'الموضوع',
        subjectPlaceholder: 'كيف يمكننا مساعدتك؟',
        message: 'الرسالة',
        messagePlaceholder: 'اكتب استفسارك أو تفاصيل الموقع...',
        consent:
          'أوافق على استخدام شمس الديار للمقاولات لهذه البيانات للرد على استفساري.',
      },
      channels: {
        phone: 'اتصال هاتفي',
        email: 'البريد الإلكتروني',
        whatsapp: 'واتساب',
      },
      submitButton: 'إرسال الرسالة',
      submittingButton: 'جارٍ الإرسال...',
      successTitle: 'تم حفظ الاستفسار في الوضع التجريبي',
      successBody:
        'تم تسجيل رسالتك محلياً في وضع العرض التجريبي بالمتصفح ويمكن استعراضها في لوحة التحكم. لم يتم إرسال بريد إلكتروني فعلي — للتواصل المباشر اتصل على ‎+974 7064 9127 أو راسل shamsaldiyar2026@gmail.com.',
      sendAnother: 'إرسال رسالة أخرى',
      errorBanner: 'يرجى مراجعة الحقول الموضحة قبل الإرسال.',
    },
  },
  legal: {
    pendingTitle: 'نموذج مؤسسي — بانتظار اعتماد الإدارة والشؤون القانونية',
    pendingDescription:
      'تم إعداد هذه الصفحة كنموذج مؤسسي منظم وهي خاضعة للمراجعة والاعتماد الرسمي من إدارة شمس الديار للمقاولات.',
    privacy: {
      eyebrow: 'الشؤون القانونية والخصوصية',
      title: 'سياسة الخصوصية',
      lastUpdated: 'نسخة نموذجية — بانتظار تاريخ النشر الرسمي',
      sections: [
        {
          heading: '1. البيانات التي نجمعها',
          body: 'عند إرسال طلب عرض سعر أو استفسار أو طلب توظيف، تجمع شمس الديار للمقاولات بيانات التواصل وتفاصيل المشروع أو المؤهلات التي تقدمها طواعية للتمكن من الرد على طلبك.',
        },
        {
          heading: '2. إشعار وضع العرض التجريبي',
          body: 'في بيئة العرض التجريبي الحالية للواجهة، تُحفظ الطلبات محلياً في متصفحك لأغراض المعاينة فقط، ولا يتم تخزين ملفات السيرة الذاتية أو البيانات الخاصة الحساسة على القرص أو إرسالها لخوادم خارجية.',
        },
        {
          heading: '3. الغرض من الاستخدام',
          body: 'تُستخدم البيانات المقدمة حصراً لإعداد عروض الأسعار، وتنسيق معاينات المواقع، والرد على استفسارات العملاء، وتقييم طلبات التوظيف.',
        },
        {
          heading: '4. التواصل بشأن الخصوصية',
          body: 'للاستفسارات المتعلقة بالخصوصية، يرجى التواصل مع شمس الديار للمقاولات عبر shamsaldiyar2026@gmail.com أو الرقم ‎+974 7064 9127.',
        },
      ],
    },
    terms: {
      eyebrow: 'الشؤون القانونية والحوكمة',
      title: 'شروط الاستخدام',
      lastUpdated: 'نسخة نموذجية — بانتظار تاريخ النشر الرسمي',
      sections: [
        {
          heading: '1. الغرض من الموقع',
          body: 'يوفر هذا الموقع معلومات مؤسسية عن شركة شمس الديار للمقاولات وخدماتها الأساسية في المقاولات والصيانة وقنوات التواصل في الدوحة، قطر.',
        },
        {
          heading: '2. عروض الأسعار ونطاقات العمل',
          body: 'يُعد إرسال نموذج طلب التسعير استفساراً مبدئياً فقط ولا يشكل عقداً ملزماً. تتطلب الأسعار النهائية والجداول الزمنية والمواصفات الفنية معاينة للموقع واتفاقاً خطياً.',
        },
        {
          heading: '3. دقة المحتوى المنشور',
          body: 'نماذج الخدمات الموسومة بانتظار اعتماد الإدارة ونبذات القطاعات هي لغرض العرض التوضيحي، وتُنشر المشاريع والتراخيص والشواغر الفعلية فقط بعد اعتماد الإدارة.',
        },
        {
          heading: '4. الملكية الفكرية',
          body: 'يظل اسم شمس الديار للمقاولات وشعارها ومحتواها المؤسسي ملكاً لشركة شمس الديار للمقاولات.',
        },
      ],
    },
  },
  validation: {
    nameMin: 'يرجى إدخال حرفين على الأقل.',
    contactPersonMin: 'يرجى إدخال اسم الشخص المسؤول (حرفين على الأقل).',
    invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
    invalidPhone: 'يرجى إدخال رقم هاتف صحيح (من 7 إلى 20 رقماً).',
    invalidWhatsapp: 'يرجى إدخال رقم واتساب صحيح.',
    locationRequired: 'يرجى إدخال موقع المشروع.',
    serviceRequired: 'يرجى اختيار خدمة واحدة على الأقل.',
    scopeMin: 'يرجى وصف نطاق المشروع (15 حرفاً على الأقل).',
    subjectMin: 'يرجى إدخال الموضوع (3 أحرف على الأقل).',
    messageMin: 'يرجى كتابة الرسالة (10 أحرف على الأقل).',
    vacancyRequired: 'يرجى تحديد الوظيفة المتقدم لها.',
    experienceInvalid: 'يرجى إدخال سنوات خبرة صحيحة (من 0 إلى 60).',
    consentRequired: 'يرجى تأكيد الموافقة قبل الإرسال.',
    cvInvalidType: 'صيغة السيرة الذاتية غير مدعومة. يرجى رفع ملف PDF أو DOC أو DOCX.',
    cvTooLarge: 'حجم ملف السيرة الذاتية يتجاوز الحد الأقصى (5 ميجابايت).',
    attachmentInvalidType:
      'صيغة الملف غير مدعومة. الصيغ المسموحة: PDF, DOC/DOCX, XLS/XLSX, DWG/DXF, JPG/PNG/WEBP, MP4/MOV/WEBM.',
    attachmentTooLarge: 'أحد الملفات المرفقة يتجاوز الحد الأقصى (10 ميجابايت لكل ملف).',
    attachmentMaxCount: 'يمكنك إرفاق 10 ملفات كحد أقصى لكل طلب تسعير.',
  },
};

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: EN_DICTIONARY,
  ar: AR_DICTIONARY,
};
