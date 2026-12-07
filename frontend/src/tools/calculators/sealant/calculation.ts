/**
 * Joint sealant takeoff (Omni Sealant Calculator).
 *
 * Vn (mL) = L(m)×1000 × W(mm) × D(mm) / 1000? Wait:
 * L in m, W/D in mm: volume cm³ = (L×100) × (W/10) × (D/10) = L×W×D
 * Since 1 cm³ = 1 mL: Vn = L_m × W_mm × D_mm  (numerically)
 *
 * Va = Vn / (1 − waste%/100)   [Omni contingency]
 * packages = ceil(Va / packageMl)
 *
 * Omni sample: L=12 m (=1200 cm), W=5 mm, D=10 mm → 600 mL;
 * 5% waste → 631.579 mL; 300 mL tubes → 3 packages.
 */

import type { SealantResult } from './types';

export const SOURCE_NOTE =
  'Omni sealant: Vn=L×W×D (m×mm×mm→mL); Va=Vn/(1−waste%); pkgs=ceil(Va/tube).';

export const DISCLAIMER =
  'Educational estimate. Adjust for irregular joints and fitting takeoffs.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateSealant(input: {
  lengthM: number;
  widthMm: number;
  depthMm: number;
  wastePct: number;
  packageMl: number;
  pricePerPackagePkr: number | null;
}): SealantResult {
  if (!(input.lengthM > 0)) throw new Error('Seal length must be positive');
  if (!(input.widthMm > 0) || !(input.depthMm > 0)) {
    throw new Error('Width and depth must be positive');
  }
  if (input.wastePct < 0 || input.wastePct >= 100) {
    throw new Error('Waste percent must be from 0 up to (but not including) 100');
  }
  if (!(input.packageMl > 0)) throw new Error('Package size must be positive');

  // L(m)*W(mm)*D(mm) = L*100 cm * W/10 cm * D/10 cm = L*W*D cm³ = mL
  const volumeMl = input.lengthM * input.widthMm * input.depthMm;
  const actualVolumeMl = volumeMl / (1 - input.wastePct / 100);
  const packages = Math.ceil(actualVolumeMl / input.packageMl);
  const totalCostPkr =
    input.pricePerPackagePkr === null
      ? null
      : round(packages * input.pricePerPackagePkr, 2);

  return {
    volumeMl: round(volumeMl, 4),
    actualVolumeMl: round(actualVolumeMl, 4),
    packages,
    totalCostPkr,
    interpretation: `${round(actualVolumeMl, 1)} mL actual · ${packages} × ${input.packageMl} mL` +
      (totalCostPkr === null ? '' : ` · ${totalCostPkr} PKR`) +
      '.',
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
