import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmButton from "@/components/admin/ConfirmButton";
import PageHeader from "@/components/admin/PageHeader";
import { cardCls } from "@/components/admin/ui";
import { adminDb } from "@/lib/admin/db";
import type { ArtistRow } from "@/lib/admin/rows";
import ArtistForm from "../ArtistForm";
import { deleteArtist, saveArtist } from "../actions";

export const metadata = { title: "Edit artist" };

export default async function EditArtist({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await adminDb();
  const { data } = await supabase.from("artists").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return (
    <>
      <PageHeader title={`Edit ${data.name}`} description={`Public URL: /artists/${data.slug}`} actions={<Link className="text-sm text-electric-glow underline" href="/admin/artists">All artists</Link>} />
      <div className={cardCls}><ArtistForm action={saveArtist.bind(null, id)} artist={data as ArtistRow} /></div>
      <section className={cardCls}>
        <h2 className="mb-3 font-heading text-lg font-semibold">Delete artist</h2>
        <form action={deleteArtist}>
          <input type="hidden" name="id" value={id} />
          <ConfirmButton label="Delete artist" />
        </form>
      </section>
    </>
  );
}
