"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

interface SafeImageProps {
  src: string | null | undefined;
  alt: string;
  /** Rendered, with the layout intact, when src is missing or fails to load. */
  fallback?: React.ReactNode;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Where the real file should be placed. Shown on the fallback to guide replacement. */
  hint?: string;
}

/**
 * Fills its (relatively positioned, sized) parent. Never shows a broken-image icon:
 * on missing/failed src it renders a gradient composition and labels the expected path in dev.
 */
export default function SafeImage({ src: rawSrc, alt, fallback, className = "", imgClassName = "", sizes = "100vw", priority, hint }: SafeImageProps) {
  // Static export is served under a sub-path on GitHub Pages; unoptimized images are not prefixed automatically.
  const src = rawSrc?.startsWith("/") ? `${BASE}${rawSrc}` : rawSrc;
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">("loading");
  const imgRef = useRef<HTMLImageElement>(null);
  const showFallback = !src || status !== "loaded";

  // The server-rendered <img> may finish (or 404) before hydration, so onLoad/onError can be missed.
  useEffect(() => {
    const el = imgRef.current;
    if (el?.complete) setStatus(el.naturalWidth > 0 ? "loaded" : "failed");
  }, [src]);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {showFallback ? (fallback ?? <PlaceholderArt hint={hint ?? src ?? undefined} />) : null}
      {src && status !== "failed" ? (
        <Image
          ref={imgRef}
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("failed")}
          className={`object-cover transition-opacity duration-500 ${status === "loaded" ? "opacity-100" : "opacity-0"} ${imgClassName}`}
        />
      ) : null}
    </div>
  );
}

export function PlaceholderArt({ hint }: { hint?: string }) {
  return (
    <div
      role="img"
      aria-label="Image placeholder"
      className="absolute inset-0 grid place-items-center bg-[radial-gradient(120%_90%_at_30%_10%,rgb(47_107_255/0.28),transparent_60%),radial-gradient(90%_80%_at_80%_100%,rgb(122_60_255/0.3),transparent_60%),linear-gradient(160deg,#0b0e22,#04050a)]"
    >
      <svg viewBox="0 0 120 40" className="w-1/3 max-w-40 opacity-40" aria-hidden="true">
        {Array.from({ length: 13 }).map((_, i) => (
          <rect key={i} x={i * 9 + 2} y={20 - (6 + ((i * 7) % 12))} width="4" height={(6 + ((i * 7) % 12)) * 2} rx="2" fill="#f2f4ff" />
        ))}
      </svg>
      {process.env.NODE_ENV !== "production" && hint ? (
        <span className="absolute bottom-2 left-2 right-2 truncate text-center font-mono text-[10px] text-mute/70">{hint}</span>
      ) : null}
    </div>
  );
}
