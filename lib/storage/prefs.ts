// Small preferences in localStorage. The "remember business details" profile is opt-in.
import type { DocData } from "../docs/types";
const KEY = "ff_business_v1";
export const PREF_KEYS = [KEY, "ff_consent_v1", "theme"];

export interface BusinessProfile { business: DocData["business"]; logo: string | null; currency: string; template: DocData["template"] }

export function loadProfile(): BusinessProfile | null {
  try { const v = localStorage.getItem(KEY); return v ? (JSON.parse(v) as BusinessProfile) : null; } catch { return null; }
}
export function saveProfile(p: BusinessProfile): boolean {
  try { localStorage.setItem(KEY, JSON.stringify(p)); return true; } catch { return false; }
}
export function clearProfile() { try { localStorage.removeItem(KEY); } catch { /* ignore */ } }
/** Removes every FinoraFlow key from localStorage (profile, consent choice, theme). */
export function clearAllPrefs() { try { PREF_KEYS.forEach((k) => localStorage.removeItem(k)); } catch { /* ignore */ } }
