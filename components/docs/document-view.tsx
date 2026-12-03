import { THEMES } from "@/lib/docs/templates";
import { TITLES, type DocData } from "@/lib/docs/types";
import { safeTotals } from "@/lib/docs/calc";
import { money, fmtDate, qtyFmt } from "@/lib/docs/format";

const Lines = ({ text }: { text: string }) => <>{text.split("\n").map((l, i) => <span key={i} className="block">{l}</span>)}</>;

/** A4 document used for the live preview AND browser printing. Styles live in globals.css (.doc). */
export function DocumentView({ data }: { data: DocData }) {
  const theme = THEMES[data.template];
  const t = safeTotals(data);
  const title = TITLES[data.type];
  const m = (n: number) => money(n, data.currency);
  const biz = data.business, c = data.customer;
  const Logo = data.logo ? <img src={data.logo} alt={`${biz.name || "Business"} logo`} className="doc-logo" /> : null;
  const Name = <div className="doc-bizname">{biz.name || "Your business"}</div>;
  const Title = <div className="doc-title">{title}</div>;
  const No = <div className="doc-no">{data.type === "receipt" || theme.header === "centered" || theme.header === "boxed" ? "No. " : "# "}{data.number}</div>;

  const header =
    theme.header === "centered" ? <header className="doc-head doc-head-centered">{Logo}{Title}{No}<hr /></header> :
    theme.header === "band" ? <header className="doc-head doc-head-band"><div>{Title}{No}</div><div className="doc-band-logo">{Logo ?? Name}</div></header> :
    theme.header === "boxed" ? <header className="doc-head doc-head-boxed"><div>{Logo ?? Name}</div><div className="doc-box">{Title}{No}</div></header> :
    <header className={`doc-head doc-head-${theme.header}`}><div>{Logo ?? Name}</div><div className="doc-head-right">{Title}{No}</div></header>;

  const dateLabel = data.type === "receipt" ? "Payment date" : "Date";
  const meta: [string, string][] = [[`${title} no.`, data.number], [dateLabel, fmtDate(data.date)]];
  if (data.type === "invoice" && data.dueDate) meta.push(["Due date", fmtDate(data.dueDate)]);
  if (data.type === "quotation" && data.dueDate) meta.push(["Valid until", fmtDate(data.dueDate)]);
  meta.push(["Currency", data.currency]);

  return (
    <div className={`doc t-${data.template}`} data-testid="doc">
      {header}
      <section className="doc-parties">
        <div><h3>From</h3><strong>{biz.name || "—"}</strong><Lines text={[biz.address, biz.email, biz.phone, biz.website, biz.taxId && `Tax/VAT no: ${biz.taxId}`].filter(Boolean).join("\n")} /></div>
        <div><h3>{data.type === "receipt" ? "Received from" : data.type === "quotation" ? "Prepared for" : "Bill to"}</h3><strong>{c.name || "—"}</strong><Lines text={[c.company, c.address, c.email, c.phone].filter(Boolean).join("\n")} /></div>
      </section>
      <dl className="doc-meta">{meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>

      {data.type === "receipt" ? (
        <section className="doc-receipt">
          <div className="doc-amountbox"><span>Amount received</span><strong>{m(data.receipt.amountReceived)}</strong></div>
          <dl className="doc-kv"><div><dt>Payment method</dt><dd>{data.receipt.method || "—"}</dd></div><div><dt>Reference</dt><dd>{data.receipt.reference || "—"}</dd></div></dl>
          {data.receipt.description && <div className="doc-note"><h3>Description</h3><Lines text={data.receipt.description} /></div>}
        </section>
      ) : "error" in t ? (
        <p className="doc-error">Cannot calculate totals: {t.error}</p>
      ) : (
        <>
          <table className="doc-table">
            <thead><tr><th>Item</th><th className="r">Qty</th><th className="r">Unit price</th><th className="r">Disc %</th><th className="r">Tax %</th><th className="r">Amount</th></tr></thead>
            <tbody>
              {data.items.map((it, i) => (
                <tr key={it.id}>
                  <td><strong>{it.name || "(item)"}</strong>{it.description && <span className="doc-desc"><Lines text={it.description} /></span>}</td>
                  <td className="r">{qtyFmt(it.qty)}</td><td className="r">{m(it.price)}</td><td className="r">{it.discount || "-"}</td><td className="r">{it.tax || "-"}</td><td className="r"><strong>{m(t.lines[i].gross)}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
          <dl className="doc-totals">
            <div><dt>Subtotal</dt><dd>{m(t.subtotal)}</dd></div>
            {t.discountTotal > 0 && <div><dt>Discount</dt><dd>−{m(t.discountTotal)}</dd></div>}
            <div><dt>Tax</dt><dd>{m(t.taxTotal)}</dd></div>
            <div className="strong"><dt>Total</dt><dd>{m(t.total)}</dd></div>
            {data.type === "invoice" && t.amountPaid > 0 && <div><dt>Amount paid</dt><dd>−{m(t.amountPaid)}</dd></div>}
            {data.type === "invoice" && <div className="strong due"><dt>Amount due</dt><dd>{m(t.amountDue)}</dd></div>}
          </dl>
        </>
      )}
      {data.type !== "receipt" && data.paymentTerms && <div className="doc-note"><h3>Payment terms</h3><Lines text={data.paymentTerms} /></div>}
      {data.notes && <div className="doc-note"><h3>Notes</h3><Lines text={data.notes} /></div>}
      {data.terms && <div className="doc-note"><h3>{data.type === "receipt" ? "Terms" : "Terms & conditions"}</h3><Lines text={data.terms} /></div>}
      <footer className="doc-foot">{[biz.name, biz.email, biz.phone].filter(Boolean).join("  ·  ")}</footer>
    </div>
  );
}
