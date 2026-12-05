'use client';

import type { TraceLocation } from './types';

interface Props {
  location: TraceLocation;
}

export function PcbTraceDiagram({ location }: Props) {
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
        aria-label={`${location} PCB trace cross-section showing width W and thickness T`}
      >
        {/* Board */}
        <rect
          x="40"
          y="40"
          width="280"
          height="100"
          fill="#e8f4f2"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        <text x="50" y="58" fontSize="10" className="fill-muted-foreground">
          Dielectric
        </text>

        {internal ? (
          <>
            <rect
              x="130"
              y="80"
              width="100"
              height="18"
              fill="#f59e0b"
              stroke="#163c43"
              strokeWidth="1.5"
            />
            <text x="180" y="76" textAnchor="middle" fontSize="11" className="fill-accent" fontWeight="600">
              W
            </text>
            <line x1="130" y1="80" x2="130" y2="98" stroke="#163c43" strokeWidth="1" />
            <text x="118" y="92" textAnchor="end" fontSize="11" className="fill-accent" fontWeight="600">
              T
            </text>
            <text x="180" y="155" textAnchor="middle" fontSize="10" className="fill-muted-foreground">
              Buried copper · lower cooling (k=0.024)
            </text>
          </>
        ) : (
          <>
            <rect
              x="130"
              y="40"
              width="100"
              height="16"
              fill="#f59e0b"
              stroke="#163c43"
              strokeWidth="1.5"
            />
            <text x="180" y="36" textAnchor="middle" fontSize="11" className="fill-accent" fontWeight="600">
              W
            </text>
            <line x1="230" y1="40" x2="230" y2="56" stroke="#163c43" strokeWidth="1" />
            <text x="242" y="52" fontSize="11" className="fill-accent" fontWeight="600">
              T
            </text>
            <rect x="40" y="130" width="280" height="8" fill="#163c43" />
            <text x="180" y="155" textAnchor="middle" fontSize="10" className="fill-muted-foreground">
              Outer copper · air-cooled (k=0.048)
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
