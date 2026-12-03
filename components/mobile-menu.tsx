"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { mainNav } from "@/config/nav";

/** Full-width sheet menu for screens below lg. Closes on navigation and on Escape. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button type="button" className="flex h-11 w-11 items-center justify-center rounded-md hover:bg-mist" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-paper px-4 pb-10 pt-4 sm:px-6">
          <ul className="divide-y divide-line">
            {mainNav.map((n) => <li key={n.href}><Link href={n.href} className="flex min-h-[48px] items-center text-lg font-medium">{n.label}</Link></li>)}
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link href="/invoice-generator" className="btn btn-primary sm:col-span-2">Create Invoice</Link>
          </div>
        </nav>
      )}
    </div>
  );
}
