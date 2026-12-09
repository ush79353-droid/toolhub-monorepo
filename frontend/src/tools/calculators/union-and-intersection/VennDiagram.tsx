'use client';

import type { SetOperation, UnionIntersectionResult } from './types';

interface Props {
  result: UnionIntersectionResult | null;
  className?: string;
}

function highlight(op: SetOperation) {
  return {
    onlyA:
      op === 'union' ||
      op === 'multi-union' ||
      op === 'difference' ||
      op === 'symmetric' ||
      op === 'complement',
    onlyB:
      op === 'union' ||
      op === 'multi-union' ||
      op === 'reverse-difference' ||
      op === 'symmetric',
    both:
      op === 'union' ||
      op === 'multi-union' ||
      op === 'intersection' ||
      op === 'multi-intersection',
  };
}

export function VennDiagram({ result, className = '' }: Props) {
  if (!result || result.venn.setCount < 2) {
    return (
      <div
        className={`flex h-[200px] items-center justify-center rounded-xl border border-border bg-muted/20 ${className}`}
        role="img"
        aria-label="No Venn diagram"
      >
        <p className="text-sm text-muted-foreground">
          Enter sets to show the Venn diagram
        </p>
      </div>
    );
  }

  const h = highlight(result.operation);
  const { onlyA, onlyB, ab } = result.venn;
  const fillA = h.onlyA || h.both ? 'rgba(14,165,233,0.35)' : 'rgba(14,165,233,0.12)';
  const fillB = h.onlyB || h.both ? 'rgba(245,158,11,0.35)' : 'rgba(245,158,11,0.12)';

  return (
    <div className={className}>
      <p className="mb-2 text-xs font-medium text-accent">Venn diagram</p>
      <svg
        viewBox="0 0 360 220"
        className="h-auto w-full max-w-md rounded-xl border border-border bg-white"
        role="img"
        aria-label={`Venn diagram for ${result.operationLabel}`}
      >
        {result.operation === 'complement' ? (
          <rect
            x={20}
            y={20}
            width={320}
            height={180}
            rx={8}
            fill="rgba(148,163,184,0.2)"
            stroke="#94a3b8"
          />
        ) : null}
        <circle
          cx={130}
          cy={110}
          r={70}
          fill={fillA}
          stroke="#0ea5e9"
          strokeWidth={2}
        />
        <circle
          cx={230}
          cy={110}
          r={70}
          fill={fillB}
          stroke="#f59e0b"
          strokeWidth={2}
        />
        <text x={95} y={50} className="fill-accent text-[12px] font-semibold">
          A
        </text>
        <text x={250} y={50} className="fill-accent text-[12px] font-semibold">
          B
        </text>
        <text
          x={90}
          y={115}
          textAnchor="middle"
          className="fill-accent text-[9px]"
        >
          {onlyA.slice(0, 4).join(', ') || '—'}
        </text>
        <text
          x={180}
          y={115}
          textAnchor="middle"
          className="fill-accent text-[9px]"
        >
          {ab.slice(0, 4).join(', ') || '—'}
        </text>
        <text
          x={270}
          y={115}
          textAnchor="middle"
          className="fill-accent text-[9px]"
        >
          {onlyB.slice(0, 4).join(', ') || '—'}
        </text>
      </svg>
      <p className="mt-1 text-xs text-muted-foreground">
        Only A: {onlyA.join(', ') || '∅'} · Both: {ab.join(', ') || '∅'} · Only
        B: {onlyB.join(', ') || '∅'}
      </p>
    </div>
  );
}
