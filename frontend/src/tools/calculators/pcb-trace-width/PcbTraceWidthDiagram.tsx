'use client';

import type { TraceLocation } from './types';

interface Props {
  location: TraceLocation;
}

export function PcbTraceWidthDiagram({ location }: Props) {
  const internal = location === 'internal';

  return (
    <div className="rounded-xl border border-border bg-white px-2 py-3">
      <p className="mb-2 px-1 text-[13px] font-semibold text-accent">
        {internal ? 'Internal copper trace' : 'External copper trace'}
      </p>
      <svg
        viewBox="0 0 360 170"
        className="h-auto w-full"
        role="img"
        aria-label={`${location} PCB trace cross-section showing required width W and thickness T`}
      >
        <rect
          x="40"
          y="40"
          width="280"
          height="100"
          fill="#dcfce7"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        <text x="50" y="58" fontSize="10" className="fill-muted-foreground">
          PCB substrate
        </text>

        {internal ? (
          <>
            <rect
              x="120"
              y="78"
              width="120"
              height="20"
              fill="#f59e0b"
              stroke="#163c43"
              strokeWidth="1.5"
            />
            <line
              x1="120"
              y1="70"
              x2="240"
              y2="70"
              stroke="#2563eb"
              strokeWidth="1.25"
              markerStart="url(#arrow)"
            />
            <text
              x="180"
              y="66"
              textAnchor="middle"
              fontSize="11"
              className="fill-accent"
              fontWeight="600"
            >
              W
            </text>
            <line
              x1="250"
              y1="78"
              x2="250"
              y2="98"
              stroke="#2563eb"
              strokeWidth="1.25"
            />
            <text
              x="262"
              y="92"
              fontSize="11"
              className="fill-accent"
              fontWeight="600"
            >
              T
            </text>
            <text
              x="180"
              y="155"
              textAnchor="middle"
              fontSize="10"
              className="fill-muted-foreground"
            >
              Buried layer · k=0.024
            </text>
          </>
        ) : (
          <>
            <rect
              x="120"
              y="40"
              width="120"
              height="18"
              fill="#f59e0b"
              stroke="#163c43"
              strokeWidth="1.5"
            />
            <text
              x="180"
              y="34"
              textAnchor="middle"
              fontSize="11"
              className="fill-accent"
              fontWeight="600"
            >
              W
            </text>
            <line
              x1="250"
              y1="40"
              x2="250"
              y2="58"
              stroke="#2563eb"
              strokeWidth="1.25"
            />
            <text
              x="262"
              y="52"
              fontSize="11"
              className="fill-accent"
              fontWeight="600"
            >
              T
            </text>
            <rect x="40" y="130" width="280" height="8" fill="#163c43" />
            <text
              x="180"
              y="155"
              textAnchor="middle"
              fontSize="10"
              className="fill-muted-foreground"
            >
              Outer copper · k=0.048
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
