import Link from "next/link";
import { Equalizer } from "@/components/graphics";

export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="The Unmuted Experience, home" className={`group inline-flex items-center gap-3 ${className}`}>
      <Equalizer bars={5} className="h-6 w-8 text-electric-glow" />
      <span className="font-display text-2xl uppercase leading-none tracking-wide">
        Unmuted<span className="text-electric-glow">.</span>
      </span>
    </Link>
  );
}
