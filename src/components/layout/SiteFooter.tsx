import Link from "next/link";
import { BRAND, NAV_LINKS } from "@/lib/defaults";
import type { Edition, SiteSettings, SocialLinks } from "@/lib/types";
import { Equalizer, WaveDivider } from "@/components/graphics";
import BrandMark from "./BrandMark";

const SOCIAL_LABELS: Record<keyof SocialLinks, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  tiktok: "TikTok",
  x: "X",
  spotify: "Spotify",
  appleMusic: "Apple Music",
  website: "Website",
};

export default function SiteFooter({ settings, edition }: { settings: SiteSettings; edition: Edition }) {
  const socials = (Object.keys(SOCIAL_LABELS) as (keyof SocialLinks)[]).filter((k) => settings.socials[k]);
  const { email, phone, whatsapp, address } = settings.contact;
  const hasContact = Boolean(email || phone || whatsapp || address);
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-0 overflow-hidden border-t border-line bg-midnight">
      <WaveDivider className="h-10 w-full opacity-60" tone="violet" />
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <BrandMark />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-soft/70">{settings.mission}</p>
          <p className="mt-6 font-display text-3xl uppercase leading-none">
            {BRAND.declaration}
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="eyebrow mb-4">Explore</h2>
          <ul className="space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-soft/75 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/editions" className="text-sm text-soft/75 transition-colors hover:text-white">Editions</Link>
            </li>
            <li>
              <Link href="/contact" className="text-sm text-soft/75 transition-colors hover:text-white">Contact</Link>
            </li>
          </ul>
        </nav>

        <div className="space-y-8 md:col-span-4">
          <div>
            <h2 className="eyebrow mb-4">Connect</h2>
            {socials.length ? (
              <ul className="flex flex-wrap gap-2">
                {socials.map((k) => (
                  <li key={k}>
                    <a
                      href={settings.socials[k]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded-full border border-line px-4 py-2 text-xs font-medium uppercase tracking-wider text-soft/80 transition-colors hover:border-electric-glow hover:text-white"
                    >
                      {SOCIAL_LABELS[k]}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-mute">Social channels will be announced soon.</p>
            )}
          </div>
          <div>
            <h2 className="eyebrow mb-4">Contact</h2>
            {hasContact ? (
              <ul className="space-y-1.5 text-sm text-soft/80">
                {email ? <li><a className="hover:text-white" href={`mailto:${email}`}>{email}</a></li> : null}
                {phone ? <li><a className="hover:text-white" href={`tel:${phone}`}>{phone}</a></li> : null}
                {whatsapp ? <li>WhatsApp: {whatsapp}</li> : null}
                {address ? <li>{address}</li> : null}
              </ul>
            ) : (
              <p className="text-sm text-mute">Contact details coming soon. In the meantime, use the <Link href="/contact" className="underline hover:text-white">contact page</Link>.</p>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-6 text-xs text-mute sm:flex-row sm:items-center">
          <p className="flex items-center gap-3">
            <Equalizer bars={4} className="h-4 w-6 text-electric-glow" />
            <span>
              &copy; {year} {BRAND.name}. Annual movement, since {edition.year}.
            </span>
          </p>
          <ul className="flex gap-5">
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms &amp; conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
