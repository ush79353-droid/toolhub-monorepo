/**
 * Solid/pop rivet sizing (Omni construction rivet-size reference).
 * D_min = 3 × t_max; pick next standard shank ≥ D_min.
 * A = D × c; L = S + A.
 */

export type RivetHead = 'button' | 'countersunk';
export type RivetApplication = 'general' | 'boiler';

export interface StandardRivet {
  label: string;
  diameterMm: number;
  holeMinMm: number;
  holeMaxMm: number;
}

/** Omni standard shank + hole diameter chart (mm). */
export const STANDARD_RIVETS: readonly StandardRivet[] = [
  { label: '1/16"', diameterMm: 1.5875, holeMinMm: 1.5875, holeMaxMm: 1.7399 },
  { label: '3/32"', diameterMm: 2.38125, holeMinMm: 2.38125, holeMaxMm: 2.53365 },
  { label: '1/8"', diameterMm: 3.175, holeMinMm: 3.175, holeMaxMm: 3.3274 },
  { label: '5/32"', diameterMm: 3.96875, holeMinMm: 3.96875, holeMaxMm: 4.12115 },
  { label: '3/16"', diameterMm: 4.7625, holeMinMm: 4.7625, holeMaxMm: 4.9149 },
  { label: '7/32"', diameterMm: 5.55625, holeMinMm: 5.55625, holeMaxMm: 5.70865 },
  { label: '1/4"', diameterMm: 6.35, holeMinMm: 6.35, holeMaxMm: 6.5024 },
  { label: '9/32"', diameterMm: 7.14375, holeMinMm: 7.14375, holeMaxMm: 7.29615 },
  { label: '5/16"', diameterMm: 7.9375, holeMinMm: 7.9375, holeMaxMm: 8.0899 },
  { label: '11/32"', diameterMm: 8.73125, holeMinMm: 8.73125, holeMaxMm: 8.88365 },
  { label: '3/8"', diameterMm: 9.525, holeMinMm: 9.525, holeMaxMm: 9.6774 },
  { label: '13/32"', diameterMm: 10.31875, holeMinMm: 10.31875, holeMaxMm: 10.47115 },
  { label: '1/2"', diameterMm: 12.7, holeMinMm: 12.7, holeMaxMm: 12.8524 },
  { label: '5/8"', diameterMm: 15.875, holeMinMm: 15.875, holeMaxMm: 16.0274 },
  { label: '3/4"', diameterMm: 19.05, holeMinMm: 19.05, holeMaxMm: 19.2024 },
  { label: '7/8"', diameterMm: 22.225, holeMinMm: 22.225, holeMaxMm: 22.3774 },
  { label: '1"', diameterMm: 25.4, holeMinMm: 25.4, holeMaxMm: 25.5524 },
  { label: '1-1/8"', diameterMm: 28.575, holeMinMm: 28.575, holeMaxMm: 28.7274 },
  { label: '1-1/4"', diameterMm: 31.75, holeMinMm: 31.75, holeMaxMm: 31.9024 },
  { label: '1-3/8"', diameterMm: 34.925, holeMinMm: 34.925, holeMaxMm: 35.0774 },
  { label: '1-1/2"', diameterMm: 38.1, holeMinMm: 38.1, holeMaxMm: 38.2524 },
  { label: '1-5/8"', diameterMm: 41.275, holeMinMm: 41.275, holeMaxMm: 41.4274 },
];

export interface RivetSizeResult {
  minDiameterMm: number;
  selected: StandardRivet;
  allowanceMm: number;
  clampingThicknessMm: number;
  shankLengthMm: number;
  multiplierC: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export const SOURCE_NOTE =
  'Omni rivet-size chart: D_min=3·t_max; A=D·c; L=S+A; hole min/max from reference table.';

export const DISCLAIMER =
  'Educational sizing estimate. Verify against manufacturer grip range and applicable code.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function closingHeadMultiplier(
  head: RivetHead,
  application: RivetApplication,
  diameterMm: number,
): number {
  if (head === 'countersunk') return 0.5;
  if (application === 'boiler') {
    return diameterMm <= 20 ? 1.7 : 1.8;
  }
  return diameterMm <= 20 ? 1.5 : 1.6;
}

export function selectStandardRivet(minDiameterMm: number): StandardRivet {
  const found = STANDARD_RIVETS.find((r) => r.diameterMm >= minDiameterMm);
  if (!found) {
    throw new Error(
      'Minimum diameter exceeds the largest standard rivet in the reference chart.',
    );
  }
  return found;
}

export function calculateRivetSize(input: {
  thickestMm: number;
  otherPlatesMm: number;
  head: RivetHead;
  application: RivetApplication;
}): RivetSizeResult {
  if (!(input.thickestMm > 0)) {
    throw new Error('Thickest plate thickness must be positive.');
  }
  if (!(input.otherPlatesMm >= 0)) {
    throw new Error('Other plates thickness cannot be negative.');
  }

  const minDiameterMm = 3 * input.thickestMm;
  const selected = selectStandardRivet(minDiameterMm);
  const multiplierC = closingHeadMultiplier(
    input.head,
    input.application,
    selected.diameterMm,
  );
  const allowanceMm = selected.diameterMm * multiplierC;
  const clampingThicknessMm = input.thickestMm + input.otherPlatesMm;
  const shankLengthMm = clampingThicknessMm + allowanceMm;

  return {
    minDiameterMm: round(minDiameterMm, 5),
    selected,
    allowanceMm: round(allowanceMm, 5),
    clampingThicknessMm: round(clampingThicknessMm, 5),
    shankLengthMm: round(shankLengthMm, 5),
    multiplierC,
    interpretation: `D_min ${round(minDiameterMm, 3)} mm → ${selected.label} (${selected.diameterMm} mm); L = ${round(shankLengthMm, 3)} mm.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
