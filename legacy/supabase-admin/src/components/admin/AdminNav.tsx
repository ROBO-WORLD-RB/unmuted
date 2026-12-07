"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, FileText, Image as ImageIcon, Inbox, LayoutDashboard, Mail, Megaphone, MicVocal, Ticket } from "lucide-react";

const ITEMS = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard, exact: true },
  { href: "/admin/editions", label: "Editions", Icon: CalendarDays },
  { href: "/admin/artists", label: "Artists", Icon: MicVocal },
  { href: "/admin/media", label: "Media", Icon: ImageIcon },
  { href: "/admin/content", label: "Content", Icon: FileText },
  { href: "/admin/announcements", label: "Announcements", Icon: Megaphone },
  { href: "/admin/applications", label: "Applications", Icon: Inbox },
  { href: "/admin/messages", label: "Messages", Icon: Mail },
  { href: "/admin/registrations", label: "Registrations", Icon: Ticket },
] as const;

export default function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto lg:flex-col">
      {ITEMS.map(({ href, label, Icon, ...rest }) => {
        const active = "exact" in rest ? path === href : path.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${active ? "bg-electric/20 text-white" : "text-mute hover:bg-white/5 hover:text-soft"}`}
          >
            <Icon className="size-4" aria-hidden /> {label}
          </Link>
        );
      })}
    </nav>
  );
}
