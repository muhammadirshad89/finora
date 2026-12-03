"use client";
import { useEffect, useRef } from "react";
import { adsenseClientId } from "@/lib/adsense";
import { useConsent } from "@/components/consent/use-consent";

/**
 * Responsive AdSense display unit. Renders nothing unless (a) a real publisher ID is configured
 * and (b) the visitor granted advertising consent. Use ONLY on public content pages.
 */
export function AdSlot({ slot }: { slot: string }) {
  const { loaded, advertising } = useConsent();
  const pushed = useRef(false);
  useEffect(() => {
    if (!adsenseClientId || !advertising || pushed.current) return;
    pushed.current = true;
    try { ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({}); } catch { /* ad blocker or script not ready */ }
  }, [advertising]);
  if (!adsenseClientId || !loaded || !advertising) return null;
  return (
    <aside aria-label="Advertisement" className="my-8 rounded-md border border-line p-3">
      <p className="mb-2 text-xs text-ink/60">Advertisement</p>
      <ins className="adsbygoogle block" style={{ display: "block", minHeight: 90 }}
        data-ad-client={adsenseClientId} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
    </aside>
  );
}
