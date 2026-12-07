import type { ReactNode } from "react";

export function LegalDraftNote() {
  return (
    <p role="note" className="mb-10 rounded-2xl border border-electric/40 bg-electric/10 p-5 text-sm leading-relaxed text-soft">
      <strong className="font-heading uppercase tracking-widest">Draft.</strong> This text is a plain-language draft. The organisers must review and confirm it before launch.
    </p>
  );
}

export function LegalPage({ children }: { children: ReactNode }) {
  return (
    <div className="container-x section-y">
      <article className="mx-auto max-w-3xl [&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_li]:text-soft/80 [&_li]:leading-relaxed [&_p]:mb-4 [&_p]:leading-relaxed [&_p]:text-soft/80 [&_ul]:mb-4 [&_ul]:space-y-2">
        <LegalDraftNote />
        {children}
      </article>
    </div>
  );
}
