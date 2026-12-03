import { z } from "zod";

export const DOC_TYPES = ["invoice", "quotation", "receipt"] as const;
export type DocType = (typeof DOC_TYPES)[number];
export const TEMPLATES = ["modern", "minimal", "corporate", "elegant", "classic"] as const;
export type TemplateId = (typeof TEMPLATES)[number];
export const TEMPLATE_LABELS: Record<TemplateId, string> = {
  modern: "Modern Professional", minimal: "Minimal Clean", corporate: "Corporate", elegant: "Elegant", classic: "Simple Classic",
};

const str = (max: number) => z.string().max(max).default("");
const num = z.number().finite();

export const itemSchema = z.object({
  id: z.string().max(40),
  name: str(200), description: str(1000),
  qty: num.min(0).max(1e9), price: num.min(0).max(1e12),
  discount: num.min(0).max(100), tax: num.min(0).max(100),
});
export type DocItem = z.infer<typeof itemSchema>;

export const docSchema = z.object({
  type: z.enum(DOC_TYPES),
  template: z.enum(TEMPLATES),
  business: z.object({ name: str(200), address: str(500), email: str(200), phone: str(60), website: str(200), taxId: str(80) }),
  /** PNG or JPEG data URL produced locally by processLogo(); never uploaded. */
  logo: z.string().max(1_500_000).regex(/^data:image\/(png|jpeg);base64,/).nullable(),
  customer: z.object({ name: str(200), company: str(200), address: str(500), email: str(200), phone: str(60) }),
  number: str(60),
  date: str(10),
  /** Invoice: due date. Quotation: valid-until date. Receipt: unused. */
  dueDate: str(10),
  currency: z.string().regex(/^[A-Z]{3}$/),
  paymentTerms: str(500), notes: str(2000), terms: str(3000),
  amountPaid: num.min(0).max(1e12),
  receipt: z.object({ method: str(100), amountReceived: num.min(0).max(1e12), description: str(1000), reference: str(100) }),
  items: z.array(itemSchema).min(1).max(200),
});
export type DocData = z.infer<typeof docSchema>;

export const newId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const today = () => new Date().toISOString().slice(0, 10);
const plusDays = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

export const PREFIX: Record<DocType, string> = { invoice: "INV-", quotation: "QUO-", receipt: "REC-" };
export const TITLES: Record<DocType, string> = { invoice: "Invoice", quotation: "Quotation", receipt: "Receipt" };

export function emptyDoc(type: DocType): DocData {
  return {
    type, template: "modern",
    business: { name: "", address: "", email: "", phone: "", website: "", taxId: "" }, logo: null,
    customer: { name: "", company: "", address: "", email: "", phone: "" },
    number: `${PREFIX[type]}0001`, date: today(), dueDate: type === "quotation" ? plusDays(30) : plusDays(14),
    currency: "USD", paymentTerms: "", notes: "", terms: "", amountPaid: 0,
    receipt: { method: "", amountReceived: 0, description: "", reference: "" },
    items: [{ id: newId(), name: "", description: "", qty: 1, price: 0, discount: 0, tax: 0 }],
  };
}
