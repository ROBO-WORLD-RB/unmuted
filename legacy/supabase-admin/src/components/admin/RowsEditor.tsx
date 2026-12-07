"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { btnGhostCls, inputCls } from "./ui";

export interface Column {
  key: string;
  label: string;
  placeholder?: string;
  multiline?: boolean;
  width?: string;
}

type Row = Record<string, string>;

interface Props {
  name: string;
  label: string;
  columns: Column[];
  initial: Row[];
  addLabel?: string;
  /** When set, the posted JSON is an array of strings taken from this single column. */
  asStrings?: boolean;
}

/** Repeatable add/remove/reorder rows. Serialises to a hidden JSON input; the server action validates it. */
export default function RowsEditor({ name, label, columns, initial, addLabel = "Add row", asStrings }: Props) {
  const [rows, setRows] = useState<Row[]>(initial);
  const update = (i: number, key: string, value: string) => setRows((r) => r.map((row, idx) => (idx === i ? { ...row, [key]: value } : row)));
  const move = (i: number, d: -1 | 1) =>
    setRows((r) => {
      const j = i + d;
      if (j < 0 || j >= r.length) return r;
      const copy = [...r];
      [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy;
    });
  const clean = rows.filter((r) => Object.values(r).some((v) => v.trim()));
  const payload = asStrings ? clean.map((r) => r[columns[0].key]) : clean;

  return (
    <fieldset className="space-y-3">
      <legend className="mb-1.5 text-sm font-medium text-soft">{label}</legend>
      <input type="hidden" name={name} value={JSON.stringify(payload)} />
      {rows.length === 0 ? <p className="text-xs text-mute">Nothing added yet.</p> : null}
      {rows.map((row, i) => (
        <div key={i} className="flex flex-wrap items-start gap-2 rounded-lg border border-white/10 p-3">
          {columns.map((c) => (
            <div key={c.key} className={c.width ?? "min-w-40 flex-1"}>
              <label className="sr-only" htmlFor={`${name}-${i}-${c.key}`}>
                {c.label} {i + 1}
              </label>
              {c.multiline ? (
                <textarea id={`${name}-${i}-${c.key}`} rows={3} value={row[c.key] ?? ""} placeholder={c.placeholder ?? c.label} onChange={(e) => update(i, c.key, e.target.value)} className={inputCls} />
              ) : (
                <input id={`${name}-${i}-${c.key}`} value={row[c.key] ?? ""} placeholder={c.placeholder ?? c.label} onChange={(e) => update(i, c.key, e.target.value)} className={inputCls} />
              )}
            </div>
          ))}
          <div className="flex gap-1">
            <button type="button" className={btnGhostCls} onClick={() => move(i, -1)} aria-label={`Move row ${i + 1} up`} disabled={i === 0}>
              <ArrowUp className="size-4" aria-hidden />
            </button>
            <button type="button" className={btnGhostCls} onClick={() => move(i, 1)} aria-label={`Move row ${i + 1} down`} disabled={i === rows.length - 1}>
              <ArrowDown className="size-4" aria-hidden />
            </button>
            <button type="button" className={btnGhostCls} onClick={() => setRows((r) => r.filter((_, idx) => idx !== i))} aria-label={`Remove row ${i + 1}`}>
              <Trash2 className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      ))}
      <button type="button" className={btnGhostCls} onClick={() => setRows((r) => [...r, Object.fromEntries(columns.map((c) => [c.key, ""]))])}>
        <Plus className="size-4" aria-hidden /> {addLabel}
      </button>
    </fieldset>
  );
}
