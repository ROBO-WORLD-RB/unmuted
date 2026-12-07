import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PageHero from "@/components/pages/PageHero";
import ArtistCard from "@/components/artists/ArtistCard";
import MediaGallery from "@/components/media/MediaGallery";
import { ButtonLink } from "@/components/ui/Button";
import { getArtists, getEditionByYear, getEditions, getMedia } from "@/lib/data";
import { formatEventDate } from "@/lib/time";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  try {
    return (await getEditions()).map((e) => ({ year: String(e.year) }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }): Promise<Metadata> {
  const { year } = await params;
  const edition = await getEditionByYear(Number(year));
  if (!edition) return { title: "Edition not found", robots: { index: false } };
  return pageMeta({ title: edition.title, description: edition.description, path: `/editions/${edition.year}` });
}

export default async function EditionPage({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  const edition = Number.isInteger(Number(year)) ? await getEditionByYear(Number(year)) : null;
  if (!edition) notFound();
  const [artists, media] = await Promise.all([getArtists({ editionId: edition.id }), getMedia({ editionId: edition.id })]);

  return (
    <>
      <PageHero eyebrow={`Edition ${edition.year}`} title={edition.title}>
        {edition.tagline} · {formatEventDate(edition.eventDate)} · {edition.venueName}
      </PageHero>
      <section className="container-x section-y grid gap-10 lg:grid-cols-[2fr_1fr]" aria-label="About this edition">
        <p className="lede">{edition.description}</p>
        {edition.status !== "past" ? (
          <div>
            <ButtonLink href="/event">Event details</ButtonLink>
          </div>
        ) : null}
      </section>
      <section className="container-x pb-[var(--section-y)]" aria-labelledby="ed-artists">
        <h2 id="ed-artists" className="display-md mb-8">Artists & ministers</h2>
        {artists.length ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {artists.map((a) => (
              <li key={a.id}><ArtistCard artist={a} /></li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-dashed border-line p-8 text-mute">Artists for this edition will be announced soon.</p>
        )}
      </section>
      <section className="bg-midnight section-y" aria-labelledby="ed-media">
        <div className="container-x">
          <h2 id="ed-media" className="display-md mb-8">Media</h2>
          <MediaGallery media={media} />
        </div>
      </section>
    </>
  );
}
