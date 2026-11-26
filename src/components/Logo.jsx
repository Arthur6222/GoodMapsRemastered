// Logo SVG GoodMaps
export default function Logo({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="GoodMaps logo"
      role="img"
    >
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="url(#grad)" />
      {/* Pin */}
      <circle cx="20" cy="17" r="5" fill="white" fillOpacity="0.95" />
      <path d="M20 22 L20 32" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      {/* Ondes */}
      <circle cx="20" cy="17" r="8" stroke="white" strokeWidth="1.5" strokeOpacity="0.4" />
      <circle cx="20" cy="17" r="11" stroke="white" strokeWidth="1" strokeOpacity="0.2" />
    </svg>
  )
}
