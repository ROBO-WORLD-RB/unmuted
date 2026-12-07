import PageHero from "@/components/pages/PageHero";
import MediaGallery from "@/components/media/MediaGallery";
import { getMedia } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Media",
  description: "Photographs, video highlights and moments from The Unmuted Experience.",
  path: "/media",
});

export default async function MediaPage() {
  const media = await getMedia();
  const images = media.filter((m) => m.kind === "image");
  const videos = media.filter((m) => m.kind === "video");
  return (
    <>
      <PageHero eyebrow="Media" title={<>Moments,<br />captured</>}>
        Photographs, highlights and behind-the-scenes content from the movement.
      </PageHero>
      <section className="container-x section-y" aria-labelledby="photos">
        <h2 id="photos" className="display-md mb-10">Gallery</h2>
        <MediaGallery media={images} />
      </section>
      <section className="bg-midnight section-y" aria-labelledby="videos">
        <div className="container-x">
          <h2 id="videos" className="display-md mb-10">Video</h2>
          {videos.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line p-10 text-mute">
              Video highlights and promotional films will appear here. Add videos in the admin dashboard under Media.
            </p>
          ) : (
            <MediaGallery media={videos} />
          )}
        </div>
      </section>
    </>
  );
}
