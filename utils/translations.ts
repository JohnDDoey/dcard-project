export type Language = 'en' | 'es' | 'fr';

export interface Translations {
  // Header
  header: {
    logo: string;
    navigation: {
      home: string;
      retail: string;
      business: string;
      resources: string;
    };
  };
  
  // Hero Section
  hero: {
    welcome: string;
    slogan: string;
    subtitle1: string;
    subtitle2: string;
    joinJourney: string;
    learnMore: string;
    showWelcomeSection: string;
  };
  
  // Registration Form
  form: {
    title: string;
    email: string;
    emailPlaceholder: string;
    region: string;
    selectRegion: string;
    ageRange: string;
    selectAge: string;
    comment: string;
    commentPlaceholder: string;
    submit: string;
    registerAnother: string;
    successMessage: string;
    thankYou: string;
    followUs: string;
    stayTuned: string;
  };
  
  // Regions
  regions: {
    centralAfrica: string;
    westAfrica: string;
    eastAfrica: string;
    australasia: string;
    maghreb: string;
    southAmerica: string;
    northAmerica: string;
    europe: string;
    eastAsia: string;
    southAsia: string;
  };
  
  // Age Ranges
  ageRanges: {
    '18-25': string;
    '26-35': string;
    '36-45': string;
    '46-55': string;
    '56+': string;
  };
  
  // Learn More Modal
  modal: {
    whyDcard: string;
    whyDcardText: string;
    ourSolution: string;
    ourSolutionText: string;
    ourJourney: string;
    ourJourneyText: string;
    communityTrust: string;
    communityTrustText: string;
    joinJourneyButton: string;
    close: string;
  };
  
  // Counter & Profile
  counter: {
    communityMembers: string;
    founder: string;
    founderTitle: string;
    contactFounder: string;
    online: string;
  };
  
  // Stepper
  stepper: {
    projectRoadmap: string;
    businessModel: string;
    businessModelDesc: string;
    businessPlan: string;
    businessPlanDesc: string;
    presentationMockup: string;
    presentationMockupDesc: string;
    validationFeedback: string;
    validationFeedbackDesc: string;
  };
  
  // Footer
  footer: {
    copyright: string;
  };

  // Features Section
  features: {
    mainTitle: string;
    mainDescription: string;
    objectivesTitle: string;
    objectivesDescription: string;
    objectivesItems: string[];
    missionTitle: string;
    missionDescription: string;
    missionItems: string[];
    whyDcardTitle: string;
    whyDcardIntro: string;
    whyDcardODD: string[];
    whyDcardConclusion: string;
    simplicityTitle: string;
    simplicityText: string;
    trustTitle: string;
    trustText: string;
    proximityTitle: string;
    proximityText: string;
    impactTitle: string;
    impactText: string;
  };

  // Business Page
  business: {
    heroTitle: string;
    heroSubtitle: string;
    heroDescription: string;
    whyChooseTitle: string;
    benefit1Title: string;
    benefit1Text: string;
    benefit2Title: string;
    benefit2Text: string;
    benefit3Title: string;
    benefit3Text: string;
    benefit4Title: string;
    benefit4Text: string;
    benefit5Title: string;
    benefit5Text: string;
    twoWaysTitle: string;
    apiSection: {
      title: string;
      subtitle: string;
      description: string;
      useCasesTitle: string;
      useCase1: string;
      useCase2: string;
      useCase3: string;
      advantagesTitle: string;
      advantage1: string;
      advantage2: string;
      advantage3: string;
    };
    partnerSpaceSection: {
      title: string;
      subtitle: string;
      description: string;
      advantagesTitle: string;
      advantage1: string;
      advantage2: string;
      advantage3: string;
    };
    commitmentsTitle: string;
    commitment1: string;
    commitment2: string;
    commitment3: string;
    commitment4: string;
    summaryTitle: string;
    summaryText: string;
  };

  // Retail Page
    retail: {
      heroTitle: string;
      heroSubtitle: string;
      heroDescription: string;
      benefitsTitle: string;
      benefitsDescription: string;
      benefit1Title: string;
      benefit1Text: string;
      benefit2Title: string;
      benefit2Text: string;
      benefit3Title: string;
      benefit3Text: string;
      benefit4Title: string;
      benefit4Text: string;
      finalMessage: string;
      howItWorksTitle: string;
      howItWorksSubtitle: string;
      workflowDigitalTitle: string;
      workflowPhysicalTitle: string;
      step1Signup: string;
      step1SignupDesc: string;
      step2Verify: string;
      step2VerifyDesc: string;
      step3Create: string;
      step3CreateDesc: string;
      step4Receive: string;
      step4ReceiveDesc: string;
      step5Use: string;
      step5UseDesc: string;
      step1Get: string;
      step1GetDesc: string;
      step2Activate: string;
      step2ActivateDesc: string;
      step3Give: string;
      step3GiveDesc: string;
      step4UsePhysical: string;
      step4UsePhysicalDesc: string;
      digitalWorkflowMessage: string;
      physicalWorkflowMessage: string;
      phoneMockup: {
        amount: string;
        scannerQR: string;
        cards: string;
        accounts: string;
        visa: string;
        mastercard: string;
        dcard: string;
        usd: string;
        eur: string;
        xof: string;
      };
      appStore: {
        downloadOn: string;
        availableOn: string;
        availableSoon: {
          title: string;
          message: string;
          gotIt: string;
        };
      };
    };

