/**
 * Original schematic SVG maps (not scraped). Educational diagrams only.
 */

const fig =
  'mt-4 overflow-hidden rounded-xl border border-border bg-white p-3 sm:p-4';
const caption = 'mt-2 text-center text-xs text-muted-foreground';

export function WorldTimeZoneMap() {
  const bands = [
    { x: 20, label: '−12', fill: '#dbeafe' },
    { x: 60, label: '−10', fill: '#bfdbfe' },
    { x: 100, label: '−8', fill: '#93c5fd' },
    { x: 140, label: '−6', fill: '#60a5fa' },
    { x: 180, label: '−4', fill: '#3b82f6' },
    { x: 220, label: '−2', fill: '#2563eb' },
    { x: 260, label: '0', fill: '#1d4ed8' },
    { x: 300, label: '+2', fill: '#2563eb' },
    { x: 340, label: '+4', fill: '#3b82f6' },
    { x: 380, label: '+6', fill: '#60a5fa' },
    { x: 420, label: '+8', fill: '#93c5fd' },
    { x: 460, label: '+10', fill: '#bfdbfe' },
    { x: 500, label: '+12', fill: '#dbeafe' },
  ];

  return (
    <figure className={fig}>
      <svg
        viewBox="0 0 560 220"
        className="mx-auto h-auto w-full max-w-3xl"
        role="img"
        aria-label="Schematic world time-zone map with UTC offset bands"
      >
        <rect width="560" height="220" fill="#f8fafc" rx="8" />
        <text x="280" y="22" textAnchor="middle" fontSize="12" fill="#0f172a" fontWeight="600">
          World UTC offset bands (schematic)
        </text>
        {bands.map((b) => (
          <g key={b.label}>
            <rect x={b.x} y={40} width="36" height="140" fill={b.fill} stroke="#64748b" strokeWidth="0.5" />
            <text x={b.x + 18} y="200" textAnchor="middle" fontSize="9" fill="#334155">
              {b.label}
            </text>
          </g>
        ))}
        {/* Simplified continents outlines */}
        <ellipse cx="130" cy="95" rx="48" ry="32" fill="#94a3b8" opacity="0.45" />
        <ellipse cx="200" cy="120" rx="28" ry="40" fill="#94a3b8" opacity="0.45" />
        <ellipse cx="310" cy="90" rx="40" ry="28" fill="#94a3b8" opacity="0.45" />
        <ellipse cx="380" cy="100" rx="55" ry="36" fill="#94a3b8" opacity="0.45" />
        <ellipse cx="450" cy="130" rx="30" ry="22" fill="#94a3b8" opacity="0.45" />
        <line x1="278" y1="40" x2="278" y2="180" stroke="#0f172a" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="282" y="55" fontSize="9" fill="#0f172a">
          UTC
        </text>
        <line x1="20" y1="110" x2="536" y2="110" stroke="#94a3b8" strokeWidth="0.75" strokeDasharray="3 3" />
        <text x="28" y="108" fontSize="8" fill="#64748b">
          Equator
        </text>
      </svg>
      <figcaption className={caption}>
        Schematic UTC bands. Political borders often bend away from pure 15°
        longitude strips; the International Date Line near ±12 shifts calendar
        days.
      </figcaption>
    </figure>
  );
}

