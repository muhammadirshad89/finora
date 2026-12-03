"use client";
import { useEffect, useState } from "react";

export interface ConsentState { analytics: boolean; advertising: boolean }
const KEY = "ff_consent_v1";
const EVT = "ff-consent-change";

export function readConsent(): ConsentState | null {
  try { const v = localStorage.getItem(KEY); return v ? (JSON.parse(v) as ConsentState) : null; } catch { return null; }
}
export function saveConsent(c: ConsentState) {
  try { localStorage.setItem(KEY, JSON.stringify(c)); } catch { /* storage blocked: choice applies for this page view only */ }
  window.dispatchEvent(new Event(EVT));
}

/** advertising/analytics are false until the visitor explicitly opts in (reject is the default). */
export function useConsent() {
  const [state, setState] = useState<ConsentState | null>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const sync = () => { setState(readConsent()); setLoaded(true); };
    sync();
    window.addEventListener(EVT, sync);
    return () => window.removeEventListener(EVT, sync);
  }, []);
  return { loaded, decided: state !== null, analytics: !!state?.analytics, advertising: !!state?.advertising };
}
