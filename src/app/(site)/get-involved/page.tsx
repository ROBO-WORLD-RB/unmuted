import PageHero from "@/components/pages/PageHero";
import Reveal from "@/lib/motion/Reveal";
import VolunteerForm from "@/components/forms/VolunteerForm";
import ArtistApplicationForm from "@/components/forms/ArtistApplicationForm";
import PartnershipForm from "@/components/forms/PartnershipForm";
import { GET_INVOLVED_PATHS } from "@/lib/defaults";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Get Involved",
  description: "Volunteer, apply as an artist or minister, or partner with The Unmuted Experience as a church, sponsor or ministry.",
  path: "/get-involved",
});

function FormBlock({ id, eyebrow, title, intro, children }: { id: string; eyebrow: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line py-[var(--section-y)]" aria-labelledby={`${id}-t`}>
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h2 id={`${id}-t`} className="display-md">{title}</h2>
          <p className="lede mt-5">{intro}</p>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero eyebrow="Get involved" title={<>One sound<br />needs every voice</>}>
        There is a place for you in this movement. Choose the pathway that fits.
      </PageHero>

      <section className="container-x section-y" aria-label="Pathways">
        <Reveal as="ul" items="li" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GET_INVOLVED_PATHS.map((p) => (
            <li key={p.key}>
              <a href={p.href} className="group flex h-full flex-col justify-between rounded-3xl border border-line bg-charcoal p-7 transition-colors hover:border-electric-glow">
                <div>
                  <h2 className="font-heading text-xl font-semibold">{p.title}</h2>
                  <p className="mt-2 text-mute">{p.blurb}</p>
                </div>
                <span className="mt-8 font-heading text-sm font-semibold uppercase tracking-[0.16em] text-electric-glow">{p.cta}</span>
              </a>
            </li>
          ))}
        </Reveal>
      </section>

      <FormBlock id="volunteer" eyebrow="Volunteers & creatives" title="Serve with us" intro="Help behind the scenes or offer your craft, whether that is photography, film, design, sound or hospitality.">
        <VolunteerForm />
      </FormBlock>
      <div className="bg-midnight">
        <FormBlock id="artist" eyebrow="Artists & ministers" title="Be a voice" intro="Gospel artists and ministers can apply to be considered. Applications are reviewed by the team.">
          <ArtistApplicationForm />
        </FormBlock>
      </div>
      <FormBlock id="partner" eyebrow="Churches, sponsors & ministry partners" title="Partner with the movement" intro="Churches, sponsors and ministries can start a conversation about standing with The Unmuted Experience.">
        <PartnershipForm />
      </FormBlock>
    </>
  );
}
