/**
 * Guards the one asset rule that is easy to break and expensive to miss.
 *
 * `MenuBoard.astro` eagerly globs `src/assets/products/**\/*.webp`. Anything
 * in that folder is therefore imported by the build — and any imported
 * image that never reaches an `<Image>` component is copied into `dist/`
 * at full size, unoptimised. Seven stray photos once turned a 3.6 MB build
 * into 90 MB, so this runs before every build instead of relying on memory.
 *
 * Photos live in `src/assets/products/<category>/<menu-item-slug>.webp` —
 * the same category and slug as the JSON file that references them via
 * `image: "<category>/<slug>.webp"`. Photos not yet assigned to a menu
 * item belong in `src/assets/products-pool/`.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';

const PRODUCTS = 'src/assets/products';
const MENU = 'src/content/menu';

function listWebpRecursive(dir, prefix = '') {
  let out = [];
  for (const entry of readdirSync(dir)) {
    const full = `${dir}/${entry}`;
    if (statSync(full).isDirectory()) {
      out = out.concat(listWebpRecursive(full, `${prefix}${entry}/`));
    } else if (entry.endsWith('.webp')) {
      out.push(`${prefix}${entry}`);
    }
  }
  return out;
}

const referenced = new Set(
  readdirSync(MENU)
    .filter((file) => file.endsWith('.json'))
    .map((file) => JSON.parse(readFileSync(`${MENU}/${file}`, 'utf8')).image)
    .filter(Boolean),
);

const present = listWebpRecursive(PRODUCTS);

const orphans = present.filter((file) => !referenced.has(file));
const missing = [...referenced].filter((file) => !present.includes(file));

let failed = false;

if (orphans.length) {
  failed = true;
  console.error(
    `\n✗ ${orphans.length} photo(s) in ${PRODUCTS} are not used by any menu item.\n` +
      `  They would be copied into dist/ unoptimised. Move them to src/assets/products-pool/:\n` +
      orphans.map((f) => `    ${f}`).join('\n'),
  );
}

if (missing.length) {
  failed = true;
  console.error(
    `\n✗ ${missing.length} menu item(s) reference a photo that is not in ${PRODUCTS}:\n` +
      missing.map((f) => `    ${f}`).join('\n'),
  );
}

if (failed) process.exit(1);

console.log(`✓ assets: ${present.length} product photo(s), all referenced by menu content`);
