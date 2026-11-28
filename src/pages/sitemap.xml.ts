import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
  LANGS,
  SITE_URL,
  blogPostPath,
  deOnlyRoutes,
  locationPath,
  routes,
  type RouteKey,
} from '../i18n/routes';
import { site } from '../data/site';
import { postLang, postSlug } from '../utils/content';

type Entry = { loc: string; lastmod: string; changefreq: string; priority: string };

/**
 * lastmod is taken from content dates where they exist and otherwise from a
 * fixed launch date. It deliberately does not track build time — a lastmod
 * that changes on every deploy is noise, and search engines learn to ignore
 * it.
 */
const LAUNCH = site.launchDate;

function isoDate(value: string | undefined, fallback: string): string {
  if (!value) return fallback;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed.toISOString().split('T')[0];
}

/** Pages excluded from the sitemap: thank-you is noindex. */
const EXCLUDED: RouteKey[] = ['thanks'];

const PRIORITY: Partial<Record<RouteKey, string>> = {
  home: '1.0',
  menu: '0.9',
  franchise: '0.9',
  locations: '0.8',
};

const CHANGEFREQ: Partial<Record<RouteKey, string>> = {
  home: 'weekly',
  menu: 'weekly',
  blog: 'weekly',
};

export const GET: APIRoute = async () => {
  const entries: Entry[] = [];

  for (const key of Object.keys(routes) as RouteKey[]) {
    if (EXCLUDED.includes(key)) continue;
    for (const lang of LANGS) {
      entries.push({
        loc: routes[key][lang],
        lastmod: LAUNCH,
        changefreq: CHANGEFREQ[key] ?? 'monthly',
        priority: PRIORITY[key] ?? '0.7',
      });
    }
  }

  const locations = await getCollection('locations');
  for (const entry of locations.filter((item) => item.data.hasDetailPage)) {
    for (const lang of LANGS) {
      entries.push({
        loc: locationPath(entry.data.slug, lang),
        lastmod: LAUNCH,
        changefreq: 'monthly',
        priority: '0.8',
      });
    }
  }

  const posts = await getCollection('blog');
  for (const post of posts.filter((entry) => !entry.data.noindex)) {
    entries.push({
      loc: blogPostPath(postSlug(post.id), postLang(post.id)),
      lastmod: isoDate(post.data.updatedDate ?? post.data.publishedDate, LAUNCH),
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  for (const path of Object.values(deOnlyRoutes)) {
    entries.push({ loc: path, lastmod: LAUNCH, changefreq: 'yearly', priority: '0.3' });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) =>
      `  <url>\n    <loc>${SITE_URL}${entry.loc}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
  )
  .join('\n')}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
