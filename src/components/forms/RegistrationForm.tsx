"use client";

import Link from "next/link";
import { submitRsvp } from "@/lib/actions/public-forms";
import type { Edition } from "@/lib/types";
import { TextArea, TextInput, useServerForm } from "./ui";

/** Name + phone only. Saves to the same RSVP list as the welcome pop-up. */
export default function RegistrationForm({ edition }: { edition: Edition }) {
  const { state, pending, formRef, onSubmit } = useServerForm(submitRsvp);
  const interest = edition.registrationMode === "interest";
  return (
    <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-6" aria-busy={pending}>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextInput name="fullName" label="Name" state={state} required autoComplete="name" />
        <TextInput name="phone" label="Phone number" type="tel" state={state} required autoComplete="tel" inputMode="tel" />
      </div>
      <TextArea name="expectations" label="Your expectations" state={state} rows={3} hint="What do you hope to experience at the Unmuted Experience?" />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>
      {edition.admissionInfo ? <p className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-soft/80">{edition.admissionInfo}</p> : null}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-electric px-8 py-3.5 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-electric-glow disabled:cursor-not-allowed disabled:opacity-60">
          {pending ? "Sending…" : interest ? "Register interest" : "Register"}
        </button>
        <div role="status" aria-live="polite" className="min-h-6 text-sm">
          {state.status === "success" ? <p className="text-emerald-300">{state.message}</p> : null}
        </div>
      </div>
      {state.status === "error" && state.message ? (
        <p role="alert" className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">{state.message}</p>
      ) : null}
      <p className="text-xs text-mute">
        By submitting you agree to be contacted about this event. See our <Link href="/privacy" className="underline underline-offset-2 hover:text-white">privacy notice</Link>.
      </p>
    </form>
  );
}
