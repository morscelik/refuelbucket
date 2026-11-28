/**
 * Turns the white-background studio pack shots into the warm, dark scene
 * imagery the brand direction calls for.
 *
 * The photo set we have is all shot on a white sweep. Dropped straight onto
 * a near-black page they read as bright rectangles, and simply darkening
 * them produces flat grey. Compositing a warm radial vignette over a
 * saturation- and contrast-boosted base instead turns the white sweep into
 * a lit backdrop, so the food keeps its glow while the edges fall to black.
 *
 * Run after adding or replacing a source photo:
 *   node scripts/build-scenes.mjs
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

// src/assets/products/ is where a scene's source photo would live once the
// real menu has matching photography; until then every source is the pool.
const POOL = 'src/assets/products-pool';
const SCENE = 'src/assets/scene';
const OG = 'public/og';
const BLOG = 'public/blog';

mkdirSync(SCENE, { recursive: true });
mkdirSync(OG, { recursive: true });
mkdirSync(BLOG, { recursive: true });

/** Warm radial vignette: bright warm centre, near-black corners. */
function vignette(width, height, { cx = 52, cy = 48, radius = 60 } = {}) {
  return Buffer.from(
    `<svg width="${width}" height="${height}">
      <defs>
        <radialGradient id="g" cx="${cx}%" cy="${cy}%" r="${radius}%">
          <stop offset="0%" stop-color="#9c3d1c" stop-opacity="0.12"/>
          <stop offset="42%" stop-color="#170c06" stop-opacity="0.62"/>
          <stop offset="100%" stop-color="#070403" stop-opacity="0.93"/>
        </radialGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#g)"/>
    </svg>`,
  );
}

async function scene(from, to, width, height, opts = {}) {
  await sharp(from)
    .resize(width, height, { fit: 'cover', position: opts.position ?? 'centre' })
    .modulate({ brightness: 1.12, saturation: 1.4 })
    .linear(1.15, -12)
    .composite([{ input: vignette(width, height, opts), blend: 'over' }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(to);
  console.log('->', to);
}

/**
 * Plain crop, no vignette/spotlight compositing — just a straight resize
 * with a light touch of contrast and saturation. Used where the product
 * sits inside a rounded card on the page, so the card edge does the framing
 * instead of a baked-in dark gradient.
 */
async function plain(from, to, width, height, opts = {}) {
  await sharp(from)
    .resize(width, height, { fit: 'cover', position: opts.position ?? 'centre' })
    .modulate({ brightness: 1.02, saturation: 1.08 })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(to);
  console.log('->', to);
}

// Section imagery. The hero itself now reuses a raw product photo with a
// CSS filter (see Hero.astro) rather than a pre-baked scene, matching the
// original single-page site's treatment.
await plain(`${POOL}/DSCF7776.jpg`, `${SCENE}/why.jpg`, 1100, 1100);
await scene(`${POOL}/DSCF7794.jpg`, `${SCENE}/story.jpg`, 1000, 1250, { cy: 45 });

// Homepage "Unsere Geschichte" collage — two overlapping photos, carried
// over from the original site's about-us composition.
await plain(`${POOL}/DSCF7751.jpg`, `${SCENE}/story-collage-1.jpg`, 900, 900);
await plain(`${POOL}/DSCF7628.jpg`, `${SCENE}/story-collage-2.jpg`, 800, 800);

// Open Graph (1200×630) — same treatment so social previews match the site
await scene(`${POOL}/DSCF7751.jpg`, `${OG}/default.jpg`, 1200, 630);

const blogScenes = [
  [`${POOL}/DSCF7776.jpg`, 'halal-fast-food-wiesbaden'],
  [`${POOL}/DSCF7833.jpg`, 'franchise-wiesbaden-hessen'],
  [`${POOL}/DSCF7584.jpg`, 'auf-bestellung-frittiert'],
  [`${POOL}/DSCF7723.jpg`, 'allergene-speisekarte'],
  [`${POOL}/DSCF7646.jpg`, 'vegane-optionen'],
  [`${POOL}/DSCF7628.jpg`, 'lieferung-abholung'],
];

for (const [from, name] of blogScenes) {
  await scene(from, `${BLOG}/${name}.jpg`, 1200, 630);
}

// App icons on the brand ground colour
for (const size of [192, 512]) {
  await sharp('src/assets/logos/rounded-logo.png')
    .resize(size, size, { fit: 'contain', background: { r: 13, g: 9, b: 8, alpha: 1 } })
    .png()
    .toFile(`public/icon-${size}.png`);
}

console.log('scenes rebuilt');
