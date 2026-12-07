import PageHero from "@/components/pages/PageHero";
import ArtistCard from "@/components/artists/ArtistCard";
import ArtistsEmptyState from "@/components/artists/ArtistsEmptyState";
import Reveal from "@/lib/motion/Reveal";
import { getArtists } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Artists & Ministers",
  description: "The voices behind The Unmuted Experience: featured gospel artists and ministers.",
  path: "/artists",
});

export default async function ArtistsPage() {
  const artists = await getArtists();
  return (
    <>
      <PageHero eyebrow="Artists & ministers" title={<>The voices behind<br />the experience</>}>
        Gospel artists and ministers who carry the message of Jesus Christ.
      </PageHero>
      <section className="container-x section-y" aria-label="Artists and ministers">
        {artists.length === 0 ? (
          <ArtistsEmptyState />
        ) : (
          <Reveal as="ul" items="li" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {artists.map((a, i) => (
              <li key={a.id}>
                <ArtistCard artist={a} priority={i < 3} />
              </li>
            ))}
          </Reveal>
        )}
      </section>
    </>
  );
}
