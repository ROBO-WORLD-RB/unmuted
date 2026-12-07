import Link from "next/link";
import PageHeader from "@/components/admin/PageHeader";
import { btnCls, cardCls, tdCls, thCls } from "@/components/admin/ui";
import { adminDb } from "@/lib/admin/db";
import type { EditionRow } from "@/lib/admin/rows";

export const metadata = { title: "Editions" };

export default async function EditionsPage() {
  const { supabase } = await adminDb();
  const { data } = await supabase.from("editions").select("*").order("year", { ascending: false });
  const rows = (data ?? []) as EditionRow[];
  return (
    <>
      <PageHeader title="Editions" description="Each annual edition powers the event page, countdown and archive." actions={<Link href="/admin/editions/new" className={btnCls}>New edition</Link>} />
      <div className={`${cardCls} overflow-x-auto p-0`}>
        <table className="w-full min-w-[40rem]">
          <thead><tr><th className={thCls}>Year</th><th className={thCls}>Title</th><th className={thCls}>Date</th><th className={thCls}>Registration</th><th className={thCls}>Status</th><th /></tr></thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className={tdCls}>{r.year}{r.is_current ? <span className="ml-2 rounded bg-electric/25 px-1.5 py-0.5 text-xs">current</span> : null}</td>
                <td className={tdCls}>{r.title}</td>
                <td className={tdCls}>{r.event_date}</td>
                <td className={tdCls}>{r.registration_mode}</td>
                <td className={tdCls}>{r.status}</td>
                <td className={tdCls}><Link className="text-electric-glow underline" href={`/admin/editions/${r.id}`}>Edit</Link></td>
              </tr>
            ))}
            {rows.length === 0 ? <tr><td className={tdCls} colSpan={6}>No editions yet.</td></tr> : null}
          </tbody>
        </table>
      </div>
    </>
  );
}
