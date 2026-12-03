const raw = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim();
/** Only a well-formed ca-pub ID enables ads. Anything else hides all ad UI. */
export const adsenseClientId = raw && /^ca-pub-\d{10,20}$/.test(raw) ? raw : null;
export const adsEnabled = adsenseClientId !== null;
