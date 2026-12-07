import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/lib/motion/Reveal";
import MediaGallery from "@/components/media/MediaGallery";
import { SectionHeader } from "@/components/ui/Section";
import type { MediaAsset } from "@/lib/types";

export default function MediaSection({ media }: { media: MediaAsset[] }) {
  return (
    <section id="media" aria-labelledby="media-title" className="section-y">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeader eyebrow="Media & gallery" id="media-title" title={<>Seen &amp;<br />heard</>} />
          </Reveal>
          <Link href="/media" className="group inline-flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-[0.16em] hover:text-electric-glow">
            Full gallery <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-14">
          <MediaGallery media={media} limit={6} />
        </div>
      </div>
    </section>
  );
}
