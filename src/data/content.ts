export type Language = 'en' | 'es';
export type BookEdition = 'en' | 'es';

export const EXTERNAL_LINKS = {
  amazonEn: 'https://a.co/d/08ujByZf',
  amazonEs: 'https://a.co/d/03dr09uc',
  generativeArt: 'https://art.mescaline.si',
  spaceshipDomain: 'https://www.spaceship.com/s/buy/mescaline.si/mb5U38xXNfQVdqeg',
  vaStudio: 'https://vastudio.si/',
  email: 'info@mescaline.si',
  coverImage:
    'https://raw.githubusercontent.com/vidaaustera/web-imagenes/aad188d6829c0d1a627001d2a9c998e8ea677506/portada-amazon-m01.jpg',
  btcQrImage: 'https://i.ibb.co/ymqr54Gc/Captura-desde-2026-11-01-18-35-09.png',
  btcAddress: 'bc1ps56h87t8p02ntaufvjdcj7pvcmvu7djdtqpdrh4hvphjj8pfj50qaljf5h',
  evmAddress: '0xbcb026A3BE102E9305Bdc9109b665c51dE7F8662',
} as const;

export interface MonographChapter {
  number: string;
  title: string;
  summary: string;
}

export interface SciencePillar {
  index: string;
  title: string;
  description: string;
}

export interface P2PStep {
  step: string;
  title: string;
  description: string;
}

export interface DomainFeature {
  label: string;
  detail: string;
}

export interface LocaleContent {
  nav: {
    monograph: string;
    science: string;
    art: string;
    domain: string;
  };
  hero: {
    studioName: string;
    kicker: string;
    title: string;
    subtitle: string;
    leadQuote: string;
    leadHighlight: string;
    coverCaption: string;
    editionSelectorLabel: string;
    englishEditionTab: string;
    spanishEditionTab: string;
    englishEditionNote: string;
    spanishEditionNote: string;
    buyPrimaryEn: string;
    buyPrimaryEs: string;
    buySecondaryLabel: string;
    buyOtherEn: string;
    buyOtherEs: string;
    artPortalButton: string;
    tocToggleOpen: string;
    tocToggleClose: string;
    chapters: MonographChapter[];
  };
  metrics: {
    yearsValue: string;
    yearsLabel: string;
    editionsValue: string;
    editionsLabel: string;
    narcoticValue: string;
    narcoticLabel: string;
    sleepValue: string;
    sleepLabel: string;
  };
  science: {
    kicker: string;
    title: string;
    intro: string;
    pillars: SciencePillar[];
  };
  generativeArt: {
    kicker: string;
    title: string;
    description: string;
    cta: string;
    domainBadge: string;
    modeLabel: string;
    modes: {
      phyllotaxis: string;
      sleepWave: string;
      ribLattice: string;
    };
    regenerateLabel: string;
    canvasCaption: string;
  };
  patronage: {
    kicker: string;
    title: string;
    subtitle: string;
    description: string;
    steps: P2PStep[];
    walletsTitle: string;
    walletsSubtitle: string;
    btcLabel: string;
    btcCopy: string;
    btcCopied: string;
    evmLabel: string;
    evmNetworks: string;
    evmCopy: string;
    evmCopied: string;
    closingNote: string;
  };
  domain: {
    kicker: string;
    title: string;
    description: string;
    leaseHighlightTitle: string;
    leaseHighlightBody: string;
    features: DomainFeature[];
    buyLeaseCta: string;
    makeOfferCta: string;
    copyEmailCta: string;
    copiedEmailCta: string;
  };
  footer: {
    rightsPrefix: string;
    studioLabel: string;
    rightsSuffix: string;
    studioLink: string;
    sitemap: string;
    artLink: string;
    domainLink: string;
    inquiries: string;
  };
}

