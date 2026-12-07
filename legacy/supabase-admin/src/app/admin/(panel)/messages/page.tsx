import PageHeader from "@/components/admin/PageHeader";
import SubmitButton from "@/components/admin/SubmitButton";
import { cardCls } from "@/components/admin/ui";
import { adminDb } from "@/lib/admin/db";
import { setRead } from "./actions";

export const metadata = { title: "Messages" };

interface Msg { id: string; name: string; email: string; subject: string | null; message: string; is_read: boolean; created_at: string }

export default async function MessagesPage() {
  const { supabase } = await adminDb();
  const { data } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false }).limit(200);
  const rows = (data ?? []) as Msg[];
  return (
    <>
      <PageHeader title="Messages" description="Enquiries from the contact form." />
      {rows.length === 0 ? <p className="text-sm text-mute">No messages yet.</p> : null}
      <ul className="space-y-3">
        {rows.map((m) => (
          <li key={m.id} className={`${cardCls} ${m.is_read ? "opacity-70" : "border-electric/50"}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-medium">{m.subject || "(no subject)"}</p>
              <p className="text-xs text-mute">{new Date(m.created_at).toLocaleString("en-GB", { timeZone: "Africa/Accra" })}</p>
            </div>
            <p className="text-sm text-mute">{m.name} · <a className="underline" href={`mailto:${m.email}`}>{m.email}</a></p>
            <p className="mt-3 whitespace-pre-wrap break-words text-sm">{m.message}</p>
            <form action={setRead} className="mt-3">
              <input type="hidden" name="id" value={m.id} />
              <input type="hidden" name="read" value={m.is_read ? "0" : "1"} />
              <SubmitButton label={m.is_read ? "Mark unread" : "Mark read"} />
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}
