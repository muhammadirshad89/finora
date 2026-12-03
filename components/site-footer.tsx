import Link from "next/link";
import { Logo } from "./logo";
import { PrivacySettingsButton } from "./consent/privacy-settings-button";
import { footerGroups } from "@/config/nav";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="site-footer border-t border-line bg-mist">
      <div className="container-page py-10 sm:py-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          <div className="col-span-2 md:col-span-3 lg:col-span-4 xl:col-span-1">
            <Logo />
            <p className="mt-3 text-sm text-ink/70">{siteConfig.tagline}</p>
          </div>
          {footerGroups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2 className="mb-3 text-sm font-semibold">{g.title}</h2>
              <ul className="space-y-1 text-sm text-ink/75">
                {g.links.map((l) => <li key={l.href}><Link href={l.href} className="inline-block py-3 hover:text-ink lg:py-1.5">{l.label}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-sm text-ink/70 md:flex-row md:items-center md:justify-between">
          <div>
            <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
            <p className="mt-1 font-medium text-ink">{siteConfig.credit.line1}</p>
            <p>{siteConfig.credit.line2}</p>
          </div>
          <PrivacySettingsButton />
        </div>
        <p className="mt-4 text-xs text-ink/60">FinoraFlow is free and runs in your browser. It provides document and calculation tools, not accounting, tax or legal advice.</p>
      </div>
    </footer>
  );
}
