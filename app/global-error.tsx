"use client";

// Last-resort error page (replaces the root layout). No technical details are shown.
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-LK">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0, background: "#F4F7FA", color: "#1D2B36" }}>
        <main style={{ maxWidth: 560, margin: "15vh auto", padding: 24, textAlign: "center" }}>
          <h1 style={{ color: "#0B3C5D" }}>Something went wrong</h1>
          <p>Please try again. If the problem continues, call or WhatsApp Inter-Clean Services on +94 77 594 6040.</p>
          <button
            type="button"
            onClick={reset}
            style={{ marginTop: 16, padding: "12px 24px", borderRadius: 999, border: 0, background: "#0B3C5D", color: "#fff", fontWeight: 600, cursor: "pointer" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
