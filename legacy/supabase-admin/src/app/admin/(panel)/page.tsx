import Link from "next/link";
import PageHeader from "@/components/admin/PageHeader";
import { cardCls } from "@/components/admin/ui";
import { adminDb } from "@/lib/admin/db";
import { eventInstant } from "@/lib/time";

export const metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const { supabase } = await adminDb();
  const head = (table: string) => supabase.from(table).select("id", { count: "exact", head: true });
  const [r1, r2, r3, r4, r5, r6, r7, editionRes, contactRes] = await Promise.all([
    head("registrations"),
    head("volunteer_applications").eq("status", "new"),
    head("artist_applications").eq("status", "new"),
    head("partnership_applications").eq("status", "new"),
    head("contact_messages").eq("is_read", false),
    head("artists").eq("is_published", true),
    head("media_assets").eq("is_published", true),
    supabase.from("editions").select("id,year,title,event_date,start_time,registration_mode,admission_info,schedule").eq("is_current", true).maybeSingle(),
    supabase.from("site_settings").select("value").eq("key", "contact").maybeSingle(),
  ]);
  const [registrations, vol, art, part, unread, artists, media] = [r1, r2, r3, r4, r5, r6, r7].map((r) => r.count ?? 0);

  const edition = editionRes.data;
  const contactEmail = (contactRes.data?.value as { email?: string | null } | null)?.email;
  const warnings: { text: string; href: string }[] = [];
  if (!edition) warnings.push({ text: "No current edition. The public site is showing built-in fallback data.", href: "/admin/editions" });
  else {
    if (!edition.start_time) warnings.push({ text: "Event start time is not set. The countdown targets midnight.", href: `/admin/editions/${edition.id}` });
    if (edition.registration_mode === "closed") warnings.push({ text: "Registration is closed.", href: `/admin/editions/${edition.id}` });
    if (!edition.admission_info) warnings.push({ text: "Admission information is not set.", href: `/admin/editions/${edition.id}` });
    if (!Array.isArray(edition.schedule) || edition.schedule.length === 0) warnings.push({ text: "Event schedule is empty.", href: `/admin/editions/${edition.id}` });
  }
  if (artists === 0) warnings.push({ text: "No published artists. The public empty state is showing.", href: "/admin/artists" });
  if (media === 0) warnings.push({ text: "No published media. Gallery placeholders are showing.", href: "/admin/media" });
  if (!contactEmail) warnings.push({ text: "Contact email is not set.", href: "/admin/content" });

  const stats = [
    { label: "Registrations", value: registrations, href: "/admin/registrations" },
    { label: "New volunteer applications", value: vol, href: "/admin/applications?type=volunteer" },
    { label: "New artist applications", value: art, href: "/admin/applications?type=artist" },
    { label: "New partnership enquiries", value: part, href: "/admin/applications?type=partnership" },
    { label: "Unread messages", value: unread, href: "/admin/messages" },
  ];

  return (
    <>
      <PageHeader title="Dashboard" />
      <section aria-label="Statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className={`${cardCls} transition hover:border-electric-glow`}>
            <p className="font-display text-5xl text-electric-glow">{s.value}</p>
            <p className="mt-1 text-sm text-mute">{s.label}</p>
          </Link>
        ))}
      </section>
      <section className={cardCls} aria-labelledby="cur">
        <h2 id="cur" className="font-heading text-lg font-semibold">Current edition</h2>
        {edition ? (
          <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
            <div><dt className="text-mute">Title</dt><dd>{edition.title}</dd></div>
            <div><dt className="text-mute">Countdown target (Africa/Accra)</dt><dd>{eventInstant(edition.event_date, edition.start_time ? edition.start_time.slice(0, 5) : null).toISOString()}</dd></div>
            <div><dt className="text-mute">Registration</dt><dd>{edition.registration_mode}</dd></div>
          </dl>
        ) : (
          <p className="mt-2 text-sm text-mute">None. <Link className="text-electric-glow underline" href="/admin/editions">Create an edition</Link>.</p>
        )}
      </section>
      <section className={cardCls} aria-labelledby="warn">
        <h2 id="warn" className="font-heading text-lg font-semibold">Configuration to-do</h2>
        {warnings.length === 0 ? (
          <p className="mt-2 text-sm text-emerald-300">Everything essential is configured.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {warnings.map((w) => (
              <li key={w.text}>
                <Link href={w.href} className="text-amber-200 underline-offset-2 hover:underline">{w.text}</Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
