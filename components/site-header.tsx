import Link from "next/link";
import { FileText } from "lucide-react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { MobileMenu } from "./mobile-menu";
import { mainNav } from "@/config/nav";

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-50 h-16 border-b border-line bg-paper">
      <div className="container-page flex h-full items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-5 text-sm xl:flex 2xl:gap-8">
          {mainNav.map((n) => <Link key={n.href} href={n.href} className="py-2 text-ink/80 hover:text-ink">{n.label}</Link>)}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Link href="/invoice-generator" className="btn btn-primary hidden sm:inline-flex"><FileText size={18} className="mr-2" aria-hidden="true" />Create Invoice</Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
