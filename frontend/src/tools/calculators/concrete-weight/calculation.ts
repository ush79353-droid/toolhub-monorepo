/**
 * Concrete weight (Omni Concrete Weight Calculator).
 * weight = volume × density
 * Densities (kg/m³): Asphalt 2243, Gravel 2404, Portland-Limestone 2371,
 * Portland 2300, Reinforced 2500
 * Source: https://www.omnicalculator.com/construction/concrete-weight
 */

import type { ConcreteMaterialId, ConcreteWeightResult } from './types';

export const SOURCE_NOTE =
  'Omni concrete weight: weight=volume×density; five listed material densities.';

export const DISCLAIMER =
  'Educational material density estimate. Verify mix density for design.';

export const CONCRETE_MATERIALS: Record<
  ConcreteMaterialId,
  { label: string; densityKgM3: number }
> = {
  asphalt: { label: 'Asphalt', densityKgM3: 2243 },
  gravel: { label: 'Gravel', densityKgM3: 2404 },
  portland_limestone: {
    label: 'Portland-Limestone',
    densityKgM3: 2371,
  },
  portland: { label: 'Portland', densityKgM3: 2300 },
  reinforced: { label: 'Reinforced', densityKgM3: 2500 },
};

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateConcreteWeight(input: {
  volumeM3: number;
  densityKgM3: number;
  densityOverridden: boolean;
  materialId: ConcreteMaterialId;
}): ConcreteWeightResult {
  if (!(input.volumeM3 > 0)) throw new Error('Volume must be positive.');
  if (!(input.densityKgM3 > 0)) throw new Error('Density must be positive.');

  const weightKg = input.volumeM3 * input.densityKgM3;
  const label = CONCRETE_MATERIALS[input.materialId].label;

  return {
    weightKg: round(weightKg, 4),
    densityKgM3: round(input.densityKgM3, 4),
    densityOverridden: input.densityOverridden,
    interpretation: `${round(weightKg, 2)} kg for ${round(input.volumeM3, 4)} m³ of ${label}${input.densityOverridden ? ' (custom density)' : ''}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
