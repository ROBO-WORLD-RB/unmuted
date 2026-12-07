import type { MediaAsset } from "@/lib/types";
import GalleryClient from "./GalleryClient";

interface MediaGalleryProps {
  media: MediaAsset[];
  limit?: number;
}

/** Real media when present; otherwise labelled placeholders showing where files go. */
export default function MediaGallery({ media, limit }: MediaGalleryProps) {
  const items = [...media].sort((a, b) => a.sortOrder - b.sortOrder).slice(0, limit);
  return <GalleryClient items={items} />;
}
