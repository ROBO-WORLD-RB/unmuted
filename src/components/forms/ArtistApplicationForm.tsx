"use client";

import { submitArtistApplication } from "@/lib/actions/public-forms";
import { FormShell, SelectInput, TextArea, TextInput, useServerForm } from "./ui";

const ROLES = ["Gospel artist", "Worship leader", "Minister / preacher", "Instrumentalist", "Choir or group", "Spoken word / creative", "Other"].map(
  (v) => ({ value: v, label: v }),
);

export default function ArtistApplicationForm() {
  const form = useServerForm(submitArtistApplication);
  const { state } = form;
  return (
    <FormShell form={form} submitLabel="Submit application">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextInput name="fullName" label="Full name" state={state} required autoComplete="name" />
        <TextInput name="stageName" label="Stage or ministry name" state={state} />
        <TextInput name="email" label="Email" type="email" state={state} required autoComplete="email" inputMode="email" />
        <TextInput name="phone" label="Phone" type="tel" state={state} autoComplete="tel" inputMode="tel" />
        <SelectInput name="roleType" label="How do you minister?" state={state} required options={ROLES} />
        <TextInput name="churchOrMinistry" label="Church or ministry" state={state} />
      </div>
      <TextInput name="musicLink" label="Link to your music or ministry" type="url" state={state} hint="YouTube, Spotify, Instagram or any public page." />
      <TextArea name="bio" label="Short bio" state={state} rows={4} />
    </FormShell>
  );
}
