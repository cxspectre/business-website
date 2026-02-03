# SEO Setup

This document summarizes the SEO configuration for Tanja Drefke Consult.

## Environment

Set your live site URL (no trailing slash) so canonical URLs, Open Graph, sitemap, and robots use the correct domain:

```env
NEXT_PUBLIC_SITE_URL=https://www.tanjadrefkeconsult.com
```

Add this to `.env.local` for local builds and configure it in your hosting platform for production.

## What’s in place

### 1. **Root metadata** (`app/layout.tsx`)
- **metadataBase** – Used for absolute URLs (OG, canonical, sitemap).
- **Title** – Default: "Tanja Drefke Consult | Enterprise Transformation & Strategy"; template: "%s | Tanja Drefke Consult" for subpages.
- **Description** – Default meta description with main value proposition.
- **Keywords** – enterprise transformation, digital transformation consulting, change management, IT strategy, etc.
- **Open Graph** – `type`, `locale`, `url`, `siteName`, `title`, `description`.
- **Twitter** – `summary_large_image`, `title`, `description`.
- **Robots** – `index: true`, `follow: true`.
- **Canonical** – Default canonical URL from `metadataBase`.

### 2. **Page-level metadata**
Each main route has its own `title` and `description` (and OG where useful):

- **Home** (`/`) – Enterprise Transformation & Strategy.
- **About** (`/about/`) – Leadership & expertise.
- **Services** (`/services/`) – Enterprise transformation services.
- **Contact** (`/contact/`) – Get in touch, response time, expertise.
- **TheTanjaRoom** (`/thetanjaroom/`) – Programs and offerings.
- **Case Studies** (`/case-studies/`) – Transformation stories (coming soon).
- **Privacy** (`/privacy/`) – Privacy policy.
- **Imprint** (`/imprint/`) – Legal imprint.

### 3. **Structured data**
- **Organization** JSON-LD in `components/seo/json-ld.tsx` – Name, URL, description. Rendered in the root layout.

### 4. **Sitemap & robots**
- **`app/sitemap.ts`** – Build-time sitemap: home, about, services, contact, thetanjaroom, case-studies, imprint, privacy. Uses `NEXT_PUBLIC_SITE_URL`.
- **`app/robots.ts`** – Allows all user agents on `/`, points to `/sitemap.xml`.

**Note:** With `output: 'export'` (static export), sitemap/robots generation can behave differently. If `/sitemap.xml` or `/robots.txt` are missing after build, add static `public/sitemap.xml` and `public/robots.txt` and reference `NEXT_PUBLIC_SITE_URL` there (e.g. in deployment scripts).

## Optional next steps

- **OG/Twitter images** – Add `openGraph.images` and `twitter.images` in layout or per-page metadata (e.g. `/images/og.jpg`).
- **More structured data** – e.g. `WebSite`, `LocalBusiness`, or `Person` for Tanja if you want richer snippets.
- **Social links** – If you add profiles (LinkedIn, Twitter, etc.), add them to the Organization JSON-LD `sameAs` array and to the footer.
- **Analytics** – Add Google Search Console and verify the domain; submit sitemap URL there after deployment.
