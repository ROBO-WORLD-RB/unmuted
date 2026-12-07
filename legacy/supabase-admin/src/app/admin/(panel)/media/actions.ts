"use server";

import { z } from "zod";
import { adminDb } from "@/lib/admin/db";
import { done, fail, firstError, nul, str, zodErrors, type ActionState } from "@/lib/admin/form";
import { revalidatePublic } from "@/lib/admin/revalidate";
import { mediaImageMeta, mediaVideo } from "@/lib/admin/schemas";
import { fileFrom, removeStored, uploadImage } from "@/lib/admin/upload";

const editionId = z.string().uuid().nullable();

export async function addImage(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await adminDb();
  const meta = mediaImageMeta.safeParse({
    alt_text: str(fd, "alt_text"),
    title: nul(fd, "title"),
    collection: nul(fd, "collection"),
    sort_order: str(fd, "sort_order") || "0",
  });
  if (!meta.success) return fail(firstError(meta.error), zodErrors(meta.error));
  const ed = editionId.safeParse(nul(fd, "edition_id"));
  if (!ed.success) return fail("Invalid edition.");
  const file = fileFrom(fd, "file");
  if (!file) return fail("Choose an image to upload.", { file: "Required" });

  const up = await uploadImage(supabase, file, "gallery");
  if (!up.ok) return fail(up.error, { file: up.error });
  const { error } = await supabase.from("media_assets").insert({ kind: "image", url: up.url, storage_path: up.path, edition_id: ed.data, ...meta.data });
  if (error) {
    await removeStored(supabase, up.url);
    return fail(error.message);
  }
  revalidatePublic();
  return done("Image added.");
}

export async function addVideo(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await adminDb();
  const meta = mediaVideo.safeParse({
    url: str(fd, "url"),
    title: nul(fd, "title"),
    collection: nul(fd, "collection"),
    sort_order: str(fd, "sort_order") || "0",
  });
  if (!meta.success) return fail(firstError(meta.error), zodErrors(meta.error));
  const ed = editionId.safeParse(nul(fd, "edition_id"));
  if (!ed.success) return fail("Invalid edition.");
  const { error } = await supabase.from("media_assets").insert({ kind: "video", edition_id: ed.data, ...meta.data });
  if (error) return fail(error.message);
  revalidatePublic();
  return done("Video added.");
}

export async function setPublished(fd: FormData): Promise<void> {
  const { supabase } = await adminDb();
  const { error } = await supabase.from("media_assets").update({ is_published: str(fd, "publish") === "1" }).eq("id", str(fd, "id"));
  if (error) throw new Error(error.message);
  revalidatePublic();
}

export async function deleteMedia(fd: FormData): Promise<void> {
  const { supabase } = await adminDb();
  const id = str(fd, "id");
  const { data } = await supabase.from("media_assets").select("storage_path").eq("id", id).maybeSingle();
  const { error } = await supabase.from("media_assets").delete().eq("id", id);
  if (error) throw new Error(error.message);
  if (data?.storage_path) await supabase.storage.from("site-media").remove([data.storage_path as string]);
  revalidatePublic();
}
