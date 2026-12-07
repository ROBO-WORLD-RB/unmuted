import Reveal from "@/lib/motion/Reveal";
import SplitHeadline from "@/lib/motion/SplitHeadline";
import SafeImage from "@/components/ui/SafeImage";
import { Equalizer } from "@/components/graphics";
import { ASSETS } from "@/lib/assets";
import type { SiteSettings } from "@/lib/types";

export default function Movement({ settings }: { settings: SiteSettings }) {
  const { about, beliefs } = settings;
  const pillars = [
    { k: "Our identity", v: "A Christ-centred urban gospel movement presented by Jeffrey De Rapper." },
    { k: "Why we exist", v: beliefs[0] ?? "The Gospel of Jesus Christ must never be silenced." },
    { k: "What we believe", v: beliefs[1] ?? "Contemporary sounds can carry an eternal message." },
    { k: "Who we serve", v: "Young people, believers and emerging Christian talents, together with churches, ministers and creatives." },
  ];
  return (
    <section id="movement" aria-label="About the movement" className="section-y relative overflow-hidden">
      <div className="container-x">
        <p className="eyebrow mb-6">Introducing the movement</p>
        <SplitHeadline as="h2" text={about.headline} className="display-xl max-w-[16ch] [&_*]:align-top" />
        
        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:order-2">
            <Reveal variant="mask" className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line">
                <SafeImage src={ASSETS.worship.moment} alt="Worshippers gathered in a moment of praise" sizes="(min-width: 1024px) 40vw, 100vw" hint={ASSETS.worship.moment} />
                <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" aria-hidden="true" />
              </div>
              <div className="absolute -bottom-6 -left-4 w-2/3 overflow-hidden rounded-2xl border border-line shadow-2xl sm:-left-10">
                <div className="relative aspect-[16/10]">
                  <SafeImage src={ASSETS.concert.crowd} alt="Concert crowd with raised hands" sizes="(min-width: 1024px) 28vw, 70vw" hint={ASSETS.concert.crowd} />
                </div>
              </div>
              <Equalizer className="absolute -right-2 -top-8 h-14 w-24 text-violet" bars={10} />
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:order-1">
            <Reveal>
              <p className="font-heading text-2xl font-medium leading-snug sm:text-3xl">{about.intro}</p>
            </Reveal>
            <Reveal items="p" className="lede mt-8 max-w-2xl space-y-5">
              {about.paragraphs.slice(0, 3).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal items="li" className="mt-14">
              <ul className="grid gap-x-8 sm:grid-cols-2">
                {pillars.map((p) => (
                  <li key={p.k} className="border-t border-line py-6">
                    <h3 className="eyebrow mb-3">{p.k}</h3>
                    <p className="text-sm leading-relaxed text-soft/80">{p.v}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
