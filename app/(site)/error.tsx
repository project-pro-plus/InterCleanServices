"use client";

import Link from "next/link";
import { useEffect } from "react";

// Visitors never see technical details or stack traces - only this message.
export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Logs only the digest (an opaque id that matches the server log entry).
    if (error.digest) console.error("Page error reference:", error.digest);
  }, [error]);

  return (
    <section className="section">
      <div className="container-site max-w-2xl text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="text-4xl">We could not load this page</h1>
        <p className="mt-4 text-lg text-muted">Please try again. If the problem continues, call or WhatsApp us on +94 77 594 6040.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={reset} className="btn-navy">
            Try again
          </button>
          <Link href="/" className="btn-outline">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
