/**
 * Sonotube concrete volume / bags (Omni Sonotube Calculator).
 *
 * V = π × (d/2)² × h × quantity
 * Vwaste = V × (1 + waste%)
 * weight = Vwaste × density
 * bags = ceil(weight / bagKg)
 *
 * Mix-own educational 1:2:3 by volume of Vwaste (cement:sand:gravel).
 */

import type { SonotubeResult } from './types';

export const SOURCE_NOTE =
  'Omni Sonotube: V=πr²h×qty; waste on volume; bags=ceil(mass/bag).';

export const DISCLAIMER =
  'Educational estimate. Not footing or structural design.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateSonotube(input: {
  diameterM: number;
  heightM: number;
  quantity: number;
  mixMode: 'premixed' | 'mixOwn';
  densityKgM3: number;
  bagKg: number;
  wastePct: number;
  pricePerBagPkr: number | null;
}): SonotubeResult {
  if (!(input.diameterM > 0) || !(input.heightM > 0)) {
    throw new Error('Diameter and height must be positive');
  }
  if (!(input.quantity > 0) || !Number.isInteger(input.quantity)) {
    throw new Error('Quantity must be a positive whole number');
  }
  if (input.wastePct < 0) throw new Error('Waste percent must be non-negative');

  const r = input.diameterM / 2;
  const volumeM3 =
    Math.PI * r * r * input.heightM * input.quantity;
  const volumeWithWasteM3 = volumeM3 * (1 + input.wastePct / 100);

  let weightKg: number | null = null;
  let bags: number | null = null;
  let cementM3: number | null = null;
  let sandM3: number | null = null;
  let gravelM3: number | null = null;
  let totalCostPkr: number | null = null;

  if (input.mixMode === 'premixed') {
    if (!(input.densityKgM3 > 0)) throw new Error('Density must be positive');
    if (!(input.bagKg > 0)) throw new Error('Bag size must be positive');
    weightKg = volumeWithWasteM3 * input.densityKgM3;
    bags = Math.ceil(weightKg / input.bagKg);
    if (input.pricePerBagPkr !== null) {
      totalCostPkr = round(bags * input.pricePerBagPkr, 2);
    }
  } else {
    // 1:2:3 by volume
    const parts = 1 + 2 + 3;
    cementM3 = volumeWithWasteM3 * (1 / parts);
    sandM3 = volumeWithWasteM3 * (2 / parts);
    gravelM3 = volumeWithWasteM3 * (3 / parts);
  }

  return {
    diameterM: round(input.diameterM, 6),
    volumeM3: round(volumeM3, 6),
    volumeWithWasteM3: round(volumeWithWasteM3, 6),
    weightKg: weightKg == null ? null : round(weightKg, 4),
    bags,
    cementM3: cementM3 == null ? null : round(cementM3, 6),
    sandM3: sandM3 == null ? null : round(sandM3, 6),
    gravelM3: gravelM3 == null ? null : round(gravelM3, 6),
    totalCostPkr,
    interpretation:
      input.mixMode === 'premixed'
        ? `${round(volumeWithWasteM3, 4)} m³ · ${bags} × ${input.bagKg} kg bags` +
          (totalCostPkr == null ? '' : ` · ${totalCostPkr} PKR`) +
          '.'
        : `${round(volumeWithWasteM3, 4)} m³ mix (1:2:3) · cement ${round(cementM3!, 4)} m³.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
