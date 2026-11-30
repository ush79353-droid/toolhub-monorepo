'use client';

import { formatLength, formatVolumeCm3, roundN } from './calculation';
import type { ClayShrinkageResult } from './types';

interface Props {
  result: ClayShrinkageResult | null;
}

function ShrinkageDiagram({ result }: { result: ClayShrinkageResult }) {
  const oL = Math.max(result.original.length, 1e-9);
  const oW = Math.max(result.original.width, 1e-9);
  const fL = Math.max(result.final.length, 0);
  const fW = Math.max(result.final.width, 0);
  const maxSide = Math.max(oL, oW, fL, fW);
  const box = 120;
  const oRectW = (oL / maxSide) * box;
  const oRectH = (oW / maxSide) * box;
  const fRectW = (fL / maxSide) * box;
  const fRectH = (fW / maxSide) * box;

  return (
    <div
      className="rounded-xl border border-border bg-muted/10 px-3 py-3"
      aria-label="Illustrative original versus final footprint diagram"
    >
      <p className="mb-2 text-sm font-semibold text-accent">
        Original vs estimated footprint
      </p>
      <p className="mb-3 text-xs text-muted-foreground">
        Illustrative L×W plan view only — not exact fired geometry.
      </p>
      <div className="flex flex-wrap items-end justify-around gap-4">
        <div className="text-center">
          <svg
            width={box + 8}
            height={box + 8}
            viewBox={`0 0 ${box + 8} ${box + 8}`}
            role="img"
            aria-label={`Original footprint about ${formatLength(result.original.length, result.unit)} by ${formatLength(result.original.width, result.unit)}`}
          >
            <rect
              x={(box - oRectW) / 2 + 4}
              y={(box - oRectH) / 2 + 4}
              width={oRectW}
              height={oRectH}
              fill="hsl(var(--accent) / 0.25)"
              stroke="hsl(var(--accent))"
              strokeWidth={2}
              rx={4}
            />
          </svg>
          <p className="mt-1 text-xs font-medium text-accent">Original</p>
        </div>
        <div className="text-center">
          <svg
            width={box + 8}
            height={box + 8}
            viewBox={`0 0 ${box + 8} ${box + 8}`}
            role="img"
            aria-label={`Estimated final footprint about ${formatLength(result.final.length, result.unit)} by ${formatLength(result.final.width, result.unit)}`}
          >
            <rect
              x={(box - fRectW) / 2 + 4}
              y={(box - fRectH) / 2 + 4}
              width={Math.max(fRectW, 2)}
              height={Math.max(fRectH, 2)}
              fill="hsl(var(--accent) / 0.55)"
              stroke="hsl(var(--accent))"
              strokeWidth={2}
              rx={4}
            />
          </svg>
          <p className="mt-1 text-xs font-medium text-accent">
            Estimated final
          </p>
        </div>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-white px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-accent">{value}</p>
    </div>
  );
}

export function ClayShrinkageResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter positive dimensions and a shrinkage percentage under 100% to see
        results.
      </div>
    );
  }

  const u = result.unit;
  const modeLabel =
    result.mode === 'originalToFinal'
      ? 'Original → Final'
      : 'Final → Original (required wet size)';

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs text-muted-foreground">{modeLabel}</p>
        <p className="text-lg font-semibold text-accent">
          Linear shrinkage {roundN(result.linearShrinkagePct, 2)}%
          {result.stagesApplied ? ' (combined stages)' : ''}
        </p>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        <Metric
          label="Length"
          value={`${formatLength(result.original.length, u)} → ${formatLength(result.final.length, u)}`}
        />
        <Metric
          label="Width"
          value={`${formatLength(result.original.width, u)} → ${formatLength(result.final.width, u)}`}
        />
        <Metric
          label="Height"
          value={`${formatLength(result.original.height, u)} → ${formatLength(result.final.height, u)}`}
        />
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        <Metric
          label="Length reduction"
          value={formatLength(result.reduction.length, u)}
        />
        <Metric
          label="Width reduction"
          value={formatLength(result.reduction.width, u)}
        />
        <Metric
          label="Height reduction"
          value={formatLength(result.reduction.height, u)}
        />
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <Metric
          label="Original volume (rect.)"
          value={formatVolumeCm3(result.originalVolumeCm3)}
        />
        <Metric
          label="Estimated final volume"
          value={formatVolumeCm3(result.finalVolumeCm3)}
        />
        <Metric
          label="Volume reduction"
          value={formatVolumeCm3(result.volumeReductionCm3)}
        />
        <Metric
          label="Volumetric shrinkage (isotropic)"
          value={`${roundN(result.volumetricShrinkagePct, 1)}%`}
        />
      </div>

      {result.combinedFromStages != null ? (
        <p className="text-xs text-muted-foreground">
          Combined stage shrinkage:{' '}
          {roundN(result.combinedFromStages, 2)}% (multiplicative, not additive).
        </p>
      ) : null}

      <ShrinkageDiagram result={result} />

      {result.testTile ? (
        <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
          <p className="mb-2 text-sm font-semibold text-accent">
            Test-tile measurements
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            <Metric
              label="Drying (vs original)"
              value={`${roundN(result.testTile.dryingShrinkagePct, 2)}%`}
            />
            <Metric
              label="Firing (vs dried)"
              value={`${roundN(result.testTile.firingShrinkagePct, 2)}%`}
            />
            <Metric
              label="Total (vs original)"
              value={`${roundN(result.testTile.totalShrinkagePct, 2)}%`}
            />
          </div>
          {result.testTile.notes.length > 0 ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-amber-800">
              {result.testTile.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
    </div>
  );
}
