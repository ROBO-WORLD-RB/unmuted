import AdminNav from "@/components/admin/AdminNav";
import { btnGhostCls } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth/admin";
import { signOut } from "../login/actions";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();
  return (
    <div className="mx-auto grid max-w-[90rem] gap-6 p-4 lg:grid-cols-[14rem_1fr] lg:p-6">
      <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
        <div>
          <p className="eyebrow">Unmuted</p>
          <p className="font-heading text-lg font-semibold">Admin</p>
        </div>
        <AdminNav />
        <div className="space-y-2 border-t border-white/10 pt-4 text-xs text-mute">
          <p className="truncate" title={user.email}>{user.email}</p>
          <p>Role: {user.role}</p>
          <form action={signOut}>
            <button type="submit" className={btnGhostCls}>Sign out</button>
          </form>
        </div>
      </aside>
      <div className="min-w-0 space-y-8">{children}</div>
    </div>
  );
}
