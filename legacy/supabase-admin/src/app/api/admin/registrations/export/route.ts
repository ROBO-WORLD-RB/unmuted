import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/admin/db";
import { toCsv } from "@/lib/admin/csv";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { supabase } = await adminDb(); // redirects non-admins to /admin/login
  const id = z.string().uuid().safeParse(req.nextUrl.searchParams.get("edition"));
  if (!id.success) return NextResponse.json({ error: "Invalid edition" }, { status: 400 });

  const [{ data: edition }, { data, error }] = await Promise.all([
    supabase.from("editions").select("year").eq("id", id.data).maybeSingle(),
    supabase.from("registrations").select("full_name,email,phone,guests,notes,created_at").eq("edition_id", id.data).order("created_at"),
  ]);
  if (error || !edition) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const csv = toCsv([
    ["Name", "Email", "Phone", "Guests", "Notes", "Registered (UTC)"],
    ...(data ?? []).map((r) => [r.full_name, r.email, r.phone, r.guests, r.notes, r.created_at]),
  ]);
  return new NextResponse(`﻿${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="unmuted-registrations-${edition.year}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
