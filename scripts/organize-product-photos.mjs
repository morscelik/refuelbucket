/**
 * One-time migration: takes the 36 real product photos the owner dropped
 * into src/assets/products/ (flat, oddly-named, black background, JPG) and:
 *   1. sorts them into src/assets/products/<category>/ subfolders that
 *      match the menu's own category slugs,
 *   2. renames each to the exact slug of the menu item it depicts,
 *   3. converts to WebP,
 *   4. wires the result into that item's JSON (`image` + `imageAlt`),
 *   5. deletes the original JPGs.
 *
 * A few photos don't depict any real menu item (a promo hero shot, a
 * fries+drink combo, a spare nugget shot, a green drink that isn't on the
 * menu) — those are converted too but land in products-pool/ instead,
 * same as any other not-yet-assigned photo.
 *
 * Run once: node scripts/organize-product-photos.mjs
 */
import sharp from 'sharp';
import { readFileSync, writeFileSync, mkdirSync, unlinkSync, existsSync } from 'node:fs';

const SRC = 'src/assets/products';
const POOL = 'src/assets/products-pool';
const MENU = 'src/content/menu';

// [source filename in src/assets/products/, category, menu item slug]
const MAPPED = [
  ['cheeseburger_900x600.jpg', 'burger', 'cheeseburger'],
  ['special_burger_900x600.jpg', 'burger', 'refuel-spezialburger'],
  ['grilled_chicken_burger_900x600.jpg', 'burger', 'gegrillter-haehnchen-burger'],
  ['kids_menu_900x600.jpg', 'burger', 'kinder-menue'],

  ['chicken_wrap_900x600.jpg', 'wraps', 'wrap-knuspriges-haehnchen'],
  ['chicken_wrap_large_900x600.jpg', 'wraps', 'wrap-hamburger-style'],
  ['grilled_chicken_wrap_900x600.jpg', 'wraps', 'wrap-gegrilltes-haehnchen'],
  ['fishburger_wrap_900x600.jpg', 'wraps', 'wrap-fishburger-style'],
  ['vegan_wrap_900x600.jpg', 'wraps', 'wrap-vegan'],

  ['crispy_chicken_900x600.jpg', 'knuspriges-haehnchen', 'knuspriges-haehnchen-200g'],
  ['chicken_schnitzel_with_fries_900x600.jpg', 'knuspriges-haehnchen', 'haehnchenschnitzel'],
  ['wings_with_fries_900x600.jpg', 'knuspriges-haehnchen', 'wings-classic'],
  ['chicken_with_fries_900x600.jpg', 'knuspriges-haehnchen', 'wasabi-knuspriges-haehnchen'],

  ['mixed_meal_900x600.jpg', 'pfannen-gerichte', 'mexikanisches-haehnchen'],

  ['penne_pasta_900x600.jpg', 'nudeln', 'penne-alfredo'],

  ['grilled_halloumi_salad_900x600.jpg', 'salate', 'gegrillter-halloumi'],

  ['mozzarella_sticks_900x600.jpg', 'vorspeisen', 'mozzarella-stick'],
  ['nuggets_900x600.jpg', 'vorspeisen', 'nugget'],
  ['onion_rings_900x600.jpg', 'vorspeisen', 'zwiebelringe'],
  ['fries_900x600.jpg', 'vorspeisen', 'pommes-gross'],
  ['naturlich_box_900x600.jpg', 'vorspeisen', 'naeturlich-box'],

  ['bbq_sauce_900x600.jpg', 'sossen', 'bbq-sosse'],
  ['garlic_sauce_900x600.jpg', 'sossen', 'knoblauch-sosse'],
  ['ketchup_900x600.jpg', 'sossen', 'ketchup'],
  ['mayonnaise_900x600.jpg', 'sossen', 'mayonnaise'],
  ['samurai_sauce_900x600.jpg', 'sossen', 'samurai-sosse'],
  ['sweet_chilli_sauce_900x600.jpg', 'sossen', 'sweet-chilly-sosse'],
  ['sweet_sour_sauce_900x600.jpg', 'sossen', 'suess-sauer-sosse'],
  ['yuppi_sauce_900x600.jpg', 'sossen', 'yuppi-sosse'],

  ['ayran_900x600.jpg', 'getraenke', 'ayran'],
  ['coffee_900x600.jpg', 'getraenke', 'cappuccino'],
  ['soft_drinks_900x600.jpg', 'getraenke', 'softgetraenke'],
];

// Photos with no matching menu item — converted, kept in the pool.
const UNMAPPED = [
  ['burger_hero_900x600.jpg', 'burger-hero.webp'],
  ['fries_and_drink_900x600.jpg', 'fries-and-drink-combo.webp'],
  ['chicken_nuggets_with_fries_900x600.jpg', 'chicken-tenders-with-fries.webp'],
  ['green_drink_900x600.jpg', 'green-drink-unused.webp'],
];

async function toWebp(from, to) {
  mkdirSync(to.slice(0, to.lastIndexOf('/')), { recursive: true });
  await sharp(from).resize(900, 600, { fit: 'cover' }).webp({ quality: 82 }).toFile(to);
}

for (const [file, category, slug] of MAPPED) {
  const from = `${SRC}/${file}`;
  const to = `${SRC}/${category}/${slug}.webp`;
  await toWebp(from, to);

  const jsonPath = `${MENU}/${slug}.json`;
  if (!existsSync(jsonPath)) {
    console.warn(`! no menu item for slug "${slug}" (from ${file}) — skipped JSON update`);
    continue;
  }
  const data = JSON.parse(readFileSync(jsonPath, 'utf8'));
  data.image = `${category}/${slug}.webp`;
  data.imageAlt = data.name;
  writeFileSync(jsonPath, JSON.stringify(data, null, 2) + '\n');
  console.log('->', to, `(${slug}.json updated)`);
}

for (const [file, target] of UNMAPPED) {
  await toWebp(`${SRC}/${file}`, `${POOL}/${target}`);
  console.log('->', `${POOL}/${target}`, '(unassigned, pool)');
}

// Delete every original JPG now that all 36 have a WebP counterpart.
for (const [file] of [...MAPPED.map(([f]) => [f]), ...UNMAPPED]) {
  const p = `${SRC}/${file}`;
  if (existsSync(p)) unlinkSync(p);
}

console.log(`\nDone: ${MAPPED.length} wired into menu items, ${UNMAPPED.length} parked in products-pool/.`);
