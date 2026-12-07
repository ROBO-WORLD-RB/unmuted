import "server-only";
import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";

export const BUCKET = "site-media";
const MAX_BYTES = 4 * 1024 * 1024;

function sniff(b: Uint8Array): "jpg" | "png" | "webp" | "avif" | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "png";
  const tag = (o: number, n: number) => String.fromCharCode(...b.slice(o, o + n));
  if (tag(0, 4) === "RIFF" && tag(8, 4) === "WEBP") return "webp";
  if (tag(4, 8) === "ftypavif") return "avif";
  return null;
}

const CONTENT_TYPE = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", avif: "image/avif" } as const;

export type UploadResult = { ok: true; url: string; path: string } | { ok: false; error: string };

/** Validates by file signature (not client-supplied type/name) and stores under a random name. */
export async function uploadImage(supabase: SupabaseClient, file: File, folder: "artists" | "gallery" | "editions" | "founder"): Promise<UploadResult> {
  if (file.size > MAX_BYTES) return { ok: false, error: "Image must be 4MB or smaller." };
  const bytes = new Uint8Array(await file.arrayBuffer());
  const ext = sniff(bytes);
  if (!ext) return { ok: false, error: "Only JPEG, PNG, WebP or AVIF images are allowed." };
  const path = `${folder}/${randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, bytes, { contentType: CONTENT_TYPE[ext], upsert: false });
  if (error) return { ok: false, error: `Upload failed: ${error.message}` };
  return { ok: true, url: supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl, path };
}

/** Extracts the object path from one of our public storage URLs, else null. */
export function storagePathFromUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const i = url.indexOf(marker);
  return i === -1 ? null : decodeURIComponent(url.slice(i + marker.length));
}

export async function removeStored(supabase: SupabaseClient, url: string | null | undefined) {
  const path = storagePathFromUrl(url);
  if (path) await supabase.storage.from(BUCKET).remove([path]);
}

export function fileFrom(fd: FormData, key: string): File | null {
  const f = fd.get(key);
  return f instanceof File && f.size > 0 ? f : null;
}
