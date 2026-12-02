# SEO and AI-assistant visibility

How redepchile.com is made readable to search engines (Google, Bing) and AI assistants (ChatGPT, Claude, Perplexity, Gemini), and what to check when deploying.

New clinical copy written for this work must be approved by a REDEP clinician first: see [SEO_CONTENT_REVIEW.md](SEO_CONTENT_REVIEW.md).

## How it works

The site is a React app, but `npm run build` now **prerenders every page to static HTML** (`scripts/prerender.mjs`). Crawlers that don't run JavaScript, which includes most AI crawlers, receive the full text; browsers then hydrate it into the normal interactive app.

| Piece | Where | What it does |
| --- | --- | --- |
| Route registry | `src/seo/routes.ts` | Title, description, breadcrumb label and sitemap settings for every page. Single source for everything below. |
| Prerender | `scripts/prerender.mjs`, `src/entry-server.tsx` | Writes `dist/<route>/index.html` with real content and per-page `<head>` tags, plus `404.html`. |
| Head tags | `src/seo/head.ts`, `src/seo/usePageMeta.ts` | Canonical URL, robots, Open Graph/Twitter cards; kept in sync during in-app navigation. |
| Structured data | `src/seo/schema.ts` | JSON-LD: `MedicalOrganization`, `WebSite`, `MedicalWebPage`, `MedicalCondition`, `SurgicalProcedure`, `FAQPage`, `Person` (team), `BreadcrumbList`. Built from `src/data/content.tsx`. |
| AI files | `src/seo/llms.ts` | `dist/llms.txt` (summary index) and `dist/llms-full.txt` (all site text as Markdown). |
| Crawl files | `scripts/prerender.mjs` | `dist/robots.txt` (all crawlers allowed, AI crawlers included) and `dist/sitemap.xml`. |
| Server rules | `server/public-root.htaccess`, `server/assets.htaccess` | 301 to `https://redepchile.com` (no www, no trailing slash), prerendered routes, real 404s, caching. |
| Images | `scripts/optimize-images.mjs` | One-off WebP conversion, favicons, `public/og-image.jpg`. Rerun with `npm run optimize-images` after adding PNG/JPG images. |

On `/problemas-clinicos` and `/cirugias`, every topic is in the HTML; the selector only shows and hides panels. Keep it that way: content that only appears after a click is invisible to most crawlers.

## Adding or changing a page

1. Add the `<Route>` in `src/App.tsx`.
2. Add an entry to `ROUTES` in `src/seo/routes.ts` (title under ~60 characters, description around 150).
3. Optionally add page-specific structured data in `buildJsonLd` (`src/seo/schema.ts`).
4. `npm run build`. The prerender step warns if a page doesn't have exactly one `<h1>`.

Content edits in `src/data/content.tsx` (conditions, surgeries, FAQs, team) flow automatically into the pages, structured data and `llms.txt`.

## Deploying

Build and upload exactly as described in [FORM_DEPLOYMENT.md](FORM_DEPLOYMENT.md). Additionally:

- Upload the **whole** `dist` contents, including the hidden `dist/.htaccess` and `dist/assets/.htaccess`.
- The new `.htaccess` redirects `www` and `http` to `https://redepchile.com`. If hPanel's "Force HTTPS" is also on, that's fine. If you ever see a redirect loop, comment out rule 1 in `.htaccess` and rely on hPanel's setting.
- Purge Hostinger/CDN caches after uploading.

### Checks after each deployment

```powershell
curl.exe -sI http://www.redepchile.com/cirugias        # 301 -> https://redepchile.com/cirugias
curl.exe -sI https://redepchile.com/cirugias/          # 301 -> https://redepchile.com/cirugias
curl.exe -sI https://redepchile.com/no-existe          # 404
curl.exe -s  https://redepchile.com/robots.txt
curl.exe -s -A "GPTBot" https://redepchile.com/problemas-clinicos | Select-String "Adenomiosis"
```

Then test a page in [Google's Rich Results Test](https://search.google.com/test/rich-results) and the [Schema.org validator](https://validator.schema.org/), and run Lighthouse (mobile) on the home page.

## Off-site steps (not code, but they matter as much)

1. **Google Search Console**: verify `redepchile.com` (DNS record in hPanel), submit `https://redepchile.com/sitemap.xml`, and use "URL inspection → Request indexing" on the main pages.
2. **Bing Webmaster Tools**: import from Search Console and submit the sitemap. ChatGPT search and Microsoft Copilot rely heavily on Bing's index.
3. **Google Business Profile** for REDEP in Valdivia, with the same name, email, WhatsApp number and website as the site. This drives local results such as "endometriosis Valdivia" and the map pack.
4. **Consistent listings**: make every professional's external profile (Doctoralia, Clínica Alemana Valdivia, personal sites linked from the Equipo page) mention and link to REDEP Chile at redepchile.com. Consistent mentions across sites are how AI assistants learn to associate REDEP with these conditions.
5. Add real Instagram/YouTube URLs in `SOCIAL_LINKS` (`src/data/content.tsx`) once they exist.

`llms.txt` is a proposed convention that some AI tools read; the major assistants mostly rely on normal crawling. The prerendered HTML, the robots.txt policy, the structured data and Bing indexing are what make the biggest difference.
