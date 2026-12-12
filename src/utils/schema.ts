import type { CollectionEntry } from 'astro:content';
import { site } from '../data/site';
import { DEFAULT_LANG, SITE_URL, absolute, locationPath, path, type Lang } from '../i18n/routes';
import { branchOrderOptions } from './content';

const DAY_URI: Record<string, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

type Location = CollectionEntry<'locations'>['data'];
type MenuItem = CollectionEntry<'menu'>['data'];

/**
 * Collapses per-day hours into schema.org OpeningHoursSpecification entries,
 * merging consecutive days that share the same times. Closed days are
 * omitted rather than emitted with null times.
 */
export function openingHoursSpecification(hours: Location['openingHours']) {
  const open = hours.filter((h) => h.opens && h.closes);
  const grouped = new Map<string, string[]>();

  for (const entry of open) {
    const key = `${entry.opens}-${entry.closes}`;
    const days = grouped.get(key) ?? [];
    days.push(DAY_URI[entry.day]);
    grouped.set(key, days);
  }

  return [...grouped.entries()].map(([key, days]) => {
    const [opens, closes] = key.split('-');
    return {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: days,
      opens,
      closes,
    };
  });
}

function postalAddress(location: Location) {
  return {
    '@type': 'PostalAddress',
    streetAddress: location.streetAddress,
    postalCode: location.postalCode,
    addressLocality: location.addressLocality,
    addressRegion: location.addressRegion,
    addressCountry: location.addressCountry,
  };
}

const LOGO_URL = `${SITE_URL}/og/logo.png`;
const DEFAULT_IMAGE_URL = `${SITE_URL}/og/default.jpg`;

/** The @id a branch page gives its restaurant node. */
function branchId(location: Location) {
  return `${absolute(locationPath(location.slug, DEFAULT_LANG))}#restaurant`;
}

/**
 * The brand itself, referenced by @id from every other node. Its address is
 * the company's registered seat; restaurant addresses and hours belong to
 * the branches, which point back here via parentOrganization.
 *
 * No aggregateRating is emitted: Google treats a business marking up its own
 * rating as self-serving, so the Google score is shown as plain text only.
 */
export function organisationSchema(branches: Location[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: site.name,
    url: `${SITE_URL}/`,
    logo: LOGO_URL,
    image: DEFAULT_IMAGE_URL,
    email: site.email,
    telephone: site.phone,
    // The company's registered seat (Impressum), not a restaurant address.
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.legalAddress.streetAddress,
      postalCode: site.legalAddress.postalCode,
      addressLocality: site.legalAddress.addressLocality,
      addressRegion: site.address.addressRegion,
      addressCountry: site.address.addressCountry,
    },
    ...(branches.length ? { subOrganization: branches.map((branch) => ({ '@id': branchId(branch) })) } : {}),
    ...(site.sameAs.length ? { sameAs: [...site.sameAs] } : {}),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: site.name,
    url: `${SITE_URL}/`,
    inLanguage: ['de', 'en', 'tr'],
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export type Crumb = { name: string; href: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absolute(crumb.href),
    })),
  };
}

/** A branch page describes its own restaurant, tied back to the brand entity. */
export function locationSchema(location: Location, pagePath: string, lang: Lang) {
  const orderOptions = branchOrderOptions(location);
  const sameAs = [...(location.googleBusinessUrl ? [location.googleBusinessUrl] : []), ...site.sameAs];

  return {
    '@context': 'https://schema.org',
    '@type': 'FastFoodRestaurant',
    // One entity across all three language versions of the page.
    '@id': branchId(location),
    name: location.name,
    url: absolute(pagePath),
    image: DEFAULT_IMAGE_URL,
    logo: LOGO_URL,
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
    hasMenu: absolute(path('menu', lang)),
    acceptsReservations: false,
    currenciesAccepted: 'EUR',
    ...(orderOptions.length
      ? {
          potentialAction: {
            '@type': 'OrderAction',
            target: orderOptions.map((option) => ({
              '@type': 'EntryPoint',
              urlTemplate: option.url,
              actionPlatform: [
                'https://schema.org/DesktopWebPlatform',
                'https://schema.org/MobileWebPlatform',
              ],
            })),
          },
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
    address: postalAddress(location),
    ...(location.geo
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: location.geo.lat,
            longitude: location.geo.lng,
          },
        }
      : {}),
    ...(location.telephone ? { telephone: location.telephone } : {}),
    ...(location.email ? { email: location.email } : {}),
    priceRange: site.priceRange,
    servesCuisine: [...site.servesCuisine],
    // A branch that has not opened yet publishes no hours at all.
    ...(location.openingNotice ? {} : { openingHoursSpecification: openingHoursSpecification(location.openingHours) }),
    hasMap: location.googleBusinessUrl ?? location.googleMapsUrl,
    areaServed: location.areaServed.map((name) => ({ '@type': 'Place', name })),
    ...(location.intro ? { description: location.intro[lang] } : {}),
  };
}

export function menuSchema(
  items: MenuItem[],
  lang: Lang,
  categoryLabels: Record<string, string>,
  menuUrl: string,
) {
  const categories = [...new Set(items.map((item) => item.category))];

  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    '@id': `${absolute(menuUrl)}#menu`,
    name: `${site.name} — ${categoryLabels.__menuLabel ?? 'Menu'}`,
    url: absolute(menuUrl),
    inLanguage: lang,
    hasMenuSection: categories.map((category) => ({
      '@type': 'MenuSection',
      name: categoryLabels[category] ?? category,
      hasMenuItem: items
        .filter((item) => item.category === category)
        .map((item) => ({
          '@type': 'MenuItem',
          name: item.name[lang],
          description: item.description[lang],
          // Omitted rather than invented while a price is not yet confirmed.
          ...(item.price !== undefined
            ? {
                offers: {
                  '@type': 'Offer',
                  price: item.price.toFixed(2),
                  priceCurrency: 'EUR',
                },
              }
            : {}),
          ...(item.labels.includes('vegan')
            ? { suitableForDiet: 'https://schema.org/VeganDiet' }
            : item.labels.includes('vegetarisch')
              ? { suitableForDiet: 'https://schema.org/VegetarianDiet' }
              : {}),
          ...(item.kcal
            ? {
                nutrition: {
                  '@type': 'NutritionInformation',
                  calories: `${item.kcal} kcal`,
                },
              }
            : {}),
        })),
    })),
  };
}

export function faqSchema(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function articleSchema(
  post: CollectionEntry<'blog'>['data'],
  pagePath: string,
  lang: Lang,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    inLanguage: lang,
    datePublished: post.publishedDate,
    dateModified: post.updatedDate ?? post.publishedDate,
    image: absolute(post.image.src),
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': absolute(pagePath) },
  };
}
