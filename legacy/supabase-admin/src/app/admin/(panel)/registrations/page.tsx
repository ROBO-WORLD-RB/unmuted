import Link from "next/link";
import PageHeader from "@/components/admin/PageHeader";
import { btnCls, cardCls, tdCls, thCls } from "@/components/admin/ui";
import { adminDb } from "@/lib/admin/db";

export const metadata = { title: "Registrations" };

interface Reg { id: string; full_name: string; email: string; phone: string | null; guests: number; notes: string | null; created_at: string }

export default async function RegistrationsPage({ searchParams }: { searchParams: Promise<{ edition?: string }> }) {
  const { edition: editionParam } = await searchParams;
  const { supabase } = await adminDb();
  const { data: editions } = await supabase.from("editions").select("id,year,title,is_current,registration_mode").order("year", { ascending: false });
  const list = editions ?? [];
  const selected = list.find((e) => e.id === editionParam) ?? list.find((e) => e.is_current) ?? list[0];

  if (!selected) {
    return (<><PageHeader title="Registrations" /><p className="text-sm text-mute">Create an edition first.</p></>);
  }

  const { data } = await supabase.from("registrations").select("id,full_name,email,phone,guests,notes,created_at").eq("edition_id", selected.id).order("created_at", { ascending: false }).limit(1000);
  const rows = (data ?? []) as Reg[];
  const guests = rows.reduce((n, r) => n + r.guests, 0);
  const perDay = new Map<string, number>();
  for (const r of rows) {
    const day = r.created_at.slice(0, 10);
    perDay.set(day, (perDay.get(day) ?? 0) + 1);
  }
  const days = [...perDay.entries()].sort(([a], [b]) => (a < b ? -1 : 1)).slice(-30);
  const max = Math.max(1, ...days.map(([, n]) => n));

  return (
    <>
      <PageHeader
        title="Registrations"
        description={selected.registration_mode === "closed" ? "Registration is currently closed for this edition. Existing sign-ups are shown." : `Mode: ${selected.registration_mode}`}
        actions={<a className={btnCls} href={`/api/admin/registrations/export?edition=${selected.id}`}>Export CSV</a>}
      />
      <nav aria-label="Edition" className="flex flex-wrap gap-2">
        {list.map((e) => (
          <Link key={e.id} href={`/admin/registrations?edition=${e.id}`} aria-current={e.id === selected.id ? "page" : undefined} className={e.id === selected.id ? btnCls : "rounded-lg border border-white/20 px-4 py-2 text-sm hover:border-electric-glow"}>
            {e.year}
          </Link>
        ))}
      </nav>
      <section aria-label="Statistics" className="grid gap-4 sm:grid-cols-3">
        <div className={cardCls}><p className="font-display text-5xl text-electric-glow">{rows.length}</p><p className="text-sm text-mute">Registrations</p></div>
        <div className={cardCls}><p className="font-display text-5xl text-electric-glow">{guests}</p><p className="text-sm text-mute">Total attendees (incl. guests)</p></div>
        <div className={cardCls}><p className="font-display text-5xl text-electric-glow">{rows.length ? (guests / rows.length).toFixed(1) : "0"}</p><p className="text-sm text-mute">Average party size</p></div>
      </section>
      {days.length ? (
        <section className={cardCls} aria-labelledby="perday">
          <h2 id="perday" className="mb-4 font-heading text-lg font-semibold">Sign-ups per day (last 30 days with activity)</h2>
          <ul className="flex h-32 items-end gap-1" aria-label="Sign-ups per day">
            {days.map(([day, n]) => (
              <li key={day} className="flex h-full flex-1 flex-col justify-end" title={`${day}: ${n}`}>
                <div className="w-full rounded-t bg-electric" style={{ height: `${(n / max) * 100}%` }} />
                <span className="sr-only">{day}: {n}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <div className={`${cardCls} overflow-x-auto p-0`}>
        <table className="w-full min-w-[44rem]">
          <thead><tr><th className={thCls}>Name</th><th className={thCls}>Email</th><th className={thCls}>Phone</th><th className={thCls}>Guests</th><th className={thCls}>Notes</th><th className={thCls}>Registered</th></tr></thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className={tdCls}>{r.full_name}</td><td className={tdCls}>{r.email}</td><td className={tdCls}>{r.phone ?? ""}</td><td className={tdCls}>{r.guests}</td>
                <td className={`${tdCls} max-w-xs break-words`}>{r.notes ?? ""}</td>
                <td className={tdCls}>{new Date(r.created_at).toLocaleDateString("en-GB", { timeZone: "Africa/Accra" })}</td>
              </tr>
            ))}
            {rows.length === 0 ? <tr><td className={tdCls} colSpan={6}>No registrations yet.</td></tr> : null}
          </tbody>
        </table>
      </div>
    </>
  );
}
