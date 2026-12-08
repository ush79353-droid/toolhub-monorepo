/** Proportional GSM bar chart (original SVG). */

const BARS: readonly { label: string; gsm: number }[] = [
  { label: 'Newsprint', gsm: 45 },
  { label: 'Lightweight', gsm: 60 },
  { label: 'Standard', gsm: 80 },
  { label: 'Premium', gsm: 100 },
  { label: 'Text', gsm: 150 },
  { label: 'Heavy', gsm: 200 },
  { label: 'Cover', gsm: 250 },
  { label: 'Cardstock', gsm: 300 },
  { label: 'Heavy card', gsm: 350 },
];

const MAX = 350;

export function PaperWeightChart({ className = '' }: { className?: string }) {
  const barH = 18;
  const gap = 8;
  const top = 28;
  const height = top + BARS.length * (barH + gap) + 16;
  const maxW = 280;

  return (
    <figure className={className}>
      <svg
        viewBox={`0 0 360 ${height}`}
        className="h-auto w-full max-w-lg rounded-xl border border-border bg-white"
        role="img"
        aria-label="Paper grammage comparison chart"
      >
        <text x="12" y="18" fill="#163C43" fontSize="11" fontWeight="600">
          Paper weight chart (GSM reference presets)
        </text>
        {BARS.map((b, i) => {
          const y = top + i * (barH + gap);
          const w = (b.gsm / MAX) * maxW;
          return (
            <g key={b.label}>
              <text x="12" y={y + 13} fill="#6B8A90" fontSize="9">
                {b.label}
              </text>
              <rect
                x="88"
                y={y}
                width={w}
                height={barH}
                rx="3"
                fill="#0ea5e9"
                fillOpacity={0.35 + (b.gsm / MAX) * 0.55}
                stroke="#163C43"
                strokeWidth="0.5"
              />
              <text
                x={96 + w}
                y={y + 13}
                fill="#163C43"
                fontSize="9"
                fontWeight="600"
              >
                {b.gsm}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Higher bars indicate heavier paper mass per square meter. Thickness can
        still vary at the same GSM.
      </figcaption>
    </figure>
  );
}
