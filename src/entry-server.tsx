/* eslint-disable react-refresh/only-export-components -- build-time entry, never loaded by the dev server */
/**
 * Build-time entry used only by scripts/prerender.mjs (never shipped to browsers). It renders each route
 * to static HTML and exposes the SEO builders so the prerender script can write <head> tags, robots.txt,
 * sitemap.xml and llms.txt from the same data as the pages.
 */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppShell />
      </StaticRouter>
    </StrictMode>,
  );
}

export { ROUTES, NOT_FOUND_META } from './seo/routes';
export { SITE, absoluteUrl } from './seo/site';
export { renderHead } from './seo/head';
export { buildJsonLd } from './seo/schema';
export { buildLlmsTxt, buildLlmsFullTxt } from './seo/llms';
