'use client';

export function PcbTraceResistanceDiagram() {
  return (
    <div className="rounded-xl border border-border bg-white px-2 py-3">
      <p className="mb-2 px-1 text-[13px] font-semibold text-accent">
        PCB copper trace
      </p>
      <svg
        viewBox="0 0 360 150"
        className="h-auto w-full"
        role="img"
        aria-label="PCB substrate with copper trace labeled width W, length L, and thickness T"
      >
        <rect
          x="40"
          y="50"
          width="280"
          height="70"
          fill="#e8f4f2"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        <text x="50" y="68" fontSize="10" className="fill-muted-foreground">
          Substrate
        </text>
        <rect
          x="90"
          y="50"
          width="180"
          height="14"
          fill="#f59e0b"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        <text
          x="180"
          y="44"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          className="fill-accent"
        >
          L
        </text>
        <line
          x1="90"
          y1="42"
          x2="270"
          y2="42"
          stroke="#2563eb"
          strokeWidth="1.2"
          markerEnd="url(#arrow)"
        />
        <text
          x="180"
          y="78"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          className="fill-accent"
        >
          W
        </text>
        <line x1="270" y1="50" x2="270" y2="64" stroke="#163c43" strokeWidth="1" />
        <text x="282" y="60" fontSize="11" fontWeight="600" className="fill-accent">
          T
        </text>
        <text
          x="180"
          y="140"
          textAnchor="middle"
          fontSize="10"
          className="fill-muted-foreground"
        >
          R = ρ(T)·L / (W·T)
        </text>
      </svg>
    </div>
  );
}
