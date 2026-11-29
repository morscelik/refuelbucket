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

  legalName: 'Kova Europa',
  legalForm: 'GmbH',
  /**
   * Must match the Geschäftsführer currently entered in the
   * Handelsregister (HRB 35305). The Gewerbeanmeldung on file is from
   * January 2025 and still named Erdal Yunay as sole representative; the
   * operator confirmed Mikail Akar is the current one. Re-check against
   * handelsregister.de whenever the register changes.
   */
  representative: 'Mikail Akar',
  registerCourt: 'Amtsgericht Wiesbaden',
  registerNumber: 'HRB 35305',
  /**
   * A USt-IdNr. is a DE + 9 digits number from the BZSt. The company has a
   * Steuernummer (Finanzamt Wiesbaden) but that is a different thing and
   * must not be published here. § 5 Abs. 1 Nr. 6 DDG only asks for the
   * USt-IdNr. "soweit vorhanden", so while this is null the Impressum
   * leaves the section out rather than showing an empty heading.
   */
  vatId: null as string | null,

  /** Compulsory IHK membership follows from § 2 IHKG: a GmbH entered in the
   *  Handelsregister and seated in Wiesbaden belongs to IHK Wiesbaden. */
  chamber: 'IHK Wiesbaden',

  /** Wiesbaden is kreisfrei, so food supervision sits with the city itself —
   *  the same authority that took the Gewerbeanmeldung. */
  foodAuthority: 'Landeshauptstadt Wiesbaden',

  /**
   * Registered seat of the operating company (Gewerbeanmeldung GewA 1,
   * Stadt Wiesbaden; Finanzamt Wiesbaden correspondence). It happens to
   * match the Biebrich restaurant today, but it is a separate fact: the
   * Impressum must name where the company is established, which would not
   * follow `address` below if the main branch ever moved.
   */
  legalAddress: {
    streetAddress: 'Äppelallee 69',
    postalCode: '65203',
    addressLocality: 'Wiesbaden',
  },

  phone: '+49 177 8225196',
  phoneHref: '+491778225196',
  email: 'refuel@refuelbucket.com',

  // Confirmed WhatsApp-capable; same number as `phone`. Enables the
  // floating WhatsApp button (`WhatsAppButton.astro`).
  whatsapp: '491778225196' as string | null,
  franchiseEmail: 'refuel@refuelbucket.com',
  careersEmail: 'refuel@refuelbucket.com',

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
