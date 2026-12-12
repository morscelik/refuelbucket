import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { ALLERGEN_KEYS } from './i18n/ui';

const localised = z.object({
  de: z.string(),
  en: z.string(),
  tr: z.string(),
});

const allergen = z.enum(ALLERGEN_KEYS);

/**
 * Menu items are language-neutral files with localised text fields, so a
 * price or allergen change is made once rather than in three places.
 */
const menu = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/menu' }),
  schema: z.object({
    order: z.number(),
    category: z.enum([
      'burger',
      'knuspriges-haehnchen',
      'pfannen-gerichte',
      'nudeln',
      'wraps',
      'salate',
      'vorspeisen',
      'sossen',
      'getraenke',
    ]),
    name: localised,
    description: localised,
    /**
     * Final price including VAT, as required by PAngV. Omitted where no
     * price is confirmed yet — the menu then shows "auf Anfrage" rather
     * than a made-up figure.
     */
    price: z.number().optional(),
    /**
     * Second price where the counter sells the item in two sizes (the hot
     * drinks). Printing only the small one understates what a large costs,
     * which PAngV does not allow.
     */
    priceLarge: z.number().optional(),
    /** Optional: not every dish has a usable photo in the set. */
    image: z.string().optional(),
    imageAlt: localised.optional(),
    /** LMIV (EU 1169/2011): the declarable allergens contained in this dish. */
    allergens: z.array(allergen),
    /**
     * False until the list has been checked against the actual recipe.
     * The menu page shows a visible caveat while any item is unverified.
     */
    allergensVerified: z.boolean().default(false),
    labels: z
      .array(z.enum(['halal', 'vegan', 'vegetarisch', 'scharf', 'bestseller']))
      .default([]),
    kcal: z.number().optional(),
  }),
});

const openingHours = z.object({
  day: z.enum([
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday',
  ]),
  opens: z.string().nullable(),
  closes: z.string().nullable(),
});

/**
 * Address fields must match the Google Business Profile entry character for
 * character — inconsistent NAP data splits local ranking signals.
 */
const locations = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/locations' }),
  schema: z.object({
    order: z.number(),
    slug: z.string(),
    name: z.string(),
    country: z.enum(['DE', 'TR']),
    isMain: z.boolean().default(false),
    /** Published as its own page with LocalBusiness markup. */
    hasDetailPage: z.boolean().default(false),
    streetAddress: z.string(),
    postalCode: z.string(),
    addressLocality: z.string(),
    addressRegion: z.string(),
    addressCountry: z.string(),
    geo: z.object({ lat: z.number(), lng: z.number() }).nullable().default(null),
    telephone: z.string().nullable().default(null),
    email: z.string().nullable().default(null),
    openingHours: z.array(openingHours).default([]),
    googleMapsUrl: z.string(),
    googleMapsEmbed: z.string().nullable().default(null),
    /** The branch's own Google Business Profile; preferred over the search link. */
    googleBusinessUrl: z.string().url().nullable().default(null),
    googleReviewUrl: z.string().url().nullable().default(null),
    /**
     * Each branch is run by its own company with its own platform accounts,
     * so a null here hides that platform rather than borrowing another branch's.
     */
    orderLinks: z
      .object({
        wolt: z.string().url().nullable().default(null),
        lieferando: z.string().url().nullable().default(null),
        uberEats: z.string().url().nullable().default(null),
      })
      .default({ wolt: null, lieferando: null, uberEats: null }),
    areaServed: z.array(z.string()).default([]),
    /**
     * Set while a branch is announced but not yet open: the text replaces its
     * opening hours everywhere, order buttons show as "bald verfügbar", the
     * site-wide banner announces it, and no hours go into structured data.
     * Remove the field on opening day — `openingHours` then takes over.
     */
    openingNotice: localised.optional(),
    /** Site-wide banner text while `openingNotice` is set; the notice is appended. */
    announcement: localised.optional(),
    /**
     * Shown as a plain "4,9 ★ bei Google" line linking to the profile.
     * Updated by hand; deliberately NOT emitted as aggregateRating, since
     * Google treats a business marking up its own rating as self-serving.
     */
    googleRating: z.object({ rating: z.number(), count: z.number() }).nullable().default(null),
    /** The long branch description on its own page (heading + paragraphs). */
    about: z
      .object({
        de: z.object({ heading: z.string(), paragraphs: z.array(z.string()) }),
        en: z.object({ heading: z.string(), paragraphs: z.array(z.string()) }),
        tr: z.object({ heading: z.string(), paragraphs: z.array(z.string()) }),
      })
      .optional(),
    intro: localised.optional(),
    metaTitle: localised.optional(),
    metaDescription: localised.optional(),
  }),
});

const faqEntry = z.object({
  question: z.string(),
  answer: z.string(),
});

const faq = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/faq' }),
  schema: z.object({
    group: z.enum(['franchise']),
    lang: z.enum(['de', 'en', 'tr']),
    items: z.array(faqEntry),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      metaTitle: z.string(),
      metaDescription: z.string(),
      summary: z.string(),
      publishedDate: z.string(),
      updatedDate: z.string().optional(),
      /**
       * A real local asset (not a public/ string path) — Astro validates the
       * file exists at build time and generates proper width/height and
       * responsive srcset for it, instead of one fixed-size static file.
       */
      image: image(),
      imageAlt: z.string(),
      author: z.string().default('Refuel Bucket'),
      canonicalUrl: z.string().optional(),
      noindex: z.boolean().default(false),
      /** Rendered as an FAQ block and emitted as FAQPage structured data. */
      faq: z.array(faqEntry).optional(),
    }),
});

export const collections = { menu, locations, faq, blog };
