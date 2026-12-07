"use client";

import { useFormStatus } from "react-dom";
import { btnGhostCls } from "./ui";

export default function SubmitButton({ label, className = btnGhostCls }: { label: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? "Working…" : label}
    </button>
  );
}
