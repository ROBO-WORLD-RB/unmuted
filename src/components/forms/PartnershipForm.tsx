"use client";

import { submitPartnership } from "@/lib/actions/public-forms";
import { FormShell, SelectInput, TextArea, TextInput, useServerForm } from "./ui";

const TYPES = [
  { value: "church", label: "Church partnership" },
  { value: "sponsor", label: "Sponsorship" },
  { value: "ministry_partner", label: "Ministry partnership" },
  { value: "creative", label: "Creative / professional services" },
  { value: "other", label: "Something else" },
];

export default function PartnershipForm() {
  const form = useServerForm(submitPartnership);
  const { state } = form;
  return (
    <FormShell form={form} submitLabel="Send enquiry">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextInput name="organisation" label="Church or organisation" state={state} required autoComplete="organization" />
        <TextInput name="contactName" label="Contact person" state={state} required autoComplete="name" />
        <TextInput name="email" label="Email" type="email" state={state} required autoComplete="email" inputMode="email" />
        <TextInput name="phone" label="Phone" type="tel" state={state} autoComplete="tel" inputMode="tel" />
      </div>
      <SelectInput name="partnershipType" label="Type of partnership" state={state} required options={TYPES} />
      <TextArea name="message" label="How would you like to partner?" state={state} rows={4} />
    </FormShell>
  );
}
