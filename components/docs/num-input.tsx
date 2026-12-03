"use client";
import { useEffect, useState } from "react";

/** Numeric field that lets people type freely (empty, "1.", etc.) while the parent keeps a clean number. */
export function NumInput({ id, value, onChange, label, min = 0, max, className = "field" }: { id: string; value: number; onChange: (n: number) => void; label?: string; min?: number; max?: number; className?: string }) {
  const [text, setText] = useState(String(value));
  useEffect(() => { if (Number(text) !== value) setText(String(value)); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [value]);
  return (
    <input id={id} aria-label={label} inputMode="decimal" className={className} value={text}
      onChange={(e) => { const v = e.target.value; setText(v); const n = v.trim() === "" ? 0 : Number(v); if (Number.isFinite(n)) onChange(Math.min(Math.max(n, min), max ?? Number.MAX_SAFE_INTEGER)); }} />
  );
}
