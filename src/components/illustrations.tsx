function ShipSilhouette({
  x = 0,
  y = 0,
  scale = 1,
  className = "",
}: {
  x?: number;
  y?: number;
  scale?: number;
  className?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className={className}>
      <path
        d="M0 18 L8 18 L12 4 L16 4 L16 18 L24 18 L24 4 L28 4 L28 18 L36 18 L40 30 L-4 30 Z"
        fill="currentColor"
      />
      <line x1="16" y1="4" x2="16" y2="-14" stroke="currentColor" strokeWidth="2" />
      <path d="M17 -14 L30 -6 L17 -2 Z" fill="currentColor" opacity="0.85" />
    </g>
  );
}

export function FarmToPortScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ftp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-sun-100)" />
          <stop offset="100%" stopColor="var(--color-sun-50)" />
        </linearGradient>
        <linearGradient id="ftp-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-ocean-400)" />
          <stop offset="100%" stopColor="var(--color-ocean-700)" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="400" height="290" fill="url(#ftp-sky)" />

      {/* sun with soft glow */}
      <circle cx="300" cy="95" r="70" fill="var(--color-sun-300)" opacity="0.2" />
      <circle cx="300" cy="95" r="48" fill="var(--color-sun-300)" opacity="0.3" />
      <circle cx="300" cy="95" r="30" fill="var(--color-sun-400)" />

      {/* birds */}
      <path
        d="M60 60 q8 -10 16 0 q8 -10 16 0"
        stroke="var(--color-ocean-600)"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M100 85 q6 -8 12 0 q6 -8 12 0"
        stroke="var(--color-ocean-600)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        opacity="0.4"
      />

      {/* distant hill */}
      <path
        d="M0 260 C 70 230, 140 245, 210 235 C 280 226, 340 248, 400 232 L400 300 L0 300 Z"
        fill="var(--color-sun-200)"
      />

      {/* mid hill */}
      <path
        d="M0 290 C 60 265, 150 288, 230 270 C 300 255, 350 278, 400 265 L400 330 L0 330 Z"
        fill="var(--color-sun-300)"
      />

      {/* foreground field */}
      <path
        d="M0 330 C 80 305, 160 328, 240 312 C 300 300, 350 320, 400 308 L400 400 L0 400 Z"
        fill="var(--color-sun-400)"
      />

      {/* wheat row texture on foreground field */}
      {Array.from({ length: 22 }).map((_, i) => {
        const fx = 10 + i * 18;
        const fy = 345 + ((i * 7) % 22);
        return (
          <line
            key={i}
            x1={fx}
            y1={fy}
            x2={fx}
            y2={fy - 16}
            stroke="var(--color-sun-600)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.35"
          />
        );
      })}

      {/* sea */}
      <rect x="0" y="400" width="400" height="100" fill="url(#ftp-sea)" />
      <path
        d="M0 412 Q 40 404 80 412 T 160 412 T 240 412 T 320 412 T 400 412"
        stroke="var(--color-sand-50)"
        strokeWidth="2"
        fill="none"
        opacity="0.25"
      />
      <path
        d="M0 430 Q 40 422 80 430 T 160 430 T 240 430 T 320 430 T 400 430"
        stroke="var(--color-sand-50)"
        strokeWidth="2"
        fill="none"
        opacity="0.18"
      />

      <ShipSilhouette x={250} y={428} scale={1.15} className="text-ocean-900" />
    </svg>
  );
}

export function ShippingRoutes({ className = "" }: { className?: string }) {
  const routes = [
    { angle: -55, label: "South Asia" },
    { angle: -20, label: "Middle East" },
    { angle: 15, label: "North Africa" },
    { angle: 45, label: "Southeast Asia" },
    { angle: 75, label: "Latin America" },
  ];
  const origin = { x: 60, y: 150 };

  return (
    <svg
      viewBox="0 0 260 200"
      className={className}
      aria-hidden="true"
    >
      {routes.map((r, i) => {
        const rad = (r.angle * Math.PI) / 180;
        const endX = origin.x + Math.cos(rad) * 190;
        const endY = origin.y + Math.sin(rad) * 190 * 0.55;
        const midX = origin.x + Math.cos(rad) * 110;
        const midY = origin.y + Math.sin(rad) * 110 * 0.55 - 20;
        return (
          <g key={r.label}>
            <path
              d={`M ${origin.x} ${origin.y} Q ${midX} ${midY} ${endX} ${endY}`}
              fill="none"
              stroke="var(--color-ocean-400)"
              strokeWidth="1.5"
              strokeDasharray="3 5"
              opacity={0.55}
            />
            <circle cx={endX} cy={endY} r="3.5" fill="var(--color-sun-400)" />
          </g>
        );
      })}
      <circle cx={origin.x} cy={origin.y} r="7" fill="var(--color-ocean-700)" />
      <circle cx={origin.x} cy={origin.y} r="12" fill="var(--color-ocean-500)" opacity="0.3" />
    </svg>
  );
}

export function WaveAccent({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden="true">
      <g opacity="0.15">
        <path
          d="M0 150 Q 40 130 80 150 T 160 150 T 240 150 T 320 150"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M0 180 Q 40 160 80 180 T 160 180 T 240 180 T 320 180"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M0 210 Q 40 190 80 210 T 160 210 T 240 210 T 320 210"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
      </g>
      <ShipSilhouette x={190} y={110} scale={1.4} />
    </svg>
  );
}
