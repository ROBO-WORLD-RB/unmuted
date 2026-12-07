import Link from "next/link";
import PageHeader from "@/components/admin/PageHeader";
import { btnCls, cardCls, tdCls, thCls } from "@/components/admin/ui";
import { adminDb } from "@/lib/admin/db";
import type { ArtistRow } from "@/lib/admin/rows";

export const metadata = { title: "Artists" };

export default async function ArtistsPage() {
  const { supabase } = await adminDb();
  const { data } = await supabase.from("artists").select("*").order("sort_order").order("name");
  const rows = (data ?? []) as ArtistRow[];
  return (
    <>
      <PageHeader title="Artists and ministers" description="Only add confirmed artists. Names are never invented by the site." actions={<Link href="/admin/artists/new" className={btnCls}>Add artist</Link>} />
      <div className={`${cardCls} overflow-x-auto p-0`}>
        <table className="w-full min-w-[36rem]">
          <thead><tr><th className={thCls}>Name</th><th className={thCls}>Role</th><th className={thCls}>Featured</th><th className={thCls}>Published</th><th /></tr></thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className={tdCls}>{r.name}</td>
                <td className={tdCls}>{r.role_title ?? ""}</td>
                <td className={tdCls}>{r.featured ? "Yes" : "No"}</td>
                <td className={tdCls}>{r.is_published ? "Yes" : "Hidden"}</td>
                <td className={tdCls}><Link className="text-electric-glow underline" href={`/admin/artists/${r.id}`}>Edit</Link></td>
              </tr>
            ))}
            {rows.length === 0 ? <tr><td className={tdCls} colSpan={5}>No artists yet. The public site shows its &ldquo;announced soon&rdquo; state.</td></tr> : null}
          </tbody>
        </table>
      </div>
    </>
  );
}
