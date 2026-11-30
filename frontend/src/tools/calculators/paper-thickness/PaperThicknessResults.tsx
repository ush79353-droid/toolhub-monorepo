'use client';

import { formatLength, roundN } from './calculation';
import { MODE_LABELS, type PaperThicknessResult } from './types';

interface Props {
  result: PaperThicknessResult | null;
}

function StackDiagram({
  sheets,
  stackMm,
  sheetMm,
}: {
  sheets: number | null;
  stackMm: number | null;
  sheetMm: number | null;
}) {
  const n = sheets != null && sheets > 0 ? Math.min(Math.round(sheets), 40) : 8;
  const h = Math.min(120, Math.max(24, (stackMm ?? 50) * 1.2));
  const layerH = h / n;

  return (
    <svg
      viewBox="0 0 220 160"
      className="mx-auto w-full max-w-[220px]"
      role="img"
      aria-label="Schematic paper stack diagram"
    >
      <rect x="40" y="20" width="120" height={h} fill="#e8f0f1" stroke="#163c43" />
      {Array.from({ length: n }).map((_, i) => (
        <line
          key={i}
          x1="40"
          x2="160"
          y1={20 + i * layerH}
          y2={20 + i * layerH}
          stroke="#5b8a8f"
          strokeWidth={0.6}
        />
      ))}
      <line
        x1="170"
        x2="170"
        y1="20"
        y2={20 + h}
        stroke="#163c43"
        strokeWidth={1.5}
        markerStart="url(#arrow)"
        markerEnd="url(#arrow)"
      />
      <text x="178" y={20 + h / 2} className="fill-accent text-[10px]">
        {stackMm != null ? `${roundN(stackMm, 2)} mm` : 'stack'}
      </text>
      <text x="40" y={30 + h} className="fill-muted-foreground text-[9px]">
        {sheets != null
          ? `${roundN(sheets, 0)} sheets`
          : 'sheets'}
        {sheetMm != null ? ` · ${roundN(sheetMm, 3)} mm/sheet` : ''}
      </text>
      <defs>
        <marker
          id="arrow"
          markerWidth="6"
          markerHeight="6"
          refX="3"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L6,3 L0,6 Z" fill="#163c43" />
        </marker>
      </defs>
    </svg>
  );
}

export function PaperThicknessResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter two measurements to calculate the missing paper value.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Paper stack summary · {MODE_LABELS[result.mode]}
        </p>
        {result.sheetMm != null ? (
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {formatLength(result.sheetMm, 'mm')}
            <span className="ml-2 text-base font-medium text-muted-foreground">
              / sheet
            </span>
          </p>
        ) : result.stackMm != null ? (
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {formatLength(result.stackMm, 'mm')} stack
          </p>
        ) : null}
        <p className="mt-2 text-xs text-muted-foreground">{result.explanation}</p>
        {result.consistencyMessage ? (
          <p className="mt-2 text-xs text-amber-800" role="status">
            {result.consistencyMessage}
          </p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <StackDiagram
          sheets={result.sheets}
          stackMm={result.stackMm}
          sheetMm={result.sheetMm}
        />
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm sm:grid-cols-2">
        {result.stackMm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Stack thickness</dt>
            <dd className="font-semibold tabular-nums text-accent">
              {formatLength(result.stackMm, 'mm')}
              {result.stackEquivalents
                ? ` · ${roundN(result.stackEquivalents.cm, 4)} cm · ${roundN(result.stackEquivalents.in, 4)} in`
                : ''}
            </dd>
          </div>
        ) : null}
        {result.sheets != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Paper sheets</dt>
            <dd className="font-semibold tabular-nums text-accent">
              {result.sheetCountIsEstimate
                ? `≈ ${roundN(result.sheetCountExact!, 4)} (nearest ${result.sheetCountWhole})`
                : roundN(result.sheets, 4)}
            </dd>
          </div>
        ) : null}
        {result.sheetMm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Sheet thickness</dt>
            <dd className="font-semibold tabular-nums text-accent">
              {formatLength(result.sheetMm, 'mm')} ·{' '}
              {formatLength(result.sheetMm, 'µm')}
            </dd>
          </div>
        ) : null}
        {result.caliperPt != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Paper caliper</dt>
            <dd className="font-semibold tabular-nums text-accent">
              {roundN(result.caliperPt, 4)} pt
              {result.equivalents
                ? ` · ${roundN(result.equivalents.mil, 4)} mil · ${roundN(result.equivalents.in, 6)} in`
                : ''}
            </dd>
          </div>
        ) : null}
      </dl>

      {result.equivalents ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-xs">
          <p className="font-semibold text-accent">Sheet equivalents</p>
          <ul className="mt-2 grid gap-1 sm:grid-cols-3 tabular-nums text-muted-foreground">
            <li>{roundN(result.equivalents.µm, 2)} µm</li>
            <li>{roundN(result.equivalents.mm, 6)} mm</li>
            <li>{roundN(result.equivalents.cm, 6)} cm</li>
            <li>{roundN(result.equivalents.in, 6)} in</li>
            <li>{roundN(result.equivalents.mil, 4)} mil</li>
            <li>{roundN(result.equivalents.pt, 4)} pt</li>
          </ul>
        </div>
      ) : null}

      {result.gsmEstimateMm != null ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="text-xs font-semibold text-accent">
            GSM estimate (not a measurement)
          </p>
          <p className="mt-1 tabular-nums text-accent">
            ≈ {formatLength(result.gsmEstimateMm, 'mm')}
          </p>
        </div>
      ) : null}

      {result.ream ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="text-xs font-semibold text-accent">Ream estimate</p>
          <p className="mt-1 tabular-nums text-accent">
            {result.ream.totalSheets.toLocaleString('en-US')} sheets ·{' '}
            {formatLength(result.ream.stackMm, 'mm')}
          </p>
        </div>
      ) : null}
    </div>
  );
}
