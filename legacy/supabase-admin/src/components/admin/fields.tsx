"use client";

import { useContext, useId, useState, type ReactNode } from "react";
import { FormStateContext } from "./ActionForm";
import { inputCls } from "./ui";

function useFieldError(name: string) {
  return useContext(FormStateContext)?.errors?.[name];
}

function Shell({ label, hint, children, id, error }: { label: string; name?: string; hint?: string; children: ReactNode; id: string; error?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-soft">
        {label}
      </label>
      {children}
      {hint ? <p id={`${id}-hint`} className="mt-1 text-xs text-mute">{hint}</p> : null}
      {error ? <p id={`${id}-err`} className="mt-1 text-xs text-red-300">{error}</p> : null}
    </div>
  );
}

interface BaseProps {
  label: string;
  name: string;
  hint?: string;
  defaultValue?: string | number | null;
  required?: boolean;
  placeholder?: string;
}

export function TextField({ label, name, hint, defaultValue, required, placeholder, type = "text", min, max }: BaseProps & { type?: string; min?: number; max?: number }) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <Shell label={label} name={name} hint={hint} id={id} error={error}>
      <input
        id={id}
        name={name}
        type={type}
        defaultValue={defaultValue ?? ""}
        required={required}
        placeholder={placeholder}
        min={min}
        max={max}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined}
        className={inputCls}
      />
    </Shell>
  );
}

export function TextArea({ label, name, hint, defaultValue, required, placeholder, rows = 4 }: BaseProps & { rows?: number }) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <Shell label={label} name={name} hint={hint} id={id} error={error}>
      <textarea
        id={id}
        name={name}
        rows={rows}
        defaultValue={defaultValue ?? ""}
        required={required}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        className={inputCls}
      />
    </Shell>
  );
}

export function SelectField({ label, name, hint, defaultValue, options }: Omit<BaseProps, "placeholder" | "required"> & { options: { value: string; label: string }[] }) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <Shell label={label} name={name} hint={hint} id={id} error={error}>
      <select id={id} name={name} defaultValue={defaultValue ?? ""} className={inputCls}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Shell>
  );
}

export function CheckField({ label, name, defaultChecked, hint }: { label: string; name: string; defaultChecked?: boolean; hint?: string }) {
  const id = useId();
  return (
    <div className="flex items-start gap-3">
      <input id={id} name={name} type="checkbox" defaultChecked={defaultChecked} className="mt-1 size-4 accent-electric" />
      <label htmlFor={id} className="text-sm text-soft">
        {label}
        {hint ? <span className="block text-xs text-mute">{hint}</span> : null}
      </label>
    </div>
  );
}

/** File input with live preview. Posts `${name}` (file), `${name}_current` (existing URL) and `${name}_remove`. */
export function ImageField({ label, name, current, hint }: { label: string; name: string; current?: string | null; hint?: string }) {
  const id = useId();
  const error = useFieldError(name);
  const [preview, setPreview] = useState<string | null>(null);
  const shown = preview ?? current ?? null;
  return (
    <Shell label={label} name={name} hint={hint ?? "JPEG, PNG, WebP or AVIF, up to 4MB."} id={id} error={error}>
      <div className="flex items-start gap-4">
        {shown ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={shown} alt="" className="size-24 rounded-lg border border-white/10 object-cover" />
        ) : (
          <div className="grid size-24 place-items-center rounded-lg border border-dashed border-white/20 text-xs text-mute">No image</div>
        )}
        <div className="space-y-2">
          <input
            id={id}
            name={name}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={(e) => {
              const f = e.target.files?.[0];
              setPreview((old) => {
                if (old) URL.revokeObjectURL(old);
                return f ? URL.createObjectURL(f) : null;
              });
            }}
            className="block text-sm text-mute file:mr-3 file:rounded-lg file:border-0 file:bg-ink file:px-3 file:py-2 file:text-sm file:text-soft"
          />
          <input type="hidden" name={`${name}_current`} value={current ?? ""} />
          {current ? (
            <label className="flex items-center gap-2 text-xs text-mute">
              <input type="checkbox" name={`${name}_remove`} className="accent-electric" /> Remove current image
            </label>
          ) : null}
        </div>
      </div>
    </Shell>
  );
}
