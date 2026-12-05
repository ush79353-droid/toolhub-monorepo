'use client';

import type { PcbConductor } from './types';

interface Props {
  conductor: PcbConductor;
}

export function PcbGeometryDiagram({ conductor }: Props) {
  const title =
    conductor === 'microstrip'
      ? 'Microstrip'
      : conductor.replace(/-/g, ' ');

  return (
    <div className="rounded-xl border border-border bg-white px-2 py-3">
      <p className="mb-2 px-1 text-[13px] font-semibold capitalize text-accent">
        {title}
      </p>
      <svg
        viewBox="0 0 360 180"
        className="h-auto w-full"
        role="img"
        aria-label={`${title} PCB cross-section geometry`}
      >
        {/* Ground plane */}
        <rect x="40" y="140" width="280" height="10" fill="#163c43" />
        <text x="180" y="168" textAnchor="middle" fontSize="10" className="fill-muted-foreground">
          Ground
        </text>

        {/* Dielectric */}
        <rect
          x="40"
          y="70"
          width="280"
          height="70"
          fill="#e8f4f2"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        <text x="55" y="110" fontSize="10" className="fill-accent">
          εr
        </text>

        {conductor.includes('stripline') && !conductor.includes('broadside') ? (
          <>
            <rect x="40" y="40" width="280" height="10" fill="#163c43" />
            <text x="180" y="36" textAnchor="middle" fontSize="10" className="fill-muted-foreground">
              Ground
            </text>
            <rect
              x="140"
              y="95"
              width="80"
              height="12"
              fill="#f59e0b"
              stroke="#163c43"
              strokeWidth="1.5"
            />
            <text x="180" y="92" textAnchor="middle" fontSize="10" className="fill-accent">
              W
            </text>
            <line x1="40" y1="50" x2="40" y2="140" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="28" y="100" fontSize="10" className="fill-primary" textAnchor="end">
              H
            </text>
          </>
        ) : conductor === 'broadside-coupled-stripline' ? (
          <>
            <rect x="40" y="40" width="280" height="10" fill="#163c43" />
            <rect x="150" y="80" width="60" height="10" fill="#f59e0b" stroke="#163c43" strokeWidth="1.5" />
            <rect x="150" y="110" width="60" height="10" fill="#f59e0b" stroke="#163c43" strokeWidth="1.5" />
            <text x="220" y="100" fontSize="10" className="fill-accent">
              S
            </text>
            <line x1="210" y1="90" x2="210" y2="110" stroke="#2563eb" strokeWidth="1.5" />
          </>
        ) : conductor === 'wire-microstrip' ? (
          <>
            <circle cx="180" cy="78" r="10" fill="#f59e0b" stroke="#163c43" strokeWidth="1.5" />
            <text x="198" y="72" fontSize="10" className="fill-accent">
              T (Ø)
            </text>
            <line x1="180" y1="88" x2="180" y2="140" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="188" y="120" fontSize="10" className="fill-primary">
              H
            </text>
          </>
        ) : (
          <>
            {/* Signal conductor */}
            {conductor.includes('edge-coupled') ? (
              <>
                <rect x="110" y="58" width="50" height="12" fill="#f59e0b" stroke="#163c43" strokeWidth="1.5" />
                <rect x="200" y="58" width="50" height="12" fill="#f59e0b" stroke="#163c43" strokeWidth="1.5" />
                <text x="135" y="54" textAnchor="middle" fontSize="10" className="fill-accent">
                  W
                </text>
                <text x="180" y="54" textAnchor="middle" fontSize="10" className="fill-accent">
                  S
                </text>
                <line x1="160" y1="64" x2="200" y2="64" stroke="#2563eb" strokeWidth="1.5" />
              </>
            ) : (
              <rect
                x="140"
                y={conductor === 'embedded-microstrip' ? 90 : 58}
                width="80"
                height="12"
                fill="#f59e0b"
                stroke="#163c43"
                strokeWidth="1.5"
              />
            )}
            {!conductor.includes('edge-coupled') ? (
              <>
                <text x="180" y={conductor === 'embedded-microstrip' ? 86 : 54} textAnchor="middle" fontSize="10" className="fill-accent">
                  W
                </text>
                <line x1="140" y1={conductor === 'embedded-microstrip' ? 90 : 58} x2="140" y2={conductor === 'embedded-microstrip' ? 102 : 70} stroke="#163c43" strokeWidth="1" />
                <text x="128" y={conductor === 'embedded-microstrip' ? 100 : 68} fontSize="10" className="fill-accent" textAnchor="end">
                  T
                </text>
              </>
            ) : null}
            <line x1="220" y1={conductor === 'embedded-microstrip' ? 102 : 70} x2="220" y2="140" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="228" y="110" fontSize="10" className="fill-primary">
              H
            </text>
            {conductor === 'embedded-microstrip' ? (
              <>
                <rect x="40" y="50" width="280" height="20" fill="#cfe8e3" stroke="#163c43" strokeWidth="1" />
                <text x="55" y="64" fontSize="10" className="fill-accent">
                  H2 cover
                </text>
              </>
            ) : null}
          </>
        )}
      </svg>
    </div>
  );
}
