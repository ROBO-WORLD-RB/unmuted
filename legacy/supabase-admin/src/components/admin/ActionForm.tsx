"use client";

import { createContext, useActionState, type ReactNode } from "react";
import { btnCls } from "./ui";
import type { ActionState } from "@/lib/admin/form";

export const FormStateContext = createContext<ActionState>(null);

interface Props {
  action: (prev: ActionState, fd: FormData) => Promise<ActionState>;
  children: ReactNode;
  submitLabel?: string;
  className?: string;
}

export default function ActionForm({ action, children, submitLabel = "Save", className = "space-y-5" }: Props) {
  const [state, formAction, pending] = useActionState(action, null);
  return (
    <FormStateContext.Provider value={state}>
      <form action={formAction} className={className}>
        <fieldset disabled={pending} className="space-y-5">
          {children}
        </fieldset>
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className={btnCls} disabled={pending}>
            {pending ? "Saving…" : submitLabel}
          </button>
          <p role="status" aria-live="polite" className={`text-sm ${state?.ok ? "text-emerald-300" : "text-red-300"}`}>
            {state?.message}
          </p>
        </div>
      </form>
    </FormStateContext.Provider>
  );
}
