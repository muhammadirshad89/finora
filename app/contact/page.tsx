import { Mail, MessageCircle } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/config/site";

export const metadata = buildMetadata({ title: "Contact us", description: "Contact FinoraFlow about the free invoice, quotation and receipt tools, or report a problem.", path: "/contact" });

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();

export default function ContactPage() {
  return (
    <section className="container-page py-8 sm:py-12 xl:py-14">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl xl:text-5xl">Contact us</h1>
      <p className="mt-3 max-w-3xl text-ink/75">FinoraFlow has no accounts or database, so there is no support inbox inside the site. Use one of the options below. Please do not send passwords or financial account numbers.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
        {email && <section className="card"><h2 className="flex items-center gap-2"><Mail size={20} aria-hidden="true" />Email</h2><p><a href={`mailto:${email}`}>{email}</a></p></section>}
        <section className="card"><h2 className="flex items-center gap-2"><MessageCircle size={20} aria-hidden="true" />WhatsApp</h2><p>Message the developer on WhatsApp for questions, bug reports or feedback.</p><p><a href="https://wa.me/923218100537" rel="noopener noreferrer" className="btn btn-primary !no-underline !text-white">Open WhatsApp</a></p></section>
        <section className="card bg-mist"><h2>Website credits</h2><p>{siteConfig.credit.line1}</p><p className="!mt-0">{siteConfig.credit.line2}</p></section>
      </div>
    </section>
  );
}
