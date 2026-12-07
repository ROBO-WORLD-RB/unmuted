import PageHeader from "@/components/admin/PageHeader";
import { cardCls } from "@/components/admin/ui";
import { adminDb } from "@/lib/admin/db";
import ArtistForm from "../ArtistForm";
import { saveArtist } from "../actions";

export const metadata = { title: "Add artist" };

export default async function NewArtist() {
  await adminDb();
  return (
    <>
      <PageHeader title="Add artist" />
      <div className={cardCls}><ArtistForm action={saveArtist.bind(null, null)} /></div>
    </>
  );
}
