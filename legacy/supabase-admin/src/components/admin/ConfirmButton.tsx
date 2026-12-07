"use client";

import { useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { btnDangerCls } from "./ui";

/** Two-click destructive submit: first click arms (4s), second click submits the enclosing form. */
export default function ConfirmButton({ label = "Delete", confirmLabel = "Click again to confirm" }: { label?: string; confirmLabel?: string }) {
  const [armed, setArmed] = useState(false);
  const { pending } = useFormStatus();
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 4000);
    return () => clearTimeout(t);
  }, [armed]);
  return (
    <button
      type="submit"
      disabled={pending}
      className={btnDangerCls}
      onClick={(e) => {
        if (!armed) {
          e.preventDefault();
          setArmed(true);
        }
      }}
    >
      {pending ? "Working…" : armed ? confirmLabel : label}
    </button>
  );
}