  // Resources Page
  resourcesPage: {
    heroTitle: string;
    heroSubtitle: string;
    officialDocsTitle: string;
    officialDocsSubtitle: string;
    doc1: string;
    doc2: string;
    doc3: string;
    doc4: string;
    userResourcesTitle: string;
    userResourcesSubtitle: string;
    userDoc1: string;
    userDoc2: string;
    userDoc3: string;
    businessResourcesTitle: string;
    businessResourcesSubtitle: string;
    businessDoc1: string;
    businessDoc2: string;
    businessDoc3: string;
    communityTitle: string;
    communitySubtitle: string;
    community1: string;
    community2: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    header: {
      logo: 'DCARD',
      navigation: {
        home: 'Home',
        retail: 'Retail',
        business: 'Business',
        resources: 'Resources',
      },
    },
    hero: {
      welcome: 'Welcome to',
      slogan: 'The Fifth Continent',
      subtitle1: 'No hidden fees, no hassle.',
      subtitle2: 'Just your loved ones getting what they need',
      joinJourney: 'Join the Journey',
      learnMore: 'Learn More',
      showWelcomeSection: 'Show Welcome Section',
    },
    form: {
      title: 'Join Our Journey',
      email: 'Email',
      emailPlaceholder: 'Enter your email',
      region: 'Region',
      selectRegion: 'Select your region',
      ageRange: 'Age Range',
      selectAge: 'Select your age range',
      comment: 'Comments & Feedback',
      commentPlaceholder: 'Share your thoughts, ideas, or feedback...',
      submit: 'Join the Journey',
      registerAnother: 'Register Another',
      successMessage: 'Welcome to the project!',
      thankYou: 'Thanks for the support.',
      followUs: 'Follow us and stay tuned for the journey',
      stayTuned: 'Stay tuned for updates!',
    },
    regions: {
      centralAfrica: 'Central Africa',
      westAfrica: 'West Africa',
      eastAfrica: 'East Africa',
      australasia: 'Australasia',
      maghreb: 'Maghreb',
      southAmerica: 'South America',
      northAmerica: 'North America',
      europe: 'Europe',
      eastAsia: 'East Asia',
      southAsia: 'South Asia',
    },
    ageRanges: {
      '18-25': '18-25 years',
      '26-35': '26-35 years',
      '36-45': '36-45 years',
      '46-55': '46-55 years',
      '56+': '56+ years',
    },
    modal: {
      whyDcard: 'Why DCARD?',
      whyDcardText: 'Sending money to loved ones is often expensive and unfair. Hidden fees and delays mean families don\'t receive what they deserve. DCARD was created to fix this.',
      ourSolution: 'Our Solution',
      ourSolutionText: 'No hidden fees — what you send is what they get. Simple and secure — made for trust. Community-first — we grow together, transparently.',
      ourJourney: 'Our Journey',
      ourJourneyText: 'We\'re building step by step: from wireframes, to prototype, to beta testing, to launch. And we want you to be part of it.',
      communityTrust: 'Community & Trust',
      communityTrustText: 'people have joined our journey. Your support helps us shape the future of fair remittances.',
      joinJourneyButton: 'Join the Journey',
      close: 'Close',
    },
    counter: {
      communityMembers: 'Community Members',
      founder: 'John Doey',
      founderTitle: 'Founder & CEO',
      contactFounder: 'Contact Founder',
      online: 'Online',
    },
    stepper: {
      projectRoadmap: 'Project Roadmap',
      businessModel: 'Business Model',
      businessModelDesc: 'Definition of value proposition, target users, costs & resources',
      businessPlan: 'Business Plan',
      businessPlanDesc: 'Structuring strategy, financial projections, and roadmap',
      presentationMockup: 'Presentation Mockup',
      presentationMockupDesc: 'Designing a visual demo to communicate the concept clearly',
      validationFeedback: 'Validation Feedback',
      validationFeedbackDesc: 'Collecting early interest, signups, and first community insights',
    },
    footer: {
      copyright: 'DCard project, All rights reserved',
    },
    features: {
      mainTitle: 'Reconnecting diasporas to their roots, with confidence.',
      mainDescription: 'DCARD enables diasporas to support their loved ones and local businesses in a simple, safe and transparent way. Thanks to advanced traceability technology, every transfer is clear, fast and with no hidden fees. Thus, the value sent directly reaches its goal, strengthening the bond of trust between those who leave and those who stay.',
      objectivesTitle: 'DCARD Objectives',
      objectivesDescription: 'DCARD aims to build a fair, modern and accessible transfer solution for diasporas.',
      objectivesItems: [
        'Offer direct transfers in local currencies',
        'Reduce sending costs for the diaspora',
        'Support economic autonomy without isolation',
        'Ensure full compliance with local regulations'
      ],
      missionTitle: 'DCARD Mission',
      missionDescription: 'Create innovative, secure and inclusive transfer solutions to strengthen exchanges between diasporas and local actors.',
      missionItems: [
        'Facilitate collaboration between businesses, associations and communities',
        'Support local partners in receiving and managing the values sent',
        'Stimulate local economic initiatives through a simple, traceable and transparent model'
      ],
      whyDcardTitle: 'Why DCARD?',
      whyDcardIntro: 'DCARD is a trust infrastructure designed to sustainably connect diasporas to their countries of origin. Designed according to principles of ethics, transparency and positive impact, the project aligns with several United Nations Sustainable Development Goals (SDGs):',
      whyDcardODD: [
        'Support local growth and job creation (SDG 8)',
        'Encourage innovation and local infrastructure (SDG 9)',
        'Reduce inequalities and strengthen community ties (SDG 10)'
      ],
      whyDcardConclusion: 'Our technology makes possible an alternative, clear and compliant transfer model, where each sending becomes a concrete gesture for local development.',
      simplicityTitle: 'Simplicity',
      simplicityText: 'Sending value has never been easier. A few clicks are enough to support a loved one or a local partner, without complications or unnecessary intermediaries.',
      trustTitle: 'Trust',
      trustText: 'Every transfer is clear, traceable and secure. You always know where your sending goes and who benefits from it.',
      proximityTitle: 'Proximity',
      proximityText: 'DCARD relies on local businesses and trusted partners to ensure real impact on the ground.',
      impactTitle: 'Local Impact',
      impactText: 'Each transfer becomes a lever to strengthen the local economy: purchase of goods, services, projects or support for entrepreneurship.'
    },
    business: {
      heroTitle: 'DCARD Business',
      heroSubtitle: 'Connecting diaspora and local businesses',
      heroDescription: 'A simple and transparent solution for businesses working with the diaspora. DCARD facilitates transfers between diasporas and their partners on the continent. Thanks to reliable traceability technology, businesses can receive, track and value transfers without technical complexity, while maintaining control over customer relationships.',
      whyChooseTitle: 'Why choose DCARD Business?',
      benefit1Title: 'New markets',
      benefit1Text: 'Access a global clientele from diasporas and expand your business beyond borders.',
      benefit2Title: 'Simple integration',
      benefit2Text: 'Use our API or DCARD dashboard to accept transfers directly — without complex banking infrastructure or gateway.',
      benefit3Title: 'Trust and transparency',
      benefit3Text: 'Every transfer is clear, traceable and compliant with local regulations. You and your clients know exactly where the value goes.',
      benefit4Title: 'Total autonomy',
      benefit4Text: 'You keep the customer relationship: DCARD feeds your flows, without ever interfering with your data or operations.',
      benefit5Title: 'Dedicated support',
      benefit5Text: 'Benefit from a DCARD manager and continuous support for integration, transfer management and reporting.',
      twoWaysTitle: 'Two ways to work with DCARD',
      apiSection: {
        title: 'DCARD API — for integrated businesses',
        subtitle: 'Easily integrate our API or widget into your website or application.',
        description: 'Allow your diaspora clients to send transfers directly from your interface, while benefiting from DCARD traceability and compliance.',
        useCasesTitle: 'Use cases:',
        useCase1: 'Real estate or service concierges',
        useCase2: 'Local purchase platforms for the diaspora',
        useCase3: 'Project support companies (land, construction, etc.)',
        advantagesTitle: 'Your advantages:',
        advantage1: 'Fast and customizable integration',
        advantage2: '"Powered by DCARD" without losing your brand',
        advantage3: 'Customer data protected and anonymized on DCARD side'
      },
      partnerSpaceSection: {
        title: 'Partner Space — for local businesses',
        subtitle: 'Use the DCARD space to receive, validate and track transfer coupons without technical integration.',
        description: 'Ideal for SMEs, artisans, associations and local service providers.',
        advantagesTitle: 'Your advantages:',
        advantage1: 'Simple and intuitive dashboard',
        advantage2: 'Automatic transfer notifications',
        advantage3: 'Real-time transaction history and tracking'
      },
      commitmentsTitle: 'DCARD Commitments',
      commitment1: 'Secure and compliant transfers — every operation relies on licensed partners to guarantee the legality and reliability of the flow.',
      commitment2: 'No hidden fees — clear pricing adapted to your actual volume.',
      commitment3: 'Local compliance — respect for the regulatory framework in each country.',
      commitment4: 'Traceability and security — encryption protocol and regular audits.',
      summaryTitle: 'In summary',
      summaryText: 'DCARD Business is the gateway of trust between diasporas and local businesses. A simple, clear and human solution — designed for shared growth and transparency of exchanges.'
    },
    retail: {
      heroTitle: 'DCARD for Retail',
      heroSubtitle: 'DCARD for individuals and businesses',
      heroDescription: 'Connecting diasporas and local businesses, simply. DCARD facilitates value transfers between diasporas and their loved ones or partners on the continent. A simple, clear solution with no hidden fees to support the businesses, services or projects that really matter.',
      benefitsTitle: 'Benefits for merchants & local actors',
      benefitsDescription: 'DCARD creates real opportunities for local businesses, by facilitating access to a global customer base from the diasporas.',
      benefit1Title: 'New customers, new opportunities',
      benefit1Text: 'Access the economic power of diasporas: they can directly support your products or services from abroad.',
      benefit2Title: 'Fast and simple reception',
      benefit2Text: 'Transfers are validated in a few moments, with immediate notification. No technical complications, everything is automated.',
      benefit3Title: 'Transparency and traceability',
      benefit3Text: 'Each transfer is clear and verifiable, with no hidden fees or obscure steps. Merchants and customers know exactly what is being sent and received.',
      benefit4Title: 'Positive local impact',
      benefit4Text: 'Each transaction directly supports the real economy: shops, SMEs, artisans, local services.',
      finalMessage: 'DCARD is more than a transfer — it\'s a link between diasporas and local economies.',
      howItWorksTitle: 'How it works',
      howItWorksSubtitle: 'Two options according to your needs: online or physical',
      workflowDigitalTitle: 'Digital Workflow (online)',
      workflowPhysicalTitle: 'Physical Workflow (in-store)',
      step1Signup: 'Sign up',
      step1SignupDesc: 'Create your DCARD account',
      step2Verify: 'Verify',
      step2VerifyDesc: 'Confirm your identity if necessary',
      step3Create: 'Create a coupon',
      step3CreateDesc: 'Choose the amount, generate the code/QR',
      step4Receive: 'Receive the coupon',
      step4ReceiveDesc: 'Share it with the recipient',
      step5Use: 'Use the coupon',
      step5UseDesc: 'Cashback or transfer to local account',
      step1Get: 'Get a coupon',
      step1GetDesc: 'At a local partner (store, kiosk, DCARD agency)',
      step2Activate: 'Activate the coupon',
      step2ActivateDesc: 'The seller activates with a unique code or QR',
      step3Give: 'Give the coupon',
      step3GiveDesc: 'Physical coupon or photo of the QR code',
      step4UsePhysical: 'Use the coupon',
      step4UsePhysicalDesc: 'Immediate cashback or credit to local account',
      digitalWorkflowMessage: '✨ For digital transfers, simple and secure',
      physicalWorkflowMessage: '🏪 For direct access with local partners',
      phoneMockup: {
        amount: '10,000 P',
        scannerQR: 'Scan QR',
        cards: 'Cards',
        accounts: 'Accounts',
        visa: 'Visa',
        mastercard: 'Mastercard',
        dcard: 'DCARD',
        usd: 'USD',
        eur: 'EUR',
        xof: 'XOF'
      },
      appStore: {
        downloadOn: 'Download on',
        availableOn: 'Available on',
        availableSoon: {
          title: 'Available Soon!',
          message: 'The DCARD mobile app is currently in development. We\'ll notify you when it\'s ready for download!',
          gotIt: 'Got it!'
        }
      }
    },
    resourcesPage: {
      heroTitle: 'DCARD Knowledge Hub',
      heroSubtitle: 'A dedicated space to understand, use and develop DCARD solutions. Guides, reference documents, partner resources and insights on the impact of our diaspora ecosystem.',
      officialDocsTitle: '📘 Official DCARD Documents',
      officialDocsSubtitle: 'Discover DCARD\'s vision and commitments for fairer and more accessible value transfer.',
      doc1: 'DCARD Vision & Development — strategic roadmap and long-term objectives.',
      doc2: 'Strategic Partnerships — collaborations and alliances with diaspora actors.',
      doc3: 'Social & Economic Impact — how DCARD supports local communities and shared value creation.',
      doc4: 'Market Watch & Insights — analysis and trends on diaspora usage and needs.',
      userResourcesTitle: '👥 User Resources (C2B)',
      userResourcesSubtitle: 'Everything you need to use DCARD daily, online or in physical version.',
      userDoc1: 'User Guide — how to create an account, buy and use a coupon.',
      userDoc2: 'User FAQ — all answers to the most frequently asked questions.',
      userDoc3: 'Assistance & Support — step-by-step help for your requests.',
      businessResourcesTitle: '💼 Business Resources (B2B)',
      businessResourcesSubtitle: 'For businesses, concierge services and service partners working with the diaspora.',
      businessDoc1: 'Business Guide — integrating DCARD solutions into your services.',
      businessDoc2: 'Integration Resources — documentation and best practices for connecting our tools.',
      businessDoc3: 'Partner Support — support, training and technical support.',
      communityTitle: '🌍 DCARD Community',
      communitySubtitle: 'Join a network of actors committed to more equitable and transparent transfer.',
      community1: '💬 Community Forum (coming soon) — share your feedback, ideas and experiences.',
      community2: '📰 News & Blog — stay informed about diaspora initiatives and projects.',
    },
  },
  es: {
    header: {
      logo: 'DCARD',
      navigation: {
        home: 'Inicio',
        retail: 'Retail',
        business: 'Negocios',
        resources: 'Recursos',
      },
    },
    hero: {
      welcome: 'Bienvenido a',
      slogan: 'El Quinto Continente',
      subtitle1: 'Sin tarifas ocultas, sin complicaciones.',
      subtitle2: 'Solo tus seres queridos recibiendo lo que necesitan',
      joinJourney: 'Únete al Viaje',
      learnMore: 'Saber Más',
      showWelcomeSection: 'Mostrar Sección de Bienvenida',
    },
    form: {
      title: 'Únete a Nuestro Viaje',
      email: 'Correo Electrónico',
      emailPlaceholder: 'Ingresa tu correo electrónico',
      region: 'Región',
      selectRegion: 'Selecciona tu región',
      ageRange: 'Rango de Edad',
      selectAge: 'Selecciona tu rango de edad',
      comment: 'Comentarios y Sugerencias',
      commentPlaceholder: 'Comparte tus pensamientos, ideas o comentarios...',
      submit: 'Únete al Viaje',
      registerAnother: 'Registrar Otro',
      successMessage: '¡Bienvenido al proyecto!',
      thankYou: 'Gracias por el apoyo.',
      followUs: 'Síguenos y mantente al tanto del viaje',
      stayTuned: '¡Mantente al tanto de las actualizaciones!',
    },
    regions: {
      centralAfrica: 'África Central',
      westAfrica: 'África Occidental',
      eastAfrica: 'África Oriental',
      australasia: 'Australasia',
      maghreb: 'Magreb',
      southAmerica: 'América del Sur',
      northAmerica: 'América del Norte',
      europe: 'Europa',
      eastAsia: 'Asia Oriental',
      southAsia: 'Asia Meridional',
    },
    ageRanges: {
      '18-25': '18-25 años',
      '26-35': '26-35 años',
      '36-45': '36-45 años',
      '46-55': '46-55 años',
      '56+': '56+ años',
    },
    modal: {
      whyDcard: '¿Por qué DCARD?',
      whyDcardText: 'Enviar dinero a los seres queridos suele ser caro e injusto. Las tarifas ocultas y los retrasos significan que las familias no reciben lo que merecen. DCARD fue creado para solucionar esto.',
      ourSolution: 'Nuestra Solución',
      ourSolutionText: 'Sin tarifas ocultas: lo que envías es lo que reciben. Simple y seguro: hecho para la confianza. Comunidad primero: crecemos juntos, de manera transparente.',
      ourJourney: 'Nuestro Viaje',
      ourJourneyText: 'Estamos construyendo paso a paso: desde wireframes, hasta prototipo, hasta pruebas beta, hasta el lanzamiento. Y queremos que seas parte de ello.',
      communityTrust: 'Comunidad y Confianza',
      communityTrustText: 'personas se han unido a nuestro viaje. Tu apoyo nos ayuda a dar forma al futuro de las remesas justas.',
      joinJourneyButton: 'Únete al Viaje',
      close: 'Cerrar',
    },
    counter: {
      communityMembers: 'Miembros de la Comunidad',
      founder: 'John Doey',
      founderTitle: 'Fundador y CEO',
      contactFounder: 'Contactar Fundador',
      online: 'En línea',
    },
    stepper: {
      projectRoadmap: 'Hoja de Ruta del Proyecto',
      businessModel: 'Modelo de Negocio',
      businessModelDesc: 'Definición de propuesta de valor, usuarios objetivo, costos y recursos',
      businessPlan: 'Plan de Negocio',
      businessPlanDesc: 'Estructuración de estrategia, proyecciones financieras y hoja de ruta',
      presentationMockup: 'Maqueta de Presentación',
      presentationMockupDesc: 'Diseñar una demostración visual para comunicar el concepto claramente',
      validationFeedback: 'Retroalimentación de Validación',
      validationFeedbackDesc: 'Recopilar interés temprano, registros y primeras perspectivas de la comunidad',
    },
    footer: {
      copyright: 'Proyecto DCard, Todos los derechos reservados',
    },
    features: {
      mainTitle: 'Reconectar las diásporas a sus raíces, con confianza.',
      mainDescription: 'DCARD permite a las diásporas apoyar a sus seres queridos y empresas locales de manera simple, segura y transparente. Gracias a una tecnología de trazabilidad avanzada, cada transferencia es clara, rápida y sin tarifas ocultas. Así, el valor enviado alcanza directamente su objetivo, fortaleciendo el vínculo de confianza entre quienes se van y quienes se quedan.',
      objectivesTitle: 'Objetivos DCARD',
      objectivesDescription: 'DCARD tiene la ambición de construir una solución de transferencia equitativa, moderna y accesible para las diásporas.',
      objectivesItems: [
        'Ofrecer transferencias directas en monedas locales',
        'Reducir los costos de envío para la diáspora',
        'Apoyar la autonomía económica sin aislamiento',
        'Garantizar el cumplimiento total de las regulaciones locales'
      ],
      missionTitle: 'Misión DCARD',
      missionDescription: 'Crear soluciones de transferencia innovadoras, seguras e inclusivas para fortalecer los intercambios entre las diásporas y los actores locales.',
      missionItems: [
        'Facilitar la colaboración entre empresas, asociaciones y comunidades',
        'Acompañar a los socios locales en la recepción y gestión de los valores enviados',
        'Estimular las iniciativas económicas locales mediante un modelo simple, trazable y transparente'
      ],
      whyDcardTitle: '¿Por qué DCARD?',
      whyDcardIntro: 'DCARD es una infraestructura de confianza pensada para conectar de manera duradera las diásporas a sus países de origen. Diseñado según principios de ética, transparencia e impacto positivo, el proyecto se alinea con varios Objetivos de Desarrollo Sostenible (ODS) de las Naciones Unidas:',
      whyDcardODD: [
        'Apoyar el crecimiento local y la creación de empleo (ODS 8)',
        'Fomentar la innovación y las infraestructuras locales (ODS 9)',
        'Reducir las desigualdades y fortalecer los vínculos comunitarios (ODS 10)'
      ],
      whyDcardConclusion: 'Nuestra tecnología hace posible un modelo de transferencia alternativo, claro y conforme a las normas locales, donde cada envío se convierte en un gesto concreto para el desarrollo local.',
      simplicityTitle: 'Simplicidad',
      simplicityText: 'Enviar valor nunca ha sido tan fácil. Unos pocos clics son suficientes para apoyar a un ser querido o un socio local, sin complicaciones ni intermediarios innecesarios.',
      trustTitle: 'Confianza',
      trustText: 'Cada transferencia es clara, trazable y segura. Siempre sabes a dónde va tu envío y quién se beneficia.',
      proximityTitle: 'Proximidad',
      proximityText: 'DCARD se apoya en empresas locales y socios de confianza para garantizar un impacto real sobre el terreno.',
      impactTitle: 'Impacto local',
      impactText: 'Cada transferencia se convierte en una palanca para fortalecer la economía local: compra de bienes, servicios, proyectos o apoyo al emprendimiento.'
    },
    business: {
      heroTitle: 'DCARD Business',
      heroSubtitle: 'Conectar la diáspora y las empresas locales',
      heroDescription: 'Una solución simple y transparente para las empresas que trabajan con la diáspora. DCARD facilita las transferencias entre las diásporas y sus socios en el continente. Gracias a una tecnología de trazabilidad confiable, las empresas pueden recibir, rastrear y valorar las transferencias sin complejidad técnica, manteniendo el control sobre las relaciones con los clientes.',
      whyChooseTitle: '¿Por qué elegir DCARD Business?',
      benefit1Title: 'Nuevos mercados',
      benefit1Text: 'Acceda a una clientela mundial de las diásporas y expanda su negocio más allá de las fronteras.',
      benefit2Title: 'Integración simple',
      benefit2Text: 'Use nuestra API o panel de DCARD para aceptar transferencias directamente — sin infraestructura bancaria compleja o pasarela.',
      benefit3Title: 'Confianza y transparencia',
      benefit3Text: 'Cada transferencia es clara, rastreable y conforme a las regulaciones locales. Usted y sus clientes saben exactamente dónde va el valor.',
      benefit4Title: 'Autonomía total',
      benefit4Text: 'Mantiene la relación con el cliente: DCARD alimenta sus flujos, sin interferir nunca en sus datos u operaciones.',
      benefit5Title: 'Apoyo dedicado',
      benefit5Text: 'Benefíciese de un gerente DCARD y soporte continuo para la integración, gestión de transferencias e informes.',
      twoWaysTitle: 'Dos formas de trabajar con DCARD',
      apiSection: {
        title: 'API DCARD — para empresas integradas',
        subtitle: 'Integre fácilmente nuestra API o widget en su sitio web o aplicación.',
        description: 'Permita que sus clientes de la diáspora envíen transferencias directamente desde su interfaz, beneficiándose de la trazabilidad y conformidad de DCARD.',
        useCasesTitle: 'Casos de uso:',
        useCase1: 'Conserjerías inmobiliarias o de servicios',
        useCase2: 'Plataformas de compra local para la diáspora',
        useCase3: 'Empresas de apoyo a proyectos (terreno, construcción, etc.)',
        advantagesTitle: 'Sus ventajas:',
        advantage1: 'Integración rápida y personalizable',
        advantage2: '"Powered by DCARD" sin perder su marca',
        advantage3: 'Datos del cliente protegidos y anonimizados en el lado DCARD'
      },
      partnerSpaceSection: {
        title: 'Espacio Socio — para empresas locales',
        subtitle: 'Use el espacio DCARD para recibir, validar y rastrear cupones de transferencia sin integración técnica.',
        description: 'Ideal para PYMEs, artesanos, asociaciones y proveedores de servicios locales.',
        advantagesTitle: 'Sus ventajas:',
        advantage1: 'Panel simple e intuitivo',
        advantage2: 'Notificaciones automáticas de transferencia',
        advantage3: 'Historial y seguimiento de transacciones en tiempo real'
      },
      commitmentsTitle: 'Compromisos DCARD',
      commitment1: 'Transferencias seguras y conformes — cada operación se basa en socios licenciados para garantizar la legalidad y confiabilidad del flujo.',
      commitment2: 'Sin tarifas ocultas — precios claros adaptados a su volumen real.',
      commitment3: 'Conformidad local — respeto del marco regulatorio en cada país.',
      commitment4: 'Trazabilidad y seguridad — protocolo de cifrado y auditorías regulares.',
      summaryTitle: 'En resumen',
      summaryText: 'DCARD Business es la pasarela de confianza entre las diásporas y las empresas locales. Una solución simple, clara y humana — diseñada para el crecimiento compartido y la transparencia de los intercambios.'
    },
    retail: {
      heroTitle: 'DCARD para el Retail',
      heroSubtitle: 'DCARD para particulares y comercios',
      heroDescription: 'Conectar las diásporas y las empresas locales, simplemente. DCARD facilita las transferencias de valor entre las diásporas y sus seres queridos o socios en el continente. Una solución simple, clara y sin tarifas ocultas para apoyar los comercios, servicios o proyectos que realmente importan.',
      benefitsTitle: 'Beneficios para comerciantes y actores locales',
      benefitsDescription: 'DCARD crea oportunidades reales para las empresas locales, facilitando el acceso a una base de clientes mundial procedente de las diásporas.',
      benefit1Title: 'Nuevos clientes, nuevas oportunidades',
      benefit1Text: 'Acceda al poder económico de las diásporas: pueden apoyar directamente sus productos o servicios desde el extranjero.',
      benefit2Title: 'Recepción rápida y simple',
      benefit2Text: 'Las transferencias se validan en unos instantes, con notificación inmediata. Sin complicaciones técnicas, todo está automatizado.',
      benefit3Title: 'Transparencia y trazabilidad',
      benefit3Text: 'Cada transferencia es clara y verificable, sin tarifas ocultas ni pasos oscuros. Comerciantes y clientes saben exactamente lo que se envía y recibe.',
      benefit4Title: 'Impacto positivo local',
      benefit4Text: 'Cada transacción apoya directamente la economía real: comercios, PYMES, artesanos, servicios de proximidad.',
      finalMessage: 'DCARD es más que una transferencia — es un vínculo entre las diásporas y las economías locales.',
      howItWorksTitle: 'Cómo funciona',
      howItWorksSubtitle: 'Dos opciones según sus necesidades: en línea o físico',
      workflowDigitalTitle: 'Flujo Digital (en línea)',
      workflowPhysicalTitle: 'Flujo Físico (en tienda)',
      step1Signup: 'Registrarse',
      step1SignupDesc: 'Cree su cuenta DCARD',
      step2Verify: 'Verificar',
      step2VerifyDesc: 'Confirme su identidad si es necesario',
      step3Create: 'Crear un cupón',
      step3CreateDesc: 'Elija el monto, genere el código/QR',
      step4Receive: 'Recibir el cupón',
      step4ReceiveDesc: 'Compártelo con el destinatario',
      step5Use: 'Usar el cupón',
      step5UseDesc: 'Reembolso o transferencia a cuenta local',
      step1Get: 'Obtener un cupón',
      step1GetDesc: 'En un socio local (tienda, quiosco, agencia DCARD)',
      step2Activate: 'Activar el cupón',
      step2ActivateDesc: 'El vendedor activa con un código o QR único',
      step3Give: 'Entregar el cupón',
      step3GiveDesc: 'Cupón físico o foto del código QR',
      step4UsePhysical: 'Usar el cupón',
      step4UsePhysicalDesc: 'Reembolso inmediato o crédito a cuenta local',
      digitalWorkflowMessage: '✨ Para transferencias digitales, simples y seguras',
      physicalWorkflowMessage: '🏪 Para acceso directo con socios locales',
      phoneMockup: {
        amount: '10,000 P',
        scannerQR: 'Escanear QR',
        cards: 'Tarjetas',
        accounts: 'Cuentas',
        visa: 'Visa',
        mastercard: 'Mastercard',
        dcard: 'DCARD',
        usd: 'USD',
        eur: 'EUR',
        xof: 'XOF'
      },
      appStore: {
        downloadOn: 'Descargar en',
        availableOn: 'Disponible en',
        availableSoon: {
          title: '¡Próximamente Disponible!',
          message: 'La aplicación móvil DCARD está actualmente en desarrollo. ¡Te notificaremos cuando esté lista para descargar!',
          gotIt: '¡Entendido!'
        }
      }
    },
    resourcesPage: {
      heroTitle: 'DCARD Knowledge Hub',
      heroSubtitle: 'Un espacio dedicado para comprender, usar y desarrollar soluciones DCARD. Guías, documentos de referencia, recursos para socios e información sobre el impacto de nuestro ecosistema de la diáspora.',
      officialDocsTitle: '📘 Documentos Oficiales DCARD',
      officialDocsSubtitle: 'Descubre la visión y los compromisos de DCARD para una transferencia de valor más justa y accesible.',
      doc1: 'Visión y Desarrollo DCARD — hoja de ruta estratégica y objetivos a largo plazo.',
      doc2: 'Asociaciones Estratégicas — colaboraciones y alianzas con actores de la diáspora.',
      doc3: 'Impacto Social y Económico — cómo DCARD apoya a las comunidades locales y la creación de valor compartido.',
      doc4: 'Vigilancia e Insights de Mercado — análisis y tendencias sobre usos y necesidades de las diásporas.',
      userResourcesTitle: '👥 Recursos para Usuarios (C2B)',
      userResourcesSubtitle: 'Todo lo que necesitas para usar DCARD a diario, en línea o en versión física.',
      userDoc1: 'Guía del Usuario — cómo crear una cuenta, comprar y usar un cupón.',
      userDoc2: 'FAQ de Usuarios — todas las respuestas a las preguntas más frecuentes.',
      userDoc3: 'Asistencia y Soporte — ayuda paso a paso para tus solicitudes.',
      businessResourcesTitle: '💼 Recursos para Empresas (B2B)',
      businessResourcesSubtitle: 'Para empresas, servicios de conserjería y socios de servicios que trabajan con la diáspora.',
      businessDoc1: 'Guía de Empresas — integración de soluciones DCARD en tus servicios.',
      businessDoc2: 'Recursos de Integración — documentación y mejores prácticas para conectar nuestras herramientas.',
      businessDoc3: 'Soporte para Socios — acompañamiento, formación y soporte técnico.',
      communityTitle: '🌍 Comunidad DCARD',
      communitySubtitle: 'Únete a una red de actores comprometidos con una transferencia más equitativa y transparente.',
      community1: '💬 Foro Comunitario (próximamente) — comparte tus comentarios, ideas y experiencias.',
      community2: '📰 Noticias y Blog — mantente informado sobre iniciativas y proyectos de la diáspora.',
    },
  },
  fr: {
    header: {
      logo: 'DCARD',
      navigation: {
        home: 'Accueil',
        retail: 'Retail',
        business: 'Business',
        resources: 'Ressources',
      },
    },
    hero: {
      welcome: 'Bienvenue à',
      slogan: 'Le cinquième continent',
      subtitle1: 'Pas de frais cachés, pas de tracas.',
      subtitle2: 'Juste vos proches qui reçoivent ce dont ils ont besoin',
      joinJourney: 'Rejoindre le Voyage',
      learnMore: 'En Savoir Plus',
      showWelcomeSection: 'Afficher la Section de Bienvenue',
    },
    form: {
      title: 'Rejoignez Notre Voyage',
      email: 'Email',
      emailPlaceholder: 'Entrez votre email',
      region: 'Région',
      selectRegion: 'Sélectionnez votre région',
      ageRange: 'Tranche d\'Âge',
      selectAge: 'Sélectionnez votre tranche d\'âge',
      comment: 'Commentaires et Suggestions',
      commentPlaceholder: 'Partagez vos pensées, idées ou commentaires...',
      submit: 'Rejoindre le Voyage',
      registerAnother: 'Enregistrer un Autre',
      successMessage: 'Bienvenue dans le projet !',
      thankYou: 'Merci pour le soutien.',
      followUs: 'Suivez-nous et restez à l\'écoute pour le voyage',
      stayTuned: 'Restez à l\'écoute des mises à jour !',
    },
    regions: {
      centralAfrica: 'Afrique Centrale',
      westAfrica: 'Afrique de l\'Ouest',
      eastAfrica: 'Afrique de l\'Est',
      australasia: 'Australasie',
      maghreb: 'Maghreb',
      southAmerica: 'Amérique du Sud',
      northAmerica: 'Amérique du Nord',
      europe: 'Europe',
      eastAsia: 'Asie de l\'Est',
      southAsia: 'Asie du Sud',
    },
    ageRanges: {
      '18-25': '18-25 ans',
      '26-35': '26-35 ans',
      '36-45': '36-45 ans',
      '46-55': '46-55 ans',
      '56+': '56+ ans',
    },
    modal: {
      whyDcard: 'Pourquoi DCARD ?',
      whyDcardText: 'Envoyer de l\'argent à ses proches est souvent coûteux et injuste. Les frais cachés et les retards signifient que les familles ne reçoivent pas ce qu\'elles méritent. DCARD a été créé pour résoudre cela.',
      ourSolution: 'Notre Solution',
      ourSolutionText: 'Pas de frais cachés — ce que vous envoyez est ce qu\'ils reçoivent. Simple et sécurisé — fait pour la confiance. Communauté d\'abord — nous grandissons ensemble, de manière transparente.',
      ourJourney: 'Notre Voyage',
      ourJourneyText: 'Nous construisons étape par étape : des wireframes, au prototype, aux tests bêta, au lancement. Et nous voulons que vous en fassiez partie.',
      communityTrust: 'Communauté et Confiance',
      communityTrustText: 'personnes ont rejoint notre voyage. Votre soutien nous aide à façonner l\'avenir des envois de fonds équitables.',
      joinJourneyButton: 'Rejoindre le Voyage',
      close: 'Fermer',
    },
    counter: {
      communityMembers: 'Membres de la Communauté',
      founder: 'John Doey',
      founderTitle: 'Fondateur et PDG',
      contactFounder: 'Contacter le Fondateur',
      online: 'En ligne',
    },
    stepper: {
      projectRoadmap: 'Feuille de Route du Projet',
      businessModel: 'Modèle d\'Affaires',
      businessModelDesc: 'Définition de la proposition de valeur, utilisateurs cibles, coûts et ressources',
      businessPlan: 'Plan d\'Affaires',
      businessPlanDesc: 'Structuration de la stratégie, projections financières et feuille de route',
      presentationMockup: 'Maquette de Présentation',
      presentationMockupDesc: 'Concevoir une démo visuelle pour communiquer le concept clairement',
      validationFeedback: 'Retour de Validation',
      validationFeedbackDesc: 'Collecter l\'intérêt précoce, les inscriptions et les premières perspectives de la communauté',
    },
    footer: {
      copyright: 'Projet DCard, Tous droits réservés',
    },
    features: {
      mainTitle: 'Reconnecter les diasporas à leurs racines, en toute confiance.',
      mainDescription: 'DCARD permet aux diasporas de soutenir leurs proches et les entreprises locales de manière simple, sûre et transparente. Grâce à une technologie de traçabilité avancée, chaque transfert est clair, rapide et sans frais cachés. Ainsi, la valeur envoyée atteint directement son objectif, renforçant le lien de confiance entre ceux qui partent et ceux qui restent.',
      objectivesTitle: 'Objectifs DCARD',
      objectivesDescription: 'DCARD a pour ambition de construire une solution de transfert équitable, moderne et accessible pour les diasporas.',
      objectivesItems: [
        'Offrir des transferts directs en monnaies locales',
        'Réduire les coûts d\'envoi pour la diaspora',
        'Soutenir l\'autonomie économique sans isolement',
        'Garantir une conformité totale avec les réglementations locales'
      ],
      missionTitle: 'Mission DCARD',
      missionDescription: 'Créer des solutions de transfert innovantes, sécurisées et inclusives pour renforcer les échanges entre les diasporas et les acteurs locaux.',
      missionItems: [
        'Faciliter la collaboration entre entreprises, associations et communautés',
        'Accompagner les partenaires locaux dans la réception et la gestion des valeurs envoyées',
        'Stimuler les initiatives économiques locales par un modèle simple, traçable et transparent'
      ],
      whyDcardTitle: 'Pourquoi DCARD ?',
      whyDcardIntro: 'DCARD est une infrastructure de confiance pensée pour relier durablement les diasporas à leurs pays d\'origine. Conçu selon des principes d\'éthique, de transparence et d\'impact positif, le projet s\'aligne sur plusieurs Objectifs de développement durable (ODD) des Nations Unies :',
      whyDcardODD: [
        'Soutenir la croissance locale et la création d\'emplois (ODD 8)',
        'Encourager l\'innovation et les infrastructures locales (ODD 9)',
        'Réduire les inégalités et renforcer les liens communautaires (ODD 10)'
      ],
      whyDcardConclusion: 'Notre technologie rend possible un modèle de transfert alternatif, clair et conforme aux normes locales, où chaque envoi devient un geste concret pour le développement local.',
      simplicityTitle: 'Simplicité',
      simplicityText: 'Envoyer de la valeur n\'a jamais été aussi facile. Quelques clics suffisent pour soutenir un proche ou un partenaire local, sans complications ni intermédiaires inutiles.',
      trustTitle: 'Confiance',
      trustText: 'Chaque transfert est clair, traçable et sécurisé. Vous savez toujours où va votre envoi et qui en bénéficie.',
      proximityTitle: 'Proximité',
      proximityText: 'DCARD s\'appuie sur des entreprises locales et des partenaires de confiance pour garantir un impact réel sur le terrain.',
      impactTitle: 'Impact local',
      impactText: 'Chaque transfert devient un levier pour renforcer l\'économie locale : achat de biens, services, projets ou soutien à l\'entrepreneuriat.'
    },
    business: {
      heroTitle: 'DCARD Business',
      heroSubtitle: 'Relier la diaspora et les entreprises locales',
      heroDescription: 'Une solution simple et transparente pour les entreprises qui travaillent avec la diaspora. DCARD facilite les transferts entre les diasporas et leurs partenaires sur le continent. Grâce à une technologie de traçabilité fiable, les entreprises peuvent recevoir, suivre et valoriser les transferts sans complexité technique, tout en gardant la main sur la relation client.',
      whyChooseTitle: 'Pourquoi choisir DCARD Business ?',
      benefit1Title: 'Nouveaux marchés',
      benefit1Text: 'Accédez à une clientèle mondiale issue des diasporas et développez votre activité au-delà des frontières.',
      benefit2Title: 'Intégration simple',
      benefit2Text: 'Utilisez notre API ou tableau de bord DCARD pour accepter les transferts directement — sans infrastructure bancaire ou passerelle complexe.',
      benefit3Title: 'Confiance et transparence',
      benefit3Text: 'Chaque transfert est clair, traçable et conforme aux réglementations locales. Vous et vos clients savez exactement où va la valeur.',
      benefit4Title: 'Autonomie totale',
      benefit4Text: 'Vous gardez la relation client : DCARD alimente vos flux, sans jamais interférer dans vos données ni vos opérations.',
      benefit5Title: 'Accompagnement dédié',
      benefit5Text: 'Bénéficiez d\'un gestionnaire DCARD et d\'un support continu pour l\'intégration, la gestion des transferts et le reporting.',
      twoWaysTitle: 'Deux façons de travailler avec DCARD',
      apiSection: {
        title: 'API DCARD — pour les entreprises intégrées',
        subtitle: 'Intégrez facilement notre API ou notre widget sur votre site ou votre application.',
        description: 'Permettez à vos clients de la diaspora d\'envoyer des transferts directement depuis votre interface, tout en profitant de la traçabilité et de la conformité DCARD.',
        useCasesTitle: 'Cas d\'usage :',
        useCase1: 'Conciergeries immobilières ou de services',
        useCase2: 'Plateformes d\'achat local pour la diaspora',
        useCase3: 'Entreprises d\'accompagnement de projets (terrain, construction, etc.)',
        advantagesTitle: 'Vos avantages :',
        advantage1: 'Intégration rapide et personnalisable',
        advantage2: '"Powered by DCARD" sans perdre votre marque',
        advantage3: 'Données clients protégées et anonymisées côté DCARD'
      },
      partnerSpaceSection: {
        title: 'Espace Partenaire — pour les entreprises locales',
        subtitle: 'Utilisez l\'espace DCARD pour recevoir, valider et suivre les coupons de transfert sans intégration technique.',
        description: 'Idéal pour les PME, artisans, associations et prestataires de proximité.',
        advantagesTitle: 'Vos avantages :',
        advantage1: 'Tableau de bord simple et intuitif',
        advantage2: 'Notifications automatiques de transfert',
        advantage3: 'Historique et suivi des transactions en temps réel'
      },
      commitmentsTitle: 'Engagements DCARD',
      commitment1: 'Transferts sécurisés et conformes — chaque opération s\'appuie sur des partenaires agréés pour garantir la légalité et la fiabilité du flux.',
      commitment2: 'Aucun frais caché — tarification claire et adaptée à votre volume réel.',
      commitment3: 'Conformité locale — respect du cadre réglementaire dans chaque pays.',
      commitment4: 'Traçabilité et sécurité — protocole de chiffrement et audits réguliers.',
      summaryTitle: 'En résumé',
      summaryText: 'DCARD Business, c\'est la passerelle de confiance entre les diasporas et les entreprises locales. Une solution simple, claire et humaine — pensée pour la croissance partagée et la transparence des échanges.'
    },
    retail: {
      heroTitle: 'DCARD pour le Retail',
      heroSubtitle: 'DCARD pour les particuliers et commerces',
      heroDescription: 'Relier les diasporas et les entreprises locales, simplement. DCARD facilite les transferts de valeur entre les diasporas et leurs proches ou partenaires sur le continent. Une solution simple, claire et sans frais cachés pour soutenir les commerces, les services ou les projets qui comptent vraiment.',
      benefitsTitle: 'Bénéfices pour les commerçants & acteurs locaux',
      benefitsDescription: 'DCARD crée des opportunités réelles pour les entreprises locales, en facilitant l\'accès à une clientèle mondiale issue des diasporas.',
      benefit1Title: 'Nouveaux clients, nouvelles opportunités',
      benefit1Text: 'Accédez à la puissance économique des diasporas : elles peuvent soutenir directement vos produits ou services depuis l\'étranger.',
      benefit2Title: 'Réception rapide et simple',
      benefit2Text: 'Les transferts sont validés en quelques instants, avec notification immédiate. Aucune complication technique, tout est automatisé.',
      benefit3Title: 'Transparence et traçabilité',
      benefit3Text: 'Chaque transfert est clair et vérifiable, sans frais cachés ni étapes obscures. Les commerçants comme les clients savent exactement ce qui est envoyé et reçu.',
      benefit4Title: 'Impact positif local',
      benefit4Text: 'Chaque transaction soutient directement l\'économie réelle : commerces, PME, artisans, services de proximité.',
      finalMessage: 'DCARD, c\'est plus qu\'un transfert — c\'est un lien entre les diasporas et les économies locales.',
      howItWorksTitle: 'Comment ça fonctionne',
      howItWorksSubtitle: 'Deux options selon vos besoins : en ligne ou en physique',
      workflowDigitalTitle: 'Workflow Digital (en ligne)',
      workflowPhysicalTitle: 'Workflow Physique (en magasin)',
      step1Signup: 'S\'inscrire',
      step1SignupDesc: 'Créez votre compte DCARD',
      step2Verify: 'Vérifier',
      step2VerifyDesc: 'Confirmez votre identité si nécessaire',
      step3Create: 'Créer un coupon',
      step3CreateDesc: 'Choisissez le montant, générez le code/QR',
      step4Receive: 'Recevoir le coupon',
      step4ReceiveDesc: 'Partagez-le avec le destinataire',
      step5Use: 'Utiliser le coupon',
      step5UseDesc: 'Cashback ou virement sur compte local',
      step1Get: 'Se procurer un coupon',
      step1GetDesc: 'Chez un partenaire local (magasin, kiosque, agence DCARD)',
      step2Activate: 'Activer le coupon',
      step2ActivateDesc: 'Le vendeur active avec un code ou QR unique',
      step3Give: 'Remettre le coupon',
      step3GiveDesc: 'Coupon physique ou photo du QR code',
      step4UsePhysical: 'Utiliser le coupon',
      step4UsePhysicalDesc: 'Cashback immédiat ou crédit sur compte local',
      digitalWorkflowMessage: '✨ Pour les transferts numériques, simples et sécurisés',
      physicalWorkflowMessage: '🏪 Pour un accès direct chez les partenaires de proximité',
      phoneMockup: {
        amount: '10,000 P',
        scannerQR: 'Scanner QR',
        cards: 'Cartes',
        accounts: 'Comptes',
        visa: 'Visa',
        mastercard: 'Mastercard',
        dcard: 'DCARD',
        usd: 'USD',
        eur: 'EUR',
        xof: 'XOF'
      },
      appStore: {
        downloadOn: 'Télécharger sur',
        availableOn: 'Disponible sur',
        availableSoon: {
          title: 'Bientôt Disponible !',
          message: 'L\'application mobile DCARD est actuellement en développement. Nous vous notifierons quand elle sera prête au téléchargement !',
          gotIt: 'Compris !'
        }
      }
    },
    resourcesPage: {
      heroTitle: 'DCARD Knowledge Hub',
      heroSubtitle: 'Un espace dédié pour comprendre, utiliser et développer les solutions DCARD. Guides, documents de référence, ressources pour partenaires et insights sur l\'impact de notre écosystème diaspora.',
      officialDocsTitle: '📘 Documents Officiels DCARD',
      officialDocsSubtitle: 'Découvrez la vision et les engagements de DCARD pour un transfert de valeur plus juste et plus accessible.',
      doc1: 'Vision & Développement DCARD — feuille de route stratégique et objectifs à long terme.',
      doc2: 'Partenariats Stratégiques — collaborations et alliances avec les acteurs de la diaspora.',
      doc3: 'Impact Social & Économique — comment DCARD soutient les communautés locales et la création de valeur partagée.',
      doc4: 'Veille & Insights Marché — analyses et tendances sur les usages et besoins des diasporas.',
      userResourcesTitle: '👥 Ressources Utilisateurs (C2B)',
      userResourcesSubtitle: 'Tout ce qu\'il faut pour utiliser DCARD au quotidien, en ligne ou en version physique.',
      userDoc1: 'Guide Utilisateur — comment créer un compte, acheter et utiliser un coupon.',
      userDoc2: 'FAQ Utilisateurs — toutes les réponses aux questions les plus fréquentes.',
      userDoc3: 'Assistance & Support — aide pas à pas pour vos demandes.',
      businessResourcesTitle: '💼 Ressources Entreprises (B2B)',
      businessResourcesSubtitle: 'Pour les entreprises, conciergeries et partenaires de services travaillant avec la diaspora.',
      businessDoc1: 'Guide Entreprises — intégration des solutions DCARD dans vos services.',
      businessDoc2: 'Ressources d\'Intégration — documentation et bonnes pratiques pour connecter nos outils.',
      businessDoc3: 'Support Partenaires — accompagnement, formation et support technique.',
      communityTitle: '🌍 Communauté DCARD',
      communitySubtitle: 'Rejoignez un réseau d\'acteurs engagés pour un transfert plus équitable et plus transparent.',
      community1: '💬 Forum Communautaire (à venir) — partagez vos retours, idées et expériences.',
      community2: '📰 Actualités & Blog — restez informés sur les initiatives et projets de la diaspora.',
    },
  },
};

export const getTranslation = (language: Language): Translations => {
  return translations[language] || translations.en;
};
