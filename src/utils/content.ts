import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/routes';
import { site } from '../data/site';

export type OrderOption = { id: string; name: string; url: string };

/** The platforms this branch actually has an account on, in display order. */
export function branchOrderOptions(location: CollectionEntry<'locations'>['data']): OrderOption[] {
  return site.orderPlatforms.flatMap((platform) => {
    const url = location.orderLinks[platform.key];
    return url ? [{ id: platform.id, name: platform.name, url }] : [];
  });
}

export async function getGermanBranches(): Promise<CollectionEntry<'locations'>[]> {
  return (await getLocations()).filter((entry) => entry.data.country === 'DE');
}

export async function getMenuItems(): Promise<CollectionEntry<'menu'>[]> {
  const items = await getCollection('menu');
  return items.sort((a, b) => a.data.order - b.data.order);
}

export async function getLocations(): Promise<CollectionEntry<'locations'>[]> {
  const items = await getCollection('locations');
  return items.sort((a, b) => a.data.order - b.data.order);
}

export async function getFaq(
  group: 'franchise',
  lang: Lang,
): Promise<Array<{ question: string; answer: string }>> {
  const entries = await getCollection('faq');
  const match = entries.find(
    (entry) => entry.data.group === group && entry.data.lang === lang,
  );
  return match?.data.items ?? [];
}

/** Blog posts live in per-language folders: blog/<lang>/<slug>.mdx */
export function postLang(id: string): Lang {
  return id.split('/')[0] as Lang;
}

export function postSlug(id: string): string {
  return id.split('/').slice(1).join('/');
}

export async function getPosts(lang: Lang): Promise<CollectionEntry<'blog'>[]> {
  const posts = await getCollection('blog');
  return posts
    .filter((post) => postLang(post.id) === lang && !post.data.noindex)
    .sort((a, b) => b.data.publishedDate.localeCompare(a.data.publishedDate));
}

/**
 * Which languages this post actually exists in. Posts are not translated
 * one-to-one, so hreflang must only advertise translations that are there.
 */
export async function getPostLanguages(slug: string): Promise<Lang[]> {
  const posts = await getCollection('blog');
  return posts
    .filter((post) => postSlug(post.id) === slug)
    .map((post) => postLang(post.id));
}

/** Shared by MenuBillboard so a photo-less dish's placeholder and a
 * category's icon always agree. */
export const CATEGORY_ICONS: Record<string, string> = {
  burger: '🍔',
  'knuspriges-haehnchen': '🍗',
  'pfannen-gerichte': '🍳',
  nudeln: '🍝',
  wraps: '🌯',
  salate: '🥗',
  vorspeisen: '🍟',
  sossen: '🥫',
  getraenke: '🥤',
};

const categoryBillboardImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/menu/*.{webp,jpg,jpeg,png}',
  { eager: true },
);

/**
 * One purpose-picked photo per category, living in `src/assets/menu/` and
 * named after the category slug (e.g. `burger.webp`). Used on the homepage
 * tiles and the menu page's billboard section — every category has one, so
 * there is no per-dish fallback to borrow a photo from.
 */
export function getCategoryBillboardImage(category: string): ImageMetadata | undefined {
  for (const [path, mod] of Object.entries(categoryBillboardImages)) {
    const base = path.split('/').pop()?.replace(/\.(webp|jpe?g|png)$/i, '');
    if (base === category) return mod.default;
  }
  return undefined;
}

export function formatPrice(value: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'en' ? 'en-IE' : lang === 'tr' ? 'tr-TR' : 'de-DE', {
    style: 'currency',
    currency: 'EUR',
  }).format(value);
}

export function formatDate(iso: string, lang: Lang): string {
  const locale = lang === 'en' ? 'en-GB' : lang === 'tr' ? 'tr-TR' : 'de-DE';
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(iso));
}

export function formatTimeRange(opens: string | null, closes: string | null): string | null {
  if (!opens || !closes) return null;
  return `${opens}–${closes}`;
}

type Day =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

const DAY_ORDER: Day[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

/**
 * Collapses consecutive days with identical hours into one row — "Mo–Sa:
 * 10:30–21:00" instead of the same line repeated six times. Days only merge
 * when they are adjacent in the week, so a Monday and a Wednesday that
 * happen to share hours but sandwich a different Tuesday stay separate.
 */
export function groupOpeningHours(
  hours: Array<{ day: Day; opens: string | null; closes: string | null }>,
  dayShort: Record<Day, string>,
  closedLabel: string,
): Array<{ key: string; value: string; pending?: boolean }> {
  const sorted = [...hours].sort(
    (a, b) => DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day),
  );

  const groups: Array<{ days: Day[]; opens: string | null; closes: string | null }> = [];
  for (const slot of sorted) {
    const current = groups.at(-1);
    if (current && current.opens === slot.opens && current.closes === slot.closes) {
      current.days.push(slot.day);
    } else {
      groups.push({ days: [slot.day], opens: slot.opens, closes: slot.closes });
    }
  }

  return groups.map((group) => {
    const first = dayShort[group.days[0]];
    const last = dayShort[group.days.at(-1)!];
    const key = group.days.length > 1 ? `${first}–${last}` : first;
    const range = formatTimeRange(group.opens, group.closes);
    return range ? { key, value: range } : { key, value: closedLabel, pending: true };
  });
}

/**
 * Hours as datasheet rows — or, for a branch that has not opened yet, a single
 * row with its opening notice, so no page advertises hours it does not keep.
 */
export function branchHourRows(
  location: CollectionEntry<'locations'>['data'],
  lang: Lang,
  dayShort: Record<Day, string>,
  closedLabel: string,
  hoursLabel: string,
): Array<{ key: string; value: string; pending?: boolean }> {
  if (location.openingNotice) return [{ key: hoursLabel, value: location.openingNotice[lang] }];
  return groupOpeningHours(location.openingHours, dayShort, closedLabel);
}
