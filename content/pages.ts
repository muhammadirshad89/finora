export interface Section { h2: string; p?: string[]; ul?: string[] }
export interface ContentPage {
  slug: string; title: string; description: string; h1: string; intro: string;
  sections: Section[]; related?: { href: string; label: string }[]; legal?: boolean;
}

const LEGAL_NOTE = "Draft for review: this document is a starting draft and must be reviewed by qualified legal counsel before FinoraFlow is launched commercially.";
const OPERATOR = "[Operator legal name and registered address: to be completed by the site owner before launch]";
const L = (href: string, label: string) => ({ href, label });
const core = [L("/invoice-generator", "Invoice generator"), L("/quotation-maker", "Quotation maker"), L("/receipt-maker", "Receipt maker"), L("/tools", "Free calculators")];

export const contentPages: ContentPage[] = [
  {
    slug: "features", title: "Features: free invoice, quotation and receipt maker", description: "What FinoraFlow offers: invoice, quotation and receipt generators with logo upload, five templates, PDF download, printing, local drafts and free calculators.",
    h1: "Everything FinoraFlow offers", intro: "FinoraFlow is a free toolkit for business documents and quick financial calculations. There is no account, no login and no payment, and your documents are created in your browser.",
    sections: [
      { h2: "Invoice, quotation and receipt generators", p: ["Create the three documents most small businesses need. Add multiple items with quantity, unit price, discount and tax, and see totals update as you type."] },
      { h2: "Your logo, five templates", p: ["Upload a PNG, JPG or WebP logo and it appears in the preview, in the PDF and when you print. Switch instantly between Modern Professional, Minimal Clean, Corporate, Elegant and Simple Classic. Every template uses A4."] },
      { h2: "PDF download and printing", p: ["Download an A4 PDF made in your browser, or print directly. Long documents continue onto extra pages with the table header repeated. For text in scripts such as Arabic or Urdu, print and choose “Save as PDF”."] },
      { h2: "Save drafts on your device", p: ["Save, reopen, duplicate and delete drafts, and export or import a JSON backup. Drafts live only in your browser and are not synced across devices. You can delete all local data at any time."] },
      { h2: "17 free calculators", p: ["VAT, sales tax, discounts, profit margin, markup, break-even, hourly and freelance rates, loan payments, compound interest and a manual-rate currency calculator, all with instant results."] },
      { h2: "Privacy-friendly by design", p: ["Your business details, customer details and logo are not uploaded. See the Security page for what that does and does not protect against."] },
    ],
    related: core,
  },
  {
    slug: "online-invoice-software", title: "Online invoice generator: free, no sign-up", description: "Create invoices online without registering. Add a logo, items, tax and discounts, then download a PDF or print. Free, private and works on any device.",
    h1: "Online invoice generator without sign-up", intro: "Send a professional invoice from any browser in minutes, with nothing to install and no account to create.",
    sections: [
      { h2: "Why use a browser-based invoice tool", ul: ["Nothing to install or register", "Works on phone, tablet and desktop", "Your details are not uploaded", "Clean A4 documents you can download or print"] },
      { h2: "What you can add", ul: ["Business and customer details", "Your logo", "Unlimited line items with discount and tax", "Payment terms, notes and terms and conditions", "27 currencies"] },
      { h2: "What it does not do", p: ["It does not send invoices by email, collect payments or sync between devices. It creates the document; you send it and track payment yourself."] },
    ],
    related: [L("/invoice-generator", "Create an invoice"), L("/freelancer-invoice-software", "Freelancer invoicing"), L("/blog/how-to-create-a-professional-business-invoice", "Guide: professional invoices")],
  },
  {
    slug: "freelancer-invoice-software", title: "Free invoice maker for freelancers", description: "A free invoice, quotation and receipt maker for freelancers and consultants, with logo upload, multiple currencies and rate calculators. No account needed.",
    h1: "Free invoicing tools for freelancers", intro: "Freelancers need to quote clearly, bill promptly and show proof of payment. FinoraFlow gives you all three documents, and calculators to set your rates.",
    sections: [
      { h2: "A document for each stage", ul: ["Quotation to agree price and scope", "Invoice to request payment", "Receipt to confirm payment"] },
      { h2: "Work with international clients", p: ["Choose from 27 currencies for each document. Original amounts are never converted automatically; use the manual-rate currency calculator if you need an estimate."] },
      { h2: "Price your work", p: ["The hourly rate and freelance project rate calculators turn income targets, expenses and tax set-aside into a rate you can quote."] },
    ],
    related: [L("/tools/hourly-rate-calculator", "Hourly rate calculator"), L("/tools/freelance-project-rate-calculator", "Freelance project rate calculator"), L("/blog/how-freelancers-manage-invoices", "Guide: how freelancers manage invoices")],
  },
  {
    slug: "multi-currency-management", title: "Multi-currency invoices and a manual-rate currency calculator", description: "Create invoices, quotations and receipts in 27 currencies and convert amounts with a rate you enter yourself. No fabricated live exchange rates.",
    h1: "Invoicing in more than one currency", intro: "Selling across borders means pricing in your customer’s currency. FinoraFlow lets you pick the currency for every document and keeps amounts exactly as you enter them.",
    sections: [
      { h2: "How currencies work here", ul: ["Choose a currency for each invoice, quotation or receipt", "Amounts are formatted with the right number of decimals (for example 0 for JPY, 3 for KWD)", "Nothing is converted automatically", "PDFs show ISO codes such as EUR 1,250.00 so every currency prints reliably"] },
      { h2: "The currency calculator", p: ["You enter the exchange rate from your bank or another source you trust, and the calculator does the arithmetic. FinoraFlow does not supply live rates and never invents them."] },
      { h2: "Good practice", p: ["Record the rate and the date you used whenever you convert an amount. Never add amounts in different currencies together without converting them first."] },
    ],
    related: [L("/tools/currency-conversion-calculator", "Currency calculator (manual rate)"), L("/blog/multi-currency-invoicing", "Guide: multi-currency invoicing"), L("/blog/international-invoicing-guide", "Guide: international invoicing")],
  },
  {
    slug: "help-center", title: "Help Center", description: "Help for creating invoices, quotations and receipts, uploading a logo, downloading PDFs, printing and saving drafts in FinoraFlow.",
    h1: "Help Center", intro: "Quick answers to common questions. If you can’t find what you need, use the contact page.",
    sections: [
      { h2: "Create a document", ul: ["Open the invoice, quotation or receipt page and fill in the form.", "The preview updates as you type.", "Use Add item for more lines and Remove to delete one."] },
      { h2: "Add a logo", ul: ["Choose Upload logo and pick a PNG, JPG or WebP file under 5 MB.", "The logo is resized on your device and keeps its proportions.", "Use Replace logo or Remove to change it."] },
      { h2: "Download or print", ul: ["Download PDF creates an A4 PDF in your browser.", "Print opens your browser’s print dialog; choose “Save as PDF” to keep text in any script.", "If nothing happens, check that your browser is not blocking downloads or pop-ups."] },
      { h2: "Saved drafts", ul: ["Save draft stores the document in this browser only.", "Export backup downloads a JSON file you can import later, even on another device.", "Delete my local data removes drafts and preferences from this browser."] },
      { h2: "Troubleshooting", ul: ["Characters shown as “?” in a PDF: the PDF supports Latin characters; use Print then Save as PDF for other scripts.", "Saving does not work: private browsing can block local storage.", "Drafts disappeared: clearing browser data removes them; keep a JSON backup."] },
    ],
    related: [L("/faq", "FAQ"), L("/contact", "Contact us"), L("/privacy", "Privacy Policy")],
  },
  {
    slug: "security", title: "Security", description: "How FinoraFlow handles security: browser-side processing, no accounts or document storage on servers, and the limits of local storage.",
    h1: "Security", intro: "This page describes how the site is built. It does not claim any third-party certification.",
    sections: [
      { h2: "No accounts and no document storage", p: ["FinoraFlow has no login and no database. Invoices, quotations, receipts and logos are created in your browser and are not sent to our servers."] },
      { h2: "What stays on your device", p: ["If you save drafts or choose to remember business details, they are stored in your browser’s local storage. Anyone with access to your browser profile or device could read them, so avoid saving data on shared computers, and use Delete my local data when you finish."] },
      { h2: "Safer imports", p: ["Backup files are validated before they are stored. Files that do not match the expected format are rejected."] },
      { h2: "Hosting and transport", p: ["The site is served over HTTPS by its hosting provider. Hosting providers may keep standard access logs."] },
      { h2: "What we do not claim", p: ["FinoraFlow does not claim SOC 2, ISO 27001 or similar certifications. Do not rely on this page as a compliance statement."] },
      { h2: "Report a concern", p: ["Use the contact page to tell us about a suspected vulnerability."] },
    ],
  },
  {
    slug: "terms", title: "Terms of Service", description: "Draft Terms of Service for FinoraFlow.", h1: "Terms of Service", legal: true, intro: LEGAL_NOTE,
    sections: [
      { h2: "1. Who we are", p: [`The site is operated by ${OPERATOR}.`] },
      { h2: "2. Using the tools", p: ["FinoraFlow provides free browser-based tools for creating documents and performing calculations. You are responsible for the accuracy of what you enter and for checking documents before you use them."] },
      { h2: "3. Free service and advertising", p: ["The service is free of charge. Public guide and tool pages may show advertising, subject to your cookie choices."] },
      { h2: "4. Not professional advice", p: ["Documents, calculators and guides are provided for convenience. They are not accounting, tax or legal advice and are not guaranteed to meet the legal requirements of any country."] },
      { h2: "5. Your data", p: ["Documents are created in your browser. We do not receive or store them. Data you save locally is your responsibility; clearing your browser data removes it."] },
      { h2: "6. Availability and liability", p: ["The service is provided as is, to the extent permitted by law. Liability limits and governing law are to be finalised by counsel."] },
      { h2: "7. Changes", p: ["We may update these terms and the tools. Continued use means you accept the updated terms."] },
    ],
  },
  {
    slug: "privacy", title: "Privacy Policy", description: "Draft Privacy Policy for FinoraFlow: no accounts, browser-side processing and consent-based cookies.", h1: "Privacy Policy", legal: true, intro: LEGAL_NOTE,
    sections: [
      { h2: "Who is responsible", p: [OPERATOR] },
      { h2: "Your documents stay in your browser", p: ["Business details, customer details, logos and documents you enter into the generators are processed in your browser. They are not uploaded to us."] },
      { h2: "Data stored on your device", p: ["Only if you choose: saved drafts (IndexedDB), remembered business details (local storage) and your cookie choice. You can remove all of it with “Delete my local data”."] },
      { h2: "Data we may receive", ul: ["Standard server logs kept by the hosting provider (such as IP address and requested page)", "Messages you choose to send us through the contact options", "With your consent only: analytics and advertising identifiers on public pages"] },
      { h2: "Advertising", p: ["If advertising is enabled, Google may use cookies on public guide and tool pages after you consent. Ads never appear inside documents or PDFs."] },
      { h2: "Your rights", p: ["Depending on where you live, you may have rights to access, correct or delete personal data and to withdraw consent. Contact us to exercise them."] },
      { h2: "Retention and transfers", p: ["Retention periods and international transfer mechanisms are to be specified by the operator before launch."] },
    ],
  },
  {
    slug: "cookies", title: "Cookie Policy", description: "Draft Cookie Policy explaining the cookies and similar technologies used by FinoraFlow.", h1: "Cookie Policy", legal: true, intro: LEGAL_NOTE,
    sections: [
      { h2: "Essential storage", p: ["Used to remember your cookie choice and, if you ask, your theme and saved drafts. These are stored on your device and are not used for tracking."] },
      { h2: "Analytics", p: ["Only used if you opt in. No analytics tool is loaded before consent."] },
      { h2: "Advertising", p: ["Only used if you opt in and only on public content pages. Google may set cookies when AdSense is enabled. Ads never appear in documents or PDFs."] },
      { h2: "Managing choices", p: ["Use Privacy settings in the footer at any time to change your choices."] },
      { h2: "Regional requirements", p: ["Advertising in the EEA, UK and Switzerland requires a Google-certified consent management platform. The built-in banner is not a substitute for one."] },
    ],
  },
  {
    slug: "disclaimer", title: "Disclaimer", description: "Disclaimer about the documents, calculators and guides on FinoraFlow.", h1: "Disclaimer", legal: true, intro: "Content, documents and calculators on FinoraFlow are for general information.",
    sections: [{ h2: "No professional advice", p: ["Guides, calculators and document templates are not accounting, tax or legal advice. Rules vary by country and change over time. Consult a qualified professional for your situation."] }, { h2: "Documents and results", p: ["Check every document and calculation before you rely on it. FinoraFlow does not guarantee that a document meets the invoicing, tax or legal rules of any country."] }],
  },
  {
    slug: "editorial-policy", title: "Editorial Policy", description: "How FinoraFlow creates, reviews and updates its educational content.", h1: "Editorial Policy", legal: true, intro: "Our guides are written to help readers, not to rank for keywords.",
    sections: [
      { h2: "Standards", ul: ["Original content written for readers", "Practical examples and clear steps", "Claims that depend on local rules are flagged as such", "Articles show publication and last-updated dates"] },
      { h2: "Review", p: ["Articles are reviewed by the editorial team before publication. The team does not claim professional accounting or legal credentials."] },
      { h2: "Corrections", p: ["If you spot an error, contact us and we will review it."] },
    ],
  },
  {
    slug: "advertising-disclosure", title: "Advertising Disclosure", description: "How FinoraFlow uses advertising on public content pages.", h1: "Advertising Disclosure", legal: true, intro: "FinoraFlow may show ads on public educational pages.",
    sections: [
      { h2: "Where ads appear", p: ["Only on public guide and calculator pages, clearly labelled “Advertisement”. Never inside the invoice, quotation or receipt editors, in documents or in PDFs."] },
      { h2: "Who provides them", p: ["Ads are served by Google AdSense when configured and when you have consented. We do not control which advertisers appear, and ads do not imply endorsement."] },
      { h2: "Your choices", p: ["Use Privacy settings in the footer to change your consent."] },
    ],
  },
  {
    slug: "data-protection", title: "Data Processing and GDPR Information", description: "Information about personal data, GDPR rights and how FinoraFlow's browser-only design limits data collection.", h1: "Data processing and GDPR information", legal: true, intro: LEGAL_NOTE,
    sections: [
      { h2: "Data minimisation by design", p: ["The document tools run in your browser and we do not receive the data you type into them. This greatly limits the personal data we process."] },
      { h2: "Where personal data may arise", ul: ["Hosting access logs", "Messages you send us", "Cookie and advertising identifiers, only with your consent"] },
      { h2: "Your rights", p: ["If the GDPR or similar laws apply to you, you may request access, correction, deletion or restriction, object to processing and withdraw consent. Contact us to exercise these rights."] },
      { h2: "Data you enter about others", p: ["If you enter your customers’ personal data into a document, you are responsible for handling it lawfully. It remains on your device unless you share the document yourself."] },
      { h2: "Controller details", p: [OPERATOR] },
    ],
  },
  {
    slug: "accessibility", title: "Accessibility statement", description: "FinoraFlow's accessibility approach, known limitations and how to report a barrier.", h1: "Accessibility statement", intro: "We aim to make FinoraFlow usable by as many people as possible, including people who use keyboards, screen readers or zoom.",
    sections: [
      { h2: "What we do", ul: ["Semantic HTML with one H1 per page and logical headings", "A skip-to-content link and visible keyboard focus", "Labels on all form fields and status messages announced to assistive technology", "Respect for reduced-motion preferences and light and dark themes"] },
      { h2: "Known limitations", p: ["We have not yet had an independent accessibility audit and do not claim conformance with WCAG. The A4 document preview is an image-like layout that is scaled on small screens."] },
      { h2: "Report a barrier", p: ["If something is hard to use, tell us through the contact page, describing the page and the assistive technology you use."] },
    ],
    related: [L("/contact", "Contact us")],
  },
];

export const getContentPage = (slug: string) => contentPages.find((p) => p.slug === slug);
