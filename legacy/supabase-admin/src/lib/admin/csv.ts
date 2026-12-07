/** RFC 4180 CSV. Cells starting with = + - @ (or tab/CR) are prefixed with ' to defuse spreadsheet formula injection. */
export function csvCell(value: unknown): string {
  let s = value == null ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export function toCsv(rows: unknown[][]): string {
  return rows.map((r) => r.map(csvCell).join(",")).join("\r\n");
}

// Self-check: formula and quote handling.
if (process.env.NODE_ENV !== "production") {
  console.assert(csvCell("=1+1") === `"'=1+1"`, "csv formula prefix");
  console.assert(csvCell('a"b') === `"a""b"`, "csv quote escape");
}
