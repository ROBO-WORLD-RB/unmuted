import ActionForm from "@/components/admin/ActionForm";
import { TextField } from "@/components/admin/fields";
import { isSupabaseConfigured } from "@/lib/supabase/public";
import { signIn } from "./actions";

export const metadata = { title: "Sign in" };

const ERRORS: Record<string, string> = {
  "not-configured": "Supabase is not configured for this deployment.",
  "not-authorized": "That account is signed in but is not an administrator.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const configured = isSupabaseConfigured();
  return (
    <main className="grid min-h-dvh place-items-center px-4">
      <div className="w-full max-w-sm space-y-6 rounded-2xl border border-white/10 bg-midnight p-8">
        <div>
          <p className="eyebrow">The Unmuted Experience</p>
          <h1 className="mt-2 font-heading text-2xl font-semibold">Admin sign in</h1>
        </div>
        {!configured ? (
          <p role="alert" className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-3 text-sm text-amber-200">
            Supabase is not configured. Set the environment variables and run the migrations described in docs/SETUP.md, then reload.
          </p>
        ) : null}
        {error && ERRORS[error] ? (
          <p role="alert" className="rounded-lg border border-red-400/40 bg-red-400/10 p-3 text-sm text-red-200">
            {ERRORS[error]}
          </p>
        ) : null}
        {configured ? (
          <ActionForm action={signIn} submitLabel="Sign in">
            <TextField label="Email" name="email" type="email" required />
            <TextField label="Password" name="password" type="password" required />
          </ActionForm>
        ) : null}
      </div>
    </main>
  );
}
