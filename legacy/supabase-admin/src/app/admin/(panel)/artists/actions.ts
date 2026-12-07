"use server";

import { redirect } from "next/navigation";
import { adminDb } from "@/lib/admin/db";
import { done, fail, firstError, flag, json, nul, slugify, str, zodErrors, type ActionState } from "@/lib/admin/form";
import { revalidatePublic } from "@/lib/admin/revalidate";
import { artist } from "@/lib/admin/schemas";
import { fileFrom, removeStored, uploadImage } from "@/lib/admin/upload";

const SOCIAL_KEYS = ["instagram", "facebook", "youtube", "tiktok", "x", "spotify", "appleMusic", "website"] as const;

export async function saveArtist(id: string | null, _prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await adminDb();

  const parsed = artist.safeParse({
    name: str(fd, "name"),
    role_title: nul(fd, "role_title"),
    bio: nul(fd, "bio"),
    featured: flag(fd, "featured"),
    is_published: flag(fd, "is_published"),
    sort_order: str(fd, "sort_order") || "0",
    socials: Object.fromEntries(SOCIAL_KEYS.map((k) => [k, nul(fd, `social_${k}`)])),
    music_links: json(fd, "music_links", []),
  });
  if (!parsed.success) return fail(firstError(parsed.error), zodErrors(parsed.error));
  const values = {
    ...parsed.data,
    socials: Object.fromEntries(Object.entries(parsed.data.socials).filter(([, v]) => v)),
  };

  let imageUrl = nul(fd, "image_url_current");
  const file = fileFrom(fd, "image_url");
  if (file) {
    const up = await uploadImage(supabase, file, "artists");
    if (!up.ok) return fail(up.error, { image_url: up.error });
    await removeStored(supabase, imageUrl);
    imageUrl = up.url;
  } else if (flag(fd, "image_url_remove")) {
    await removeStored(supabase, imageUrl);
    imageUrl = null;
  }

  if (id) {
    const { error } = await supabase.from("artists").update({ ...values, image_url: imageUrl }).eq("id", id);
    if (error) return fail(error.message);
    revalidatePublic();
    return done("Artist saved.");
  }

  const base = slugify(values.name) || "artist";
  let slug = base;
  for (let n = 2; n < 50; n++) {
    const { data } = await supabase.from("artists").select("id").eq("slug", slug).maybeSingle();
    if (!data) break;
    slug = `${base}-${n}`;
  }
  const { data, error } = await supabase.from("artists").insert({ ...values, slug, image_url: imageUrl }).select("id").single();
  if (error) return fail(error.code === "23505" ? "That name produced a duplicate slug. Try a slightly different name." : error.message);
  revalidatePublic();
  redirect(`/admin/artists/${data.id}`);
}

export async function deleteArtist(fd: FormData): Promise<void> {
  const { supabase } = await adminDb();
  const id = str(fd, "id");
  const { data } = await supabase.from("artists").select("image_url").eq("id", id).maybeSingle();
  const { error } = await supabase.from("artists").delete().eq("id", id);
  if (error) throw new Error(error.message);
  await removeStored(supabase, data?.image_url);
  revalidatePublic();
  redirect("/admin/artists");
}
