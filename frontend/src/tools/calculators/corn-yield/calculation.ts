/**
 * Corn yield from a 1/1000-acre sample (Omni).
 * yield_per_acre = (KPE × ears × 1000) / kernels_per_bushel
 * total = yield_per_acre × field_acres
 * Kernels/bushel: small 120k, medium 90k, large 80k.
 * https://www.omnicalculator.com/biology/corn-yield
 */

import type { CornKernelSize, CornYieldResult } from './types';

export const KERNELS_PER_BUSHEL: Record<CornKernelSize, number> = {
  small: 120_000,
  medium: 90_000,
  large: 80_000,
};

export const SOURCE_NOTE =
  'Omni 1/1000-acre sample: bu/ac = (KPE×ears×1000)/kernels_per_bushel; small/medium/large = 120k/90k/80k kernels/bu.';

export const DISCLAIMER =
  'Field estimate only — moisture, shelling losses, and sampling error are not modeled.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateCornYield(input: {
  kernelsPerEar: number;
  earsInSample: number;
  fieldAcres: number;
  kernelSize: CornKernelSize;
  pricePerBushel?: number | null;
}): CornYieldResult {
  const { kernelsPerEar, earsInSample, fieldAcres, kernelSize } = input;
  if (!(kernelsPerEar > 0) || !Number.isFinite(kernelsPerEar)) {
    throw new Error('Kernels per ear must be a positive number.');
  }
  if (!(earsInSample > 0) || !Number.isFinite(earsInSample)) {
    throw new Error('Ears in sample must be a positive number.');
  }
  if (!(fieldAcres > 0) || !Number.isFinite(fieldAcres)) {
    throw new Error('Field size must be a positive number (acres).');
  }

  const kpb = KERNELS_PER_BUSHEL[kernelSize];
  const yieldPerAcreBu = (kernelsPerEar * earsInSample * 1000) / kpb;
  const totalYieldBu = yieldPerAcreBu * fieldAcres;

  const price = input.pricePerBushel ?? null;
  const profit =
    price != null && Number.isFinite(price)
      ? totalYieldBu * price
      : null;

  return {
    yieldPerAcreBu: round(yieldPerAcreBu, 4),
    totalYieldBu: round(totalYieldBu, 4),
    profit: profit == null ? null : round(profit, 2),
    interpretation: `≈ ${round(yieldPerAcreBu, 2)} bu/ac; total ≈ ${round(totalYieldBu, 2)} bu (${kernelSize} kernels @ ${kpb.toLocaleString()} /bu).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
