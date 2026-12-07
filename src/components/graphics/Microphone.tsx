import "./graphics.css";

interface MicrophoneProps {
  className?: string;
  /** Adds the blue/violet stage glow behind the mic. */
  glow?: boolean;
}

/** Professional condenser studio microphone, lit from left (electric blue) and right (violet). */
export default function Microphone({ className = "", glow = true }: MicrophoneProps) {
  const mesh = Array.from({ length: 11 });
  return (
    <svg className={className} viewBox="0 0 320 640" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="mic-metal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2f6bff" stopOpacity=".85" />
          <stop offset=".18" stopColor="#1b1e2e" />
          <stop offset=".55" stopColor="#0a0c18" />
          <stop offset=".85" stopColor="#1b1e2e" />
          <stop offset="1" stopColor="#7a3cff" stopOpacity=".85" />
        </linearGradient>
        <linearGradient id="mic-head" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5b8cff" stopOpacity=".7" />
          <stop offset=".25" stopColor="#12141f" />
          <stop offset=".7" stopColor="#080b1c" />
          <stop offset="1" stopColor="#a98bff" stopOpacity=".7" />
        </linearGradient>
        <radialGradient id="mic-glow" cx="50%" cy="38%" r="55%">
          <stop offset="0" stopColor="#2f6bff" stopOpacity=".45" />
          <stop offset=".55" stopColor="#7a3cff" stopOpacity=".18" />
          <stop offset="1" stopColor="#04050a" stopOpacity="0" />
        </radialGradient>
        <clipPath id="mic-capsule-clip">
          <rect x="92" y="92" width="136" height="230" rx="68" />
        </clipPath>
      </defs>
      {glow ? <ellipse cx="160" cy="250" rx="170" ry="260" fill="url(#mic-glow)" /> : null}

      {/* shock mount arcs */}
      <path d="M70 140 C 56 220 60 300 86 350" stroke="url(#mic-metal)" strokeWidth="5" strokeLinecap="round" />
      <path d="M250 140 C 264 220 260 300 234 350" stroke="url(#mic-metal)" strokeWidth="5" strokeLinecap="round" />
      <path d="M92 150 C 80 220 84 290 104 336" stroke="rgb(242 244 255 / .18)" strokeWidth="2" strokeLinecap="round" />
      <path d="M228 150 C 240 220 236 290 216 336" stroke="rgb(242 244 255 / .18)" strokeWidth="2" strokeLinecap="round" />

      {/* capsule */}
      <rect x="92" y="92" width="136" height="230" rx="68" fill="url(#mic-head)" stroke="rgb(242 244 255 / .35)" strokeWidth="1.5" />
      <g clipPath="url(#mic-capsule-clip)" stroke="rgb(242 244 255 / .16)" strokeWidth="1">
        {mesh.map((_, i) => (
          <line key={`v${i}`} x1={100 + i * 12.5} y1="92" x2={100 + i * 12.5} y2="322" />
        ))}
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={`h${i}`} x1="92" y1={100 + i * 14.5} x2="228" y2={100 + i * 14.5} />
        ))}
      </g>
      <ellipse cx="126" cy="150" rx="12" ry="46" fill="#f2f4ff" fillOpacity=".08" />

      {/* collar + body */}
      <rect x="104" y="318" width="112" height="22" rx="8" fill="url(#mic-metal)" stroke="rgb(242 244 255 / .3)" />
      <path d="M118 340 H202 L194 440 Q160 452 126 440 Z" fill="url(#mic-metal)" stroke="rgb(242 244 255 / .22)" />
      <rect x="128" y="372" width="64" height="3" rx="1.5" fill="#5b8cff" fillOpacity=".8" />

      {/* stem + base */}
      <rect x="152" y="446" width="16" height="130" rx="6" fill="url(#mic-metal)" />
      <ellipse cx="160" cy="600" rx="96" ry="16" fill="#080b1c" stroke="rgb(242 244 255 / .25)" />
      <ellipse cx="160" cy="596" rx="70" ry="9" fill="url(#mic-metal)" fillOpacity=".7" />
    </svg>
  );
}
