import Link from "next/link";

export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg className="shrink-0" width={size} height={size} viewBox="0 0 32 32" role="img" aria-label="FinoraFlow logo" fill="none">
      <rect width="32" height="32" rx="8" fill="#0B1F3A" />
      <path d="M9 22V10h11M9 16h8" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 24c3.5 0 6-2.5 6-6" stroke="#60A5FA" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex min-h-[44px] shrink-0 items-center gap-2 font-display text-xl font-semibold" aria-label="FinoraFlow home">
      <LogoMark />
      <span>FinoraFlow</span>
    </Link>
  );
}
