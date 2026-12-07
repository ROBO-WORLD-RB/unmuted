import ActionForm from "@/components/admin/ActionForm";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { SelectField, TextField } from "@/components/admin/fields";
import PageHeader from "@/components/admin/PageHeader";
import SubmitButton from "@/components/admin/SubmitButton";
import { cardCls } from "@/components/admin/ui";
import { adminDb } from "@/lib/admin/db";
import type { MediaRow } from "@/lib/admin/rows";
import { addImage, addVideo, deleteMedia, setPublished } from "./actions";

export const metadata = { title: "Media" };

export default async function MediaPage() {
  const { supabase } = await adminDb();
  const [{ data: media }, { data: editions }] = await Promise.all([
    supabase.from("media_assets").select("*").order("created_at", { ascending: false }),
    supabase.from("editions").select("id,year").order("year", { ascending: false }),
  ]);
  const rows = (media ?? []) as MediaRow[];
  const editionOptions = [{ value: "", label: "No edition" }, ...(editions ?? []).map((e) => ({ value: e.id as string, label: String(e.year) }))];

  return (
    <>
      <PageHeader title="Media" description="Photos are stored in Supabase Storage. Videos are linked by https URL." />
      <div className="grid gap-6 xl:grid-cols-2">
        <section className={cardCls} aria-labelledby="img">
          <h2 id="img" className="mb-4 font-heading text-lg font-semibold">Upload photograph</h2>
          <ActionForm action={addImage} submitLabel="Upload image">
            <div>
              <label htmlFor="file" className="mb-1.5 block text-sm font-medium">Image file</label>
              <input id="file" name="file" type="file" required accept="image/jpeg,image/png,image/webp,image/avif" className="block text-sm text-mute file:mr-3 file:rounded-lg file:border-0 file:bg-ink file:px-3 file:py-2 file:text-soft" />
              <p className="mt-1 text-xs text-mute">JPEG, PNG, WebP or AVIF, up to 4MB.</p>
            </div>
            <TextField label="Alt text (describe the image)" name="alt_text" required />
            <TextField label="Title (optional)" name="title" />
            <TextField label="Collection (optional)" name="collection" placeholder="e.g. Worship, Behind the scenes" />
            <SelectField label="Edition" name="edition_id" options={editionOptions} />
            <TextField label="Sort order" name="sort_order" type="number" min={0} defaultValue={0} />
          </ActionForm>
        </section>
        <section className={cardCls} aria-labelledby="vid">
          <h2 id="vid" className="mb-4 font-heading text-lg font-semibold">Add video</h2>
          <ActionForm action={addVideo} submitLabel="Add video">
            <TextField label="Video URL (https)" name="url" type="url" required placeholder="https://www.youtube.com/watch?v=..." />
            <TextField label="Title" name="title" />
            <TextField label="Collection (optional)" name="collection" />
            <SelectField label="Edition" name="edition_id" options={editionOptions} />
            <TextField label="Sort order" name="sort_order" type="number" min={0} defaultValue={0} />
          </ActionForm>
        </section>
      </div>

      <section aria-labelledby="lib">
        <h2 id="lib" className="mb-4 font-heading text-lg font-semibold">Library ({rows.length})</h2>
        {rows.length === 0 ? <p className="text-sm text-mute">No media yet. The public gallery shows placeholders.</p> : null}
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((m) => (
            <li key={m.id} className={`${cardCls} space-y-3`}>
              {m.kind === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={m.url} alt={m.alt_text ?? ""} loading="lazy" className="aspect-video w-full rounded-lg object-cover" />
              ) : (
                <a href={m.url} target="_blank" rel="noopener noreferrer" className="grid aspect-video place-items-center rounded-lg bg-ink text-sm text-electric-glow underline">Open video</a>
              )}
              <p className="truncate text-sm">{m.title ?? m.alt_text ?? m.url}</p>
              <p className="text-xs text-mute">{m.kind}{m.collection ? ` · ${m.collection}` : ""} · order {m.sort_order} · {m.is_published ? "published" : "hidden"}</p>
              <div className="flex flex-wrap gap-2">
                <form action={setPublished}>
                  <input type="hidden" name="id" value={m.id} />
                  <input type="hidden" name="publish" value={m.is_published ? "0" : "1"} />
                  <SubmitButton label={m.is_published ? "Hide" : "Publish"} />
                </form>
                <form action={deleteMedia}>
                  <input type="hidden" name="id" value={m.id} />
                  <ConfirmButton />
                </form>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
