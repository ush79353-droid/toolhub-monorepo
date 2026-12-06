/**
 * Epoxy coating volume (Omni Construction Epoxy).
 *
 * Rectangular: V = L × W × t  (consistent units)
 * Circular: V = π × (D/2)² × t
 *
 * Prompt units: thickness mm, surface cm → volume mL (1 cm³ = 1 mL).
 * t_cm = thicknessMm / 10.
 *
 * Example: 30×15 cm × 10 mm (=1 cm) → 450 mL.
 */

import type { EpoxyResult, EpoxyShape } from './types';

export const SOURCE_NOTE =
  'Omni epoxy: volume = area × coating thickness (1 cm³ = 1 mL).';

export const DISCLAIMER =
  'Educational epoxy volume estimate. Indents, waste, and mix ratios are not included.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateEpoxy(input: {
  shape: EpoxyShape;
  thicknessMm: number;
  lengthCm: number | null;
  widthCm: number | null;
  diameterCm: number | null;
}): EpoxyResult {
  if (!(input.thicknessMm > 0)) {
    throw new Error('Coating thickness must be positive');
  }
  const tCm = input.thicknessMm / 10;
  let areaCm2: number;
  if (input.shape === 'rectangular') {
    if (
      input.lengthCm === null ||
      input.widthCm === null ||
      !(input.lengthCm > 0) ||
      !(input.widthCm > 0)
    ) {
      throw new Error('Length and width must be positive');
    }
    areaCm2 = input.lengthCm * input.widthCm;
  } else {
    if (input.diameterCm === null || !(input.diameterCm > 0)) {
      throw new Error('Diameter must be positive');
    }
    const r = input.diameterCm / 2;
    areaCm2 = Math.PI * r * r;
  }
  const volumeMl = areaCm2 * tCm;
  return {
    areaCm2: round(areaCm2, 4),
    volumeMl: round(volumeMl, 4),
    volumeL: round(volumeMl / 1000, 6),
    interpretation: `${round(volumeMl, 2)} mL (${round(volumeMl / 1000, 4)} L) of epoxy for ${round(areaCm2, 2)} cm².`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
