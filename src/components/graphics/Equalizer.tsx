import "./graphics.css";

interface EqualizerProps {
  bars?: number;
  className?: string;
}

/** Decorative equalizer; pure CSS, one compositor-friendly transform per bar. */
export default function Equalizer({ bars = 14, className = "h-8 w-24 text-electric-glow" }: EqualizerProps) {
  return (
    <svg className={className} viewBox={`0 0 ${bars * 8} 40`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {Array.from({ length: bars }).map((_, i) => (
        <rect
          key={i}
          className="gfx-eq-bar"
          x={i * 8 + 1}
          y="0"
          width="5"
          height="40"
          rx="2.5"
          fill="currentColor"
          style={{ "--eq-d": `${0.8 + ((i * 37) % 70) / 100}s`, "--eq-delay": `${-((i * 53) % 90) / 100}s` } as React.CSSProperties}
        />
      ))}
    </svg>
  );
}
