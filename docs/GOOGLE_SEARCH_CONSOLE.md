# Google Search Console setup

Nothing in this project is verified or indexed yet. These steps must be done with **your** Google account.

## 1. Add the property
1. Go to search.google.com/search-console and sign in.
2. Choose **Domain** property and enter your production domain (for example `example.com`).

## 2. Verify ownership: DNS TXT (recommended)
1. Search Console shows a TXT record (`google-site-verification=…`).
2. Add it at your DNS provider (or in Vercel > Domains if Vercel manages DNS) for the root domain.
3. Wait for DNS to propagate (minutes to hours) and click **Verify**.

## 3. Alternative: HTML meta tag
1. Add a **URL-prefix** property for `https://your-domain`.
2. Choose **HTML tag** and copy only the `content` value of the tag.
3. Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to that value in Vercel and redeploy. The tag is added to every page's `<head>` automatically. Never invent a token.
4. Click **Verify**.

## 4. Submit the sitemap
In **Sitemaps**, enter `sitemap.xml` and submit. It is generated at `https://your-domain/sitemap.xml` and includes all public pages, tools, country pages and articles. `robots.txt` also references it. Confirm `NEXT_PUBLIC_APP_URL` is your production domain, otherwise sitemap and canonical URLs will point to the wrong host.

## 5. Inspect key pages
Use **URL Inspection** on `/`, `/invoice-generator`, `/quotation-maker`, `/receipt-maker`, a calculator page, a country page and an article. Check "Page is indexable" and that the canonical is the one you expect.

## 6. Request indexing
For new or updated important pages, click **Request indexing**. Do not spam requests; Google crawls the sitemap on its own.

## 7. Monitor
- **Pages** report: indexed vs not indexed and why.
- **Sitemaps**: status and discovered URL count.
- **Core Web Vitals** and **Page Experience**: check mobile and desktop.
- **Performance**: queries, pages, countries.

## 8. Fixing common indexing issues
- *Discovered, currently not indexed / Crawled, currently not indexed*: usually content quality or low site authority. Improve and expand the page, add internal links, be patient.
- *Duplicate without user-selected canonical*: check the page's canonical tag and that you are not serving the same content on several URLs.
- *Blocked by robots.txt*: nothing is blocked; every page is public. If you see this, check that robots.txt was not overridden.
- *Excluded by noindex*: no page is noindex. If you see this, a page template was edited by mistake.
- *404*: fix or redirect the URL, or remove it from the sitemap.

## Note on languages
Only English pages exist, so hreflang lists `en` and `x-default` only. Add other locales only after real translations are published.
