"use client";
import { useMemo, useState } from "react";
import { calculateInvoice } from "@/lib/finance/invoice-totals";
import { currencies } from "@/config/currencies";
import { formatMoney } from "@/lib/finance/money";

type Item = { id: number; description: string; qty: string; price: string; discount: string; tax: string };
const today = () => new Date().toISOString().slice(0, 10);

export function InvoiceGenerator() {
  const [from, setFrom] = useState({ name: "", address: "", taxId: "" });
  const [to, setTo] = useState({ name: "", address: "", taxId: "" });
  const [meta, setMeta] = useState({ number: "INV-0001", issue: today(), due: today(), currency: "USD", terms: "", notes: "" });
  const [items, setItems] = useState<Item[]>([{ id: 1, description: "", qty: "1", price: "0", discount: "0", tax: "0" }]);

  const calc = useMemo(() => {
    try {
      return calculateInvoice(items.map((i) => ({ quantity: Number(i.qty), unitPrice: Number(i.price), discountPercent: Number(i.discount) || 0, taxPercent: Number(i.tax) || 0 })), meta.currency);
    } catch (e) { return (e as Error).message; }
  }, [items, meta.currency]);

  const upd = (id: number, k: keyof Item, v: string) => setItems(items.map((i) => (i.id === id ? { ...i, [k]: v } : i)));
  const money = (x: number) => formatMoney(x, meta.currency);

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:items-start 2xl:gap-12 print:block">
      <div className="no-print grid min-w-0 gap-6 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
        {([["From (your business)", from, setFrom], ["Bill to (customer)", to, setTo]] as const).map(([title, v, set]) => (
          <fieldset key={title} className="space-y-3 rounded-lg border border-line p-4">
            <legend className="px-1 text-sm font-semibold">{title}</legend>
            <div><label className="label" htmlFor={`${title}-n`}>Name</label><input id={`${title}-n`} className="field" value={v.name} onChange={(e) => set({ ...v, name: e.target.value })} /></div>
            <div><label className="label" htmlFor={`${title}-a`}>Address</label><textarea id={`${title}-a`} className="field" rows={2} value={v.address} onChange={(e) => set({ ...v, address: e.target.value })} /></div>
            <div><label className="label" htmlFor={`${title}-t`}>Tax ID (optional)</label><input id={`${title}-t`} className="field" value={v.taxId} onChange={(e) => set({ ...v, taxId: e.target.value })} /></div>
          </fieldset>
        ))}
        <div className="grid gap-3 sm:grid-cols-2 md:col-span-2 xl:col-span-1 2xl:col-span-2">
          <div><label className="label" htmlFor="inv-no">Invoice number</label><input id="inv-no" className="field" value={meta.number} onChange={(e) => setMeta({ ...meta, number: e.target.value })} /></div>
          <div><label className="label" htmlFor="inv-cur">Currency</label>
            <select id="inv-cur" className="field" value={meta.currency} onChange={(e) => setMeta({ ...meta, currency: e.target.value })}>{currencies.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}</select></div>
          <div><label className="label" htmlFor="inv-iss">Issue date</label><input id="inv-iss" type="date" className="field" value={meta.issue} onChange={(e) => setMeta({ ...meta, issue: e.target.value })} /></div>
          <div><label className="label" htmlFor="inv-due">Due date</label><input id="inv-due" type="date" className="field" value={meta.due} onChange={(e) => setMeta({ ...meta, due: e.target.value })} /></div>
        </div>
        <div className="space-y-3 md:col-span-2 xl:col-span-1 2xl:col-span-2">
          <h2 className="text-sm font-semibold">Line items</h2>
          {items.map((i, idx) => (
            <div key={i.id} className="grid grid-cols-2 gap-3 rounded-lg border border-line p-3 md:grid-cols-4">
              <div className="col-span-2 md:col-span-4"><label className="label" htmlFor={`d${i.id}`}>Description</label><input id={`d${i.id}`} className="field" value={i.description} onChange={(e) => upd(i.id, "description", e.target.value)} /></div>
              {([["qty", "Qty"], ["price", "Unit price"], ["discount", "Discount %"], ["tax", "Tax %"]] as const).map(([k, l]) => (
                <div key={k} className="min-w-0"><label className="label" htmlFor={`${k}${i.id}`}>{l}</label><input id={`${k}${i.id}`} inputMode="decimal" className="field" value={i[k]} onChange={(e) => upd(i.id, k, e.target.value)} /></div>
              ))}
              <div className="col-span-2 md:col-span-4"><button type="button" className="btn btn-ghost w-full" disabled={items.length === 1} onClick={() => setItems(items.filter((x) => x.id !== i.id))} aria-label={`Remove line ${idx + 1}`}>Remove</button></div>
            </div>
          ))}
          <button type="button" className="btn btn-ghost" onClick={() => setItems([...items, { id: Date.now(), description: "", qty: "1", price: "0", discount: "0", tax: "0" }])}>Add line</button>
        </div>
        <div className="md:col-span-1"><label className="label" htmlFor="terms">Payment terms</label><textarea id="terms" className="field" rows={2} value={meta.terms} onChange={(e) => setMeta({ ...meta, terms: e.target.value })} /></div>
        <div><label className="label" htmlFor="notes">Notes</label><textarea id="notes" className="field" rows={2} value={meta.notes} onChange={(e) => setMeta({ ...meta, notes: e.target.value })} /></div>
      </div>

      <div className="min-w-0 space-y-4 xl:sticky xl:top-24 print:static">
      {typeof calc === "string" ? <p role="alert" className="text-sm text-red-600">{calc}</p> : (
        <section aria-label="Invoice preview" className="min-w-0 rounded-lg border border-line bg-white p-4 text-slate-900 shadow-sm sm:p-6">
          <div className="flex flex-wrap justify-between gap-4">
            <div><h2 className="font-display text-3xl font-semibold">Invoice</h2><p className="text-sm">{meta.number}</p></div>
            <div className="text-right text-sm"><p>Issued: {meta.issue}</p><p>Due: {meta.due}</p></div>
          </div>
          <div className="mt-6 grid gap-6 text-sm sm:grid-cols-2">
            <div><p className="font-semibold">From</p><p>{from.name}</p><p className="whitespace-pre-line">{from.address}</p>{from.taxId && <p>Tax ID: {from.taxId}</p>}</div>
            <div><p className="font-semibold">Bill to</p><p>{to.name}</p><p className="whitespace-pre-line">{to.address}</p>{to.taxId && <p>Tax ID: {to.taxId}</p>}</div>
          </div>
          <div className="mt-6 overflow-x-auto"><table className="w-full min-w-[420px] text-sm">
            <thead><tr className="border-b border-slate-300 text-left"><th className="py-2">Description</th><th>Qty</th><th>Unit</th><th className="text-right">Amount</th></tr></thead>
            <tbody>{items.map((i, idx) => <tr key={i.id} className="border-b border-slate-200"><td className="py-2">{i.description}</td><td>{i.qty}</td><td>{money(Number(i.price) || 0)}</td><td className="text-right tabular-nums">{money(calc.lines[idx].gross)}</td></tr>)}</tbody>
          </table></div>
          <dl className="ml-auto mt-4 w-full max-w-xs space-y-1 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{money(calc.subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Discount</dt><dd className="tabular-nums">−{money(calc.discountTotal)}</dd></div>
            <div className="flex justify-between"><dt>Tax</dt><dd className="tabular-nums">{money(calc.taxTotal)}</dd></div>
            <div className="flex justify-between border-t border-slate-300 pt-2 text-base font-semibold"><dt>Total</dt><dd className="tabular-nums">{money(calc.total)}</dd></div>
          </dl>
          {meta.terms && <p className="mt-6 text-sm"><strong>Payment terms:</strong> {meta.terms}</p>}
          {meta.notes && <p className="mt-2 whitespace-pre-line text-sm"><strong>Notes:</strong> {meta.notes}</p>}
        </section>
      )}
      <div className="no-print grid gap-3 sm:flex sm:flex-wrap sm:items-center">
        <button type="button" className="btn btn-primary" onClick={() => window.print()} disabled={typeof calc === "string"}>Print or save as PDF</button>
        <p className="text-sm text-ink/60">In the print dialog choose “Save as PDF”. Nothing is stored on our servers.</p>
      </div>
      </div>
    </div>
  );
}
