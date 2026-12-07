import "server-only";
import { redirect } from "next/navigation";
import { createSessionClient } from "@/lib/supabase/server";

export interface AdminUser {
  id: string;
  email: string;
  role: "admin" | "editor";
}

/**
 * Server-side authorization gate. Call at the top of every admin page, server action and route handler.
 * Verifies the session with Supabase (getUser, not getSession) and requires an admin_profiles row.
 */
export async function requireAdmin(): Promise<AdminUser> {
  const supabase = await createSessionClient();
  if (!supabase) redirect("/admin/login?error=not-configured");
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/admin/login");
  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("role")
    .eq("id", auth.user.id)
    .maybeSingle();
  if (!profile) redirect("/admin/login?error=not-authorized");
  return { id: auth.user.id, email: auth.user.email ?? "", role: profile.role };
}
