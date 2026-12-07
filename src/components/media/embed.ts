/** Returns a safe, non-autoplaying embed URL for known providers, a direct file URL, or null. */
export function videoEmbed(url: string): { type: "iframe" | "file"; src: string } | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtube.com" || host === "m.youtube.com") {
      const id = u.searchParams.get("v") ?? u.pathname.match(/^\/(?:embed|shorts)\/([\w-]{6,})/)?.[1];
      if (id && /^[\w-]{6,}$/.test(id)) return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}?rel=0` };
    }
    if (host === "youtu.be") {
      const id = u.pathname.slice(1);
      if (/^[\w-]{6,}$/.test(id)) return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}?rel=0` };
    }
    if (host === "vimeo.com") {
      const id = u.pathname.match(/^\/(\d+)/)?.[1];
      if (id) return { type: "iframe", src: `https://player.vimeo.com/video/${id}` };
    }
    if (u.protocol === "https:" && /\.(mp4|webm|ogg)$/i.test(u.pathname)) return { type: "file", src: u.toString() };
  } catch {
    return null;
  }
  return null;
}
