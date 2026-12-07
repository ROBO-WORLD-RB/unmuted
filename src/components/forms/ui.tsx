"use client";

import Link from "next/link";
import {
  startTransition,
  useActionState,
  useEffect,
  useId,
  useRef,
  type FormEvent,
  type ReactNode,
} from "react";
import { initialFormState, type FormState } from "@/lib/actions/form-state";

type Action = (prev: FormState, formData: FormData) => Promise<FormState>;

/** Wires a server action to a form without React's auto-reset, so inputs survive validation errors. */
export function useServerForm(action: Action) {
  const [state, formAction, pending] = useActionState(action, initialFormState);
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      startedAt.current = Date.now();
    }
  }, [state]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("startedAt", String(startedAt.current || Date.now()));
    startTransition(() => formAction(fd));
  };

  return { state, pending, formRef, onSubmit };
}

const control =
  "min-h-12 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-soft placeholder:text-mute/60 transition-[border-color,background-color,box-shadow] duration-200 hover:border-white/30 focus:border-electric-glow focus:bg-white/[0.07] focus:outline-none focus:ring-2 focus:ring-electric/40 aria-[invalid=true]:border-red-400/80";

interface FieldProps {
  name: string;
  label: string;
  state: FormState;
  required?: boolean;
  hint?: string;
  children: (props: { id: string; className: string; "aria-invalid": boolean; "aria-describedby": string | undefined }) => ReactNode;
}

export function FormField({ name, label, state, required, hint, children }: FieldProps) {
  const id = useId();
  const errors = state.fieldErrors?.[name];
  const describedBy = [errors ? `${id}-err` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-mute">
        {label}
        {required ? <span className="text-electric-glow"> *</span> : <span className="normal-case tracking-normal text-mute/60"> (optional)</span>}
      </label>
      {children({ id, className: control, "aria-invalid": Boolean(errors), "aria-describedby": describedBy })}
      {hint ? (
        <p id={`${id}-hint`} className="text-xs text-mute/80">
          {hint}
        </p>
      ) : null}
      {errors ? (
        <p id={`${id}-err`} role="alert" className="text-sm text-red-300">
          {errors[0]}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput(props: { name: string; label: string; state: FormState; required?: boolean; type?: string; hint?: string; autoComplete?: string; inputMode?: "text" | "email" | "tel" | "numeric"; min?: number; max?: number; defaultValue?: string | number }) {
  const { name, label, state, required, type = "text", hint, autoComplete, inputMode, min, max, defaultValue } = props;
  return (
    <FormField name={name} label={label} state={state} required={required} hint={hint}>
      {(a) => (
        <input {...a} name={name} type={type} required={required} autoComplete={autoComplete} inputMode={inputMode} min={min} max={max} defaultValue={defaultValue} />
      )}
    </FormField>
  );
}

export function TextArea(props: { name: string; label: string; state: FormState; required?: boolean; rows?: number; hint?: string }) {
  const { name, label, state, required, rows = 5, hint } = props;
  return (
    <FormField name={name} label={label} state={state} required={required} hint={hint}>
      {(a) => <textarea {...a} name={name} rows={rows} required={required} />}
    </FormField>
  );
}

export function SelectInput(props: { name: string; label: string; state: FormState; options: { value: string; label: string }[]; required?: boolean; placeholder?: string }) {
  const { name, label, state, options, required, placeholder = "Select an option" } = props;
  return (
    <FormField name={name} label={label} state={state} required={required}>
      {(a) => (
        <select {...a} name={name} required={required} defaultValue="" className={`${a.className} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 viewBox=%220 0 12 8%22><path fill=%22none%22 stroke=%22%239aa1c2%22 stroke-width=%222%22 d=%22M1 1l5 5 5-5%22/></svg>')] bg-[length:12px_8px] bg-[right_1rem_center] bg-no-repeat pr-10`}>
          <option value="" disabled className="bg-charcoal">
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value} className="bg-charcoal">
              {o.label}
            </option>
          ))}
        </select>
      )}
    </FormField>
  );
}

export function ConsentField({ state }: { state: FormState }) {
  const id = useId();
  const errors = state.fieldErrors?.consent;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-relaxed text-soft/80">
        <input
          id={id}
          type="checkbox"
          name="consent"
          required
          aria-invalid={Boolean(errors)}
          aria-describedby={errors ? `${id}-err` : undefined}
          className="mt-0.5 size-5 shrink-0 cursor-pointer rounded border-white/30 bg-white/5 accent-electric"
        />
        <span>
          I agree that my details are stored and used to respond to this submission, as described in the{" "}
          <Link href="/privacy" className="text-electric-glow underline underline-offset-2 hover:text-white">
            privacy notice
          </Link>
          .
        </span>
      </label>
      {errors ? (
        <p id={`${id}-err`} role="alert" className="text-sm text-red-300">
          {errors[0]}
        </p>
      ) : null}
    </div>
  );
}

interface ShellProps {
  form: ReturnType<typeof useServerForm>;
  submitLabel: string;
  children: ReactNode;
  /** Shown above the submit row, e.g. admission notes. */
  footer?: ReactNode;
}

/** Form chrome: honeypot, live status region, submit button. Fields go in children. */
export function FormShell({ form, submitLabel, children, footer }: ShellProps) {
  const { state, pending, formRef, onSubmit } = form;
  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate={false} className="flex flex-col gap-6" aria-busy={pending}>
      {children}

      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <ConsentField state={state} />
      {footer}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-electric px-8 py-3.5 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-white transition-[background-color,box-shadow,transform] duration-300 hover:bg-electric-glow hover:shadow-[0_0_36px_4px_rgb(47_107_255/0.45)] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
              Sending…
            </>
          ) : (
            submitLabel
          )}
        </button>

        <div role="status" aria-live="polite" className="min-h-6 text-sm">
          {state.status === "success" ? <p className="text-emerald-300">{state.message}</p> : null}
        </div>
      </div>
      {state.status === "error" && state.message ? (
        <p role="alert" className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
