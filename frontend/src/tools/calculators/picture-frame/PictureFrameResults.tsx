'use client';

import { ChevronDown } from 'lucide-react';
import * as React from 'react';
import { formatArea, formatLength } from './calculation';
import type { PictureFrameResult } from './types';

interface Props {
  result: PictureFrameResult | null;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex justify-between gap-2 text-sm text-muted-foreground">
      <span>{label}</span>
      <span className="tabular-nums text-accent">{value}</span>
    </li>
  );
}

export function PictureFrameResults({ result }: Props) {
  const [open, setOpen] = React.useState(true);

  if (!result) {
    return (
      <div
        className="rounded-2xl border border-dashed border-border bg-muted/20 px-4 py-5 text-sm text-muted-foreground"
        role="status"
      >
        Fix validation errors to see frame dimensions.
      </div>
    );
  }

  const u = result.unit;

  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <button
        type="button"
        className="flex w-full items-center justify-between text-left"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <h3 className="text-[15px] font-semibold text-accent">
          Picture frame dimensions
        </h3>
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>

      <p
        className="mt-2 text-2xl font-semibold tabular-nums text-accent"
        aria-live="polite"
      >
        {formatLength(result.outerWidth)} × {formatLength(result.outerHeight)}{' '}
        {u}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">Outer frame size</p>

      {open ? (
        <div className="mt-3 space-y-3 border-t border-border pt-3">
          {result.collageWidth != null && result.collageHeight != null ? (
            <ul className="space-y-1.5">
              <Row
                label="Collage grid"
                value={`${formatLength(result.collageWidth)} × ${formatLength(result.collageHeight)} ${u}`}
              />
              <Row
                label="Pictures in grid"
                value={String(result.collageCount ?? '—')}
              />
            </ul>
          ) : null}

          <div>
            <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Picture
            </h4>
            <ul className="space-y-1.5">
              <Row
                label="Width × height"
                value={`${formatLength(result.pictureWidth)} × ${formatLength(result.pictureHeight)} ${u}`}
              />
              <Row
                label="Depth"
                value={`${formatLength(result.pictureDepth)} ${u}`}
              />
              <Row
                label="Area"
                value={formatArea(result.pictureArea, u)}
              />
            </ul>
          </div>

          <div>
            <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Opening & mat
            </h4>
            <ul className="space-y-1.5">
              <Row
                label="Opening"
                value={`${formatLength(result.openingWidth)} × ${formatLength(result.openingHeight)} ${u}`}
              />
              <Row
                label="Mat outer"
                value={`${formatLength(result.matOuterWidth)} × ${formatLength(result.matOuterHeight)} ${u}`}
              />
              <Row
                label="Frame opening"
                value={`${formatLength(result.frameOpeningWidth)} × ${formatLength(result.frameOpeningHeight)} ${u}`}
              />
            </ul>
          </div>

          <div>
            <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Outer frame
            </h4>
            <ul className="space-y-1.5">
              <Row
                label="Outer size"
                value={`${formatLength(result.outerWidth)} × ${formatLength(result.outerHeight)} ${u}`}
              />
              <Row
                label="Perimeter"
                value={`${formatLength(result.perimeter)} ${u}`}
              />
              <Row
                label="Outer area"
                value={formatArea(result.frameArea, u)}
              />
            </ul>
          </div>

          <p className="text-[11px] leading-relaxed text-muted-foreground">
            {result.modelNote}
          </p>
          <p className="text-[11px] text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : null}
    </div>
  );
}
