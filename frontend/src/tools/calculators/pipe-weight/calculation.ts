/**
 * Pipe weight — hollow cylinder (Omni Construction Pipe Weight).
 *
 * Di = Do − 2t (when wall thickness given)
 * V = (π/4) × (Do² − Di²) × L
 * W = V × ρ
 * linear density μ = W / L
 *
 * Prompt default: mild steel ρ = 7.88 g/cm³.
 * Omni FAQ (7850 kg/m³): Do=10 cm, t=1 cm, L=10 m → V≈0.02827 m³ → 221.95 kg.
 */

import type { PipeWeightResult } from './types';

export const SOURCE_NOTE =
  'Omni pipe weight: V=(π/4)(Do²−Di²)L; Di=Do−2t; W=V×ρ. Mild steel 7.88 g/cm³.';

export const DISCLAIMER =
  'Educational estimate. Schedules, coatings, and tolerances change real mass.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function resolvePipeDiameters(input: {
  outerDiameterCm: number;
  innerDiameterCm: number | null;
  wallThicknessCm: number | null;
}): { Do: number; Di: number; t: number } {
  const Do = input.outerDiameterCm;
  if (!(Do > 0)) throw new Error('Outer diameter must be positive');

  let Di = input.innerDiameterCm;
  let t = input.wallThicknessCm;

  if (Di !== null && t !== null) {
    const expected = (Do - Di) / 2;
    if (Math.abs(expected - t) > 1e-6) {
      // Prefer Do + t; recompute Di
      Di = Do - 2 * t;
    }
  } else if (Di === null && t !== null) {
    Di = Do - 2 * t;
  } else if (t === null && Di !== null) {
    t = (Do - Di) / 2;
  } else {
    throw new Error('Enter wall thickness or inner diameter');
  }

  if (!(Di > 0)) throw new Error('Inner diameter must be positive');
  if (!(Di < Do)) throw new Error('Outer diameter must exceed inner diameter');
  if (!(t! > 0)) throw new Error('Wall thickness must be positive');

  return { Do, Di, t: t! };
}

export function calculatePipeWeight(input: {
  densityGCm3: number;
  outerDiameterCm: number;
  innerDiameterCm: number | null;
  wallThicknessCm: number | null;
  lengthM: number;
  quantity: number;
}): PipeWeightResult {
  if (!(input.densityGCm3 > 0)) throw new Error('Density must be positive');
  if (!(input.lengthM > 0)) throw new Error('Length must be positive');
  if (!(input.quantity > 0)) throw new Error('Quantity must be positive');

  const { Do, Di, t } = resolvePipeDiameters(input);
  const lengthCm = input.lengthM * 100;
  const volumeCm3 = (Math.PI / 4) * (Do * Do - Di * Di) * lengthCm;
  const volumeM3 = volumeCm3 / 1e6;
  const weightPerPipeKg = (volumeCm3 * input.densityGCm3) / 1000;
  const linearDensityKgM = weightPerPipeKg / input.lengthM;
  const totalWeightKg = weightPerPipeKg * input.quantity;

  return {
    densityGCm3: round(input.densityGCm3, 6),
    outerDiameterCm: round(Do, 6),
    innerDiameterCm: round(Di, 6),
    wallThicknessCm: round(t, 6),
    volumeCm3: round(volumeCm3, 4),
    volumeM3: round(volumeM3, 9),
    linearDensityKgM: round(linearDensityKgM, 6),
    weightPerPipeKg: round(weightPerPipeKg, 4),
    quantity: round(input.quantity, 4),
    totalWeightKg: round(totalWeightKg, 4),
    interpretation: `${round(weightPerPipeKg, 2)} kg/pipe · ${round(linearDensityKgM, 3)} kg/m${
      input.quantity === 1 ? '' : ` · ${round(totalWeightKg, 2)} kg total`
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
