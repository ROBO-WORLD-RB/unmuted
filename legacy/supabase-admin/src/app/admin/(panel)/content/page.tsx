import ActionForm from "@/components/admin/ActionForm";
import { ImageField, TextArea, TextField } from "@/components/admin/fields";
import PageHeader from "@/components/admin/PageHeader";
import RowsEditor from "@/components/admin/RowsEditor";
import { cardCls } from "@/components/admin/ui";
import { adminDb } from "@/lib/admin/db";
import { DEFAULT_SETTINGS } from "@/lib/defaults";
import type { SiteSettings } from "@/lib/types";
import { saveSetting } from "./actions";

export const metadata = { title: "Content" };

function Card({ id, title, note, children }: { id: string; title: string; note?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cardCls} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="font-heading text-lg font-semibold">{title}</h2>
      {note ? <p className="mb-4 mt-1 text-sm text-mute">{note}</p> : <div className="mb-4" />}
      {children}
    </section>
  );
}

export default async function ContentPage() {
  const { supabase } = await adminDb();
  const { data } = await supabase.from("site_settings").select("key,value");
  const saved = Object.fromEntries((data ?? []).map((r) => [r.key as string, r.value]));
  const d = DEFAULT_SETTINGS;
  const about = (saved.about ?? d.about) as SiteSettings["about"];
  const vision = (saved.vision ?? d.vision) as string;
  const mission = (saved.mission ?? d.mission) as string;
  const founder = (saved.founder ?? d.founder) as SiteSettings["founder"];
  const socials = (saved.socials ?? d.socials) as SiteSettings["socials"];
  const contact = (saved.contact ?? d.contact) as SiteSettings["contact"];
  const beliefs = (saved.beliefs ?? d.beliefs) as string[];
  const initiatives = (saved.future_initiatives ?? d.futureInitiatives) as SiteSettings["futureInitiatives"];

  return (
    <>
      <PageHeader title="Content" description="Fields show the live value, or the built-in default until you save." />
      <Card id="about" title="About">
        <ActionForm action={saveSetting.bind(null, "about")}>
          <TextField label="Headline" name="headline" required defaultValue={about.headline} />
          <TextArea label="Introduction" name="intro" rows={3} required defaultValue={about.intro} />
          <RowsEditor name="paragraphs" label="Paragraphs" asStrings addLabel="Add paragraph" columns={[{ key: "text", label: "Paragraph", multiline: true }]} initial={about.paragraphs.map((text) => ({ text }))} />
        </ActionForm>
      </Card>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card id="vision" title="Vision">
          <ActionForm action={saveSetting.bind(null, "vision")}><TextArea label="Vision statement" name="vision" rows={4} required defaultValue={vision} /></ActionForm>
        </Card>
        <Card id="mission" title="Mission">
          <ActionForm action={saveSetting.bind(null, "mission")}><TextArea label="Mission statement" name="mission" rows={4} required defaultValue={mission} /></ActionForm>
        </Card>
      </div>
      <Card id="founder" title="Presenter / founder" note="No biography is shown publicly until you write one.">
        <ActionForm action={saveSetting.bind(null, "founder")}>
          <TextField label="Name" name="name" required defaultValue={founder.name} />
          <TextField label="Title" name="title" required defaultValue={founder.title} />
          <TextArea label="Biography" name="bio" rows={6} defaultValue={founder.bio} />
          <ImageField label="Portrait" name="imageUrl" current={founder.imageUrl} />
          <RowsEditor name="links" label="Music or ministry profile links" addLabel="Add link" columns={[{ key: "label", label: "Label", width: "w-48" }, { key: "url", label: "URL (https)" }]} initial={founder.links.map((l) => ({ label: l.label, url: l.url }))} />
        </ActionForm>
      </Card>
      <Card id="socials" title="Social media links" note="Only links you fill in appear on the site.">
        <ActionForm action={saveSetting.bind(null, "socials")}>
          <div className="grid gap-5 sm:grid-cols-2">
            {(["instagram", "facebook", "youtube", "tiktok", "x", "spotify", "appleMusic", "website"] as const).map((k) => (
              <TextField key={k} label={`${k === "appleMusic" ? "Apple Music" : k[0].toUpperCase() + k.slice(1)} (https)`} name={k} type="url" defaultValue={socials[k]} />
            ))}
          </div>
        </ActionForm>
      </Card>
      <Card id="contact" title="Contact information">
        <ActionForm action={saveSetting.bind(null, "contact")}>
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField label="Email" name="email" type="email" defaultValue={contact.email} />
            <TextField label="Phone" name="phone" type="tel" defaultValue={contact.phone} />
            <TextField label="WhatsApp" name="whatsapp" type="tel" defaultValue={contact.whatsapp} />
            <TextField label="Address" name="address" defaultValue={contact.address} />
          </div>
        </ActionForm>
      </Card>
      <Card id="beliefs" title="What we believe">
        <ActionForm action={saveSetting.bind(null, "beliefs")}>
          <RowsEditor name="beliefs" label="Beliefs" asStrings addLabel="Add belief" columns={[{ key: "text", label: "Belief", multiline: true }]} initial={beliefs.map((text) => ({ text }))} />
        </ActionForm>
      </Card>
      <Card id="future" title="The movement's future">
        <ActionForm action={saveSetting.bind(null, "future_initiatives")}>
          <RowsEditor name="future_initiatives" label="Initiatives" addLabel="Add initiative" columns={[{ key: "title", label: "Title", width: "w-56" }, { key: "description", label: "Description" }]} initial={initiatives.map((i) => ({ title: i.title, description: i.description }))} />
        </ActionForm>
      </Card>
    </>
  );
}
