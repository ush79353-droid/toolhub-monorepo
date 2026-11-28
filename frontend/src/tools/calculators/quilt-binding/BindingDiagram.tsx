'use client';

import type { BindingType } from './types';
import { BINDING_TYPE_LABELS } from './types';

interface BindingDiagramProps {
  bindingType: BindingType;
  quiltLabel: string;
  perimeterLabel: string;
  bindingLabel: string;
  stripLabel: string;
}

export function BindingDiagram({
  bindingType,
  quiltLabel,
  perimeterLabel,
  bindingLabel,
  stripLabel,
}: BindingDiagramProps) {
  const isStraight = bindingType === 'straight';

  return (
    <div className="rounded-xl border border-border bg-white p-3">
      <p className="mb-2 text-[13px] font-semibold text-accent">
        {BINDING_TYPE_LABELS[bindingType]} diagram
      </p>
      <svg
        viewBox="0 0 280 170"
        className="mx-auto h-auto w-full max-w-[280px]"
        role="img"
        aria-label={`${BINDING_TYPE_LABELS[bindingType]} binding diagram for quilt ${quiltLabel}, perimeter ${perimeterLabel}.`}
      >
        {/* Quilt */}
        <rect
          x="70"
          y="35"
          width="100"
          height="90"
          fill="#d4e4e8"
          stroke="#163c43"
          strokeWidth="2"
          rx="2"
        />
        {/* Binding outline */}
        <rect
          x="60"
          y="25"
          width="120"
          height="110"
          fill="none"
          stroke="#c45c6a"
          strokeWidth="6"
          rx="3"
        />
        <text x="120" y="85" textAnchor="middle" fill="#163c43" fontSize="10">
          Quilt
        </text>

        {/* Fabric / strips preview on the right */}
        {isStraight ? (
          <g>
            <rect
              x="200"
              y="30"
              width="60"
              height="100"
              fill="#f5e6e8"
              stroke="#163c43"
              strokeWidth="1"
            />
            {[40, 55, 70, 85, 100, 115].map((y) => (
              <line
                key={y}
                x1="200"
                y1={y}
                x2="260"
                y2={y}
                stroke="#163c43"
                strokeWidth="1.5"
              />
            ))}
            <text x="230" y="148" textAnchor="middle" fill="#163c43" fontSize="8">
              WOF strips
            </text>
          </g>
        ) : (
          <g>
            <rect
              x="200"
              y="30"
              width="60"
              height="100"
              fill="#f5e6e8"
              stroke="#163c43"
              strokeWidth="1"
            />
            {[0, 1, 2, 3, 4].map((i) => (
              <line
                key={i}
                x1={200}
                y1={40 + i * 18}
                x2={260}
                y2={70 + i * 18}
                stroke="#163c43"
                strokeWidth="1.5"
              />
            ))}
            <text x="230" y="148" textAnchor="middle" fill="#163c43" fontSize="8">
              45° bias
            </text>
          </g>
        )}
      </svg>
      <dl className="mt-2 grid grid-cols-2 gap-1.5 text-[11px] text-muted-foreground sm:grid-cols-4">
        <div>
          <dt className="font-medium text-accent">Quilt</dt>
          <dd className="tabular-nums">{quiltLabel}</dd>
        </div>
        <div>
          <dt className="font-medium text-accent">Perimeter</dt>
          <dd className="tabular-nums">{perimeterLabel}</dd>
        </div>
        <div>
          <dt className="font-medium text-accent">Binding</dt>
          <dd className="tabular-nums">{bindingLabel}</dd>
        </div>
        <div>
          <dt className="font-medium text-accent">Strip</dt>
          <dd className="tabular-nums">{stripLabel}</dd>
        </div>
      </dl>
    </div>
  );
}
