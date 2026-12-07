import ActionForm from "@/components/admin/ActionForm";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { CheckField, TextArea, TextField } from "@/components/admin/fields";
import PageHeader from "@/components/admin/PageHeader";
import { cardCls } from "@/components/admin/ui";
import { adminDb } from "@/lib/admin/db";
import type { AnnouncementRow } from "@/lib/admin/rows";
import { deleteAnnouncement, saveAnnouncement } from "../content/actions";

export const metadata = { title: "Announcements" };

function Fields({ a }: { a?: AnnouncementRow }) {
  return (
    <>
      <TextField label="Title" name="title" required defaultValue={a?.title} />
      <TextArea label="Body" name="body" rows={3} defaultValue={a?.body} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Link (https)" name="link_url" type="url" defaultValue={a?.link_url} />
        <TextField label="Link label" name="link_label" defaultValue={a?.link_label} />
      </div>
      <CheckField label="Active (visible on the site)" name="is_active" defaultChecked={a ? a.is_active : true} />
    </>
  );
}

export default async function AnnouncementsPage() {
  const { supabase } = await adminDb();
  const { data } = await supabase.from("announcements").select("*").order("published_at", { ascending: false });
  const rows = (data ?? []) as AnnouncementRow[];
  return (
    <>
      <PageHeader title="Announcements" />
      <section className={cardCls} aria-labelledby="new">
        <h2 id="new" className="mb-4 font-heading text-lg font-semibold">New announcement</h2>
        <ActionForm action={saveAnnouncement.bind(null, null)} submitLabel="Publish"><Fields /></ActionForm>
      </section>
      {rows.map((a) => (
        <section key={a.id} className={cardCls} aria-label={a.title}>
          <ActionForm action={saveAnnouncement.bind(null, a.id)}><Fields a={a} /></ActionForm>
          <form action={deleteAnnouncement} className="mt-4 border-t border-white/10 pt-4">
            <input type="hidden" name="id" value={a.id} />
            <ConfirmButton />
          </form>
        </section>
      ))}
    </>
  );
}
