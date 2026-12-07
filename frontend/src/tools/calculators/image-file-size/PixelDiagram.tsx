'use client';

/** Educational pixel-grid illustration for the calculator card / article. */
export function PixelDiagram() {
  const cells = Array.from({ length: 8 * 6 }, (_, i) => i);
  return (
    <div
      className="rounded-xl border border-border bg-white p-3"
      role="img"
      aria-label="Illustration of an image magnified into a pixel grid"
    >
      <svg viewBox="0 0 320 140" className="mx-auto h-auto w-full max-w-md">
        <rect
          x="16"
          y="24"
          width="100"
          height="80"
          rx="4"
          fill="#087E8B"
          opacity="0.85"
        />
        <text x="66" y="118" textAnchor="middle" className="fill-accent" fontSize="9">
          Image
        </text>
        <path
          d="M124 64 L148 64"
          stroke="#94a3b8"
          strokeWidth="2"
          markerEnd="url(#arrow)"
        />
        <defs>
          <marker
            id="arrow"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill="#94a3b8" />
          </marker>
        </defs>
        {cells.map((i) => {
          const col = i % 8;
          const row = Math.floor(i / 8);
          const hue = (col * 40 + row * 25) % 360;
          return (
            <rect
              key={i}
              x={160 + col * 16}
              y={28 + row * 16}
              width={15}
              height={15}
              fill={`hsl(${hue} 55% 55%)`}
              stroke="#fff"
              strokeWidth={0.5}
            />
          );
        })}
        <text x="224" y="132" textAnchor="middle" className="fill-slate-500" fontSize="9">
          Magnified pixels
        </text>
      </svg>
    </div>
  );
}

export function BitDepthCompareDiagram() {
  return (
    <div
      className="mt-4 overflow-hidden rounded-xl border border-border bg-white p-4"
      role="img"
      aria-label="Comparison of 24-bit, 8-bit, and 1-bit color depth representations"
    >
      <svg viewBox="0 0 320 130" className="mx-auto h-auto w-full max-w-md">
        <text x="55" y="18" textAnchor="middle" className="fill-accent" fontSize="10" fontWeight="600">
          24-bit
        </text>
        <rect x="20" y="28" width="70" height="70" fill="url(#g24)" />
        <text x="160" y="18" textAnchor="middle" className="fill-accent" fontSize="10" fontWeight="600">
          8-bit
        </text>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect
            key={i}
            x={125}
            y={28 + i * 8.75}
            width="70"
            height="8.75"
            fill={`hsl(0 0% ${90 - i * 10}%)`}
          />
        ))}
        <text x="265" y="18" textAnchor="middle" className="fill-accent" fontSize="10" fontWeight="600">
          1-bit
        </text>
        <rect x="230" y="28" width="70" height="35" fill="#0f172a" />
        <rect x="230" y="63" width="70" height="35" fill="#f8fafc" stroke="#cbd5e1" />
        <defs>
          <linearGradient id="g24" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <text x="160" y="120" textAnchor="middle" className="fill-slate-500" fontSize="9">
          More bits per pixel → more color information (and size)
        </text>
      </svg>
    </div>
  );
}
