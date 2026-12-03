# Deployment guide

FinoraFlow is a static-friendly Next.js site. It needs **no database, no accounts and no API keys** to work.

## Run locally
```bash
npm install
cp .env.example .env.local      # optional: every variable is optional
npm run typecheck && npm run lint && npm test
npm run dev                     # http://localhost:3000
```
Use Node.js 20 or newer.

## GitHub
```bash
git init && git add . && git commit -m "FinoraFlow"
git branch -M main && git remote add origin https://github.com/YOU/finoraflow.git && git push -u origin main
```
`.env*` files are git-ignored (except `.env.example`).

## Vercel
1. Import the repository. Framework preset: Next.js (detected automatically).
2. Add the optional variables from `.env.example` (Production and Preview).
3. Deploy. Run `npm run build` locally first to catch errors.

## Custom domain
Vercel > Project > Settings > Domains > add your domain and follow the DNS instructions. Then set `NEXT_PUBLIC_APP_URL=https://your-domain` and redeploy so canonical URLs, `sitemap.xml` and `robots.txt` use it.

## Environment variables (all optional)
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_APP_URL` | Production domain (no trailing slash). Strongly recommended. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shown on the Contact page. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console meta-tag token. |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | Real `ca-pub-…` ID. Empty = no ads. |
| `ADSENSE_ADS_TXT_RECORD` | Exact line from AdSense, served at `/ads.txt`. |

## After deploy
Check `/`, `/invoice-generator`, `/quotation-maker`, `/receipt-maker`, `/sitemap.xml`, `/robots.txt` and `/ads.txt`. Then follow `docs/GOOGLE_SEARCH_CONSOLE.md` and `docs/ADSENSE_READINESS.md`.

## Verify layout on the real build
```bash
npm run build && npm start
npx playwright install chromium
BASE_URL=http://localhost:3000 npm run check:layout
```

## Maintaining content
- **Articles:** `content/articles.ts`, `content/articles-more.ts`. Unique slug, title, 90–175 character description, 3+ sections, related links, honest `updated` date when revised.
- **Calculators:** metadata in `content/tools.ts`, logic in `lib/tools/registry.ts`; add a test in `tests/tools.test.ts`.
- **Document generators:** SEO copy in `content/generators.ts`; templates in `components/docs/document-view.tsx` (preview/print) and `lib/docs/pdf.ts` (PDF download) with shared tokens in `lib/docs/templates.ts`. Change both renderers together.
- **Country pages:** `content/countries.ts`. Write distinct content; never state tax rates or thresholds.
- **Policy pages:** `content/pages.ts`. Get legal review and fill in the operator details.
