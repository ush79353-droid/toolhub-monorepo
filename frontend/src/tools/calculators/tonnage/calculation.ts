/**
 * Aggregate tonnage (Omni).
 * V = A × d; W(t) = V × γ × 0.001
 */

import type { TonnageResult } from './types';

export const SOURCE_NOTE =
  'Omni tonnage: V=A×depth; tonnes=V×unitWeight×0.001. Aggregate base course default 2,242.6 kg/m³.';

export const DISCLAIMER =
  'Educational estimate. No moisture or compaction correction unless you adjust density/waste.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateTonnage(input: {
  areaM2: number;
  depthM: number;
  densityKgM3: number;
  wastePct: number;
  pricePerTonne: number | null;
}): TonnageResult {
  if (!(input.areaM2 > 0)) throw new Error('Area must be positive');
  if (!(input.depthM > 0)) throw new Error('Depth must be positive');
  if (!(input.densityKgM3 > 0)) throw new Error('Unit weight must be positive');
  if (input.wastePct < 0) throw new Error('Waste percent must be non-negative');

  const volumeM3 = input.areaM2 * input.depthM;
  const massKg = volumeM3 * input.densityKgM3;
  const tonnageT = massKg * 0.001;
  const tonnageWithWasteT = tonnageT * (1 + input.wastePct / 100);
  const totalCost =
    input.pricePerTonne == null
      ? null
      : round(tonnageWithWasteT * input.pricePerTonne, 2);

  return {
    areaM2: round(input.areaM2, 6),
    volumeM3: round(volumeM3, 6),
    densityKgM3: round(input.densityKgM3, 4),
    massKg: round(massKg, 4),
    tonnageT: round(tonnageT, 6),
    tonnageWithWasteT: round(tonnageWithWasteT, 6),
    totalCost,
    interpretation: `${round(tonnageWithWasteT, 3)} t` +
      (input.wastePct > 0 ? ` (incl. ${input.wastePct}% waste)` : '') +
      (totalCost == null ? '' : ` · ${totalCost} PKR`),
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
