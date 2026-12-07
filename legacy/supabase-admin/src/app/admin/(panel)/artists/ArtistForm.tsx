import ActionForm from "@/components/admin/ActionForm";
import { CheckField, ImageField, TextArea, TextField } from "@/components/admin/fields";
import RowsEditor from "@/components/admin/RowsEditor";
import type { ActionState } from "@/lib/admin/form";
import type { ArtistRow } from "@/lib/admin/rows";

type Action = (prev: ActionState, fd: FormData) => Promise<ActionState>;

const SOCIALS = [
  ["instagram", "Instagram"],
  ["facebook", "Facebook"],
  ["youtube", "YouTube"],
  ["tiktok", "TikTok"],
  ["x", "X"],
  ["spotify", "Spotify"],
  ["appleMusic", "Apple Music"],
  ["website", "Website"],
] as const;

export default function ArtistForm({ action, artist }: { action: Action; artist?: ArtistRow }) {
  const a = artist;
  return (
    <ActionForm action={action} submitLabel={a ? "Save artist" : "Create artist"}>
      <TextField label="Name" name="name" required defaultValue={a?.name} />
      <TextField label="Role or ministry title" name="role_title" defaultValue={a?.role_title} />
      <TextArea label="Short biography" name="bio" rows={5} defaultValue={a?.bio} />
      <ImageField label="Portrait" name="image_url" current={a?.image_url} />
      <div className="grid gap-5 sm:grid-cols-2">
        {SOCIALS.map(([k, label]) => (
          <TextField key={k} label={`${label} (https)`} name={`social_${k}`} type="url" defaultValue={a?.socials?.[k]} />
        ))}
      </div>
      <RowsEditor
        name="music_links"
        label="Music links"
        addLabel="Add music link"
        columns={[{ key: "label", label: "Label", placeholder: "e.g. Latest single", width: "w-48" }, { key: "url", label: "URL (https)" }]}
        initial={(a?.music_links ?? []).map((l) => ({ label: l.label, url: l.url }))}
      />
      <div className="grid gap-5 sm:grid-cols-3">
        <TextField label="Sort order" name="sort_order" type="number" min={0} defaultValue={a?.sort_order ?? 0} hint="Lower numbers appear first." />
        <CheckField label="Featured" name="featured" defaultChecked={a?.featured} />
        <CheckField label="Published" name="is_published" defaultChecked={a ? a.is_published : true} />
      </div>
    </ActionForm>
  );
}
