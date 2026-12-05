'use client';

import type { CircuitMode } from './types';

interface Props {
  mode: CircuitMode;
}

export function PiAttenuatorDiagram({ mode }: Props) {
  const equal = mode === 'equal';
  const leftZ = equal ? 'Z₀' : 'ZS';
  const rightZ = equal ? 'Z₀' : 'ZL';

  return (
    <div className="rounded-xl border border-border bg-white px-2 py-3">
      <p className="mb-2 px-1 text-[13px] font-semibold text-accent">
        Pi attenuator · {equal ? 'Equal impedance' : 'Unequal impedance'}
      </p>
      <svg
        viewBox="0 0 420 200"
        className="h-auto w-full"
        role="img"
        aria-label={`Pi attenuator schematic with R1 shunt, R2 series, R3 shunt, ${leftZ} and ${rightZ}`}
      >
        {/* Source */}
        <text x="28" y="78" fontSize="11" className="fill-accent" fontWeight="600">
          {leftZ}
        </text>
        <line x1="20" y1="90" x2="70" y2="90" stroke="#163c43" strokeWidth="1.5" />
        <circle cx="45" cy="105" r="10" fill="none" stroke="#163c43" strokeWidth="1.5" />
        <text x="41" y="109" fontSize="9" className="fill-muted-foreground">
          ~
        </text>
        <line x1="45" y1="115" x2="45" y2="160" stroke="#163c43" strokeWidth="1.5" />
        <line x1="20" y1="160" x2="400" y2="160" stroke="#163c43" strokeWidth="1.5" />

        {/* Input node */}
        <line x1="70" y1="90" x2="140" y2="90" stroke="#163c43" strokeWidth="1.5" />
        <circle cx="140" cy="90" r="3" fill="#2563eb" />

        {/* R1 shunt */}
        <line x1="140" y1="90" x2="140" y2="110" stroke="#163c43" strokeWidth="1.5" />
        <rect
          x="128"
          y="110"
          width="24"
          height="36"
          fill="#fef3c7"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        <text x="152" y="132" fontSize="11" className="fill-accent" fontWeight="600">
          R1
        </text>
        <line x1="140" y1="146" x2="140" y2="160" stroke="#163c43" strokeWidth="1.5" />

        {/* R2 series */}
        <line x1="140" y1="90" x2="180" y2="90" stroke="#163c43" strokeWidth="1.5" />
        <rect
          x="180"
          y="78"
          width="60"
          height="24"
          fill="#fef3c7"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        <text x="200" y="70" fontSize="11" className="fill-accent" fontWeight="600">
          R2
        </text>
        <line x1="240" y1="90" x2="280" y2="90" stroke="#163c43" strokeWidth="1.5" />
        <circle cx="280" cy="90" r="3" fill="#2563eb" />

        {/* R3 shunt */}
        <line x1="280" y1="90" x2="280" y2="110" stroke="#163c43" strokeWidth="1.5" />
        <rect
          x="268"
          y="110"
          width="24"
          height="36"
          fill="#fef3c7"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        <text x="296" y="132" fontSize="11" className="fill-accent" fontWeight="600">
          R3
        </text>
        <line x1="280" y1="146" x2="280" y2="160" stroke="#163c43" strokeWidth="1.5" />

        {/* Load */}
        <line x1="280" y1="90" x2="360" y2="90" stroke="#163c43" strokeWidth="1.5" />
        <rect
          x="348"
          y="110"
          width="24"
          height="36"
          fill="#dbeafe"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        <text x="376" y="132" fontSize="11" className="fill-accent" fontWeight="600">
          {rightZ}
        </text>
        <line x1="360" y1="90" x2="360" y2="110" stroke="#163c43" strokeWidth="1.5" />
        <line x1="360" y1="146" x2="360" y2="160" stroke="#163c43" strokeWidth="1.5" />

        <text x="95" y="48" fontSize="10" className="fill-muted-foreground">
          Vin
        </text>
        <path
          d="M140 40 L140 55"
          stroke="#2563eb"
          strokeWidth="1.25"
          markerEnd="url(#arr)"
        />
        <text x="250" y="48" fontSize="10" className="fill-muted-foreground">
          Vout
        </text>
        <path
          d="M280 40 L280 55"
          stroke="#2563eb"
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
}
