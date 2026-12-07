"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#04050a", color: "#f2f4ff", fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100dvh", textAlign: "center" }}>
        <div>
          <h1>Something went wrong</h1>
          <button onClick={reset} style={{ padding: "12px 28px", borderRadius: 999, border: 0, background: "#2f6bff", color: "#fff", cursor: "pointer" }}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
