/**
 * Spindle spacing (Omni Spindle Spacing Calculator).
 *
 * unit = width + maxSpacing
 * n = floor(inside / unit)
 * evenSpacing = (inside − n×width) / (n + 1)
 * centeredEnd = (inside − n×unit + maxSpacing) / 2
 * centered gaps between spindles = maxSpacing
 *
 * Omni sample: inside 75 cm, width 2 cm, max 10 cm → n=6, even=9, end=6.5.
 */

import type { SpindleSpacingResult } from './types';

export const SOURCE_NOTE =
  'Omni spindle: n=floor(d/(w+smax)); even=(d−n w)/(n+1); centered ends=(d−n unit+smax)/2.';

export const DISCLAIMER =
  'Educational railing layout. Verify local code for maximum clear openings.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateSpindleSpacing(input: {
  insideDistanceCm: number;
  spindleWidthCm: number;
  maxSpacingCm: number;
  spacingOption: 'evenly' | 'centered' | 'both';
}): SpindleSpacingResult {
  if (!(input.insideDistanceCm > 0)) {
    throw new Error('Inside railing distance must be positive');
  }
  if (!(input.spindleWidthCm > 0)) {
    throw new Error('Spindle width must be positive');
  }
  if (!(input.maxSpacingCm > 0)) {
    throw new Error('Maximum spacing must be positive');
  }

  const unit = input.spindleWidthCm + input.maxSpacingCm;
  if (!(unit > 0)) throw new Error('Invalid unit length');
  if (input.insideDistanceCm < input.spindleWidthCm) {
    throw new Error('Inside distance too short for one spindle');
  }

  // Omni floor(d/unit) guarantees even spacing ≤ maxSpacing.
  const n = Math.floor(input.insideDistanceCm / unit);
  if (n < 1) {
    throw new Error('Cannot fit spindles within the maximum spacing');
  }

  const evenSpacingCm =
    (input.insideDistanceCm - n * input.spindleWidthCm) / (n + 1);
  const centeredEndSpacingCm =
    (input.insideDistanceCm - n * unit + input.maxSpacingCm) / 2;

  const wantEven =
    input.spacingOption === 'evenly' || input.spacingOption === 'both';
  const wantCentered =
    input.spacingOption === 'centered' || input.spacingOption === 'both';

  const parts: string[] = [`${n} spindles`];
  if (wantEven) parts.push(`even gap ${round(evenSpacingCm, 2)} cm`);
  if (wantCentered) {
    parts.push(
      `centered ends ${round(centeredEndSpacingCm, 2)} cm / gaps ${input.maxSpacingCm} cm`,
    );
  }

  return {
    spindleCount: n,
    unitLengthCm: round(unit, 4),
    evenSpacingCm: wantEven ? round(evenSpacingCm, 4) : null,
    centeredEndSpacingCm: wantCentered
      ? round(centeredEndSpacingCm, 4)
      : null,
    centeredGapCm: wantCentered ? round(input.maxSpacingCm, 4) : null,
    interpretation: `${parts.join(' · ')}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
