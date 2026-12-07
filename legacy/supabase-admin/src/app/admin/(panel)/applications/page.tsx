import Link from "next/link";
import PageHeader from "@/components/admin/PageHeader";
import SubmitButton from "@/components/admin/SubmitButton";
import { btnCls, cardCls, inputCls } from "@/components/admin/ui";
import { adminDb } from "@/lib/admin/db";
import { APPLICATION_TABLES, STATUSES } from "@/lib/admin/rows";
import { updateApplication } from "./actions";

export const metadata = { title: "Applications" };

type Rec = Record<string, unknown> & { id: string; status: string; admin_notes: string | null; created_at: string; email: string };
const TABS = [["volunteer", "Volunteers"], ["artist", "Artists and ministers"], ["partnership", "Partnerships"]] as const;
const LABELS: Record<string, string> = {
  full_name: "Name", stage_name: "Stage name", email: "Email", phone: "Phone", interest: "Interest", message: "Message",
  church_or_ministry: "Church or ministry", role_type: "Role", music_link: "Music link", bio: "Bio",
  organisation: "Organisation", contact_name: "Contact", partnership_type: "Type",
};

export default async function ApplicationsPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type: raw } = await searchParams;
  const type = (raw && raw in APPLICATION_TABLES ? raw : "volunteer") as keyof typeof APPLICATION_TABLES;
  const { supabase } = await adminDb();
  const { data } = await supabase.from(APPLICATION_TABLES[type]).select("*").order("created_at", { ascending: false }).limit(200);
  const rows = (data ?? []) as Rec[];

  return (
    <>
      <PageHeader title="Applications" />
      <nav aria-label="Application types" className="flex flex-wrap gap-2">
        {TABS.map(([k, label]) => (
          <Link key={k} href={`/admin/applications?type=${k}`} aria-current={k === type ? "page" : undefined} className={k === type ? btnCls : "rounded-lg border border-white/20 px-4 py-2 text-sm hover:border-electric-glow"}>
            {label}
          </Link>
        ))}
      </nav>
      {rows.length === 0 ? <p className="text-sm text-mute">No applications yet.</p> : null}
      <ul className="space-y-3">
        {rows.map((r) => {
          const fields = Object.entries(LABELS).filter(([k]) => r[k]);
          const title = (r.full_name ?? r.organisation ?? r.email) as string;
          return (
            <li key={r.id} className={cardCls}>
              <details>
                <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2">
                  <span className="font-medium">{title}</span>
                  <span className="text-xs text-mute">{r.status} · {new Date(r.created_at).toLocaleString("en-GB", { timeZone: "Africa/Accra" })}</span>
                </summary>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  {fields.map(([k, label]) => (
                    <div key={k} className={k === "message" || k === "bio" ? "sm:col-span-2" : ""}>
                      <dt className="text-mute">{label}</dt>
                      <dd className="whitespace-pre-wrap break-words">{String(r[k])}</dd>
                    </div>
                  ))}
                </dl>
                <form action={updateApplication} className="mt-4 space-y-3 border-t border-white/10 pt-4">
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="type" value={type} />
                  <label className="block text-sm">Status
                    <select name="status" defaultValue={r.status} className={`${inputCls} mt-1 max-w-xs`}>
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </label>
                  <label className="block text-sm">Internal notes
                    <textarea name="admin_notes" rows={2} defaultValue={r.admin_notes ?? ""} className={`${inputCls} mt-1`} />
                  </label>
                  <SubmitButton label="Update" />
                </form>
              </details>
            </li>
          );
        })}
      </ul>
    </>
  );
}
