import "server-only";
import { requireAdmin } from "@/lib/auth/admin";
import { createSessionClient } from "@/lib/supabase/server";

/** Single entry point for admin pages/actions: authorizes first, then returns the user-bound (RLS-enforced) client. */
export async function adminDb() {
  const user = await requireAdmin();
  const supabase = await createSessionClient();
  if (!supabase) throw new Error("Supabase is not configured.");
  return { user, supabase };
}