export function USTimeZoneMap() {
  const zones = [
    { x: 40, w: 70, fill: '#c7d2fe', label: 'AK', sub: 'UTC−9/−8' },
    { x: 120, w: 70, fill: '#a5b4fc', label: 'PT', sub: 'UTC−8/−7' },
    { x: 200, w: 70, fill: '#818cf8', label: 'MT', sub: 'UTC−7/−6' },
    { x: 280, w: 80, fill: '#6366f1', label: 'CT', sub: 'UTC−6/−5' },
    { x: 370, w: 90, fill: '#4f46e5', label: 'ET', sub: 'UTC−5/−4' },
  ];

  return (
    <figure className={fig}>
      <svg
        viewBox="0 0 520 200"
        className="mx-auto h-auto w-full max-w-2xl"
        role="img"
        aria-label="Schematic U.S. time-zone map"
      >
        <rect width="520" height="200" fill="#f8fafc" rx="8" />
        <text x="260" y="22" textAnchor="middle" fontSize="12" fill="#0f172a" fontWeight="600">
          Contiguous U.S. &amp; Alaska bands (schematic)
        </text>
        {zones.map((z) => (
          <g key={z.label}>
            <rect
              x={z.x}
              y={48}
              width={z.w}
              height={100}
              fill={z.fill}
              stroke="#312e81"
              strokeWidth="0.75"
              rx="4"
            />
            <text
              x={z.x + z.w / 2}
              y="95"
              textAnchor="middle"
              fontSize="14"
              fill="#fff"
              fontWeight="700"
            >
              {z.label}
            </text>
            <text
              x={z.x + z.w / 2}
              y="115"
              textAnchor="middle"
              fontSize="9"
              fill="#e0e7ff"
            >
              {z.sub}
            </text>
          </g>
        ))}
        <rect x="30" y="160" width="50" height="24" fill="#93c5fd" rx="3" stroke="#1e3a8a" />
        <text x="55" y="176" textAnchor="middle" fontSize="9" fill="#1e3a8a">
          HI −10
        </text>
        <text x="120" y="176" fontSize="9" fill="#475569">
          AZ mostly no DST · HI no DST · AK observes DST
        </text>
      </svg>
      <figcaption className={caption}>
        Eastern, Central, Mountain, Pacific, Alaska, and Hawaii bands with
        standard/daylight offsets. Arizona (most counties) and Hawaii do not
        observe DST.
      </figcaption>
    </figure>
  );
}

export function DaylightSavingMap() {
  return (
    <figure className={fig}>
      <svg
        viewBox="0 0 520 210"
        className="mx-auto h-auto w-full max-w-2xl"
        role="img"
        aria-label="Schematic daylight-saving observance map"
      >
        <rect width="520" height="210" fill="#f8fafc" rx="8" />
        <text x="260" y="22" textAnchor="middle" fontSize="12" fill="#0f172a" fontWeight="600">
          Daylight-saving observance (schematic)
        </text>
        {/* Northern summer DST */}
        <ellipse cx="160" cy="85" rx="90" ry="40" fill="#86efac" opacity="0.85" stroke="#166534" />
        <text x="160" y="88" textAnchor="middle" fontSize="10" fill="#14532d" fontWeight="600">
          Northern summer DST
        </text>
        {/* No DST belt */}
        <ellipse cx="300" cy="110" rx="70" ry="28" fill="#cbd5e1" opacity="0.9" stroke="#475569" />
        <text x="300" y="114" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="600">
          Often no DST
        </text>
        {/* Southern summer DST */}
        <ellipse cx="380" cy="155" rx="70" ry="28" fill="#67e8f9" opacity="0.85" stroke="#155e75" />
        <text x="380" y="159" textAnchor="middle" fontSize="10" fill="#164e63" fontWeight="600">
          Southern summer DST
        </text>
        <g fontSize="9" fill="#334155">
          <rect x="24" y="178" width="12" height="12" fill="#86efac" stroke="#166534" />
          <text x="42" y="188">
            N. Hemisphere summer
          </text>
          <rect x="180" y="178" width="12" height="12" fill="#67e8f9" stroke="#155e75" />
          <text x="198" y="188">
            S. Hemisphere summer
          </text>
          <rect x="340" y="178" width="12" height="12" fill="#cbd5e1" stroke="#475569" />
          <text x="358" y="188">
            No / special rules
          </text>
        </g>
      </svg>
      <figcaption className={caption}>
        Many regions never change clocks; others use different start/end dates.
        This calculator applies IANA rules for the selected date—not a single
        global DST calendar.
      </figcaption>
    </figure>
  );
}
