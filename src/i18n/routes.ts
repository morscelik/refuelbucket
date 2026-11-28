export const LANGS = ['de', 'en', 'tr'] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = 'de';
export const SITE_URL = 'https://refuelbucket.de';

type LocalisedPath = Record<Lang, string>;

/**
 * Every static route in all three languages. This table drives the page
 * tree, the hreflang block, the navigation and the sitemap — changing a
 * slug here changes it everywhere.
 */
export const routes = {
  home: { de: '/', en: '/en/', tr: '/tr/' },
  menu: { de: '/menue/', en: '/en/menu/', tr: '/tr/menu/' },
  locations: { de: '/standorte/', en: '/en/locations/', tr: '/tr/subeler/' },
  franchise: { de: '/franchise/', en: '/en/franchise/', tr: '/tr/franchise/' },
  franchiseWhy: {
    de: '/franchise/warum-wir/',
    en: '/en/franchise/why-us/',
    tr: '/tr/franchise/neden-biz/',
  },
  franchiseFigures: {
    de: '/franchise/konzept-zahlen/',
    en: '/en/franchise/concept-figures/',
    tr: '/tr/franchise/konsept-rakamlar/',
  },
  franchiseApply: {
    de: '/franchise/bewerbung/',
    en: '/en/franchise/application/',
    tr: '/tr/franchise/basvuru/',
  },
  franchiseFaq: {
    de: '/franchise/faq/',
    en: '/en/franchise/faq/',
    tr: '/tr/franchise/sss/',
  },
  about: { de: '/ueber-uns/', en: '/en/about-us/', tr: '/tr/hakkimizda/' },
  careers: { de: '/karriere/', en: '/en/careers/', tr: '/tr/kariyer/' },
  blog: { de: '/blog/', en: '/en/blog/', tr: '/tr/blog/' },
  contact: { de: '/kontakt/', en: '/en/contact/', tr: '/tr/iletisim/' },
  thanks: { de: '/danke/', en: '/en/thank-you/', tr: '/tr/tesekkurler/' },
} as const satisfies Record<string, LocalisedPath>;

export type RouteKey = keyof typeof routes;

/** Prefixes for collection-driven pages. Slugs are shared across languages. */
export const dynamicPrefix = {
  location: routes.locations,
  blogPost: routes.blog,
} as const satisfies Record<string, LocalisedPath>;

/**
 * Legal pages are published in German only. Translating Impressum,
 * Datenschutz or AGB would put non-authoritative versions of legally
 * binding text on the site, so these carry a self-referencing hreflang
 * instead of announcing EN/TR alternates that do not exist.
 */
export const deOnlyRoutes = {
  impressum: '/impressum/',
  datenschutz: '/datenschutz/',
  agb: '/agb/',
  accessibility: '/barrierefreiheit/',
} as const;

export type DeOnlyRouteKey = keyof typeof deOnlyRoutes;

export function path(key: RouteKey, lang: Lang): string {
  return routes[key][lang];
}

export function locationPath(slug: string, lang: Lang): string {
  return `${dynamicPrefix.location[lang]}${slug}/`;
}

export function blogPostPath(slug: string, lang: Lang): string {
  return `${dynamicPrefix.blogPost[lang]}${slug}/`;
}

export function absolute(pathname: string): string {
  return `${SITE_URL}${pathname}`;
}

/** Trailing slash always present, www never, so canonicals cannot diverge. */
export function normaliseCanonical(url: string): string {
  const withoutWww = url.replace('://www.', '://');
  return withoutWww.endsWith('/') ? withoutWww : `${withoutWww}/`;
}

const staticLookup: Array<{ key: RouteKey; paths: LocalisedPath }> = (
  Object.keys(routes) as RouteKey[]
).map((key) => ({ key, paths: routes[key] }));

/**
 * Maps the current pathname onto its counterpart in every language.
 * Returns null for German-only pages, which are handled separately.
 */
export function resolveAlternates(
  lang: Lang,
  pathname: string,
): Record<Lang, string> | null {
  const current = pathname.endsWith('/') ? pathname : `${pathname}/`;

  const staticMatch = staticLookup.find((entry) => entry.paths[lang] === current);
  if (staticMatch) {
    return { ...staticMatch.paths };
  }

  for (const prefixes of Object.values(dynamicPrefix)) {
    const prefix = prefixes[lang];
    if (current.startsWith(prefix) && current.length > prefix.length) {
      const slug = current.slice(prefix.length);
      return {
        de: `${prefixes.de}${slug}`,
        en: `${prefixes.en}${slug}`,
        tr: `${prefixes.tr}${slug}`,
      };
    }
  }

  return null;
}
