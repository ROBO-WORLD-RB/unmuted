"use client";

import { submitContact } from "@/lib/actions/public-forms";
import { FormShell, TextArea, TextInput, useServerForm } from "./ui";

export default function ContactForm() {
  const form = useServerForm(submitContact);
  const { state } = form;
  return (
    <FormShell form={form} submitLabel="Send message">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextInput name="name" label="Your name" state={state} required autoComplete="name" />
        <TextInput name="email" label="Email" type="email" state={state} required autoComplete="email" inputMode="email" />
      </div>
      <TextInput name="subject" label="Subject" state={state} />
      <TextArea name="message" label="Message" state={state} required />
    </FormShell>
  );
}
