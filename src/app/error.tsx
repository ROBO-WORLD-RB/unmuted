"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-void px-6 text-center">
      <div>
        <p className="eyebrow mb-4">Something went wrong</p>
        <h1 className="display-lg">Signal lost</h1>
        <p className="lede mx-auto mt-6 max-w-md">An unexpected error occurred. Please try again.</p>
        <button onClick={reset} className="mt-10 rounded-full bg-electric px-7 py-3.5 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-white">
          Try again
        </button>
      </div>
    </main>
  );
}
