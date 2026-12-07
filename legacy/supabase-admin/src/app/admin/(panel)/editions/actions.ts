"use server";

import { redirect } from "next/navigation";
import { adminDb } from "@/lib/admin/db";
import { done, fail, firstError, flag, json, nul, str, zodErrors, type ActionState } from "@/lib/admin/form";
import { revalidatePublic } from "@/lib/admin/revalidate";
import { edition } from "@/lib/admin/schemas";
import { fileFrom, removeStored, uploadImage } from "@/lib/admin/upload";

export async function saveEdition(id: string | null, _prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await adminDb();

  const parsed = edition.safeParse({
    year: str(fd, "year"),
    title: str(fd, "title"),
    tagline: str(fd, "tagline"),
    description: str(fd, "description"),
    event_date: str(fd, "event_date"),
    start_time: nul(fd, "start_time"),
    venue_name: str(fd, "venue_name"),
    venue_address: nul(fd, "venue_address"),
    map_url: nul(fd, "map_url"),
    registration_mode: str(fd, "registration_mode"),
    registration_url: nul(fd, "registration_url"),
    admission_info: nul(fd, "admission_info"),
    status: str(fd, "status"),
    is_current: flag(fd, "is_current"),
    schedule: json(fd, "schedule", []),
  });
  if (!parsed.success) return fail(firstError(parsed.error), zodErrors(parsed.error));
  const values = parsed.data;

  let heroUrl = nul(fd, "hero_image_url_current");
  const file = fileFrom(fd, "hero_image_url");
  if (file) {
    const up = await uploadImage(supabase, file, "editions");
    if (!up.ok) return fail(up.error, { hero_image_url: up.error });
    await removeStored(supabase, heroUrl);
    heroUrl = up.url;
  } else if (flag(fd, "hero_image_url_remove")) {
    await removeStored(supabase, heroUrl);
    heroUrl = null;
  }

  // Unique partial index allows one current edition: clear the others first, restore on failure.
  let previousCurrent: string[] = [];
  if (values.is_current) {
    let q = supabase.from("editions").select("id").eq("is_current", true);
    if (id) q = q.neq("id", id);
    previousCurrent = ((await q).data ?? []).map((r) => r.id as string);
    if (previousCurrent.length) {
      const { error } = await supabase.from("editions").update({ is_current: false }).in("id", previousCurrent);
      if (error) return fail(error.message);
    }
  }

  const row = { ...values, hero_image_url: heroUrl };
  const res = id
    ? await supabase.from("editions").update(row).eq("id", id).select("id").single()
    : await supabase.from("editions").insert(row).select("id").single();

  if (res.error) {
    if (previousCurrent.length) await supabase.from("editions").update({ is_current: true }).in("id", previousCurrent);
    return fail(res.error.code === "23505" ? `An edition for ${values.year} already exists.` : res.error.message);
  }

  revalidatePublic();
  if (!id) redirect(`/admin/editions/${res.data.id}`);
  return done("Edition saved.");
}

export async function assignArtists(editionId: string, _prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await adminDb();
  const selected = fd.getAll("artist").filter((v): v is string => typeof v === "string");
  const { data: existing, error: readErr } = await supabase.from("edition_artists").select("artist_id").eq("edition_id", editionId);
  if (readErr) return fail(readErr.message);
  const remove = (existing ?? []).map((r) => r.artist_id as string).filter((a) => !selected.includes(a));
  if (remove.length) {
    const { error } = await supabase.from("edition_artists").delete().eq("edition_id", editionId).in("artist_id", remove);
    if (error) return fail(error.message);
  }
  if (selected.length) {
    const { error } = await supabase
      .from("edition_artists")
      .upsert(selected.map((artist_id, i) => ({ edition_id: editionId, artist_id, sort_order: i })), { onConflict: "edition_id,artist_id" });
    if (error) return fail(error.message);
  }
  revalidatePublic();
  return done("Lineup saved.");
}

export async function deleteEdition(fd: FormData): Promise<void> {
  const { supabase } = await adminDb();
  const id = str(fd, "id");
  const { data: ed } = await supabase.from("editions").select("is_current").eq("id", id).maybeSingle();
  if (!ed) return;
  if (ed.is_current) throw new Error("Make another edition current before deleting this one.");
  const { count } = await supabase.from("registrations").select("id", { count: "exact", head: true }).eq("edition_id", id);
  if (count) throw new Error("This edition has registrations. Export them, then remove them before deleting the edition.");
  const { error } = await supabase.from("editions").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePublic();
  redirect("/admin/editions");
}
