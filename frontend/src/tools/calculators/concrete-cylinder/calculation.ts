/**
 * Concrete cylinder volume / bags / site mix (Omni Concrete Cylinder).
 * V_cm3 = π (d/2)² h × quantity
 * withWaste = V × (1 + waste%/100)
 * Premix: weightKg = (withWaste/1e6) × densityKg/m³; bags = ceil(weight/bag)
 * Site mix: split withWaste cm³ by cement:sand:gravel parts
 */

import type {
  ConcreteCylinderResult,
  CylinderMixId,
  SupplyMode,
} from './types';

export const SOURCE_NOTE =
  'Omni concrete cylinder: V=π(d/2)²h cm³; premix bags from ρ×V(1+waste).';

export const DISCLAIMER =
  'Educational cylinder concrete estimate. Not a structural design.';

export const CYLINDER_MIXES: Record<
  CylinderMixId,
  { c: number; s: number; g: number; label: string }
> = {
  '1:5:10': { c: 1, s: 5, g: 10, label: '1:5:10 (5 MPa)' },
  '1:4:8': { c: 1, s: 4, g: 8, label: '1:4:8 (7.5 MPa)' },
  '1:3:6': { c: 1, s: 3, g: 6, label: '1:3:6 (10 MPa)' },
  '1:2:4': { c: 1, s: 2, g: 4, label: '1:2:4 (15 MPa)' },
  '1:1.5:3': { c: 1, s: 1.5, g: 3, label: '1:1.5:3 (20 MPa)' },
};

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateConcreteCylinder(input: {
  diameterCm: number;
  heightCm: number;
  quantity: number;
  supplyMode: SupplyMode;
  densityKgM3: number;
  bagSizeKg: number;
  wastePct: number;
  mixId: CylinderMixId;
  pricePerBagPkr?: number;
}): ConcreteCylinderResult {
  if (!(input.diameterCm > 0)) throw new Error('Diameter must be positive.');
  if (!(input.heightCm > 0)) throw new Error('Height must be positive.');
  if (!(input.quantity > 0) || !Number.isInteger(input.quantity)) {
    throw new Error('Quantity must be a positive whole number.');
  }
  if (input.wastePct < 0) throw new Error('Waste must be non-negative.');

  const r = input.diameterCm / 2;
  const oneCm3 = Math.PI * r * r * input.heightCm;
  const volumeCm3 = oneCm3 * input.quantity;
  const volumeWithWasteCm3 = volumeCm3 * (1 + input.wastePct / 100);

  let weightKg: number | null = null;
  let bagsNeeded: number | null = null;
  let cementVolumeCm3: number | null = null;
  let sandVolumeCm3: number | null = null;
  let gravelVolumeCm3: number | null = null;
  let totalCostPkr: number | null = null;

  if (input.supplyMode === 'premix') {
    if (!(input.densityKgM3 > 0)) throw new Error('Density must be positive.');
    if (!(input.bagSizeKg > 0)) throw new Error('Bag size must be positive.');
    const volumeM3 = volumeWithWasteCm3 / 1e6;
    weightKg = volumeM3 * input.densityKgM3;
    bagsNeeded = Math.ceil(weightKg / input.bagSizeKg - 1e-12);
    if (input.pricePerBagPkr !== undefined && input.pricePerBagPkr >= 0) {
      totalCostPkr = round(bagsNeeded * input.pricePerBagPkr, 2);
    }
  } else {
    const m = CYLINDER_MIXES[input.mixId];
    const parts = m.c + m.s + m.g;
    cementVolumeCm3 = volumeWithWasteCm3 * (m.c / parts);
    sandVolumeCm3 = volumeWithWasteCm3 * (m.s / parts);
    gravelVolumeCm3 = volumeWithWasteCm3 * (m.g / parts);
  }

  return {
    volumeCm3: round(volumeCm3, 4),
    volumeWithWasteCm3: round(volumeWithWasteCm3, 4),
    weightKg: weightKg === null ? null : round(weightKg, 4),
    bagsNeeded,
    cementVolumeCm3:
      cementVolumeCm3 === null ? null : round(cementVolumeCm3, 4),
    sandVolumeCm3: sandVolumeCm3 === null ? null : round(sandVolumeCm3, 4),
    gravelVolumeCm3:
      gravelVolumeCm3 === null ? null : round(gravelVolumeCm3, 4),
    totalCostPkr,
    interpretation:
      input.supplyMode === 'premix'
        ? `${round(volumeCm3, 2)} cm³ · ${bagsNeeded} bags @${input.wastePct}% waste.`
        : `${round(volumeCm3, 2)} cm³ · site mix ${CYLINDER_MIXES[input.mixId].label}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
