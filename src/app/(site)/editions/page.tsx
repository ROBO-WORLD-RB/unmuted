import PageHero from "@/components/pages/PageHero";
import EditionCard from "@/components/pages/EditionCard";
import Reveal from "@/lib/motion/Reveal";
import { getEditions } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Editions",
  description: "The archive of every edition of The Unmuted Experience, from the inaugural 2026 gathering onward.",
  path: "/editions",
});

export default async function EditionsPage() {
  const editions = (await getEditions()).sort((a, b) => b.year - a.year);
  return (
    <>
      <PageHero eyebrow="Archive" title={<>Every edition,<br />one movement</>}>
        The Unmuted Experience is an annual gathering. Each edition is recorded here.
      </PageHero>
      <section className="container-x section-y" aria-label="Editions">
        <Reveal as="ul" items="li" className="border-b border-line">
          {editions.map((e) => (
            <EditionCard key={e.id} edition={e} />
          ))}
        </Reveal>
        <p className="mt-10 text-mute">More editions will be added as the movement grows.</p>
      </section>
    </>
  );
}
