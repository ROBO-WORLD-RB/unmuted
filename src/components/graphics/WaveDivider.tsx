import "./graphics.css";

interface WaveDividerProps {
  className?: string;
  /** Seconds for one full shift; lower is faster. */
  speed?: number;
  tone?: "blue" | "violet" | "soft";
}

const STROKE = { blue: "#5b8cff", violet: "#a98bff", soft: "#f2f4ff" } as const;

/** Oscillating waveform separator. Two periods of a seamless path, translated by -50%. */
export default function WaveDivider({ className = "h-16 w-full", speed = 14, tone = "blue" }: WaveDividerProps) {
  const d = [0, 1, 2, 3]
    .map((i) => {
      const o = i * 480;
      return `${i === 0 ? `M${o} 30` : ""} C ${o + 40} 0, ${o + 80} 60, ${o + 120} 30 S ${o + 200} 0, ${o + 240} 30 S ${o + 320} 60, ${o + 360} 30 S ${o + 440} 0, ${o + 480} 30`;
    })
    .join(" ");
  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden="true">
      <svg className="gfx-wave-track absolute left-0 top-0 h-full w-[200%]" viewBox="0 0 1920 60" preserveAspectRatio="none" style={{ "--wave-d": `${speed}s` } as React.CSSProperties}>
        <path d={d} fill="none" stroke={STROKE[tone]} strokeWidth="1.5" strokeOpacity="0.8" vectorEffect="non-scaling-stroke" />
        <path d={d} fill="none" stroke={STROKE[tone]} strokeWidth="1" strokeOpacity="0.3" vectorEffect="non-scaling-stroke" transform="translate(0 6)" />
      </svg>
    </div>
  );
}
