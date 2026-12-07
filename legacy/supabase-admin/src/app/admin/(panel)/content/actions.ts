"use server";

import { adminDb } from "@/lib/admin/db";
import { done, fail, firstError, flag, json, nul, str, zodErrors, type ActionState } from "@/lib/admin/form";
import { revalidatePublic } from "@/lib/admin/revalidate";
import { announcement, settings } from "@/lib/admin/schemas";
import { fileFrom, removeStored, uploadImage } from "@/lib/admin/upload";

const SOCIAL_KEYS = ["instagram", "facebook", "youtube", "tiktok", "x", "spotify", "appleMusic", "website"] as const;

export type SettingKey = "about" | "vision" | "mission" | "founder" | "socials" | "contact" | "beliefs" | "future_initiatives";
const KEYS: SettingKey[] = ["about", "vision", "mission", "founder", "socials", "contact", "beliefs", "future_initiatives"];

export async function saveSetting(key: SettingKey, _prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await adminDb();
  if (!KEYS.includes(key)) return fail("Unknown setting.");

  let result;
  switch (key) {
    case "about":
      result = settings.about.safeParse({ headline: str(fd, "headline"), intro: str(fd, "intro"), paragraphs: json(fd, "paragraphs", []) });
      break;
    case "vision":
      result = settings.vision.safeParse(str(fd, "vision"));
      break;
    case "mission":
      result = settings.mission.safeParse(str(fd, "mission"));
      break;
    case "founder": {
      let imageUrl = nul(fd, "imageUrl_current");
      const file = fileFrom(fd, "imageUrl");
      if (file) {
        const up = await uploadImage(supabase, file, "founder");
        if (!up.ok) return fail(up.error, { imageUrl: up.error });
        await removeStored(supabase, imageUrl);
        imageUrl = up.url;
      } else if (flag(fd, "imageUrl_remove")) {
        await removeStored(supabase, imageUrl);
        imageUrl = null;
      }
      result = settings.founder.safeParse({ name: str(fd, "name"), title: str(fd, "title"), bio: nul(fd, "bio"), imageUrl, links: json(fd, "links", []) });
      break;
    }
    case "socials":
      result = settings.socials.safeParse(Object.fromEntries(SOCIAL_KEYS.map((k) => [k, nul(fd, k)])));
      break;
    case "contact":
      result = settings.contact.safeParse({ email: nul(fd, "email"), phone: nul(fd, "phone"), whatsapp: nul(fd, "whatsapp"), address: nul(fd, "address") });
      break;
    case "beliefs":
      result = settings.beliefs.safeParse(json(fd, "beliefs", []));
      break;
    case "future_initiatives":
      result = settings.future_initiatives.safeParse(json(fd, "future_initiatives", []));
      break;
  }
  if (!result.success) return fail(firstError(result.error), zodErrors(result.error));

  const { error } = await supabase.from("site_settings").upsert({ key, value: result.data }, { onConflict: "key" });
  if (error) return fail(error.message);
  revalidatePublic();
  return done("Saved. The public site will update shortly.");
}

export async function saveAnnouncement(id: string | null, _prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await adminDb();
  const parsed = announcement.safeParse({
    title: str(fd, "title"),
    body: nul(fd, "body"),
    link_url: nul(fd, "link_url"),
    link_label: nul(fd, "link_label"),
    is_active: flag(fd, "is_active"),
  });
  if (!parsed.success) return fail(firstError(parsed.error), zodErrors(parsed.error));
  const { error } = id ? await supabase.from("announcements").update(parsed.data).eq("id", id) : await supabase.from("announcements").insert(parsed.data);
  if (error) return fail(error.message);
  revalidatePublic();
  return done(id ? "Announcement saved." : "Announcement published.");
}

export async function deleteAnnouncement(fd: FormData): Promise<void> {
  const { supabase } = await adminDb();
  const { error } = await supabase.from("announcements").delete().eq("id", str(fd, "id"));
  if (error) throw new Error(error.message);
  revalidatePublic();
}
