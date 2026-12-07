"use server";

import { adminDb } from "@/lib/admin/db";
import { str } from "@/lib/admin/form";
import { APPLICATION_TABLES } from "@/lib/admin/rows";
import { statusEnum } from "@/lib/admin/schemas";

export async function updateApplication(fd: FormData): Promise<void> {
  const { supabase } = await adminDb();
  const type = str(fd, "type") as keyof typeof APPLICATION_TABLES;
  const table = APPLICATION_TABLES[type];
  if (!table) throw new Error("Unknown application type.");
  const status = statusEnum.parse(str(fd, "status"));
  const notes = str(fd, "admin_notes").slice(0, 2000) || null;
  const { error } = await supabase.from(table).update({ status, admin_notes: notes }).eq("id", str(fd, "id"));
  if (error) throw new Error(error.message);
}
