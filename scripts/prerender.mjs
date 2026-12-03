// Build-time prerendering. Runs after `vite build`:
//  1. builds src/entry-server.tsx for Node,
//  2. renders every route to static HTML with its own <head> (title, description, canonical, Open Graph, JSON-LD),
//  3. writes 404.html, robots.txt, sitemap.xml, llms.txt and llms-full.txt.
// Search engines and AI crawlers then receive full content without running JavaScript; the browser hydrates it.
import { execSync } from 'node:child_process';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const distRoot = join(projectRoot, 'dist');
const ssrRoot = join(projectRoot, 'dist-ssr');

const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const ROOT_DIV = '<div id="root"></div>';

const template = await readFile(join(distRoot, 'index.html'), 'utf8');
if (!SEO_BLOCK.test(template) || !template.includes(ROOT_DIV)) {
  throw new Error('dist/index.html is missing the <!--seo:start--> markers or the empty root div.');
}

await build({
  root: projectRoot,
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: ssrRoot,
    emptyOutDir: true,
    copyPublicDir: false,
  },
});

const server = await import(pathToFileURL(join(ssrRoot, 'entry-server.js')).href);
const { ROUTES, NOT_FOUND_META, SITE, absoluteUrl, render, renderHead, buildJsonLd, buildLlmsTxt, buildLlmsFullTxt } =
  server;

function page(meta, url, jsonLd) {
  const body = render(url);
  const html = template
    .replace(SEO_BLOCK, () => renderHead(meta, jsonLd).trimStart())
    .replace(ROOT_DIV, () => `<div id="root">${body}</div>`);
  const h1Count = (body.match(/<h1[\s>]/g) ?? []).length;
  if (h1Count !== 1) console.warn(`  ! ${url} has ${h1Count} <h1> elements (expected 1).`);
  return html;
}

const written = [];
for (const meta of ROUTES) {
  const file = meta.path === '/' ? join(distRoot, 'index.html') : join(distRoot, ...meta.path.split('/'), 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(meta, meta.path, buildJsonLd(meta)));
  written.push(meta.path);
}

await writeFile(join(distRoot, '404.html'), page(NOT_FOUND_META, '/404', undefined));

// ---- robots.txt ----------------------------------------------------------------
// Every crawler is welcome, AI assistants and model-training crawlers included (owner decision).
// AI user agents are listed explicitly so the policy is unambiguous to their operators.
const AI_AGENTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'meta-externalagent',
  'Amazonbot',
  'DuckAssistBot',
  'MistralAI-User',
  'CCBot',
];
const robots = `# ${SITE.name} — search engines and AI assistants are welcome to crawl this site.
User-agent: *
Allow: /
Disallow: /api/

${AI_AGENTS.map((agent) => `User-agent: ${agent}`).join('\n')}
Allow: /
Disallow: /api/

Sitemap: ${absoluteUrl('/sitemap.xml')}
`;
await writeFile(join(distRoot, 'robots.txt'), robots);

// ---- sitemap.xml ---------------------------------------------------------------
let lastmod;
try {
  lastmod = execSync('git log -1 --format=%cs', { cwd: projectRoot, stdio: ['ignore', 'pipe', 'ignore'] })
    .toString()
    .trim();
} catch {
  lastmod = new Date().toISOString().slice(0, 10);
}
const urls = ROUTES.filter((meta) => !meta.noindex).map(
  (meta) => `  <url>
    <loc>${absoluteUrl(meta.path)}</loc>
    <lastmod>${lastmod}</lastmod>${meta.changefreq ? `\n    <changefreq>${meta.changefreq}</changefreq>` : ''}${
      meta.priority !== undefined ? `\n    <priority>${meta.priority.toFixed(1)}</priority>` : ''
    }
  </url>`,
);
await writeFile(
  join(distRoot, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
);

// ---- llms.txt ------------------------------------------------------------------
await writeFile(join(distRoot, 'llms.txt'), buildLlmsTxt());
await writeFile(join(distRoot, 'llms-full.txt'), buildLlmsFullTxt());

await rm(ssrRoot, { recursive: true, force: true });

console.log(`Prerendered ${written.length} routes (${written.join(', ')}) plus 404.html.`);
console.log('Wrote robots.txt, sitemap.xml, llms.txt and llms-full.txt.');