export const CONTENT: Record<Language, LocaleContent> = {
  en: {
    nav: {
      monograph: 'Monograph',
      science: 'Science',
      art: 'Generative Art',
      domain: 'Acquire Domain',
    },
    hero: {
      studioName: 'VA Studio · Vida Austera Studio',
      kicker: 'Monograph No. 01 · Dual Edition',
      title: 'Botanical Microdosing & Sleep Architecture',
      subtitle:
        'A fifteen-year ethnobotanical journal documenting the cultivation of Trichocereus pachanoi — from tissue anatomy and low-temperature processing to quantitative wearable sleep data.',
      leadQuote: 'Sub-perceptual doses. Measurable cognitive clarity. Deeper, longer sleep cycles.',
      leadHighlight: '100% legal ornamental botanical practice. Zero narcotic effect. Pure neuroplasticity.',
      coverCaption: 'Monograph No. 01 · Fifteen Years in Print',
      editionSelectorLabel: 'Select Amazon Edition',
      englishEditionTab: 'English Edition',
      spanishEditionTab: 'Spanish Edition',
      englishEditionNote: 'Original English Monograph · Paperback & Kindle via Amazon',
      spanishEditionNote: 'Edición en Español · Tapa blanda y Kindle en Amazon',
      buyPrimaryEn: 'Buy English Edition on Amazon',
      buyPrimaryEs: 'Buy Spanish Edition on Amazon',
      buySecondaryLabel: 'Also available directly:',
      buyOtherEn: 'Open English Edition (Amazon)',
      buyOtherEs: 'Open Spanish Edition (Amazon)',
      artPortalButton: 'Explore Generative Art (art.mescaline.si)',
      tocToggleOpen: 'Read Monograph Index',
      tocToggleClose: 'Hide Monograph Index',
      chapters: [
        {
          number: '01.',
          title: 'Botanical Cultivation & Tissue Anatomy',
          summary: 'Fifteen-year longitudinal notes on Trichocereus pachanoi morphology, light cycles, and epidermal alkaloid distribution.',
        },
        {
          number: '02.',
          title: 'Low-Temperature Processing Protocol',
          summary: 'Preserving delicate organic matrices through controlled dehydration without thermal degradation.',
        },
        {
          number: '03.',
          title: 'Sub-Perceptual Microdosing Regimen',
          summary: 'Non-narcotic threshold calibration focused on daytime cognitive fluidity without psychoactive disruption.',
        },
        {
          number: '04.',
          title: 'Wearable Sleep Architecture Telemetry',
          summary: 'Long-term nocturnal metrics tracking slow-wave sleep duration, REM continuity, and recovery baselines.',
        },
      ],
    },
    metrics: {
      yearsValue: '15 yrs',
      yearsLabel: 'Field & Lab Archive',
      editionsValue: 'EN / ES',
      editionsLabel: 'Amazon Editions Live',
      narcoticValue: '0.0%',
      narcoticLabel: 'Narcotic Impairment',
      sleepValue: 'SWS + REM',
      sleepLabel: 'Wearable Sleep Tracking',
    },
    science: {
      kicker: 'Methodology & Findings',
      title: 'The Science',
      intro:
        'At micro doses — sub-perceptual, non-narcotic quantities — the alkaloid complex found in San Pedro interacts with serotonin receptors to produce two distinct, measurable effects across the daily cycle:',
      pillars: [
        {
          index: '01.',
          title: 'During the Day',
          description:
            'Enhanced mental clarity, sustained focus, and cognitive fluidity. Promotes neural connectivity without any perceptible psychoactive effect.',
        },
        {
          index: '02.',
          title: 'During the Night',
          description:
            'Deeper, more restorative sleep architecture. Wearable data shows increased slow-wave sleep duration and improved REM cycling.',
        },
        {
          index: '03.',
          title: 'Legal & Non-Narcotic',
          description:
            'Legal to cultivate as an ornamental botanical specimen. No intoxication or impairment. Pure neuroplasticity measured objectively.',
        },
      ],
    },
    generativeArt: {
      kicker: 'Visual Companion · art.mescaline.si',
      title: 'Generative Botanical Art',
      description:
        'Algorithmic visual studies translated directly from botanical phyllotaxis, Trichocereus rib geometry, and nocturnal slow-wave frequency data. Explore the interactive collection on our dedicated generative art platform.',
      cta: 'Visit art.mescaline.si',
      domainBadge: 'art.mescaline.si · Live Companion Portal',
      modeLabel: 'Study Pattern',
      modes: {
        phyllotaxis: 'Phyllotaxis 137.5°',
        sleepWave: 'Slow-Wave Harmonics',
        ribLattice: 'Cortex Rib Lattice',
      },
      regenerateLabel: 'New Seed',
      canvasCaption: 'Interactive algorithmic preview rendered in real time. Full archive hosted at art.mescaline.si.',
    },
    patronage: {
      kicker: 'IPFS-Certified Special Edition · Direct Exchange',
      title: "Peer-to-Peer Collector's Edition & Patronage",
      subtitle:
        'Send the Amazon price (or more, if you wish) directly via crypto, and receive something conventional marketplaces cannot offer: a singular physical artifact.',
      description:
        'Every collector copy is individually assembled with archival visual material, shipped worldwide, and paired with a pinned IPFS provenance certificate.',
      steps: [
        {
          step: '01.',
          title: 'Direct Settlement',
          description: 'Send payment to the Taproot Bitcoin or EVM wallet addresses below alongside your shipping coordinates via email.',
        },
        {
          step: '02.',
          title: 'Archival Assembly',
          description: 'We prepare your singular, hand-assembled monograph edition accompanied by exclusive botanical print plates.',
        },
        {
          step: '03.',
          title: 'Global Dispatch & IPFS',
          description: 'Physical copy shipped worldwide. Your IPFS provenance certificate is pinned and its cryptographic hash delivered.',
        },
      ],
      walletsTitle: 'Direct Patronage — Web3 Native',
      walletsSubtitle: 'Support the independent research directly. Zero intermediaries and zero platform fees.',
      btcLabel: 'Bitcoin (Taproot P2TR)',
      btcCopy: 'Copy BTC Address',
      btcCopied: 'BTC Address Copied',
      evmLabel: 'Ethereum & L2 Networks',
      evmNetworks: 'ETH / USDT / USDC (Arbitrum, Optimism, Base, Polygon)',
      evmCopy: 'Copy Wallet',
      evmCopied: 'Wallet Copied',
      closingNote:
        'Whether supporting the ongoing sleep archive, acquiring the P2P monograph, or collecting generative editions — every direct exchange sustains independent publishing.',
    },
    domain: {
      kicker: 'Digital Asset Acquisition · Spaceship Escrow',
      title: 'Acquire or Lease-to-Own mescaline.si',
      description:
        'This domain is available for outright acquisition or flexible Lease-to-Own (rent-to-buy) through Spaceship. An unmistakable .si address with established editorial authority in ethnobotanical research and generative art.',
      leaseHighlightTitle: 'Lease-to-Own Now Active',
      leaseHighlightBody:
        'Acquire mescaline.si immediately or structure monthly installments with full ownership transfer upon completion via Spaceship verified escrow.',
      features: [
        {
          label: 'Category-Defining Brand',
          detail: 'Single-word exact-match domain for ethnobotanical research, publishing, or neuro-botanical ventures.',
        },
        {
          label: 'Indexed Editorial Authority',
          detail: 'Actively indexed by search engines with genuine monograph content, generative art subdomain, and organic backlinks.',
        },
        {
          label: 'Verified Clean Provenance',
          detail: 'Zero spam history and zero penalties. Built from scratch as an independent editorial and artistic platform.',
        },
      ],
      buyLeaseCta: 'Buy or Lease-to-Own on Spaceship',
      makeOfferCta: 'Propose Private Offer (Email)',
      copyEmailCta: 'Copy info@mescaline.si',
      copiedEmailCta: 'Email Copied',
    },
    footer: {
      rightsPrefix: '© 2026 ',
      studioLabel: 'Vida Austera Studio (VA Studio)',
      rightsSuffix: '. All rights reserved.',
      studioLink: 'vastudio.si',
      sitemap: 'Sitemap',
      artLink: 'art.mescaline.si',
      domainLink: 'Acquire Domain',
      inquiries: 'Global Inquiries Welcome',
    },
  },
  es: {
    nav: {
      monograph: 'Monografía',
      science: 'Ciencia',
      art: 'Arte Generativo',
      domain: 'Dominio',
    },
    hero: {
      studioName: 'VA Studio · Vida Austera Studio',
      kicker: 'Monografía N.º 01 · Edición Bilingüe',
      title: 'Microdosificación Botánica y Arquitectura del Sueño',
      subtitle:
        'Un diario etnobotánico de quince años que documenta el cultivo de Trichocereus pachanoi: desde la anatomía del tejido y el procesado a baja temperatura hasta datos cuantitativos de sueño mediante wearables.',
      leadQuote: 'Dosis subperceptuales. Claridad cognitiva medible. Ciclos de sueño más profundos y prolongados.',
      leadHighlight: 'Práctica botánica ornamental 100% legal. Cero efecto narcótico. Neuroplasticidad pura.',
      coverCaption: 'Monografía N.º 01 · Quince Años de Registro',
      editionSelectorLabel: 'Seleccionar Edición en Amazon',
      englishEditionTab: 'Edición en Inglés',
      spanishEditionTab: 'Edición en Español',
      englishEditionNote: 'Original English Monograph · Tapa blanda y Kindle en Amazon',
      spanishEditionNote: 'Versión oficial en Español · Tapa blanda y Kindle en Amazon',
      buyPrimaryEn: 'Comprar Edición en Inglés (Amazon)',
      buyPrimaryEs: 'Comprar Edición en Español (Amazon)',
      buySecondaryLabel: 'También disponible directamente:',
      buyOtherEn: 'Ir a Edición en Inglés (Amazon)',
      buyOtherEs: 'Ir a Edición en Español (Amazon)',
      artPortalButton: 'Explorar Arte Generativo (art.mescaline.si)',
      tocToggleOpen: 'Ver Índice de la Monografía',
      tocToggleClose: 'Ocultar Índice de la Monografía',
      chapters: [
        {
          number: '01.',
          title: 'Cultivo Botánico y Anatomía del Tejido',
          summary: 'Notas longitudinales de quince años sobre morfología de Trichocereus pachanoi, fotoperiodos y distribución epidérmica de alcaloides.',
        },
        {
          number: '02.',
          title: 'Protocolo de Procesado a Baja Temperatura',
          summary: 'Preservación de matrices orgánicas delicadas mediante deshidratación controlada sin degradación térmica.',
        },
        {
          number: '03.',
          title: 'Régimen de Microdosificación Subperceptual',
          summary: 'Calibración de umbrales no narcóticos enfocada en la fluidez cognitiva diurna sin disrupción psicoactiva.',
        },
        {
          number: '04.',
          title: 'Telemetría de Arquitectura del Sueño',
          summary: 'Métricas nocturnas de largo plazo que registran la duración del sueño profundo (SWS), continuidad REM y líneas base de recuperación.',
        },
      ],
    },
    metrics: {
      yearsValue: '15 años',
      yearsLabel: 'Archivo de Campo',
      editionsValue: 'ES / EN',
      editionsLabel: 'Ediciones en Amazon',
      narcoticValue: '0.0%',
      narcoticLabel: 'Efecto Narcótico',
      sleepValue: 'SWS + REM',
      sleepLabel: 'Datos de Sueño Wearable',
    },
    science: {
      kicker: 'Metodología y Hallazgos',
      title: 'La Ciencia',
      intro:
        'En microdosis —cantidades subperceptuales y no narcóticas—, el complejo de alcaloides presente en el San Pedro interactúa con receptores serotoninérgicos produciendo dos efectos diferenciados y medibles en el ciclo diario:',
      pillars: [
        {
          index: '01.',
          title: 'Durante el Día',
          description:
            'Mayor claridad mental, enfoque sostenido y fluidez cognitiva. Favorece la conectividad neuronal sin ningún efecto psicoactivo perceptible.',
        },
        {
          index: '02.',
          title: 'Durante la Noche',
          description:
            'Arquitectura del sueño más profunda y reparadora. Los registros mediante wearables muestran mayor duración del sueño de ondas lentas y mejor ciclo REM.',
        },
        {
          index: '03.',
          title: 'Legal y No Narcótico',
          description:
            'Cultivo legal como espécimen botánico ornamental. Sin intoxicación ni deterioro cognitivo. Neuroplasticidad pura medida objetivamente.',
        },
      ],
    },
    generativeArt: {
      kicker: 'Extensión Visual · art.mescaline.si',
      title: 'Arte Generativo Botánico',
      description:
        'Estudios visuales algorítmicos generados a partir de filotaxis botánica, geometría costal de Trichocereus y armónicos de sueño profundo. Explora la colección completa en nuestra plataforma dedicada de arte generativo.',
      cta: 'Ir a art.mescaline.si',
      domainBadge: 'art.mescaline.si · Portal de Arte Generativo',
      modeLabel: 'Patrón de Estudio',
      modes: {
        phyllotaxis: 'Filotaxis 137.5°',
        sleepWave: 'Armónicos de Sueño',
        ribLattice: 'Retícula Costal',
      },
      regenerateLabel: 'Nueva Semilla',
      canvasCaption: 'Vista previa algorítmica interactiva en tiempo real. Archivo completo alojado en art.mescaline.si.',
    },
    patronage: {
      kicker: 'Edición Especial Certificada en IPFS · Intercambio Directo',
      title: 'Edición de Coleccionista P2P y Mecenazgo',
      subtitle:
        'Envía el equivalente al precio de Amazon (o más, si lo deseas) directamente en cripto y recibe algo que ninguna plataforma convencional ofrece: un artefacto editorial singular.',
      description:
        'Cada ejemplar de coleccionista se ensambla individualmente con material visual exclusivo, se envía a todo el mundo y se acompaña de un certificado de procedencia fijado en IPFS.',
      steps: [
        {
          step: '01.',
          title: 'Liquidación Directa',
          description: 'Envía el pago a las direcciones Bitcoin Taproot o EVM indicadas abajo junto con tus datos de envío por correo.',
        },
        {
          step: '02.',
          title: 'Ensamblaje de Archivo',
          description: 'Preparamos tu edición singular ensamblada a mano, acompañada de láminas visuales botánicas exclusivas.',
        },
        {
          step: '03.',
          title: 'Envío Global y Hash IPFS',
          description: 'Envío físico internacional. Fijamos tu certificado de autenticidad en IPFS y te entregamos el hash criptográfico.',
        },
      ],
      walletsTitle: 'Mecenazgo Directo — Web3 Nativo',
      walletsSubtitle: 'Apoya la investigación independiente sin intermediarios ni comisiones de plataforma.',
      btcLabel: 'Bitcoin (Taproot P2TR)',
      btcCopy: 'Copiar Dirección BTC',
      btcCopied: 'Dirección BTC Copiada',
      evmLabel: 'Ethereum y Redes L2',
      evmNetworks: 'ETH / USDT / USDC (Arbitrum, Optimism, Base, Polygon)',
      evmCopy: 'Copiar Wallet',
      evmCopied: 'Wallet Copiada',
      closingNote:
        'Ya sea apoyando la investigación del sueño, adquiriendo la monografía en modalidad P2P o coleccionando obras generativas: cada intercambio directo sostiene la edición independiente.',
    },
    domain: {
      kicker: 'Adquisición de Activo Digital · Escrow en Spaceship',
      title: 'Adquirir o Alquilar con Opción a Compra mescaline.si',
      description:
        'Este dominio está disponible para compra directa o mediante Alquiler con Derecho a Compra (Lease-to-Own) activado en Spaceship. Una extensión .si excepcional con presencia editorial consolidada en etnobotánica y arte generativo.',
      leaseHighlightTitle: 'Alquiler con Derecho a Compra Activado',
      leaseHighlightBody:
        'Adquiere mescaline.si al instante o fracciona la compra en cuotas mensuales con transferencia total del dominio al completar el pago mediante escrow verificado de Spaceship.',
      features: [
        {
          label: 'Dominio Definitorio de Categoría',
          detail: 'Nombre exacto y memorable para proyectos de investigación botánica, publicaciones editoriales o arte generativo.',
        },
        {
          label: 'Autoridad Editorial Indexada',
          detail: 'Indexado orgánicamente en buscadores con contenido real, subdominio de arte generativo y enlaces entrantes legítimos.',
        },
        {
          label: 'Historial Íntegro y Limpio',
          detail: 'Sin spam ni penalizaciones. Construido desde cero como plataforma editorial y artística auténtica.',
        },
      ],
      buyLeaseCta: 'Comprar o Alquilar con Opción a Compra en Spaceship',
      makeOfferCta: 'Enviar Oferta Privada (Email)',
      copyEmailCta: 'Copiar info@mescaline.si',
      copiedEmailCta: 'Email Copiado',
    },
    footer: {
      rightsPrefix: '© 2026 ',
      studioLabel: 'Vida Austera Studio (VA Studio)',
      rightsSuffix: '. Todos los derechos reservados.',
      studioLink: 'vastudio.si',
      sitemap: 'Mapa del sitio',
      artLink: 'art.mescaline.si',
      domainLink: 'Adquirir Dominio',
      inquiries: 'Consultas Globales Bienvenidas',
    },
  },
};
