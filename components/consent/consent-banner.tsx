"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { saveConsent, useConsent } from "./use-consent";

export function ConsentBanner() {
  const { loaded, decided } = useConsent();
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);

  useEffect(() => {
    const reopen = () => { setCustom(true); setOpen(true); };
    window.addEventListener("ff-open-consent", reopen);
    return () => window.removeEventListener("ff-open-consent", reopen);
  }, []);

  if (!loaded || (decided && !open)) return null;
  const choose = (a: boolean, b: boolean) => { saveConsent({ analytics: a, advertising: b }); setOpen(false); setCustom(false); };

  return (
    <div role="dialog" aria-modal="false" aria-label="Cookie preferences"
      className="no-print fixed inset-x-0 bottom-0 z-[60] max-h-[60svh] overflow-y-auto border-t border-line bg-paper py-4 shadow-2xl sm:py-5">
      <div className="container-page">
        <p className="text-[13px] leading-5 sm:text-sm sm:leading-6">
          We use essential cookies to run FinoraFlow. With your permission we also use analytics and advertising cookies on public content pages.
          Read our <Link href="/cookies" className="underline">Cookie Policy</Link>. Non-essential cookies stay off until you choose.
        </p>
        {custom && (
          <div className="mt-3 space-y-2 text-sm">
            <label className="flex min-h-[32px] items-center gap-2"><input type="checkbox" checked disabled /> Essential (always on)</label>
            <label className="flex min-h-[32px] items-center gap-2"><input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} /> Analytics</label>
            <label className="flex min-h-[32px] items-center gap-2"><input type="checkbox" checked={advertising} onChange={(e) => setAdvertising(e.target.checked)} /> Advertising (Google AdSense, public pages only)</label>
          </div>
        )}
        <div className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <button className="btn btn-primary" onClick={() => choose(true, true)}>Accept all</button>
          <button className="btn btn-ghost" onClick={() => choose(false, false)}>Reject non-essential</button>
          {custom
            ? <button className="btn btn-ghost col-span-2 sm:col-span-1" onClick={() => choose(analytics, advertising)}>Save preferences</button>
            : <button className="btn btn-ghost col-span-2 sm:col-span-1" onClick={() => setCustom(true)}>Customize</button>}
        </div>
      </div>
    </div>
  );
}
