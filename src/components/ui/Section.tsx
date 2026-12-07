import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  /** Accessible name when the section has no visible heading. */
  label?: string;
  labelledBy?: string;
}

export default function Section({ id, className = "", children, label, labelledBy }: SectionProps) {
  return (
    <section id={id} aria-label={label} aria-labelledby={labelledBy} className={`relative ${className}`}>
      {children}
    </section>
  );
}

export function SectionHeader({ eyebrow, title, id, children }: { eyebrow?: string; title: ReactNode; id?: string; children?: ReactNode }) {
  return (
    <header className="max-w-4xl">
      {eyebrow ? <p className="eyebrow mb-5">{eyebrow}</p> : null}
      <h2 id={id} className="display-lg">
        {title}
      </h2>
      {children ? <div className="lede mt-6 max-w-2xl">{children}</div> : null}
    </header>
  );
}
