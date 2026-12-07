import "./graphics.css";

export default function SoundRings({ className = "", rings = 4 }: { className?: string; rings?: number }) {
  return (
    <div className={`pointer-events-none relative aspect-square ${className}`} aria-hidden="true">
      {Array.from({ length: rings }).map((_, i) => (
        <span
          key={i}
          className="gfx-ring absolute inset-0 rounded-full border border-electric-glow/40"
          style={{ "--ring-delay": `${-i * (4.2 / rings)}s` } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
