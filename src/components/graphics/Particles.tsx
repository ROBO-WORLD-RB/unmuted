import "./graphics.css";

interface ParticlesProps {
  count?: number;
  className?: string;
}

/** CSS light particles drifting upward. Deterministic layout (no Math.random) so SSR and client match. */
export default function Particles({ count = 26, className = "" }: ParticlesProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => {
        const size = 2 + ((i * 7) % 4);
        return (
          <span
            key={i}
            className="gfx-particle absolute bottom-[-4%] rounded-full bg-soft"
            style={
              {
                left: `${(i * 37) % 100}%`,
                width: size,
                height: size,
                boxShadow: "0 0 10px 2px rgb(91 140 255 / .7)",
                "--p-d": `${11 + ((i * 5) % 13)}s`,
                "--p-delay": `${-((i * 3) % 17)}s`,
                "--p-x": `${((i * 19) % 80) - 40}px`,
                "--p-o": `${0.35 + ((i * 11) % 5) / 10}`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
