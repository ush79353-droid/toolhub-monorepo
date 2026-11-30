'use client';

interface FootMeasureDiagramProps {
  lengthLabel: string;
}

export function FootMeasureDiagram({ lengthLabel }: FootMeasureDiagramProps) {
  return (
    <div className="rounded-xl border border-border bg-white p-3">
      <p className="mb-2 text-[13px] font-semibold text-accent">
        How to measure foot length
      </p>
      <svg
        viewBox="0 0 280 160"
        className="mx-auto h-auto w-full max-w-[300px]"
        role="img"
        aria-label={`Foot measurement diagram. Measured length ${lengthLabel}. Heel against a wall, mark longest toe, measure heel to mark.`}
      >
        {/* Floor */}
        <line
          x1="40"
          y1="130"
          x2="250"
          y2="130"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        {/* Wall */}
        <line
          x1="40"
          y1="30"
          x2="40"
          y2="130"
          stroke="#163c43"
          strokeWidth="3"
        />
        <text x="28" y="80" fill="#163c43" fontSize="8" transform="rotate(-90 28 80)">
          Wall
        </text>

        {/* Foot silhouette (side view, heel at wall) */}
        <path
          d="M48 128
             C55 128 60 120 68 112
             C80 98 95 88 120 82
             C145 76 170 74 195 78
             C210 80 225 88 235 100
             C242 110 245 120 240 128
             L48 128 Z"
          fill="#d4e4e8"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        {/* Heel marker */}
        <circle cx="48" cy="126" r="3" fill="#c45c6a" />
        {/* Longest toe marker */}
        <circle cx="238" cy="105" r="3" fill="#c45c6a" />
        <line
          x1="238"
          y1="105"
          x2="238"
          y2="130"
          stroke="#c45c6a"
          strokeWidth="1"
          strokeDasharray="3 2"
        />

        {/* Length arrow */}
        <line
          x1="48"
          y1="142"
          x2="238"
          y2="142"
          stroke="#163c43"
          strokeWidth="1.5"
          markerStart="url(#ftArrowL)"
          markerEnd="url(#ftArrowR)"
        />
        <defs>
          <marker
            id="ftArrowL"
            markerWidth="6"
            markerHeight="6"
            refX="1"
            refY="3"
            orient="auto"
          >
            <path d="M6,0 L0,3 L6,6 Z" fill="#163c43" />
          </marker>
          <marker
            id="ftArrowR"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill="#163c43" />
          </marker>
        </defs>
        <text
          x="143"
          y="155"
          textAnchor="middle"
          fill="#163c43"
          fontSize="10"
          fontWeight="600"
        >
          Foot length {lengthLabel}
        </text>
      </svg>
      <ol className="mt-2 list-decimal space-y-0.5 pl-4 text-[11px] text-muted-foreground">
        <li>Stand on a flat surface with heel against a wall.</li>
        <li>Mark the tip of the longest toe.</li>
        <li>Measure heel-to-mark; use the longer foot.</li>
        <li>Compare with the brand’s chart — not only this converter.</li>
      </ol>
    </div>
  );
}
