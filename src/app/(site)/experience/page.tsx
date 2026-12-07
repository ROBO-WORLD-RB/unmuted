import { Headphones, Mic2, Music2, Sparkles, Church, Users, type LucideIcon } from "lucide-react";
import PageHero from "@/components/pages/PageHero";
import Equalizer from "@/components/graphics/Equalizer";
import Vinyl from "@/components/graphics/Vinyl";
import Reveal from "@/lib/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { EXPERIENCE_ELEMENTS } from "@/lib/defaults";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "The Experience",
  description: "Urban gospel, contemporary worship, praise, creative expression, ministry and fellowship: what The Unmuted Experience brings together.",
  path: "/experience",
});

const ICONS: Record<string, LucideIcon> = { Headphones, Mic2, Music2, Sparkles, Church, Users };

const DETAIL: Record<string, string> = {
  "urban-gospel": "Urban sounds are not a compromise. They are a language many in this generation already speak, and we use it to carry the truth of the Gospel without watering it down.",
  "contemporary-worship": "Worship is the centre of everything. Voices and instruments come together so the room is lifted toward Jesus, not toward the stage.",
  "praise-celebration": "Praise is joy with a reason. We celebrate what Christ has done with energy, movement and unashamed gladness.",
  "creative-expression": "Gifts and talents belong to God. Music, words and creative craft are offered back to Him and used to point people to Christ.",
  "gospel-ministry": "The Word is proclaimed plainly so that people can encounter Jesus and be changed by Him.",
  "community-fellowship": "Established and emerging ministers, churches, creatives and young people stand side by side with one purpose: to glorify Jesus Christ.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="The Unmuted Experience"
        title={<>Not a show.<br />A <span className="text-glow">gathering.</span></>}
        aside={<Equalizer className="hidden h-28 w-40 text-electric-glow lg:block" />}
      >
        Six elements shape every Unmuted gathering. Together they form one sound, one voice and one Kingdom.
      </PageHero>

      <section className="container-x section-y" aria-label="Elements of the experience">
        <ol className="space-y-px">
          {EXPERIENCE_ELEMENTS.map((el, i) => {
            const Icon = ICONS[el.icon] ?? Music2;
            return (
              <Reveal as="li" key={el.key} className="grid gap-6 border-t border-line py-10 md:grid-cols-[6rem_1fr_1.2fr] md:items-start md:gap-10">
                <span className="font-display text-6xl stroke-text">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <Icon size={30} className="mb-4 text-electric-glow" aria-hidden="true" />
                  <h2 className="display-md">{el.title}</h2>
                </div>
                <div>
                  <p className="font-heading text-lg font-medium text-soft">{el.blurb}</p>
                  <p className="lede mt-4">{DETAIL[el.key]}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </section>

      <section className="relative overflow-hidden bg-midnight section-y">
        <Vinyl className="absolute -right-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 opacity-40" />
        <div className="container-x relative max-w-3xl">
          <p className="eyebrow mb-5">Why it matters</p>
          <Reveal>
            <p className="display-md">Contemporary sound. Eternal message.</p>
            <p className="lede mt-6">We believe that contemporary sounds and creative platforms can carry an eternal message without compromising the truth of the Gospel.</p>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/event">Event details</ButtonLink>
            <ButtonLink href="/about" variant="outline">Our story</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
