"use client";

import { Play, ChevronLeft, ChevronRight, X, Camera } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import SafeImage from "@/components/ui/SafeImage";
import type { MediaAsset } from "@/lib/types";
import { videoEmbed } from "./embed";

const PLACEHOLDERS = [
  { label: "Event photograph", path: "/images/gallery/gallery-01.jpg", span: "sm:row-span-2", ratio: "aspect-[4/5] sm:aspect-auto" },
  { label: "Video highlight", path: "Add a video in Admin > Media", span: "", ratio: "aspect-video" },
  { label: "Behind the scenes", path: "/images/gallery/gallery-02.jpg", span: "", ratio: "aspect-square" },
  { label: "Worship moment", path: "/images/gallery/gallery-03.jpg", span: "sm:col-span-2", ratio: "aspect-[16/9]" },
];

export default function GalleryClient({ items }: { items: MediaAsset[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(null);
    returnFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (open === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
      if (e.key === "Tab") {
        const f = dialogRef.current?.querySelectorAll<HTMLElement>("button, a[href], iframe");
        if (!f?.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, items.length, close]);

  if (items.length === 0) {
    return (
      <div>
        <div className="grid auto-rows-[minmax(10rem,auto)] gap-3 sm:grid-cols-3 sm:gap-4">
          {PLACEHOLDERS.map((p) => (
            <div key={p.label} className={`relative overflow-hidden rounded-2xl border border-dashed border-white/20 ${p.span} ${p.ratio}`}>
              <SafeImage src={null} alt="" hint={p.path} />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
                <Camera className="size-6 text-soft/70" aria-hidden="true" />
                <p className="font-heading text-sm font-semibold uppercase tracking-[0.16em]">{p.label}</p>
                <p className="text-xs text-mute">Placeholder. Real media appears here once uploaded.</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const current = open === null ? null : items[open];
  const embed = current?.kind === "video" ? videoEmbed(current.url) : null;

  return (
    <>
      <ul className="columns-1 gap-3 sm:columns-2 sm:gap-4 lg:columns-3">
        {items.map((m, i) => (
          <li key={m.id} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={(e) => {
                returnFocus.current = e.currentTarget;
                setOpen(i);
              }}
              aria-label={`Open ${m.kind === "video" ? "video" : "photo"}${m.title ? `: ${m.title}` : ""}`}
              className={`group relative block w-full overflow-hidden rounded-2xl border border-line bg-charcoal ${i % 5 === 0 ? "aspect-[4/5]" : i % 3 === 0 ? "aspect-square" : "aspect-[4/3]"}`}
            >
              <SafeImage
                src={m.kind === "video" ? m.thumbnailUrl : m.url}
                alt={m.altText ?? m.title ?? "Event media"}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              {m.kind === "video" ? (
                <span className="absolute inset-0 grid place-items-center bg-void/30">
                  <span className="grid size-14 place-items-center rounded-full bg-electric/90 shadow-[0_0_30px_rgb(47_107_255/0.6)]">
                    <Play className="size-6 translate-x-0.5 fill-white text-white" aria-hidden="true" />
                  </span>
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>

      {current ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={current.title ?? "Media viewer"}
          tabIndex={-1}
          className="fixed inset-0 z-[90] grid place-items-center bg-void/95 p-4 backdrop-blur-md focus:outline-none"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <button type="button" onClick={close} aria-label="Close viewer" className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20">
            <X className="size-5" aria-hidden="true" />
          </button>
          {items.length > 1 ? (
            <>
              <button type="button" onClick={() => setOpen((open! - 1 + items.length) % items.length)} aria-label="Previous" className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => setOpen((open! + 1) % items.length)} aria-label="Next" className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </>
          ) : null}
          <figure className="flex max-h-full w-full max-w-5xl flex-col items-center gap-3">
            {current.kind === "video" ? (
              embed?.type === "iframe" ? (
                <iframe src={embed.src} title={current.title ?? "Video"} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="aspect-video w-full rounded-xl" />
              ) : embed?.type === "file" ? (
                <video src={embed.src} controls preload="metadata" className="max-h-[80vh] w-full rounded-xl" />
              ) : (
                <a href={current.url} target="_blank" rel="noopener noreferrer" className="font-heading underline">
                  Watch video
                </a>
              )
            ) : (
              <div className="relative h-[75vh] w-full">
                <SafeImage src={current.url} alt={current.altText ?? current.title ?? "Event photograph"} sizes="100vw" imgClassName="!object-contain" />
              </div>
            )}
            {current.title ? <figcaption className="text-sm text-mute">{current.title}</figcaption> : null}
          </figure>
        </div>
      ) : null}
    </>
  );
}
