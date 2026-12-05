'use client';

import { formatDimension } from './calculation';
import type { PortraitAspectRatioResult } from './types';

interface Props {
  ratioWidth: number;
  ratioHeight: number;
  ratioLabel: string;
  result: PortraitAspectRatioResult | null;
}

/**
 * CSS aspect-ratio preview — proportions follow the selected ratio without
 * stretching. Works for portrait (9:16, 2:3, 4:5) and landscape (3:2).
 */
export function AspectRatioPreview({
  ratioWidth,
  ratioHeight,
  ratioLabel,
  result,
}: Props) {
  const rw = ratioWidth > 0 ? ratioWidth : 9;
  const rh = ratioHeight > 0 ? ratioHeight : 16;
  const label = ratioLabel || `${rw}:${rh}`;
  const widthText = result
    ? `${formatDimension(result.width)} ${result.unit}`
    : 'Width';
  const heightText = result
    ? `${formatDimension(result.height)} ${result.unit}`
    : 'Height';
  const isPortrait = rh >= rw;

  return (
    <div className="space-y-2">
      <div className="flex min-h-[12rem] items-center justify-center rounded-xl border border-border bg-muted/20 px-4 py-5">
        <div
          className="relative flex max-h-48 max-w-full items-center justify-center border-2 border-fuchsia-600 bg-fuchsia-50/80 text-center shadow-sm"
          style={{
            aspectRatio: `${rw} / ${rh}`,
            width: isPortrait ? 'auto' : '100%',
            height: isPortrait ? '12rem' : 'auto',
            maxWidth: isPortrait ? '9rem' : '16rem',
          }}
          role="img"
          aria-label={`Aspect ratio preview ${label}, ${widthText} by ${heightText}`}
        >
          <div className="px-2">
            <p className="text-base font-bold text-fuchsia-700">{label}</p>
            <p className="mt-1 text-[10px] text-slate-500">
              {widthText} × {heightText}
            </p>
          </div>
        </div>
      </div>
      <p className="text-center text-[11px] text-muted-foreground">
        Preview uses CSS aspect-ratio so proportions stay exact.
      </p>
    </div>
  );
}
