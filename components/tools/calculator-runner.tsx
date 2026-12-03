"use client";
import { useMemo, useState } from "react";
import { registry } from "@/lib/tools/registry";

export function CalculatorRunner({ slug }: { slug: string }) {
  const calc = registry[slug];
  const [vals, setVals] = useState<Record<string, string>>(() => Object.fromEntries((calc?.fields ?? []).map((f) => [f.key, f.def])));
  const [copied, setCopied] = useState(false);
  const reset = () => { if (calc) setVals(Object.fromEntries(calc.fields.map((f) => [f.key, f.def]))); };
  const result = useMemo(() => (calc ? calc.compute(vals) : "Unknown tool."), [calc, vals]);
  if (!calc) return null;
  const text = typeof result === "string" ? "" : result.map((r) => `${r.label}: ${r.value}`).join("\n");
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { setCopied(false); } };

  return (
    <div className="rounded-lg border border-line bg-paper p-4 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {calc.fields.map((f) => (
          <div key={f.key}>
            <label htmlFor={`f-${f.key}`} className="label">{f.label}</label>
            {f.type === "select" ? (
              <select id={`f-${f.key}`} className="field" value={vals[f.key]} onChange={(e) => setVals({ ...vals, [f.key]: e.target.value })}>
                {f.options!.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            ) : (
              <input id={`f-${f.key}`} className="field" inputMode={f.type === "text" ? "text" : "decimal"} value={vals[f.key]} onChange={(e) => setVals({ ...vals, [f.key]: e.target.value })} />
            )}
            {f.help && <p className="mt-1 text-xs text-ink/60">{f.help}</p>}
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-md bg-mist p-4" aria-live="polite">
        {typeof result === "string" ? <p role="alert" className="text-sm text-red-600 dark:text-red-400">{result}</p> : (
          <dl className="space-y-2">{result.map((r) => <div key={r.label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm"><dt className="min-w-0 text-ink/70">{r.label}</dt><dd className="min-w-0 break-words font-semibold tabular-nums">{r.value}</dd></div>)}</dl>
        )}
      </div>
      <div className="no-print mt-4 grid gap-2 sm:flex">
        <button type="button" className="btn btn-ghost" onClick={copy} disabled={typeof result === "string"}>{copied ? "Copied" : "Copy result"}</button>
        <button type="button" className="btn btn-ghost" onClick={() => window.print()}>Print</button>
        <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
