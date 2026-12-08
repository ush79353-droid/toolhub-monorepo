'use client';

import type { ScreenSizeResult } from './types';

interface Props {
  result: ScreenSizeResult | null;
}

/** Dynamic rectangle with W / H / D annotations. */
export function ScreenSizeDiagram({ result }: Props) {
  const w = result?.widthIn ?? 16;
  const h = result?.heightIn ?? 9;
  const ratio = w / h;
  const boxW = Math.min(280, Math.max(120, 80 * ratio));
  const boxH = boxW / ratio;
  const x0 = 40;
  const y0 = 30;
  const x1 = x0 + boxW;
  const y1 = y0 + boxH;

  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-muted/20 p-3">
      <svg
        viewBox={`0 0 ${Math.max(360, x1 + 80)} ${y1 + 50}`}
        className="h-auto w-full text-accent"
        role="img"
        aria-label={
          result
            ? `Screen diagram ${result.widthIn.toFixed(1)} by ${result.heightIn.toFixed(1)} inches, diagonal ${result.diagonalIn.toFixed(1)} inches`
            : 'Screen dimension diagram'
        }
      >
        <rect
          x={x0}
          y={y0}
          width={boxW}
          height={boxH}
          rx="4"
          className="fill-primary/10 stroke-primary"
          strokeWidth="2"
        />
        <line
          x1={x0}
          y1={y1}
          x2={x1}
          y2={y0}
          className="stroke-sky-700"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <text
          x={(x0 + x1) / 2}
          y={y1 + 18}
          textAnchor="middle"
          className="fill-current text-[11px]"
        >
          W {result ? `${result.widthIn.toFixed(2)} in` : '—'}
        </text>
        <text
          x={x1 + 8}
          y={(y0 + y1) / 2}
          className="fill-current text-[11px]"
        >
          H {result ? `${result.heightIn.toFixed(2)} in` : '—'}
        </text>
        <text
          x={(x0 + x1) / 2 - 10}
          y={(y0 + y1) / 2}
          className="fill-sky-800 text-[11px]"
        >
          D {result ? `${result.diagonalIn.toFixed(2)} in` : '—'}
        </text>
        {result?.screenType === 'curved' && result.sagittaIn != null ? (
          <text x={x0} y={16} className="fill-current text-[10px]">
            Curved · sagitta {result.sagittaIn.toFixed(3)} in · R{' '}
            {result.curvatureRadiusMm} mm
          </text>
        ) : (
          <text x={x0} y={16} className="fill-current text-[10px]">
            {result?.aspectLabel ?? 'Aspect'} flat screen
          </text>
        )}
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Width, height, and diagonal update from the live calculation.
      </figcaption>
    </figure>
  );
}
