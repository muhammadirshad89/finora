// Locale architecture. Only locales with a real dictionary are "available";
// hreflang is emitted only for available locales (no fake translations).
export const locales = ["en", "es", "fr", "de", "ar", "ur", "pt"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const rtlLocales: readonly Locale[] = ["ar", "ur"];
export const availableLocales: readonly Locale[] = ["en"]; // extend as dictionaries are translated by humans

export const regionVariants = ["en-US", "en-GB"] as const; // regional targeting for English landing pages

export const isRtl = (l: Locale) => rtlLocales.includes(l);
