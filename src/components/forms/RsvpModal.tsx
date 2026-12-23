"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import EventPoster from "@/components/ui/EventPoster";
import { submitRsvp } from "@/lib/actions/public-forms";
import { TextArea, TextInput, useServerForm } from "./ui";

const DONE_KEY = "unmuted-rsvp-done";
const SKIP_KEY = "unmuted-rsvp-skipped";
/** Deep link used by the printed QR code (/#rsvp): always opens the form, even after an earlier RSVP or skip. */
const DEEP_LINK = "#rsvp";
const QUIET_PATHS = ["/privacy", "/terms"];

/** Welcome pop-up: flyer + name/phone RSVP. Shown once per visitor; a skip lasts for the browser session. */
export default function RsvpModal({ flyer, title }: { flyer: string | null; title: string }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDialogElement>(null);
  const form = useServerForm(submitRsvp);
  const { state, pending, formRef, onSubmit } = form;
  const done = state.status === "success";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === DEEP_LINK) setOpen(true);
    };
    const t = setTimeout(openFromHash, 0);
    window.addEventListener("hashchange", openFromHash);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, []);

  useEffect(() => {
    if (QUIET_PATHS.includes(pathname)) return;
    try {
      if (localStorage.getItem(DONE_KEY) || sessionStorage.getItem(SKIP_KEY)) return;
    } catch {
      /* storage blocked: still show once per page load */
    }
    const t = setTimeout(() => setOpen(true), 700);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!done) return;
    try {
      localStorage.setItem(DONE_KEY, "1");
    } catch {}
  }, [done]);

  const close = useCallback(() => {
    if (!done) {
      try {
        sessionStorage.setItem(SKIP_KEY, "1");
      } catch {}
    }
    // Drop the hash so a reload doesn't reopen the form and a repeat scan does.
    if (window.location.hash === DEEP_LINK) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    ref.current?.close();
    setOpen(false);
  }, [done]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="rsvp-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      className="m-auto max-h-[92svh] w-[min(56rem,94vw)] overflow-y-auto rounded-3xl border border-line bg-midnight p-0 text-soft shadow-[0_40px_120px_-20px_rgb(0_0_0/0.9)] backdrop:bg-void/80 backdrop:backdrop-blur-sm"
    >
      <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full border border-line bg-void/70 hover:bg-white/10">
        <X className="size-5" aria-hidden="true" />
      </button>
      <div className="grid md:grid-cols-2">
        <div className="grid place-items-center bg-[radial-gradient(70%_60%_at_50%_30%,rgb(122_60_255/0.3),transparent_70%)] p-6 pb-0 md:p-8">
          <EventPoster src={flyer} title={title} className="w-full max-w-[13rem] md:max-w-none" />
        </div>
        <div className="flex flex-col justify-center gap-5 p-6 md:p-10">
          {done ? (
            <>
              <p className="eyebrow">You&apos;re on the list</p>
              <h2 id="rsvp-title" className="font-display text-4xl uppercase leading-none">We will not be muted!</h2>
              <p role="status" className="text-soft/80">{state.message} See you on 23 December.</p>
              <button type="button" onClick={close} className="inline-flex min-h-12 items-center justify-center rounded-full bg-electric px-8 py-3.5 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-white hover:bg-electric-glow">
                Enter the site
              </button>
            </>
          ) : (
            <>
              <p className="eyebrow">RSVP · 23 December 2026</p>
              <h2 id="rsvp-title" className="font-display text-4xl uppercase leading-none sm:text-5xl">Be part of the <span className="text-glow">Unmuted</span> Experience</h2>
              <p className="text-sm text-soft/80">Leave your name and number and we&apos;ll keep you updated.</p>
              <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-4" aria-busy={pending}>
                <TextInput name="fullName" label="Name" state={state} required autoComplete="name" />
                <TextInput name="phone" label="Phone number" state={state} required type="tel" inputMode="tel" autoComplete="tel" />
                <TextArea name="expectations" label="Your expectations" state={state} rows={3} hint="What do you hope to experience at the Unmuted Experience?" />
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
                </div>
                {state.status === "error" && state.message ? (
                  <p role="alert" className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">{state.message}</p>
                ) : null}
                <button type="submit" disabled={pending} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-electric px-8 py-3.5 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-electric-glow disabled:cursor-not-allowed disabled:opacity-60">
                  {pending ? "Sending…" : "RSVP now"}
                </button>
                <p className="text-xs text-mute">
                  By submitting you agree to be contacted about this event. See our <Link href="/privacy" className="underline underline-offset-2 hover:text-white">privacy notice</Link>.
                </p>
              </form>
              <button type="button" onClick={close} className="self-start text-xs uppercase tracking-[0.18em] text-mute underline-offset-4 hover:text-white hover:underline">Maybe later</button>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
