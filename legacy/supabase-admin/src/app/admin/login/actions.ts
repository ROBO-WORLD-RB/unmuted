"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createSessionClient } from "@/lib/supabase/server";
import { fail, str, type ActionState } from "@/lib/admin/form";

const creds = z.object({ email: z.string().email().max(200), password: z.string().min(1).max(200) });

export async function signIn(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = creds.safeParse({ email: str(fd, "email"), password: str(fd, "password") });
  if (!parsed.success) return fail("Enter a valid email and password.");
  const supabase = await createSessionClient();
  if (!supabase) return fail("Supabase is not configured. See docs/SETUP.md.");
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error || !data.user) return fail("Invalid email or password.");
  const { data: profile } = await supabase.from("admin_profiles").select("role").eq("id", data.user.id).maybeSingle();
  if (!profile) {
    await supabase.auth.signOut();
    return fail("This account is not authorized for the admin area.");
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase?.auth.signOut();
  redirect("/admin/login");
}
