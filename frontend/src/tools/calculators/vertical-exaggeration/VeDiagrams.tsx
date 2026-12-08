/** Original educational SVGs — terrain, map scale, VE comparison. */

export function TerrainExaggerationDiagram() {
  return (
    <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-3">
      <svg
        viewBox="0 0 420 160"
        className="h-auto w-full text-accent"
        role="img"
        aria-label="Mountain landscape silhouette representing terrain elevation on a map"
      >
        <rect
          x="0"
          y="0"
          width="420"
          height="160"
          className="fill-sky-100/80"
        />
        <path
          d="M0 140 L40 110 L80 125 L130 60 L180 100 L230 40 L280 95 L330 55 L380 120 L420 100 L420 160 L0 160 Z"
          className="fill-emerald-700/70"
        />
        <path
          d="M130 60 L150 75 L170 68 L180 100"
          className="fill-none stroke-white/70"
          strokeWidth="1.5"
        />
        <text x="12" y="24" className="fill-current text-[11px]">
          Terrain elevation (illustrative)
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Maps and 3D views often stretch elevation so hills and valleys read
        clearly at small horizontal scales.
      </figcaption>
    </figure>
  );
}

export function MapScaleLegendDiagram() {
  return (
    <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-3">
      <svg
        viewBox="0 0 360 120"
        className="h-auto w-full text-accent"
        role="img"
        aria-label="Map fragment with scale bar labeled 1 to 250000"
      >
        <rect
          x="20"
          y="16"
          width="320"
          height="88"
          rx="8"
          className="fill-amber-50 stroke-border"
          strokeWidth="1"
        />
        <path
          d="M40 40 L90 55 L140 35 L200 60 L260 42 L320 70"
          className="fill-none stroke-emerald-800"
          strokeWidth="2"
        />
        <line
          x1="50"
          y1="92"
          x2="170"
          y2="92"
          className="stroke-current"
          strokeWidth="3"
        />
        <line
          x1="50"
          y1="86"
          x2="50"
          y2="98"
          className="stroke-current"
          strokeWidth="2"
        />
        <line
          x1="170"
          y1="86"
          x2="170"
          y2="98"
          className="stroke-current"
          strokeWidth="2"
        />
        <text x="60" y="82" className="fill-current text-[11px]">
          1:250,000
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        A representative fraction 1:250,000 means 1 map unit equals 250,000 of
        the same units on the ground.
      </figcaption>
    </figure>
  );
}

export function VeComparisonDiagram() {
  const profiles: { label: string; scaleY: number }[] = [
    { label: 'VE = 1×', scaleY: 1 },
    { label: 'VE = 5×', scaleY: 5 },
    { label: 'VE = 0.5×', scaleY: 0.5 },
  ];
  const base = [8, 22, 12, 30, 10, 24, 14];
  const step = 18;

  return (
    <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-3">
      <svg
        viewBox="0 0 420 200"
        className="h-auto w-full text-accent"
        role="img"
        aria-label="Three terrain profiles at VE 1, 5, and 0.5 with equal horizontal span"
      >
        {profiles.map((p, i) => {
          const x0 = 30 + i * 130;
          const yBase = 160;
          const pts = base
            .map((h, j) => {
              const x = x0 + j * step;
              const y = yBase - h * p.scaleY * 0.9;
              return `${x},${y}`;
            })
            .join(' ');
          return (
            <g key={p.label}>
              <line
                x1={x0}
                y1={yBase}
                x2={x0 + (base.length - 1) * step}
                y2={yBase}
                className="stroke-current"
                strokeWidth="1"
              />
              <polyline
                points={pts}
                className="fill-none stroke-primary"
                strokeWidth="2"
              />
              <text
                x={x0 + 20}
                y={24}
                className="fill-current text-[11px] font-medium"
              >
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Same horizontal distances; only the vertical scale changes with VE.
      </figcaption>
    </figure>
  );
}
