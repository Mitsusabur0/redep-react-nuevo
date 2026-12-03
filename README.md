# redep-react-new

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-fhzsrmtn)

## Contact form deployment

Follow [FORM_DEPLOYMENT.md](FORM_DEPLOYMENT.md) to activate the Hostinger-hosted contact form. It covers Cloudflare Turnstile, authenticated Hostinger SMTP from `formularios@redepchile.com` to `contacto@redepchile.com`, private configuration outside `public_html`, the production build, upload, and verification. The validated visitor address is used only as `Reply-To`.

The ordered implementation and verification record is in [form_security_implementation.md](form_security_implementation.md).

## SEO and AI-assistant visibility

Pages are prerendered to static HTML at build time, with per-page metadata, structured data, `robots.txt`, `sitemap.xml` and `llms.txt`. See [SEO.md](SEO.md) for how it works and the post-deployment checks, and [SEO_CONTENT_REVIEW.md](SEO_CONTENT_REVIEW.md) for the clinical copy awaiting approval.


