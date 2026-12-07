import Link from "next/link";
import { notFound } from "next/navigation";
import ActionForm from "@/components/admin/ActionForm";
import ConfirmButton from "@/components/admin/ConfirmButton";
import PageHeader from "@/components/admin/PageHeader";
import { cardCls } from "@/components/admin/ui";
import { adminDb } from "@/lib/admin/db";
import type { EditionRow } from "@/lib/admin/rows";
import EditionForm from "../EditionForm";
import { assignArtists, deleteEdition, saveEdition } from "../actions";

export const metadata = { title: "Edit edition" };

export default async function EditEdition({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await adminDb();
  const [{ data: ed }, { data: artists }, { data: assigned }] = await Promise.all([
    supabase.from("editions").select("*").eq("id", id).maybeSingle(),
    supabase.from("artists").select("id,name,role_title").order("sort_order").order("name"),
    supabase.from("edition_artists").select("artist_id").eq("edition_id", id),
  ]);
  if (!ed) notFound();
  const chosen = new Set((assigned ?? []).map((a) => a.artist_id as string));
  return (
    <>
      <PageHeader title={`Edit ${ed.title}`} actions={<Link className="text-sm text-electric-glow underline" href="/admin/editions">All editions</Link>} />
      <div className={cardCls}><EditionForm action={saveEdition.bind(null, id)} edition={ed as EditionRow} /></div>
      <section className={cardCls} aria-labelledby="lineup">
        <h2 id="lineup" className="mb-4 font-heading text-lg font-semibold">Lineup</h2>
        {(artists ?? []).length === 0 ? (
          <p className="text-sm text-mute">Add artists first, then assign them here. <Link className="text-electric-glow underline" href="/admin/artists/new">New artist</Link></p>
        ) : (
          <ActionForm action={assignArtists.bind(null, id)} submitLabel="Save lineup">
            <ul className="grid gap-2 sm:grid-cols-2">
              {(artists ?? []).map((a) => (
                <li key={a.id as string}>
                  <label className="flex items-center gap-3 text-sm">
                    <input type="checkbox" name="artist" value={a.id as string} defaultChecked={chosen.has(a.id as string)} className="size-4 accent-electric" />
                    {a.name as string}{a.role_title ? <span className="text-mute"> · {a.role_title as string}</span> : null}
                  </label>
                </li>
              ))}
            </ul>
          </ActionForm>
        )}
      </section>
      <section className={cardCls} aria-labelledby="danger">
        <h2 id="danger" className="mb-2 font-heading text-lg font-semibold">Delete edition</h2>
        <p className="mb-3 text-sm text-mute">Not allowed for the current edition or one with registrations.</p>
        <form action={deleteEdition}>
          <input type="hidden" name="id" value={id} />
          <ConfirmButton label="Delete edition" />
        </form>
      </section>
    </>
  );
}
