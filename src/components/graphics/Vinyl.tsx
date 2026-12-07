import "./graphics.css";

export default function Vinyl({ className = "", spin = true }: { className?: string; spin?: boolean }) {
  return (
    <svg className={`${spin ? "gfx-vinyl" : ""} ${className}`} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="vinyl-sheen" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#1b1e2e" />
          <stop offset="1" stopColor="#04050a" />
        </radialGradient>
        <linearGradient id="vinyl-label" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f6bff" />
          <stop offset="1" stopColor="#7a3cff" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="98" fill="url(#vinyl-sheen)" stroke="rgb(242 244 255 / .18)" />
      {[88, 80, 72, 64, 56, 48].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="rgb(242 244 255 / .07)" strokeWidth="1" />
      ))}
      <path d="M100 100 L170 40 A98 98 0 0 1 195 100 Z" fill="rgb(91 140 255 / .08)" />
      <circle cx="100" cy="100" r="32" fill="url(#vinyl-label)" />
      <circle cx="100" cy="100" r="3.5" fill="#04050a" />
    </svg>
  );
}
