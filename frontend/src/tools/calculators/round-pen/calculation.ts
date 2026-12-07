/**
 * Round pen panels (Omni).
 * C = πD; panels = ceil(C / panelLength)
 * Linked: diameter ↔ circumference; panel length ↔ count
 * Source: https://www.omnicalculator.com/construction/round-pen
 */

import type { RoundPenResult } from './types';

export const SOURCE_NOTE =
  'Omni round pen: C=πD; panels=ceil(C/panel length).';

export const DISCLAIMER =
  'Educational pen takeoff. Verify gate/post overlap with your panel system.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function pack(
  diameterM: number,
  panelLengthM: number,
): RoundPenResult {
  if (!(diameterM > 0)) throw new Error('Diameter must be positive.');
  if (!(panelLengthM > 0)) throw new Error('Panel length must be positive.');
  const circumferenceM = Math.PI * diameterM;
  const panelCount = Math.ceil(circumferenceM / panelLengthM - 1e-12);
  return {
    diameterM: round(diameterM, 6),
    circumferenceM: round(circumferenceM, 6),
    panelLengthM: round(panelLengthM, 6),
    panelCount,
    interpretation: `${panelCount} panels of ${round(panelLengthM, 3)} m for Ø ${round(diameterM, 3)} m.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateRoundPen(input: {
  diameterM?: number | null;
  circumferenceM?: number | null;
  panelLengthM?: number | null;
  panelCount?: number | null;
}): RoundPenResult {
  let diameter =
    input.diameterM != null && input.diameterM > 0
      ? input.diameterM
      : input.circumferenceM != null && input.circumferenceM > 0
        ? input.circumferenceM / Math.PI
        : null;

  let panelLength =
    input.panelLengthM != null && input.panelLengthM > 0
      ? input.panelLengthM
      : null;

  if (
    diameter == null &&
    input.panelCount != null &&
    input.panelCount > 0 &&
    panelLength != null
  ) {
    // C ≈ panelCount × panelLength (using exact count as lower bound mid)
    diameter = (input.panelCount * panelLength) / Math.PI;
  }

  if (
    panelLength == null &&
    diameter != null &&
    input.panelCount != null &&
    input.panelCount > 0
  ) {
    panelLength = (Math.PI * diameter) / input.panelCount;
  }

  if (diameter == null || panelLength == null) {
    throw new Error(
      'Enter diameter or circumference, plus panel length (or count with one size field).',
    );
  }

  return pack(diameter, panelLength);
}
