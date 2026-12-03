# Google AdSense readiness checklist

FinoraFlow is built to be reviewable by Google AdSense. **Google makes the final decision; nothing here guarantees approval.** Do not apply until the checklist is honestly complete.

## 1. Content quality
- [ ] Read every guide in `content/articles.ts` and `content/articles-more.ts`. The 15 included articles are short (roughly 220–400 words). Google favours substantial, original, helpful content: **expand each to 800+ words with your own examples and experience before applying**, and add more articles over time.
- [ ] Remove or improve any page that feels thin.
- [ ] Make sure every tool page has explanatory text (it does) and that the calculators work (see tests).
- [ ] Do not copy competitor content. Do not publish auto-generated or spun text.
- [ ] Have a human editor review each article (see the Editorial Policy page).

## 2. Policy and trust pages (all exist as drafts)
About, Contact, Privacy Policy, Terms, Cookie Policy, Disclaimer, Editorial Policy, Advertising Disclosure, GDPR/Data Processing information, Security, Accessibility.
- [ ] Replace the `[Operator legal name and registered address]` markers in `content/pages.ts` with your real details. Do not invent a company.
- [ ] Have a qualified lawyer review the legal pages.
- [ ] The Contact page lists a WhatsApp link and, if you set `NEXT_PUBLIC_CONTACT_EMAIL`, an email address. Make sure you actually monitor them.

## 3. Navigation and UX
- [ ] Header and footer links all work (a link check script found none broken).
- [ ] No pop-ups, no misleading buttons, no ads near download or navigation controls.
- [ ] Mobile layout checked on a real phone.

## 4. Site ownership and domain
- [ ] Deploy to your own domain with HTTPS (see `docs/DEPLOYMENT.md`).
- [ ] Set `NEXT_PUBLIC_APP_URL` to the production domain.
- [ ] Verify the domain in Search Console (`docs/GOOGLE_SEARCH_CONSOLE.md`).

## 5. Apply
- [ ] Sign up at adsense.google.com with your site URL.
- [ ] Follow Google's instructions for site connection. If asked to place a snippet, use their current method; the app's own loader (`components/ads/adsense-script.tsx`) loads only after consent and only when a publisher ID is set.
- [ ] Wait for review. Do not click your own ads or ask others to.

## 6. After approval
1. Set `NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-…` (your real ID) in Vercel and redeploy.
2. Copy the exact record from AdSense > Sites > ads.txt into `ADSENSE_ADS_TXT_RECORD`. It is served at `/ads.txt`. Check it loads.
3. Create ad units in AdSense and replace the example `slot` strings in `AdSlot` usages (`app/tools/[slug]/page.tsx`, `app/blog/[slug]/page.tsx`) with real ad-unit IDs.
4. Ads currently appear only on article pages and calculator pages. **Never add `AdSlot` to the invoice, quotation or receipt editors, the document preview, or anything that prints or exports** (the print CSS also hides ads). Ads must never sit near the Download or Print buttons.

## 7. Consent (important)
- The built-in banner (`components/consent`) is a **basic custom banner, not a Google-certified Consent Management Platform (CMP)**. It keeps advertising and analytics off until the visitor opts in, remembers the choice, and offers a Privacy settings link in the footer.
- Google's current policy requires a **Google-certified CMP** (that supports the IAB TCF) when serving ads to users in the **EEA, UK and Switzerland**. Before enabling ads for that traffic, integrate a certified CMP (Google's own consent solution or a vendor on Google's list) and make sure it signals consent to Google.
- Confirm current requirements in Google's policy documentation; they change.
- Until a CMP is in place you can restrict ads to non-regulated regions or leave ads disabled.
- Personalised ads must not be served before the required consent.

## 8. Ongoing
Publish new useful articles regularly, update the "last updated" dates when you revise, keep the policy pages current, and monitor Search Console.
