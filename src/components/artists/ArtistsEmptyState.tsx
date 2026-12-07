import { Microphone, StageBeams, WaveDivider } from "@/components/graphics";

export default function ArtistsEmptyState({ className = "" }: { className?: string }) {
  return (
    <div className={`relative isolate overflow-hidden rounded-3xl border border-line bg-midnight px-6 py-20 text-center sm:py-28 ${className}`}>
      <StageBeams count={3} className="h-full opacity-70" />
      <Microphone className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[130%] -translate-x-1/2 -translate-y-1/2 opacity-30" glow={false} />
      <p className="eyebrow mb-5">Line-up in progress</p>
      <h3 className="display-md mx-auto max-w-3xl">The voices behind the experience</h3>
      <p className="lede mx-auto mt-5 max-w-xl">Featured ministers and artists will be announced soon.</p>
      <WaveDivider className="mx-auto mt-10 h-10 w-full max-w-md" tone="violet" />
    </div>
  );
}
