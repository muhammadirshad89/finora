import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60svh] flex-col items-center justify-center py-16 text-center">
      <p className="text-sm font-medium text-brand">Error 404</p>
      <h1 className="mt-2 font-display text-4xl font-semibold">We couldn’t find that page</h1>
      <p className="mt-4 text-ink/70">The link may be broken or the page may have moved. Try one of these instead.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">Go to homepage</Link>
        <Link href="/tools" className="btn btn-ghost">Free tools</Link>
        <Link href="/blog" className="btn btn-ghost">Guides</Link>
      </div>
    </section>
  );
}
