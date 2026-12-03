// One-off image optimizer. Converts the site's large PNG/JPG sources to WebP and generates
// the social-sharing image and favicons. Outputs are committed; rerun only when adding or
// replacing images. Usage: node scripts/optimize-images.mjs
import { readdir, rm, stat, writeFile, mkdir } from 'node:fs/promises';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const imagesRoot = join(projectRoot, 'src', 'assets', 'images');
const publicRoot = join(projectRoot, 'public');

// Widest rendering is ~600 CSS px (half-width cards, modal photos), so 2x stays under these caps.
const MAX_WIDTH = { equipo: 800, default: 1200 };
// The surgery-journey strip is a wide, flat illustration shown full-width.
const WIDE_EXCEPTIONS = { 'h-pasos_cirugia_palette_highres-scaled.png': 2000 };

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => (entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)])),
  );
  return nested.flat();
}

async function convertSources() {
  const files = (await walk(imagesRoot)).filter((file) => /\.(png|jpe?g)$/i.test(file));

  for (const file of files) {
    const name = file.slice(dirname(file).length + 1);
    // logo.png is the master for favicons; it is kept and a small WebP copy is made for the UI.
    if (name === 'logo.png') continue;

    const folder = relative(imagesRoot, dirname(file)).split(/[\\/]/)[0];
    const maxWidth = WIDE_EXCEPTIONS[name] ?? MAX_WIDTH[folder] ?? MAX_WIDTH.default;
    const output = file.slice(0, -extname(file).length) + '.webp';
    const before = (await stat(file)).size;

    await sharp(file)
      .rotate()
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality: 80, effort: 6 })
      .toFile(output);

    await rm(file);
    const after = (await stat(output)).size;
    console.log(`${relative(projectRoot, output)}  ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB`);
  }
}

async function makeLogoAndIcons() {
  const logo = join(imagesRoot, 'logo.png');

  await sharp(logo).resize(160, 160).webp({ quality: 90 }).toFile(join(imagesRoot, 'logo-small.webp'));

  const icons = [
    ['favicon-32.png', 32],
    ['apple-touch-icon.png', 180],
    ['icon-192.png', 192],
    ['icon-512.png', 512],
  ];
  for (const [fileName, size] of icons) {
    // Icons get an opaque white tile so they read well on any browser or home-screen background.
    await sharp(logo)
      .resize(Math.round(size * 0.84), Math.round(size * 0.84), { fit: 'contain', background: '#ffffff' })
      .extend({
        top: Math.floor(size * 0.08),
        bottom: Math.ceil(size * 0.08),
        left: Math.floor(size * 0.08),
        right: Math.ceil(size * 0.08),
        background: '#ffffff',
      })
      .resize(size, size)
      .flatten({ background: '#ffffff' })
      .png()
      .toFile(join(publicRoot, fileName));
  }
}

async function makeOgImage() {
  const width = 1200;
  const height = 630;
  const heroSource = join(imagesRoot, 'home', 'h-hero.webp');
  const hero = await sharp(heroSource).resize(460, height, { fit: 'cover', position: 'centre' }).toBuffer();
  const logo = await sharp(join(imagesRoot, 'logo.png')).resize(96, 96).toBuffer();

  const text = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#fbf8f4"/>
      <rect x="0" y="0" width="12" height="${height}" fill="#7F2D45"/>
      <text x="72" y="250" font-family="Georgia, 'Times New Roman', serif" font-size="64" font-weight="700" fill="#103F3F">REDEP Chile</text>
      <text x="72" y="318" font-family="Georgia, 'Times New Roman', serif" font-size="34" fill="#2f2c26">Red de Endometriosis</text>
      <text x="72" y="362" font-family="Georgia, 'Times New Roman', serif" font-size="34" fill="#2f2c26">y Dolor Pélvico</text>
      <text x="72" y="450" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#5b564c">Equipo multidisciplinario · Valdivia, sur de Chile</text>
      <text x="72" y="540" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" fill="#7F2D45">redepchile.com</text>
    </svg>`;

  await sharp(Buffer.from(text))
    .composite([
      { input: logo, left: 72, top: 96 },
      { input: hero, left: width - 460, top: 0 },
    ])
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(join(publicRoot, 'og-image.jpg'));
}

async function makeManifest() {
  const manifest = {
    name: 'REDEP Chile — Red de Endometriosis y Dolor Pélvico',
    short_name: 'REDEP Chile',
    lang: 'es-CL',
    start_url: '/',
    display: 'browser',
    background_color: '#fbf8f4',
    theme_color: '#7F2D45',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
  await writeFile(join(publicRoot, 'site.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');
}

await mkdir(publicRoot, { recursive: true });
await convertSources();
await makeLogoAndIcons();
await makeOgImage();
await makeManifest();
console.log('Images, icons, og-image.jpg and site.webmanifest are ready.');
