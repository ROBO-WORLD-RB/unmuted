import ActionForm from "@/components/admin/ActionForm";
import { CheckField, ImageField, SelectField, TextArea, TextField } from "@/components/admin/fields";
import RowsEditor from "@/components/admin/RowsEditor";
import type { ActionState } from "@/lib/admin/form";
import type { EditionRow } from "@/lib/admin/rows";

type Action = (prev: ActionState, fd: FormData) => Promise<ActionState>;

export default function EditionForm({ action, edition }: { action: Action; edition?: EditionRow }) {
  const e = edition;
  return (
    <ActionForm action={action} submitLabel={e ? "Save edition" : "Create edition"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Year" name="year" type="number" min={2000} max={2200} required defaultValue={e?.year ?? new Date().getFullYear()} />
        <SelectField label="Status" name="status" defaultValue={e?.status ?? "upcoming"} options={[{ value: "upcoming", label: "Upcoming" }, { value: "live", label: "Live now" }, { value: "past", label: "Past" }]} />
      </div>
      <TextField label="Title" name="title" required defaultValue={e?.title} />
      <TextField label="Tagline" name="tagline" defaultValue={e?.tagline} />
      <TextArea label="Description" name="description" rows={5} defaultValue={e?.description} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Event date" name="event_date" type="date" required defaultValue={e?.event_date} />
        <TextField label="Start time (Africa/Accra)" name="start_time" type="time" defaultValue={e?.start_time?.slice(0, 5)} hint="Leave empty until confirmed. The countdown then targets midnight." />
      </div>
      <TextField label="Venue name" name="venue_name" required defaultValue={e?.venue_name} />
      <TextField label="Venue address" name="venue_address" defaultValue={e?.venue_address} />
      <TextField label="Map link (https)" name="map_url" type="url" defaultValue={e?.map_url} placeholder="https://maps.google.com/..." />
      <fieldset className="space-y-5 rounded-lg border border-white/10 p-4">
        <legend className="px-1 text-sm font-medium">Registration and admission</legend>
        <SelectField label="Registration mode" name="registration_mode" defaultValue={e?.registration_mode ?? "closed"} options={[{ value: "closed", label: "Closed (no registration action shown)" }, { value: "interest", label: "Interest only" }, { value: "open", label: "Open" }]} />
        <TextField label="External registration link (https)" name="registration_url" type="url" defaultValue={e?.registration_url} />
        <TextArea label="Admission information" name="admission_info" rows={3} defaultValue={e?.admission_info} hint="Price, ticketing or free entry. Leave empty until confirmed." />
      </fieldset>
      <RowsEditor
        name="schedule"
        label="Event schedule"
        addLabel="Add schedule item"
        columns={[
          { key: "time", label: "Time", placeholder: "e.g. 5:00 PM", width: "w-32" },
          { key: "title", label: "Title" },
          { key: "description", label: "Description (optional)" },
        ]}
        initial={(e?.schedule ?? []).map((s) => ({ time: s.time, title: s.title, description: s.description ?? "" }))}
      />
      <ImageField label="Edition hero image" name="hero_image_url" current={e?.hero_image_url} />
      <CheckField label="Make this the current edition" name="is_current" defaultChecked={e?.is_current} hint="Drives the homepage, countdown and registration. Any other current edition is unset." />
    </ActionForm>
  );
}
