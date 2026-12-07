import PageHero from "@/components/pages/PageHero";
import Reveal from "@/lib/motion/Reveal";
import SplitHeadline from "@/lib/motion/SplitHeadline";
import { ButtonLink } from "@/components/ui/Button";
import { getSiteSettings } from "@/lib/data";
import { BRAND } from "@/lib/defaults";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About",
  description: "The story, vision, mission and beliefs behind The Unmuted Experience, a Christ-centred urban gospel movement presented by Jeffrey De Rapper.",
  path: "/about",
});

export default async function AboutPage() {
  const { about, vision, mission, beliefs } = await getSiteSettings();
  return (
    <>
      <PageHero eyebrow="Our story" title={about.headline}>
        {about.intro}
      </PageHero>

      <section className="container-x section-y grid gap-12 lg:grid-cols-[1fr_2fr]" aria-labelledby="story">
        <SplitHeadline as="h2" text="Why we exist" className="display-md lg:sticky lg:top-28 lg:self-start" />
        <div id="story" className="space-y-6">
          <Reveal items="p" className="space-y-6">
            {about.paragraphs.map((p) => (
              <p key={p} className="lede">{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-midnight section-y" aria-label="Vision and mission">
        <div className="container-x grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          <Reveal className="bg-void p-8 sm:p-14">
            <p className="eyebrow mb-5">Our vision</p>
            <p className="font-heading text-2xl font-medium leading-snug sm:text-3xl">{vision}</p>
          </Reveal>
          <Reveal delay={120} className="bg-charcoal p-8 sm:p-14">
            <p className="eyebrow mb-5">Our mission</p>
            <p className="font-heading text-2xl font-medium leading-snug sm:text-3xl">{mission}</p>
          </Reveal>
        </div>
      </section>

      <section className="container-x section-y" aria-labelledby="beliefs">
        <p className="eyebrow mb-5">What we believe</p>
        <SplitHeadline as="h2" text="Convictions we stand on" className="display-md mb-12" />
        <Reveal as="ol" items="li" className="grid gap-px border-y border-line">
          {beliefs.map((b, i) => (
            <li key={b} className="grid gap-4 py-7 sm:grid-cols-[5rem_1fr] sm:items-baseline">
              <span className="font-display text-4xl text-electric-glow">{String(i + 1).padStart(2, "0")}</span>
              <p className="font-heading text-xl leading-snug sm:text-2xl">{b}</p>
            </li>
          ))}
        </Reveal>
        <span id="beliefs" className="sr-only">Beliefs</span>
      </section>

      <section className="container-x pb-[var(--section-y)] text-center">
        <p className="display-md stroke-text">{BRAND.declaration}</p>
        <p className="mt-4 font-heading text-sm uppercase tracking-[0.3em] text-mute">{BRAND.slogan}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/get-involved">Get involved</ButtonLink>
          <ButtonLink href="/experience" variant="outline">The experience</ButtonLink>
        </div>
      </section>
    </>
  );
}
