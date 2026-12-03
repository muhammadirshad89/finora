"use client";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Copy, Download, FolderOpen, Plus, Printer, RotateCcw, Save, ShieldCheck, Trash2, Upload, ImagePlus } from "lucide-react";
import { currencies } from "@/config/currencies";
import { DocumentView } from "./document-view";
import { ScaledPage } from "./scaled-page";
import { NumInput } from "./num-input";
import { safeTotals } from "@/lib/docs/calc";
import { TEMPLATES, TEMPLATE_LABELS, TITLES, docSchema, emptyDoc, newId, type DocData, type DocType, type TemplateId } from "@/lib/docs/types";
import { THEMES } from "@/lib/docs/templates";
import { processLogo, LogoError } from "@/lib/docs/logo";
import { clearDocs, deleteDoc, docTitle, listDocs, putDoc, storageSupported, type SavedDoc } from "@/lib/storage/db";
import { clearAllPrefs, clearProfile, loadProfile, saveProfile } from "@/lib/storage/prefs";
import { exportJson, parseImport } from "@/lib/storage/backup";

type Status = { kind: "ok" | "err"; text: string } | null;
const swatch = (t: TemplateId) => `rgb(${THEMES[t].accent.join(",")})`;

function Field({ label, children, className = "" }: { label: string; children: (id: string) => React.ReactNode; className?: string }) {
  const id = useId();
  return <div className={className}><label htmlFor={id} className="label">{label}</label>{children(id)}</div>;
}
const Card = ({ title, children, hint }: { title: string; children: React.ReactNode; hint?: string }) => (
  <section className="card min-w-0 space-y-4"><h2 className="!mb-0 !text-lg">{title}</h2>{hint && <p className="!my-0 text-sm text-ink/60">{hint}</p>}{children}</section>
);

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob); const a = document.createElement("a");
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}
const safeName = (s: string) => s.replace(/[^\w.-]+/g, "_").slice(0, 60) || "document";

