/**
 * Original schematic world map — illustrative tipping bands only.
 * Not a precise country classification; see disclaimer.
 */

const LEGEND: readonly { color: string; label: string }[] = [
  { color: '#7f1d1d', label: '1 — No tips; may be considered insulting' },
  { color: '#b91c1c', label: '2 — No tips; may cause surprise or confusion' },
  { color: '#ea580c', label: '3 — No tips; may be received neutrally' },
  { color: '#f59e0b', label: '4 — Rounding up common but not expected' },
  { color: '#eab308', label: '5 — Rounding up expected' },
  { color: '#84cc16', label: '6 — 5–10%, not expected' },
  { color: '#22c55e', label: '7 — 5–10%, expected' },
  { color: '#14b8a6', label: '8 — ~10%, not expected' },
  { color: '#0ea5e9', label: '9 — 10–15%, not expected' },
  { color: '#3b82f6', label: '10 — 10–15%, expected' },
  { color: '#6366f1', label: '11 — 15–20%, expected' },
];

/** Broad illustrative regions (not country-accurate). */
const REGIONS: readonly {
  d: string;
  fill: string;
  title: string;
}[] = [
  {
    d: 'M28 48 h55 v38 H28 Z',
    fill: '#6366f1',
    title: 'North America (illustrative 15–20% expected)',
  },
  {
    d: 'M48 88 h28 v42 H48 Z',
    fill: '#0ea5e9',
    title: 'Latin America (illustrative)',
  },
  {
    d: 'M95 42 h48 v36 H95 Z',
    fill: '#22c55e',
    title: 'Europe (illustrative mixed customs)',
  },
  {
    d: 'M108 78 h36 v40 H108 Z',
    fill: '#eab308',
    title: 'Africa (illustrative)',
  },
  {
    d: 'M148 40 h52 v50 H148 Z',
    fill: '#f59e0b',
    title: 'Asia (illustrative mixed customs)',
  },
  {
    d: 'M175 95 h40 v28 H175 Z',
    fill: '#14b8a6',
    title: 'Oceania (illustrative)',
  },
];

export function WorldTippingMap({ className = '' }: { className?: string }) {
  return (
    <figure className={className}>
      <svg
        viewBox="0 0 240 150"
        className="mx-auto h-auto w-full max-w-xl rounded-xl border border-border bg-slate-50"
        role="img"
        aria-label="Schematic world map of broad tipping customs"
      >
        <rect x="0" y="0" width="240" height="150" fill="#f8fafc" />
        {REGIONS.map((r) => (
          <path
            key={r.title}
            d={r.d}
            fill={r.fill}
            fillOpacity={0.75}
            stroke="#163C43"
            strokeWidth="0.6"
          >
            <title>{r.title}</title>
          </path>
        ))}
        <text x="12" y="18" fill="#163C43" fontSize="9" fontWeight="600">
          General tipping customs (schematic guide)
        </text>
      </svg>
      <figcaption className="mt-3 space-y-1.5 text-xs text-muted-foreground">
        <p>
          Color legend (Calculator.net-style categories). Regions are schematic
          only—not a verified country-by-country classification.
        </p>
        <ul className="grid gap-1 sm:grid-cols-2">
          {LEGEND.map((item) => (
            <li key={item.label} className="flex items-start gap-2">
              <span
                className="mt-0.5 inline-block h-3 w-3 shrink-0 rounded-sm border border-border"
                style={{ backgroundColor: item.color }}
                aria-hidden
              />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
        <p className="italic">
          Disclaimer: Tipping practices vary by city, establishment, and service
          type. Confirm local customs before tipping.
        </p>
      </figcaption>
    </figure>
  );
}
