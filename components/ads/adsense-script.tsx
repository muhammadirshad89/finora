"use client";
import { useEffect } from "react";
import { adsenseClientId } from "@/lib/adsense";
import { useConsent } from "@/components/consent/use-consent";

/** Injects the AdSense library only when a valid publisher ID exists AND advertising consent was granted. */
export function AdsenseScript() {
  const { advertising } = useConsent();
  useEffect(() => {
    if (!adsenseClientId || !advertising) return;
    if (document.querySelector("script[data-ff-adsense]")) return;
    const s = document.createElement("script");
    s.async = true;
    s.crossOrigin = "anonymous";
    s.dataset.ffAdsense = "1";
    s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`;
    document.head.appendChild(s);
  }, [advertising]);
  return null;
}
