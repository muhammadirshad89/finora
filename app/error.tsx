"use client";
import Link from "next/link";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="container-page flex min-h-[60svh] flex-col items-center justify-center py-16 text-center" role="alert">
      <h1 className="font-display text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-3 text-ink/70">An unexpected error occurred. You can try again, or return to the homepage.</p>
      <div className="mt-6 flex justify-center gap-3">
        <button className="btn btn-primary" onClick={() => reset()}>Try again</button>
        <Link href="/" className="btn btn-ghost">Homepage</Link>
      </div>
    </section>
  );
}
