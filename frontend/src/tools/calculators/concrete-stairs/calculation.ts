/**
 * Concrete stairs volume (Omni Concrete Stairs Calculator).
 * stepArea = t×r/2 (square risers)
 * angled: stepArea = (t+nosing)×r/2 with nosing = r·tan(θ) if angle given
 * carriage = √(t²+r²)×d_t
 * endArea = n×(stepArea+carriage); V = endArea×width
 * purchase = V×(1+waste/100)
 * Source: https://www.omnicalculator.com/construction/concrete-stairs
 * Example: n=4, t=25, r=20, d=10, w=100 → ≈0.228008 m³
 */

import type { ConcreteStairsResult } from './types';

export const SOURCE_NOTE =
  'Omni concrete stairs: n×(t·r/2 + √(t²+r²)·d_t)×width; angled adds nosing.';

export const DISCLAIMER =
  'Educational stair concrete estimate. Not a structural design.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateConcreteStairs(input: {
  steps: number;
  treadCm: number;
  riseCm: number;
  angledRisers: boolean;
  nosingCm?: number;
  riserAngleDeg?: number;
  throatCm: number;
  widthCm: number;
  wastePct: number;
}): ConcreteStairsResult {
  if (!(input.steps > 0) || !Number.isInteger(input.steps)) {
    throw new Error('Number of steps must be a positive whole number.');
  }
  if (!(input.treadCm > 0) || !(input.riseCm > 0)) {
    throw new Error('Tread and rise must be positive.');
  }
  if (!(input.throatCm > 0) || !(input.widthCm > 0)) {
    throw new Error('Throat depth and width must be positive.');
  }
  if (input.wastePct < 0) throw new Error('Waste must be non-negative.');

  let nosing = 0;
  if (input.angledRisers) {
    if (input.nosingCm !== undefined && input.nosingCm > 0) {
      nosing = input.nosingCm;
    } else if (
      input.riserAngleDeg !== undefined &&
      Number.isFinite(input.riserAngleDeg)
    ) {
      const rad = (input.riserAngleDeg * Math.PI) / 180;
      nosing = input.riseCm * Math.tan(rad);
    } else {
      throw new Error('Enter nosing depth or riser angle for angled risers.');
    }
    if (!(nosing >= 0)) throw new Error('Nosing must be non-negative.');
  }

  const stepArea =
    ((input.treadCm + nosing) * input.riseCm) / 2;
  const diagonal = Math.hypot(input.treadCm, input.riseCm);
  const carriage = diagonal * input.throatCm;
  const endArea = input.steps * (stepArea + carriage);
  const volumeCm3 = endArea * input.widthCm;
  const volumeM3 = volumeCm3 / 1e6;
  const purchaseVolumeM3 = volumeM3 * (1 + input.wastePct / 100);
  const staircaseLengthCm = input.steps * diagonal;
  const stairAngleDeg =
    (Math.atan2(input.riseCm, input.treadCm) * 180) / Math.PI;

  return {
    volumeM3: round(volumeM3, 6),
    purchaseVolumeM3: round(purchaseVolumeM3, 6),
    stairAngleDeg: round(stairAngleDeg, 4),
    staircaseLengthCm: round(staircaseLengthCm, 4),
    interpretation: `${round(volumeM3, 4)} m³ needed · purchase ${round(purchaseVolumeM3, 4)} m³ @${input.wastePct}% waste.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
