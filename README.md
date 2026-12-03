# FinoraFlow

A completely free toolkit for business documents: **invoice, quotation and receipt generators** with logo upload, five A4 templates, PDF download and printing, plus 17 free finance calculators. **No login, no account, no database, no payment.** Everything runs in the browser. Built with Next.js (App Router) and TypeScript.

> **Status:** the checks below were run in a sandbox without network access, so `npm install`, `next build`, ESLint and Vitest have **not** been run on this exact project. See `PROJECT_PROGRESS.md` for exactly what was and was not verified.

## Features
- Invoice generator, quotation maker, receipt generator
- Logo upload (PNG/JPG/WebP, processed locally, kept in proportion), five templates
- Download A4 PDF (client-side, `pdf-lib`), multi-page, or print directly
- Local drafts in IndexedDB: save, reopen, duplicate, delete, JSON export/import, "Delete my local data"
- 17 calculators (VAT, sales tax, discount, margin, markup, break-even, hourly and project rates, loan, compound interest, manual-rate currency, and more)
- 15 articles, 11 country pages, trust/policy pages, sitemap, robots, ads.txt, consent banner, Search Console tag
- Responsive from 360 px to 1920 px

## Run locally
```bash
npm install
npm run typecheck && npm run lint && npm test
npm run dev          # http://localhost:3000
```
Every environment variable is optional (see `.env.example`).

## Privacy model
Documents, customer details and logos never leave the browser. Saved drafts stay in IndexedDB on that device and are not synced. The site uses no database or authentication.

## Docs
- `docs/DEPLOYMENT.md`: GitHub, Vercel, custom domain, maintaining content
- `docs/GOOGLE_SEARCH_CONSOLE.md`: verification, sitemap, indexing
- `docs/ADSENSE_READINESS.md`: checklist, ads.txt, consent and CMP requirements

## Known limitations
- The downloaded PDF uses standard PDF fonts, so it supports Latin characters (and shows a warning). For Arabic, Urdu, Chinese etc. use Print > Save as PDF.
- PDFs show currency ISO codes (for example EUR 1,250.00) rather than symbols.
- The HTML preview/print and the PDF are two renderers kept in step manually.
- The consent banner is not a Google-certified CMP; required for ads in the EEA, UK and Switzerland.
- Articles are short (about 220-400 words); expand before applying to AdSense.
- Legal pages are drafts with operator details to fill in.
- Only English is available, so hreflang lists `en` and `x-default` only.

Designed & Developed by Syyed Muhammad Irshad
Cell & WhatsApp: +923218100537
