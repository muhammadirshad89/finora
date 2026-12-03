import { emptyDoc, newId, type DocData } from "@/lib/docs/types";

/** Clearly fictional sample used for illustration on the homepage. */
export function sampleInvoice(template: DocData["template"] = "modern"): DocData {
  const d = emptyDoc("invoice");
  d.template = template; d.number = "INV-2026-0042"; d.date = "2026-03-02"; d.dueDate = "2026-03-16"; d.currency = "USD";
  d.business = { name: "Sample Studio Ltd", address: "12 Example Street\nSampletown", email: "hello@sample.example", phone: "+1 555 0100", website: "sample.example", taxId: "" };
  d.customer = { name: "Jordan Lee", company: "Example Co.", address: "88 Demo Avenue\nTestville", email: "", phone: "" };
  d.items = [
    { id: newId(), name: "Brand identity design", description: "Logo, colours and typography", qty: 1, price: 1800, discount: 0, tax: 10 },
    { id: newId(), name: "Website copywriting", description: "Five pages", qty: 5, price: 130, discount: 10, tax: 10 },
    { id: newId(), name: "Monthly support", description: "", qty: 2, price: 95, discount: 0, tax: 10 },
  ];
  d.paymentTerms = "Payment due within 14 days by bank transfer."; d.notes = "Thank you for your business.";
  return d;
}
