# FinoraFlow: Project Progress

Legend: **VERIFIED** = actually run and passed here | **NOT VERIFIED** = written but never run

## Product
Completely free, no login, no account, no database, no payment. All processing in the browser. Removed: Supabase (auth, database, migrations), Stripe, plans, dashboards, contact-form storage. A search of the source finds no references to them.

## What was verified (and how)
Everything below was run in a sandbox with no network, using Chromium (Playwright), Node, esbuild, `pdf-lib`, `pdfjs-dist` and a compatibility shim for Vitest.
- **VERIFIED** 18 unit test cases from `tests/` (finance, 17 calculators, content integrity, document totals, JSON import/export validation, PDF generation) executed through a Vitest-compatible shim. Real Vitest has not been run.
- **VERIFIED** PDF engine: 46 PDFs generated (3 document types x 5 templates x with/without logo, 3 and 45 items) and read back with an independent PDF parser: A4 size, page counts, all items present, totals on the last page, logo embedded, nothing outside the page, page numbers. A visual review found and fixed overlapping table columns and a misplaced logo box.
- **VERIFIED** 58 end-to-end browser checks on the real components: logo upload (PNG, WebP, JPG accepted; GIF rejected; aspect ratio preserved), live totals, adding/removing/duplicating items, all five templates switch and keep the logo, PDF download (file name, content, logo, multi-page), print output (A4, multi-page, hides navigation, forms and buttons), draft save/reopen/edit/duplicate/delete, JSON export, import (valid, tampered and non-JSON files), "Delete my local data", remembered business details, quotation and receipt PDFs, non-Latin text warning, calculator Reset and invalid input, no uncaught page errors.
- **VERIFIED** responsive layout: 19 routes at 360x800, 390x844, 768x1024, 1024x768, 1366x768, 1440x900 and 1920x1080 = 133 checks, 0 horizontal overflow, 0 render failures.
- **VERIFIED** all internal links resolve; TypeScript compiler finds no syntax errors.

## What was NOT verified
- `npm install`, `npm run typecheck`, `npm run lint`, `npm test` (real Vitest) and `npm run build` have never been run on this project. Type-correctness is unverified because React/Next types were not installed.
- The browser tests used a harness that bundles the real pages with stubs for Next.js (Link, navigation, fonts) and compiled Tailwind with a v4 engine reading the v3-style config, with system fonts. Re-check on the real build with `npm run check:layout`.
- The 45 Lucide icon names were stubbed in the harness; all are believed to exist in lucide-react 0.468 but this was not confirmed offline.
- Printing was verified through Chromium's print-to-PDF, not through a physical printer or other browsers (Safari, Firefox).
- Mobile Safari/Android browsers, IndexedDB in private mode and real file pickers were not tested.
- Google AdSense, Search Console and ads.txt on a real domain; Lighthouse/Core Web Vitals.

## Known limitations
- Downloaded PDF uses standard fonts: Latin characters only (a warning is shown; Print > Save as PDF keeps every script). PDFs show currency codes instead of symbols.
- The HTML preview/print and the PDF renderer are separate and must be kept in step manually.
- Consent banner is not a Google-certified CMP (needed for ads in EEA/UK/CH).
- 15 articles are short (about 220-400 words): expand before an AdSense application.
- Legal pages are drafts with operator details to fill in.
- English only; hreflang lists `en` and `x-default`.
- On the three editor pages the touch-target probe still flags four items under 32 px: two visually hidden file inputs and a checkbox (each wrapped in a 44 px label) and one inline text link in a paragraph (the Privacy Policy link). Verified by listing them.

## Needs your accounts
Production domain/Vercel, Search Console, AdSense (publisher ID, ads.txt record, certified CMP).
