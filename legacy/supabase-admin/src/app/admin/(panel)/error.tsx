"use client";

import { btnCls } from "@/components/admin/ui";

export default function PanelError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="rounded-xl border border-red-400/40 bg-red-400/10 p-6">
      <h1 className="font-heading text-xl font-semibold">Something went wrong</h1>
      <p className="mt-2 text-sm text-red-200">{error.message}</p>
      <button type="button" onClick={reset} className={`${btnCls} mt-4`}>Try again</button>
    </div>
  );
}
