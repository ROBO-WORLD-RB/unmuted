"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/defaults";
import { registrationCta } from "@/lib/registration";
import type { Edition } from "@/lib/types";
import { buttonClass } from "@/components/ui/Button";
import BrandMark from "./BrandMark";

export default function SiteHeader({ edition }: { edition: Edition }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const cta = registrationCta(edition);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panelRef.current) {
        const f = [toggleRef.current, ...Array.from(panelRef.current.querySelectorAll<HTMLElement>("a[href]"))].filter(Boolean) as HTMLElement[];
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  // Close the menu after navigation.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const ctaProps = cta ? (cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {}) : {};

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Glass lives on its own layer: a backdrop-filter on <header> would trap the fixed mobile menu inside it. */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[var(--header-h)] transition-[background-color,backdrop-filter,border-color] duration-500 ${
          scrolled || open ? "border-b border-line bg-void/80 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
        }`}
      />
      <div className="container-x relative flex h-[var(--header-h)] items-center justify-between gap-6">
        <BrandMark />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className="group relative block px-3 py-2 font-heading text-[0.8rem] font-medium uppercase tracking-[0.14em] text-soft/75 transition-colors hover:text-white aria-[current=page]:text-white"
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-px h-px origin-left bg-electric-glow transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:scale-x-100 ${
                      isActive(l.href) ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {cta ? (
            <Link href={cta.href} {...ctaProps} className={buttonClass("primary", "hidden !px-5 !py-2.5 !text-xs sm:inline-flex")}>
              {cta.label}
            </Link>
          ) : null}
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => (open ? close() : setOpen(true))}
            className="grid size-11 place-items-center rounded-full border border-line bg-white/5 lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto bg-void/95 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col justify-between gap-10 py-8">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href} className="border-b border-line">
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className="flex items-center justify-between py-4 font-display text-4xl uppercase aria-[current=page]:text-electric-glow"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {cta ? (
            <Link href={cta.href} {...ctaProps} className={buttonClass("primary", "w-full")}>
              {cta.label}
            </Link>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
