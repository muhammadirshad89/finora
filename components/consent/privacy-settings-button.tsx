"use client";
export function PrivacySettingsButton() {
  return (
    <button type="button" className="min-h-[44px] text-left underline underline-offset-2 hover:text-ink"
      onClick={() => window.dispatchEvent(new Event("ff-open-consent"))}>
      Privacy settings
    </button>
  );
}
