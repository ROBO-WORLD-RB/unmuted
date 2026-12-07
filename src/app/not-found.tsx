import Link from "next/link";
import { BRAND } from "@/lib/defaults";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-void px-6 text-center">
      <div>
        <p className="eyebrow mb-4">Error 404</p>
        <h1 className="display-lg">Silence<br />on this page</h1>
        <p className="lede mx-auto mt-6 max-w-md">That page does not exist, but {BRAND.declaration.toLowerCase()}</p>
        <Link href="/" className="mt-10 inline-block rounded-full bg-electric px-7 py-3.5 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-white">
          Back home
        </Link>
      </div>
    </main>
  );
}
