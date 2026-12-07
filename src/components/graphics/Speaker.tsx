import "./graphics.css";

export default function Speaker({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 220" fill="none" aria-hidden="true" focusable="false">
      <rect x="6" y="6" width="148" height="208" rx="14" fill="#0a0c18" stroke="rgb(242 244 255 / .22)" strokeWidth="1.5" />
      <circle cx="80" cy="62" r="24" stroke="rgb(242 244 255 / .3)" />
      <circle cx="80" cy="62" r="11" fill="#12141f" stroke="#5b8cff" strokeOpacity=".7" />
      <circle cx="80" cy="144" r="52" stroke="rgb(242 244 255 / .3)" />
      <circle cx="80" cy="144" r="38" stroke="rgb(242 244 255 / .14)" />
      <circle cx="80" cy="144" r="20" fill="#12141f" stroke="#a98bff" strokeOpacity=".7" />
      <circle cx="80" cy="144" r="5" fill="#2f6bff" />
    </svg>
  );
}
