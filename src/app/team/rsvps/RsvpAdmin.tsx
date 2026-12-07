"use client";

import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from "firebase/auth";
import { collection, getDocs, getFirestore, orderBy, query } from "firebase/firestore";
import { useEffect, useState } from "react";
import { getFirebaseApp } from "@/lib/firebase/app";

interface Row { name: string; phone: string; expectations: string; at: Date | null }

const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) && !/^\+\d+$/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;

export default function RsvpAdmin() {
  const app = getFirebaseApp();
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!app) return;
    return onAuthStateChanged(getAuth(app), setUser);
  }, [app]);

  useEffect(() => {
    if (!app || !user) return;
    getDocs(query(collection(getFirestore(app), "rsvps"), orderBy("createdAt", "desc")))
      .then((snap) => {
        const seen = new Set<string>();
        const list: Row[] = [];
        snap.forEach((d) => {
          const v = d.data();
          if (seen.has(v.phone)) return;
          seen.add(v.phone);
          list.push({ name: v.fullName, phone: v.phone, expectations: v.expectations ?? "", at: v.createdAt?.toDate?.() ?? null });
        });
        setRows(list);
      })
      .catch(() => setError("Could not load RSVPs. This account may not be listed as an admin."));
  }, [app, user]);

  if (!app) return <p className="p-8">Firebase is not configured.</p>;
  if (user === undefined) return <p className="p-8">Loading…</p>;

  if (!user) {
    return (
      <form
        className="mx-auto mt-32 flex max-w-sm flex-col gap-4 p-6"
        onSubmit={async (e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          setError("");
          try {
            await signInWithEmailAndPassword(getAuth(app), String(f.get("email")), String(f.get("password")));
          } catch {
            setError("Sign-in failed.");
          }
        }}
      >
        <h1 className="font-display text-4xl uppercase">Team sign-in</h1>
        <input name="email" type="email" required autoComplete="email" placeholder="Email" className="min-h-12 rounded-xl border border-white/15 bg-white/5 px-4" />
        <input name="password" type="password" required autoComplete="current-password" placeholder="Password" className="min-h-12 rounded-xl border border-white/15 bg-white/5 px-4" />
        <button className="min-h-12 rounded-full bg-electric font-semibold uppercase">Sign in</button>
        {error ? <p role="alert" className="text-sm text-red-300">{error}</p> : null}
      </form>
    );
  }

  const exportCsv = () => {
    const csv = ["Name,Phone,Expectations,RSVP", ...(rows ?? []).map((r) => [cell(r.name), cell(r.phone), cell(r.expectations), cell(r.at?.toISOString() ?? "")].join(","))].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([`﻿${csv}`], { type: "text/csv" }));
    a.download = "unmuted-rsvps.csv";
    a.click();
  };

  return (
    <div className="mx-auto max-w-3xl p-6 pt-28">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-4xl uppercase">RSVPs{rows ? ` (${rows.length})` : ""}</h1>
        <div className="flex gap-2">
          <button onClick={exportCsv} disabled={!rows?.length} className="rounded-full bg-electric px-5 py-2 text-sm font-semibold disabled:opacity-50">Export CSV</button>
          <button onClick={() => signOut(getAuth(app))} className="rounded-full border border-white/20 px-5 py-2 text-sm">Sign out</button>
        </div>
      </div>
      {error ? <p role="alert" className="mt-6 text-red-300">{error}</p> : null}
      {rows ? (
        <table className="mt-6 w-full text-left text-sm">
          <thead className="text-xs uppercase text-mute"><tr><th className="py-2">Name</th><th>Phone</th><th>Expectations</th><th>Date</th></tr></thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((r) => (
              <tr key={r.phone}><td className="py-2">{r.name}</td><td><a href={`tel:${r.phone}`} className="hover:underline">{r.phone}</a></td><td className="max-w-xs whitespace-pre-wrap break-words py-2">{r.expectations}</td><td>{r.at?.toLocaleString("en-GB", { timeZone: "Africa/Accra", dateStyle: "medium", timeStyle: "short" })}</td></tr>
            ))}
            {rows.length === 0 ? <tr><td className="py-4" colSpan={4}>No RSVPs yet.</td></tr> : null}
          </tbody>
        </table>
      ) : null}
    </div>
  );
}
