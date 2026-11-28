/**
 * Single source of truth for brand and contact data.
 *
 * Everything marked TODO must be confirmed before launch — several of these
 * values also appear in the Impressum and in structured data, where a wrong
 * value is a legal problem rather than a cosmetic one. See TODO.md.
 */

export const site = {
  name: 'Refuel Bucket',
  url: 'https://refuelbucket.de',
  themeColor: '#ca3526',

  legalName: 'Refuel Bucket',
  legalForm: 'GmbH',
  representative: 'Mikail Akar',
  registerCourt: '[Registergericht bitte ergänzen]',
  registerNumber: '[Registernummer bitte ergänzen]',
  vatId: '[USt-IdNr. bitte ergänzen]',
  chamber: '[Zuständige IHK bitte ergänzen]',
  foodAuthority: '[Zuständige Lebensmittelüberwachungsbehörde bitte ergänzen]',

  phone: '+49 611 1234567',
  phoneHref: '+496111234567',
  email: 'refuel@refuelbucket.com',

  // Confirmed WhatsApp-capable; same number as `phone`. Enables the
  // floating WhatsApp button (`WhatsAppButton.astro`).
  whatsapp: '496111234567' as string | null,
  franchiseEmail: 'franchise@refuelbucket.de',
  careersEmail: 'jobs@refuelbucket.de',

  address: {
    streetAddress: 'Äppelallee 69',
    postalCode: '65203',
    addressLocality: 'Wiesbaden',
    addressRegion: 'Hessen',
    addressCountry: 'DE',
  },

  priceRange: '€',
  servesCuisine: ['Fried Chicken', 'Burger', 'Fast Food'],

  sameAs: [
    'https://www.facebook.com/refuelbucket',
    'https://www.instagram.com/refuelbucket/',
    'https://www.tiktok.com/@refuelbucket',
  ] as string[],

  /**
   * Google Tag Manager container ID. `GoogleTagManager.astro` only injects
   * the container script after analytics consent (`rfb:consent` with
   * `analytics: true`) — never on page load, per §25 TDDDG. Set to null to
   * disable entirely.
   */
  gtmId: 'GTM-N4594WCB' as string | null,

  deliveryPartners: [
    {
      id: 'lieferando',
      name: 'Lieferando',
      url: 'https://www.lieferando.de/en/menu/refuel-bucket',
    },
    { id: 'uber-eats', name: 'Uber Eats', url: 'https://www.ubereats.com/de/store/refuel-bucket/' },
    {
      id: 'wolt',
      name: 'Wolt',
      url: 'https://wolt.com/de/deu/wiesbaden/restaurant/refuel-bucket-wiesbaden',
    },
  ],

  /**
   * TODO: no form endpoint configured yet. While this is null the forms
   * render in a disabled state with a direct email fallback rather than
   * silently discarding what people type. Setting an endpoint also requires
   * adding the processor to the Datenschutzerklärung.
   */
  formEndpoint: null as string | null,

  /** Publication date used as the sitemap fallback for undated pages. */
  launchDate: '2026-08-15',
} as const;

export const CONSENT_STORAGE_KEY = 'rfb-consent-v1';
