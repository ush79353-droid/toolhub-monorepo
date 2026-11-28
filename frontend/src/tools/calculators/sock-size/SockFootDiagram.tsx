'use client';

interface SockFootDiagramProps {
  lengthLabel: string;
}

export function SockFootDiagram({ lengthLabel }: SockFootDiagramProps) {
  return (
    <div className="rounded-xl border border-border bg-white p-3">
      <p className="mb-2 text-[13px] font-semibold text-accent">
        Measure for sock sizing
      </p>
      <svg
        viewBox="0 0 280 160"
        className="mx-auto h-auto w-full max-w-[300px]"
        role="img"
        aria-label={`Foot measurement for socks. Length ${lengthLabel}. Heel to wall, mark longest toe.`}
      >
        <line x1="40" y1="130" x2="250" y2="130" stroke="#163c43" strokeWidth="1.5" />
        <line x1="40" y1="30" x2="40" y2="130" stroke="#163c43" strokeWidth="3" />
        <text x="28" y="80" fill="#163c43" fontSize="8" transform="rotate(-90 28 80)">
          Wall
        </text>
        <path
          d="M48 128 C55 128 60 120 68 112 C80 98 95 88 120 82 C145 76 170 74 195 78 C210 80 225 88 235 100 C242 110 245 120 240 128 L48 128 Z"
          fill="#d4e4e8"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        {/* Simple sock cuff hint */}
        <path
          d="M70 118 C85 110 100 105 115 102"
          fill="none"
          stroke="#c45c6a"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.55"
        />
        <circle cx="48" cy="126" r="3" fill="#c45c6a" />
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
        <line
          x1="48"
          y1="142"
          x2="238"
          y2="142"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        <text x="143" y="155" textAnchor="middle" fill="#163c43" fontSize="10" fontWeight="600">
          Foot length {lengthLabel}
        </text>
      </svg>
      <ol className="mt-2 list-decimal space-y-0.5 pl-4 text-[11px] text-muted-foreground">
        <li>Heel against a wall on a flat floor.</li>
        <li>Mark the longest toe; measure heel-to-mark.</li>
        <li>Use the longer foot; compare with the pack chart.</li>
      </ol>
    </div>
  );
}
