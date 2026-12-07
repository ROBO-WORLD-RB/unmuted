import "./graphics.css";

interface StageBeamsProps {
  className?: string;
  /** Number of beams, spread across the width. */
  count?: number;
}

/** Volumetric spotlight beams hanging from the top edge of the parent. Opacity/transform only. */
export default function StageBeams({ className = "", count = 3 }: StageBeamsProps) {
  const colors = ["rgb(47 107 255 / .55)", "rgb(122 60 255 / .5)", "rgb(91 140 255 / .4)", "rgb(169 139 255 / .4)"];
  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 overflow-hidden ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => {
        const left = ((i + 0.5) / count) * 100;
        const dir = i % 2 === 0 ? 1 : -1;
        return (
          <div
            key={i}
            className="gfx-beam absolute top-[-4%] h-[120%] w-[34%] min-w-48 -translate-x-1/2 blur-[2px]"
            style={
              {
                left: `${left}%`,
                "--beam-from": `${-9 * dir}deg`,
                "--beam-to": `${9 * dir}deg`,
                "--beam-d": `${8 + i * 2.3}s`,
                background: `linear-gradient(180deg, ${colors[i % colors.length]}, transparent 78%)`,
                clipPath: "polygon(46% 0, 54% 0, 100% 100%, 0 100%)",
                opacity: 0.55,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
