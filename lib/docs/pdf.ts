import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage, type PDFImage } from "pdf-lib";
import type { DocData } from "./types";
import { TITLES } from "./types";
import { computeTotals } from "./calc";
import { moneyPdf, fmtDate, qtyFmt } from "./format";
import { THEMES } from "./templates";
import { fitBox } from "./logo";

const A4 = { w: 595.28, h: 841.89 };
const M = 42;            // page margin (pt)
const BOTTOM = 56;       // keeps content clear of the footer
const rgbOf = (c: number[]) => rgb(c[0] / 255, c[1] / 255, c[2] / 255);
const GREY = rgb(0.42, 0.45, 0.5), INK = rgb(0.07, 0.09, 0.13), LINE = rgb(0.82, 0.84, 0.88), SOFT = rgb(0.96, 0.97, 0.98);

export interface PdfResult { bytes: Uint8Array; warnings: string[]; pages: number }

function dataUrlToBytes(u: string): { bytes: Uint8Array; mime: string } {
  const m = /^data:(image\/[a-z]+);base64,(.*)$/s.exec(u);
  if (!m) throw new Error("bad logo");
  const bin = atob(m[2]); const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return { bytes: out, mime: m[1] };
}

export async function buildPdf(d: DocData): Promise<PdfResult> {
  const totals = computeTotals(d);                 // throws on invalid numbers; the UI prevents export in that case
  const theme = THEMES[d.template];
  const pdf = await PDFDocument.create();
  const serif = theme.font === "serif";
  const reg = await pdf.embedFont(serif ? StandardFonts.TimesRoman : StandardFonts.Helvetica);
  const bold = await pdf.embedFont(serif ? StandardFonts.TimesRomanBold : StandardFonts.HelveticaBold);
  const accent = rgbOf(theme.accent);
  const warnings: string[] = [];
  const supported = new Map<PDFFont, Set<number>>();
  for (const f of [reg, bold]) supported.set(f, new Set(f.getCharacterSet()));
  let lossy = false;

  /** Replace characters the standard PDF fonts cannot draw (non-Latin scripts) so export never fails. */
  const clean = (s: string, f: PDFFont) => {
    const set = supported.get(f)!;
    let out = "";
    for (const ch of s.normalize("NFC")) {
      const cp = ch.codePointAt(0)!;
      if (ch === "\n" || set.has(cp)) out += ch; else if (cp === 0x9 ) out += "    "; else { out += "?"; lossy = true; }
    }
    return out;
  };
  const width = (s: string, f: PDFFont, size: number) => f.widthOfTextAtSize(clean(s, f).replace(/\n/g, " "), size);
  const wrap = (text: string, f: PDFFont, size: number, maxW: number): string[] => {
    const lines: string[] = [];
    for (const para of clean(text, f).split(/\r?\n/)) {
      if (!para.trim()) { lines.push(""); continue; }
      let cur = "";
      for (const word of para.split(/\s+/)) {
        const test = cur ? cur + " " + word : word;
        if (f.widthOfTextAtSize(test, size) <= maxW) { cur = test; continue; }
        if (cur) lines.push(cur);
        // break very long tokens (URLs, IDs) by character
        let chunk = "";
        for (const ch of word) { if (f.widthOfTextAtSize(chunk + ch, size) > maxW && chunk) { lines.push(chunk); chunk = ch; } else chunk += ch; }
        cur = chunk;
      }
      if (cur) lines.push(cur);
    }
    return lines;
  };

  let logo: PDFImage | null = null;
  if (d.logo) {
    try { const { bytes, mime } = dataUrlToBytes(d.logo); logo = mime === "image/png" ? await pdf.embedPng(bytes) : await pdf.embedJpg(bytes); }
    catch { warnings.push("The logo could not be embedded in the PDF."); }
  }

  const title = TITLES[d.type];
  let page!: PDFPage; let y = 0; let pageNo = 0;
  const R = A4.w - M;                                // right edge
  const text = (s: string, x: number, yy: number, size: number, f = reg, color = INK) => page.drawText(clean(s, f).replace(/\n/g, " "), { x, y: yy, size, font: f, color });
  const textR = (s: string, xr: number, yy: number, size: number, f = reg, color = INK) => text(s, xr - width(s, f, size), yy, size, f, color);
  const titleText = theme.titleCase === "upper" ? title.toUpperCase() : title;

  const drawLogo = (x: number, top: number, maxW: number, maxH: number, centerX = false) => {
    if (!logo) return 0;
    const { w, h } = fitBox(logo.width, logo.height, maxW, maxH);
    page.drawImage(logo, { x: centerX ? x - w / 2 : x, y: top - h, width: w, height: h });
    return h;
  };

  const newPage = (continued: boolean) => {
    page = pdf.addPage([A4.w, A4.h]); pageNo++; y = A4.h - M;
    if (continued) {
      text(`${title} ${d.number}`, M, y - 8, 9, bold, GREY); textR("continued", R, y - 8, 9, reg, GREY);
      page.drawLine({ start: { x: M, y: y - 14 }, end: { x: R, y: y - 14 }, thickness: 0.6, color: LINE });
      y -= 34;
    }
  };

  /* ---------- header ---------- */
  newPage(false);
  const bizName = d.business.name || "Your business";
  if (theme.header === "bar") {
    page.drawRectangle({ x: 0, y: A4.h - 10, width: A4.w, height: 10, color: accent });
    y = A4.h - 40;
    const lh = drawLogo(M, y + 6, 130, 56);
    if (!lh) text(bizName, M, y - 14, 17, bold, INK);
    textR(titleText, R, y - 14, 26, bold, accent); textR(`# ${d.number}`, R, y - 32, 10.5, reg, GREY);
    y -= Math.max(lh, 40) + 24;
  } else if (theme.header === "band") {
    page.drawRectangle({ x: 0, y: A4.h - 92, width: A4.w, height: 92, color: accent });
    text(titleText, M, A4.h - 52, 28, bold, rgb(1, 1, 1)); text(`# ${d.number}`, M, A4.h - 70, 10.5, reg, rgb(0.85, 0.89, 0.95));
    if (logo) { const f = fitBox(logo.width, logo.height, 120, 56); const imgX = R - 8 - f.w, imgY = A4.h - 46 - f.h / 2;
      page.drawRectangle({ x: imgX - 8, y: imgY - 8, width: f.w + 16, height: f.h + 16, color: rgb(1, 1, 1) });
      page.drawImage(logo, { x: imgX, y: imgY, width: f.w, height: f.h }); }
    else textR(bizName, R, A4.h - 52, 15, bold, rgb(1, 1, 1));
    y = A4.h - 92 - 30;
  } else if (theme.header === "centered") {
    y = A4.h - M;
    const lh = drawLogo(A4.w / 2, y, 140, 56, true);
    y -= lh ? lh + 14 : 4;
    const tw = width(titleText, bold, 24); text(titleText, (A4.w - tw) / 2, y - 22, 24, bold, accent);
    const nw = width(`No. ${d.number}`, reg, 10.5); text(`No. ${d.number}`, (A4.w - nw) / 2, y - 40, 10.5, reg, GREY);
    page.drawLine({ start: { x: A4.w / 2 - 60, y: y - 52 }, end: { x: A4.w / 2 + 60, y: y - 52 }, thickness: 1, color: accent });
    y -= 76;
  } else if (theme.header === "boxed") {
    y = A4.h - M;
    const lh = drawLogo(M, y, 120, 54);
    if (!lh) text(bizName, M, y - 14, 16, bold, INK);
    page.drawRectangle({ x: R - 170, y: y - 44, width: 170, height: 44, borderColor: INK, borderWidth: 1.5 });
    textR(titleText, R - 12, y - 20, 18, bold, INK); textR(`No. ${d.number}`, R - 12, y - 36, 9.5, reg, GREY);
    y -= Math.max(lh, 44) + 24;
  } else { // plain / minimal
    y = A4.h - M;
    const lh = drawLogo(M, y, 120, 50);
    if (!lh) text(bizName, M, y - 12, 15, bold, INK);
    textR(titleText, R, y - 14, 20, reg, INK); textR(`# ${d.number}`, R, y - 30, 10, reg, GREY);
    y -= Math.max(lh, 34) + 8;
    page.drawLine({ start: { x: M, y }, end: { x: R, y }, thickness: 0.8, color: LINE });
    y -= 22;
  }

  /* ---------- parties + meta ---------- */
  const colW = (R - M - 24) / 2;
  const block = (label: string, lines: string[], x: number, top: number) => {
    text(label.toUpperCase(), x, top, 8, bold, accent);
    let yy = top - 14;
    for (const ln of lines) for (const w of wrap(ln, ln === lines[0] ? bold : reg, 10, colW)) { text(w, x, yy, 10, ln === lines[0] ? bold : reg, ln === lines[0] ? INK : GREY); yy -= 13.5; }
    return top - yy;
  };
  const biz = [d.business.name, d.business.address, d.business.email, d.business.phone, d.business.website, d.business.taxId && `Tax/VAT no: ${d.business.taxId}`].filter(Boolean) as string[];
  const cust = [d.customer.name, d.customer.company, d.customer.address, d.customer.email, d.customer.phone].filter(Boolean) as string[];
  const rowsTop = y;
  const h1 = block("From", biz.length ? biz : ["—"], M, rowsTop);
  const h2 = block(d.type === "receipt" ? "Received from" : d.type === "quotation" ? "Prepared for" : "Bill to", cust.length ? cust : ["—"], M + colW + 24, rowsTop);
  y = rowsTop - Math.max(h1, h2) - 6;

  const meta: [string, string][] = [[`${title} no.`, d.number], [d.type === "receipt" ? "Payment date" : "Date", fmtDate(d.date)]];
  if (d.type === "invoice" && d.dueDate) meta.push(["Due date", fmtDate(d.dueDate)]);
  if (d.type === "quotation" && d.dueDate) meta.push(["Valid until", fmtDate(d.dueDate)]);
  meta.push(["Currency", d.currency]);
  const mw = (R - M) / meta.length;
  page.drawRectangle({ x: M, y: y - 36, width: R - M, height: 36, color: SOFT });
  meta.forEach(([k, v], i) => { text(k.toUpperCase(), M + 10 + i * mw, y - 14, 7.5, bold, GREY); text(v, M + 10 + i * mw, y - 28, 10, bold, INK); });
  y -= 36 + 24;

  /* ---------- receipt body ---------- */
  const sectionText = (label: string, body: string) => {
    if (!body.trim()) return;
    const lines = wrap(body, reg, 9.5, R - M);
    if (y - 28 < BOTTOM) { newPage(true); }
    text(label.toUpperCase(), M, y, 8, bold, accent); y -= 13;
    for (const ln of lines) { if (y - 13 < BOTTOM) { newPage(true); } text(ln, M, y, 9.5, reg, INK); y -= 13; }
    y -= 10;
  };

  if (d.type === "receipt") {
    const amt = moneyPdf(d.receipt.amountReceived, d.currency);
    page.drawRectangle({ x: M, y: y - 74, width: R - M, height: 74, borderColor: accent, borderWidth: 1.2, color: theme.table === "filled" ? SOFT : undefined });
    text("AMOUNT RECEIVED", M + 16, y - 22, 8.5, bold, GREY); text(amt, M + 16, y - 56, 28, bold, accent);
    y -= 74 + 24;
    const rows: [string, string][] = [["Payment method", d.receipt.method || "—"], ["Reference", d.receipt.reference || "—"]];
    for (const [k, v] of rows) { text(k.toUpperCase(), M, y, 8, bold, GREY); text(v, M + 120, y, 10, reg, INK); y -= 18; }
    y -= 8;
    sectionText("Description", d.receipt.description);
    sectionText("Notes", d.notes);
    sectionText("Terms", d.terms);
  } else {
    /* ---------- items table ---------- */
    // Explicit right edges for numeric columns (pt): amount | tax | disc | price | qty. Widths chosen so 8pt bold headers never collide.
    const rAmt = R - 8, rTax = R - 96, rDisc = R - 140, rPrice = R - 196, rQty = R - 262;
    const nameW = rQty - 46 - M - 14;
    const drawHead = () => {
      const hh = 24;
      if (theme.table === "filled" || theme.table === "boxed") page.drawRectangle({ x: M, y: y - hh, width: R - M, height: hh, color: theme.table === "filled" ? accent : SOFT, borderColor: theme.table === "boxed" ? INK : undefined, borderWidth: theme.table === "boxed" ? 1 : 0 });
      const hc = theme.table === "filled" ? rgb(1, 1, 1) : theme.table === "striped" ? accent : INK;
      text("ITEM", M + 8, y - 16, 8, bold, hc);
      textR("QTY", rQty, y - 16, 8, bold, hc); textR("UNIT PRICE", rPrice, y - 16, 8, bold, hc);
      textR("DISC %", rDisc, y - 16, 8, bold, hc); textR("TAX %", rTax, y - 16, 8, bold, hc); textR("AMOUNT", rAmt, y - 16, 8, bold, hc);
      if (theme.table === "lines" || theme.table === "rules" || theme.table === "striped") page.drawLine({ start: { x: M, y: y - hh }, end: { x: R, y: y - hh }, thickness: theme.table === "rules" ? 1 : 0.8, color: theme.table === "rules" ? accent : LINE });
      y -= hh;
    };
    drawHead();
    const plain = (n: number) => moneyPdf(n, d.currency).replace(`${d.currency} `, "");
    d.items.forEach((it, i) => {
      const nameLines = wrap(it.name || "(item)", bold, 10, nameW);
      const descLines = it.description ? wrap(it.description, reg, 8.5, nameW) : [];
      const lastName = 17 + (nameLines.length - 1) * 12.5;                      // distance from row top to last name baseline
      const rh = Math.max(26, descLines.length ? lastName + 12 + (descLines.length - 1) * 11 + 9 : lastName + 10);
      if (y - rh < BOTTOM) { newPage(true); drawHead(); }
      if (theme.table === "striped" && i % 2 === 1) page.drawRectangle({ x: M, y: y - rh, width: R - M, height: rh, color: SOFT });
      nameLines.forEach((l, k) => text(l, M + 8, y - 17 - k * 12.5, 10, bold, INK));
      descLines.forEach((l, k) => text(l, M + 8, y - lastName - 12 - k * 11, 8.5, reg, GREY));
      const line = totals.lines[i];
      textR(qtyFmt(it.qty), rQty, y - 17, 10, reg); textR(plain(it.price), rPrice, y - 17, 10, reg);
      textR(it.discount ? String(it.discount) : "-", rDisc, y - 17, 10, reg); textR(it.tax ? String(it.tax) : "-", rTax, y - 17, 10, reg);
      textR(plain(line.gross), rAmt, y - 17, 10, bold);
      y -= rh;
      if (theme.table !== "striped") page.drawLine({ start: { x: M, y }, end: { x: R, y }, thickness: 0.5, color: LINE });
    });
    if (theme.table === "boxed") page.drawLine({ start: { x: M, y }, end: { x: R, y }, thickness: 1, color: INK });
    text(`Amounts in ${d.currency}. Line amount includes discount and tax.`, M, y - 14, 7.5, reg, GREY);

    /* ---------- totals (kept together on one page) ---------- */
    const rowsT: [string, string, boolean][] = [["Subtotal", moneyPdf(totals.subtotal, d.currency), false]];
    if (totals.discountTotal) rowsT.push(["Discount", "-" + moneyPdf(totals.discountTotal, d.currency), false]);
    rowsT.push(["Tax", moneyPdf(totals.taxTotal, d.currency), false], ["Total", moneyPdf(totals.total, d.currency), true]);
    if (d.type === "invoice") { if (totals.amountPaid) rowsT.push(["Amount paid", "-" + moneyPdf(totals.amountPaid, d.currency), false]); rowsT.push(["Amount due", moneyPdf(totals.amountDue, d.currency), true]); }
    const th = rowsT.length * 19 + 20;
    if (y - 30 - th < BOTTOM) newPage(true); else y -= 24;
    const tx = R - 240;
    rowsT.forEach(([k, v, strong], i) => {
      const last = i === rowsT.length - 1;
      if (last && strong) page.drawRectangle({ x: tx - 8, y: y - 22, width: 248, height: 26, color: theme.table === "filled" || theme.table === "striped" ? accent : SOFT, borderColor: theme.table === "boxed" ? INK : undefined, borderWidth: theme.table === "boxed" ? 1 : 0 });
      const onDark = last && strong && (theme.table === "filled" || theme.table === "striped");
      const col = onDark ? rgb(1, 1, 1) : strong ? INK : GREY;
      text(k, tx, y - 12 + (last ? 0 : 0), strong ? 11 : 10, strong ? bold : reg, col); textR(v, R - 2, y - 12, strong ? 12 : 10, strong ? bold : reg, onDark ? rgb(1, 1, 1) : INK);
      y -= last ? 26 : 19;
    });
    y -= 14;
    sectionText("Payment terms", d.paymentTerms);
    sectionText("Notes", d.notes);
    sectionText("Terms & conditions", d.terms);
  }

  /* ---------- footer on every page ---------- */
  const pages = pdf.getPages();
  pages.forEach((p, i) => {
    p.drawLine({ start: { x: M, y: 40 }, end: { x: R, y: 40 }, thickness: 0.5, color: LINE });
    const left = clean([d.business.name, d.business.email, d.business.phone].filter(Boolean).join("  ·  "), reg);
    p.drawText(left.slice(0, 90), { x: M, y: 27, size: 8, font: reg, color: GREY });
    const pn = `Page ${i + 1} of ${pages.length}`;
    p.drawText(pn, { x: R - reg.widthOfTextAtSize(pn, 8), y: 27, size: 8, font: reg, color: GREY });
  });

  if (lossy) warnings.push("Some characters (for example Arabic, Urdu or Chinese text) cannot be drawn in the downloaded PDF and were replaced with “?”. Use Print and choose “Save as PDF” to keep every character.");
  pdf.setTitle(`${title} ${d.number}`); pdf.setProducer("FinoraFlow (client-side)"); pdf.setCreator("FinoraFlow"); pdf.setCreationDate(new Date());
  return { bytes: await pdf.save(), warnings, pages: pages.length };
}