export function DocumentEditor({ type }: { type: DocType }) {
  const [doc, setDoc] = useState<DocData>(() => emptyDoc(type));
  const [draftId, setDraftId] = useState<string | null>(null);
  const [saved, setSaved] = useState<SavedDoc[]>([]);
  const [allCount, setAllCount] = useState(0);
  const [remember, setRemember] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  const [busy, setBusy] = useState(false);
  const [warnings, setWarnings] = useState<string[]>([]);
  const importRef = useRef<HTMLInputElement>(null);
  const logoRef = useRef<HTMLInputElement>(null);
  const title = TITLES[type];
  const totals = safeTotals(doc);
  const invalid = "error" in totals;
  const dbOk = typeof window !== "undefined" ? storageSupported() : true;

  const refresh = useCallback(async () => {
    try { const all = await listDocs(); setAllCount(all.length); setSaved(all.filter((d) => d.type === type)); } catch { setSaved([]); }
  }, [type]);

  // Load opt-in business profile + saved drafts once on the client.
  useEffect(() => {
    const p = loadProfile();
    if (p) { setRemember(true); setDoc((d) => ({ ...d, business: p.business, logo: p.logo, currency: p.currency, template: p.template })); }
    refresh();
  }, [refresh]);
  useEffect(() => { if (remember) saveProfile({ business: doc.business, logo: doc.logo, currency: doc.currency, template: doc.template }); }, [remember, doc.business, doc.logo, doc.currency, doc.template]);

  const ok = (text: string) => setStatus({ kind: "ok", text });
  const err = (text: string) => setStatus({ kind: "err", text });
  const set = <K extends keyof DocData>(k: K, v: DocData[K]) => setDoc((d) => ({ ...d, [k]: v }));
  const setBiz = (k: keyof DocData["business"], v: string) => setDoc((d) => ({ ...d, business: { ...d.business, [k]: v } }));
  const setCust = (k: keyof DocData["customer"], v: string) => setDoc((d) => ({ ...d, customer: { ...d.customer, [k]: v } }));
  const setRec = <K extends keyof DocData["receipt"]>(k: K, v: DocData["receipt"][K]) => setDoc((d) => ({ ...d, receipt: { ...d.receipt, [k]: v } }));
  const setItem = (id: string, patch: Partial<DocData["items"][number]>) => setDoc((d) => ({ ...d, items: d.items.map((i) => (i.id === id ? { ...i, ...patch } : i)) }));

  async function onLogo(file: File | undefined) {
    if (!file) return;
    try { set("logo", await processLogo(file)); ok("Logo added. It stays on your device."); } catch (e) { err(e instanceof LogoError ? e.message : "The logo could not be processed."); }
    if (logoRef.current) logoRef.current.value = "";
  }

  async function onDownload() {
    if (invalid) return err("Fix the highlighted numbers before downloading.");
    setBusy(true); setWarnings([]); setStatus(null);
    try {
      const { buildPdf } = await import("@/lib/docs/pdf");   // loaded on demand to keep the page light
      const r = await buildPdf(doc);
      download(new Blob([r.bytes as BlobPart], { type: "application/pdf" }), `${safeName(`${title}-${doc.number}`)}.pdf`);
      setWarnings(r.warnings); ok(`PDF downloaded (${r.pages} page${r.pages > 1 ? "s" : ""}).`);
    } catch { err("The PDF could not be created. Try Print and choose “Save as PDF” instead."); }
    finally { setBusy(false); }
  }
  function onPrint() {
    if (invalid) return err("Fix the highlighted numbers before printing.");
    const prev = document.title; document.title = `${title} ${doc.number}`;
    const restore = () => { document.title = prev; window.removeEventListener("afterprint", restore); };
    window.addEventListener("afterprint", restore); window.print();
  }

  async function saveDraft(asNew = false) {
    const id = draftId && !asNew ? draftId : newId();
    try { await putDoc({ id, type, title: docTitle(doc) + (asNew && draftId ? " (copy)" : ""), updatedAt: Date.now(), data: doc }); setDraftId(id); await refresh(); ok("Saved on this device only."); }
    catch (e) { err((e as Error).message); }
  }
  function openDraft(s: SavedDoc) {
    const r = docSchema.safeParse(s.data);
    if (!r.success) return err("That saved draft is damaged and cannot be opened.");
    setDoc(r.data); setDraftId(s.id); ok(`Opened “${s.title}”.`); window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function dupDraft(s: SavedDoc) { try { await putDoc({ ...s, id: newId(), title: s.title + " (copy)", updatedAt: Date.now() }); await refresh(); ok("Draft duplicated."); } catch (e) { err((e as Error).message); } }
  async function delDraft(s: SavedDoc) { if (!window.confirm(`Delete “${s.title}” from this device?`)) return; try { await deleteDoc(s.id); if (draftId === s.id) setDraftId(null); await refresh(); ok("Draft deleted."); } catch (e) { err((e as Error).message); } }
  async function exportAll() {
    try { const all = await listDocs(); if (!all.length) return err("There is nothing to export yet."); download(new Blob([exportJson(all)], { type: "application/json" }), `finoraflow-backup-${new Date().toISOString().slice(0, 10)}.json`); ok(`Exported ${all.length} document${all.length > 1 ? "s" : ""}.`); }
    catch (e) { err((e as Error).message); }
  }
  async function onImport(file: File | undefined) {
    if (!file) return;
    const r = parseImport(await file.text());
    if (!r.ok) err(r.error); else { try { for (const d of r.docs) await putDoc(d); await refresh(); ok(`Imported ${r.docs.length} document${r.docs.length === 1 ? "" : "s"}.`); } catch (e) { err((e as Error).message); } }
    if (importRef.current) importRef.current.value = "";
  }
  async function deleteEverything() {
    if (!window.confirm("Delete ALL FinoraFlow data stored in this browser (drafts, saved business details, preferences)? This cannot be undone.")) return;
    try { await clearDocs(); } catch { /* storage may be unavailable */ }
    clearAllPrefs(); clearProfile(); setRemember(false); setDraftId(null); setSaved([]); setAllCount(0); setDoc(emptyDoc(type)); ok("All local data deleted from this browser.");
  }
  function resetForm() {
    if (!window.confirm("Clear the form and start a new document?")) return;
    const fresh = emptyDoc(type); if (remember) { fresh.business = doc.business; fresh.logo = doc.logo; fresh.currency = doc.currency; fresh.template = doc.template; }
    setDoc(fresh); setDraftId(null); setWarnings([]); ok("Form cleared.");
  }

  const isReceipt = type === "receipt";
  return (
    <div className="print:block">
      {/* Sticky action bar */}
      <div className="no-print sticky top-16 z-30 -mx-4 mb-6 border-b border-line bg-paper px-4 py-3 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10 2xl:-mx-14 2xl:px-14">
        <div className="grid grid-cols-4 items-center gap-2 sm:flex sm:flex-wrap">
          <button type="button" className="btn btn-primary !px-2 sm:!px-4" onClick={onDownload} disabled={busy} aria-label="Download PDF"><Download size={18} className="mr-1.5 hidden sm:mr-2 sm:block" aria-hidden="true" /><span className="sm:hidden">{busy ? "…" : "PDF"}</span><span className="hidden sm:inline">{busy ? "Creating PDF…" : "Download PDF"}</span></button>
          <button type="button" className="btn btn-ghost !px-2 sm:!px-4" onClick={onPrint}><Printer size={18} className="mr-2 hidden sm:block" aria-hidden="true" />Print</button>
          <button type="button" className="btn btn-ghost !px-2 sm:!px-4" onClick={() => saveDraft(false)} disabled={!dbOk} aria-label="Save draft"><Save size={18} className="mr-2 hidden sm:block" aria-hidden="true" /><span className="sm:hidden">Save</span><span className="hidden sm:inline">Save draft</span></button>
          <button type="button" className="btn btn-ghost !px-2 sm:!px-4" onClick={resetForm}><RotateCcw size={18} className="mr-2 hidden sm:block" aria-hidden="true" />New</button>
          <p className="ml-auto hidden items-center gap-1.5 text-sm text-ink/60 xl:flex"><ShieldCheck size={16} aria-hidden="true" />Processed in your browser. Nothing is uploaded.</p>
        </div>
        <div aria-live="polite" className="min-h-0">
          {status && <p role={status.kind === "err" ? "alert" : "status"} className={`mt-2 text-sm ${status.kind === "err" ? "text-red-600" : "text-ledger"}`}>{status.text}</p>}
          {warnings.map((w) => <p key={w} role="status" className="mt-2 text-sm text-amber-700 dark:text-amber-400">{w}</p>)}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] xl:items-start 2xl:gap-10 print:block">
        {/* ---------------- Form ---------------- */}
        <div className="no-print min-w-0 space-y-5">
          <Card title="Template">
            <div role="radiogroup" aria-label="Template" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {TEMPLATES.map((t) => (
                <button key={t} type="button" role="radio" aria-checked={doc.template === t} onClick={() => set("template", t)}
                  className={`flex min-h-[44px] items-center gap-2 rounded-md border px-3 py-2 text-left text-sm ${doc.template === t ? "border-brand bg-brand/10 font-semibold" : "border-line hover:bg-mist"}`}>
                  <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full" style={{ background: swatch(t) }} />{TEMPLATE_LABELS[t]}
                </button>
              ))}
            </div>
          </Card>

          <Card title="Your business" hint="Upload a PNG, JPG or WebP logo. It is resized on your device and never uploaded.">
            <div className="flex flex-wrap items-center gap-3">
              {doc.logo ? <img src={doc.logo} alt="Your uploaded logo" className="h-16 max-w-[10rem] rounded border border-line bg-white object-contain p-1" /> : <div className="flex h-16 w-28 items-center justify-center rounded border border-dashed border-line text-xs text-ink/50">No logo</div>}
              <input ref={logoRef} id="logo-file" type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => onLogo(e.target.files?.[0])} />
              <label htmlFor="logo-file" className="btn btn-ghost cursor-pointer">{doc.logo ? <ImagePlus size={18} className="mr-2" aria-hidden="true" /> : <Upload size={18} className="mr-2" aria-hidden="true" />}{doc.logo ? "Replace logo" : "Upload logo"}</label>
              {doc.logo && <button type="button" className="btn btn-ghost" onClick={() => set("logo", null)}><Trash2 size={18} className="mr-2" aria-hidden="true" />Remove</button>}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Business name">{(id) => <input id={id} className="field" value={doc.business.name} maxLength={200} onChange={(e) => setBiz("name", e.target.value)} autoComplete="organization" />}</Field>
              <Field label="Tax / VAT number">{(id) => <input id={id} className="field" value={doc.business.taxId} maxLength={80} onChange={(e) => setBiz("taxId", e.target.value)} />}</Field>
              <Field label="Email">{(id) => <input id={id} type="email" className="field" value={doc.business.email} maxLength={200} onChange={(e) => setBiz("email", e.target.value)} autoComplete="email" />}</Field>
              <Field label="Phone">{(id) => <input id={id} type="tel" className="field" value={doc.business.phone} maxLength={60} onChange={(e) => setBiz("phone", e.target.value)} autoComplete="tel" />}</Field>
              <Field label="Website">{(id) => <input id={id} className="field" value={doc.business.website} maxLength={200} onChange={(e) => setBiz("website", e.target.value)} />}</Field>
              <Field label="Address">{(id) => <textarea id={id} className="field" rows={2} value={doc.business.address} maxLength={500} onChange={(e) => setBiz("address", e.target.value)} />}</Field>
            </div>
            <label className="flex min-h-[44px] items-center gap-2 text-sm"><input type="checkbox" checked={remember} onChange={(e) => { setRemember(e.target.checked); if (!e.target.checked) clearProfile(); }} />Remember my business details and logo on this device</label>
          </Card>

          <Card title={isReceipt ? "Received from" : type === "quotation" ? "Customer" : "Bill to"}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name">{(id) => <input id={id} className="field" value={doc.customer.name} maxLength={200} onChange={(e) => setCust("name", e.target.value)} />}</Field>
              <Field label="Company">{(id) => <input id={id} className="field" value={doc.customer.company} maxLength={200} onChange={(e) => setCust("company", e.target.value)} />}</Field>
              <Field label="Email">{(id) => <input id={id} type="email" className="field" value={doc.customer.email} maxLength={200} onChange={(e) => setCust("email", e.target.value)} />}</Field>
              <Field label="Phone">{(id) => <input id={id} type="tel" className="field" value={doc.customer.phone} maxLength={60} onChange={(e) => setCust("phone", e.target.value)} />}</Field>
              <Field label="Address" className="sm:col-span-2">{(id) => <textarea id={id} className="field" rows={2} value={doc.customer.address} maxLength={500} onChange={(e) => setCust("address", e.target.value)} />}</Field>
            </div>
          </Card>

          <Card title={`${title} details`}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={`${title} number`}>{(id) => <input id={id} className="field" value={doc.number} maxLength={60} onChange={(e) => set("number", e.target.value)} />}</Field>
              <Field label="Currency">{(id) => <select id={id} className="field" value={doc.currency} onChange={(e) => set("currency", e.target.value)}>{currencies.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}</select>}</Field>
              <Field label={isReceipt ? "Payment date" : `${title} date`}>{(id) => <input id={id} type="date" className="field" value={doc.date} onChange={(e) => set("date", e.target.value)} />}</Field>
              {!isReceipt && <Field label={type === "quotation" ? "Valid until" : "Due date"}>{(id) => <input id={id} type="date" className="field" value={doc.dueDate} onChange={(e) => set("dueDate", e.target.value)} />}</Field>}
              {type === "invoice" && <Field label="Amount already paid">{(id) => <NumInput id={id} value={doc.amountPaid} onChange={(n) => set("amountPaid", n)} />}</Field>}
            </div>
          </Card>

          {isReceipt ? (
            <Card title="Payment">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Amount received">{(id) => <NumInput id={id} value={doc.receipt.amountReceived} onChange={(n) => setRec("amountReceived", n)} />}</Field>
                <Field label="Payment method">{(id) => <><input id={id} list="methods" className="field" value={doc.receipt.method} maxLength={100} onChange={(e) => setRec("method", e.target.value)} /><datalist id="methods">{["Cash", "Bank transfer", "Card", "Cheque", "Mobile wallet", "Other"].map((m) => <option key={m} value={m} />)}</datalist></>}</Field>
                <Field label="Reference (optional)">{(id) => <input id={id} className="field" value={doc.receipt.reference} maxLength={100} onChange={(e) => setRec("reference", e.target.value)} />}</Field>
                <Field label="Description" className="sm:col-span-2">{(id) => <textarea id={id} className="field" rows={3} value={doc.receipt.description} maxLength={1000} onChange={(e) => setRec("description", e.target.value)} />}</Field>
              </div>
            </Card>
          ) : (
            <Card title="Items" hint="Totals update automatically. Discount and tax are percentages applied to each line.">
              {invalid && <p role="alert" className="text-sm text-red-600">{(totals as { error: string }).error}</p>}
              <div className="space-y-3">
                {doc.items.map((it, idx) => (
                  <div key={it.id} className="grid grid-cols-2 gap-3 rounded-lg border border-line p-3 sm:grid-cols-4">
                    <Field label={`Item ${idx + 1} name`} className="col-span-2 sm:col-span-4">{(id) => <input id={id} className="field" value={it.name} maxLength={200} onChange={(e) => setItem(it.id, { name: e.target.value })} />}</Field>
                    <Field label="Description" className="col-span-2 sm:col-span-4">{(id) => <textarea id={id} className="field" rows={2} value={it.description} maxLength={1000} onChange={(e) => setItem(it.id, { description: e.target.value })} />}</Field>
                    <Field label="Quantity">{(id) => <NumInput id={id} value={it.qty} onChange={(n) => setItem(it.id, { qty: n })} />}</Field>
                    <Field label="Unit price">{(id) => <NumInput id={id} value={it.price} onChange={(n) => setItem(it.id, { price: n })} />}</Field>
                    <Field label="Discount %">{(id) => <NumInput id={id} value={it.discount} max={100} onChange={(n) => setItem(it.id, { discount: n })} />}</Field>
                    <Field label="Tax %">{(id) => <NumInput id={id} value={it.tax} max={100} onChange={(n) => setItem(it.id, { tax: n })} />}</Field>
                    <div className="col-span-2 flex gap-2 sm:col-span-4">
                      <button type="button" className="btn btn-ghost flex-1" onClick={() => setDoc((d) => ({ ...d, items: d.items.length >= 200 ? d.items : [...d.items.slice(0, idx + 1), { ...it, id: newId() }, ...d.items.slice(idx + 1)] }))}><Copy size={16} className="mr-2" aria-hidden="true" />Duplicate</button>
                      <button type="button" className="btn btn-ghost flex-1" disabled={doc.items.length === 1} onClick={() => setDoc((d) => ({ ...d, items: d.items.filter((x) => x.id !== it.id) }))} aria-label={`Remove item ${idx + 1}`}><Trash2 size={16} className="mr-2" aria-hidden="true" />Remove</button>
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" className="btn btn-ghost w-full sm:w-auto" disabled={doc.items.length >= 200} onClick={() => setDoc((d) => ({ ...d, items: [...d.items, { id: newId(), name: "", description: "", qty: 1, price: 0, discount: 0, tax: 0 }] }))}><Plus size={18} className="mr-2" aria-hidden="true" />Add item</button>
            </Card>
          )}

          <Card title="Notes and terms">
            {!isReceipt && <Field label="Payment terms">{(id) => <textarea id={id} className="field" rows={2} value={doc.paymentTerms} maxLength={500} placeholder="e.g. Payment due within 14 days by bank transfer" onChange={(e) => set("paymentTerms", e.target.value)} />}</Field>}
            <Field label="Notes">{(id) => <textarea id={id} className="field" rows={2} value={doc.notes} maxLength={2000} onChange={(e) => set("notes", e.target.value)} />}</Field>
            <Field label="Terms and conditions">{(id) => <textarea id={id} className="field" rows={3} value={doc.terms} maxLength={3000} onChange={(e) => set("terms", e.target.value)} />}</Field>
          </Card>

          <Card title="Saved on this device" hint="Drafts are stored in this browser only. They are not uploaded, not synced across devices, and are lost if you clear your browser data. Export a backup to keep a copy.">
            {!dbOk && <p role="alert" className="text-sm text-amber-700">Local saving is not available in this browser (private browsing can block it). You can still download and print.</p>}
            {saved.length === 0 ? <p className="!my-0 text-sm text-ink/60">No saved {title.toLowerCase()} drafts yet.</p> : (
              <ul className="divide-y divide-line">
                {saved.map((s) => (
                  <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                    <span className="min-w-0 break-words text-sm"><strong>{s.title}</strong><span className="block text-xs text-ink/60">{new Date(s.updatedAt).toLocaleString()}</span></span>
                    <span className="flex flex-wrap gap-1">
                      <button type="button" className="btn btn-ghost !px-3" onClick={() => openDraft(s)}><FolderOpen size={16} className="mr-1.5" aria-hidden="true" />Open</button>
                      <button type="button" className="btn btn-ghost !px-3" onClick={() => dupDraft(s)}><Copy size={16} className="mr-1.5" aria-hidden="true" />Duplicate</button>
                      <button type="button" className="btn btn-ghost !px-3" onClick={() => delDraft(s)} aria-label={`Delete ${s.title}`}><Trash2 size={16} className="mr-1.5" aria-hidden="true" />Delete</button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <div className="grid gap-2 sm:flex sm:flex-wrap">
              <button type="button" className="btn btn-ghost" onClick={() => saveDraft(true)} disabled={!dbOk}><Save size={16} className="mr-2" aria-hidden="true" />Save as new draft</button>
              <button type="button" className="btn btn-ghost" onClick={exportAll}><Download size={16} className="mr-2" aria-hidden="true" />Export backup (JSON)</button>
              <input ref={importRef} id="import-file" type="file" accept="application/json,.json" className="sr-only" onChange={(e) => onImport(e.target.files?.[0])} />
              <label htmlFor="import-file" className="btn btn-ghost cursor-pointer"><Upload size={16} className="mr-2" aria-hidden="true" />Import backup</label>
              <button type="button" className="btn btn-ghost text-red-600" onClick={deleteEverything}><Trash2 size={16} className="mr-2" aria-hidden="true" />Delete my local data</button>
            </div>
            {allCount > saved.length && <p className="!my-0 text-xs text-ink/60">{allCount - saved.length} saved document(s) of other types are also stored on this device.</p>}
          </Card>
        </div>

        {/* ---------------- Preview ---------------- */}
        <div className="min-w-0 xl:sticky xl:top-36 xl:max-h-[calc(100svh-10rem)] xl:overflow-y-auto print:static print:max-h-none print:overflow-visible">
          <p className="no-print mb-2 text-sm font-medium">Live A4 preview</p>
          <ScaledPage><DocumentView data={doc} /></ScaledPage>
        </div>
      </div>
    </div>
  );
}
