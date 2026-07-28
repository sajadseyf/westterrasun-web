export function SunMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="30" r="10" fill="currentColor" />
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * Math.PI) / 4;
        const x1 = 24 + Math.cos(angle) * 15;
        const y1 = 30 + Math.sin(angle) * 15;
        const x2 = 24 + Math.cos(angle) * 21;
        const y2 = 30 + Math.sin(angle) * 21;
        if (y1 > 30 + 2 && angle > 0.3 && angle < Math.PI - 0.3) return null;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

export function WaveDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,64 C240,10 480,110 720,64 C960,18 1200,100 1440,56 L1440,120 L0,120 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WheatStalk({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 100" className={className} aria-hidden="true">
      <line
        x1="20"
        y1="100"
        x2="20"
        y2="20"
        stroke="currentColor"
        strokeWidth="2"
      />
      {Array.from({ length: 7 }).map((_, i) => {
        const y = 22 + i * 10;
        return (
          <g key={i}>
            <ellipse
              cx={20 - 7}
              cy={y}
              rx="6"
              ry="3.2"
              fill="currentColor"
              transform={`rotate(-25 ${20 - 7} ${y})`}
            />
            <ellipse
              cx={20 + 7}
              cy={y + 5}
              rx="6"
              ry="3.2"
              fill="currentColor"
              transform={`rotate(25 ${20 + 7} ${y + 5})`}
            />
          </g>
        );
      })}
      <ellipse cx="20" cy="14" rx="5" ry="8" fill="currentColor" />
    </svg>
  );
}

export function LentilPod({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="14" cy="16" r="10" fill="currentColor" opacity="0.85" />
      <circle cx="25" cy="24" r="8.5" fill="currentColor" opacity="0.6" />
      <circle cx="15" cy="30" r="6" fill="currentColor" opacity="0.4" />
    </svg>
  );
}

export function MapPin({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}
