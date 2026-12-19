# Shilpan Wire & Cable — Website

Company website for **Shilpan Wire & Cable**, an insulated copper winding wire manufacturer in Dahegam, Gandhinagar, Gujarat.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · plain CSS · self-hosted fonts (Fontsource). Every page is statically prerendered.

## Pages
`/` Home · `/about` · `/services` · `/contact`, plus generated `sitemap.xml`, `robots.txt` and `manifest.webmanifest`.

## Features
- Curtain page transitions, split-word headline reveals, scroll reveals, counters, hero slider (swipe, keys, autoplay pause when hidden)
- Light / dark theme with circular wipe (remembers choice, follows system by default)
- Fully responsive, reduced-motion support, skip link, keyboard-friendly menu
- SEO: per-page metadata, canonical URLs, Open Graph / Twitter cards, JSON-LD (Organization, LocalBusiness, WebSite, WebPage, BreadcrumbList, FAQPage)

## Develop
```bash
npm install
npm run dev
```

## Deploy (Vercel)
Live at https://shilpan.surveyconsolution.com (CNAME at Hostinger → Vercel). To move to another domain, set
`NEXT_PUBLIC_SITE_URL=https://your-domain` so canonical URLs, sitemap and schema use it.
