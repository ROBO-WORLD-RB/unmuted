import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import PageHero from "@/components/pages/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import { getSiteSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: "Send an enquiry to The Unmuted Experience team.",
  path: "/contact",
});

export default async function ContactPage() {
  const { contact } = await getSiteSettings();
  const rows = [
    contact.email && { Icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    contact.phone && { Icon: Phone, label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    contact.whatsapp && { Icon: MessageCircle, label: "WhatsApp", value: contact.whatsapp, href: `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}` },
    contact.address && { Icon: MapPin, label: "Address", value: contact.address, href: null },
  ].filter(Boolean) as { Icon: typeof Mail; label: string; value: string; href: string | null }[];

  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let&apos;s<br />talk</>}>
        Questions, invitations and enquiries are welcome.
      </PageHero>
      <section className="container-x section-y grid gap-14 lg:grid-cols-[1fr_1.4fr]" aria-label="Contact">
        <div>
          <h2 className="eyebrow mb-6">Direct contact</h2>
          {rows.length ? (
            <ul className="space-y-6">
              {rows.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <Icon className="mt-1 shrink-0 text-electric-glow" size={20} aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-mute">{label}</p>
                    {href ? <a href={href} className="break-all text-lg hover:text-electric-glow">{value}</a> : <p className="text-lg">{value}</p>}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-mute">Contact details will be published here once confirmed. Use the form to reach the team.</p>
          )}
        </div>
        <ContactForm />
      </section>
    </>
  );
}
