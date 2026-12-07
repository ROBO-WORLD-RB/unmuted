"use client";

import { submitVolunteer } from "@/lib/actions/public-forms";
import { FormShell, SelectInput, TextArea, TextInput, useServerForm } from "./ui";

const AREAS = [
  "Ushering and guest care",
  "Stage and production",
  "Sound, lights and media",
  "Photography and video",
  "Design and social media",
  "Prayer and counselling",
  "Logistics and setup",
  "Other",
].map((v) => ({ value: v, label: v }));

export default function VolunteerForm() {
  const form = useServerForm(submitVolunteer);
  const { state } = form;
  return (
    <FormShell form={form} submitLabel="Submit application">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextInput name="fullName" label="Full name" state={state} required autoComplete="name" />
        <TextInput name="email" label="Email" type="email" state={state} required autoComplete="email" inputMode="email" />
        <TextInput name="phone" label="Phone" type="tel" state={state} autoComplete="tel" inputMode="tel" />
        <SelectInput name="interest" label="Where would you like to serve?" state={state} required options={AREAS} />
      </div>
      <TextArea name="message" label="Tell us about yourself" state={state} rows={4} />
    </FormShell>
  );
}
