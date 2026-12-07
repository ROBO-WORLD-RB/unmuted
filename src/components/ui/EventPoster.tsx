import SafeImage from "./SafeImage";

/** Official flyer shown as a framed poster. Renders nothing when the edition has no poster image. */
export default function EventPoster({ src, title, className = "" }: { src: string | null; title: string; className?: string }) {
  if (!src) return null;
  return (
    <figure className={`relative ${className}`}>
      <div aria-hidden="true" className="absolute -inset-3 -z-10 sm:-inset-6 rounded-[2rem] bg-[radial-gradient(60%_60%_at_50%_40%,rgb(122_60_255/0.35),transparent_70%)] blur-xl" />
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-line shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]">
        <SafeImage src={src} alt={`Official flyer for ${title}: line-up DJ Paloma, Christ Bwoy, DJ Princz and Scott Evans, 23rd December 2026, Nungua Beach Drive`} sizes="(min-width: 1024px) 40vw, 90vw" />
      </div>
    </figure>
  );
}
