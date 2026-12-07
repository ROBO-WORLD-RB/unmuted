"use server";

import { adminDb } from "@/lib/admin/db";
import { str } from "@/lib/admin/form";

export async function setRead(fd: FormData): Promise<void> {
  const { supabase } = await adminDb();
  const { error } = await supabase.from("contact_messages").update({ is_read: str(fd, "read") === "1" }).eq("id", str(fd, "id"));
  if (error) throw new Error(error.message);
}
