/**
 * Concrete column volume / bags / site mix (Omni Concrete Column Calculator).
 * Round: V = π d² h / 4
 * Rectangular: V = b × d × h
 * Square: V = side² × h
 * Total = V × quantity; withWaste = total × (1+waste%/100)
 * Premix: weight = ρ × withWaste; bags = ceil(weight/bag)
 * Site mix: split withWaste by cement:sand:gravel parts (Omni example on volume)
 */

import type {
  ColumnMixId,
  ColumnShape,
  ConcreteColumnResult,
  SupplyMode,
} from './types';

export const SOURCE_NOTE =
  'Omni concrete column: round V=πd²h/4; rect b·d·h; square s²·h; premix bags from ρ×V(1+waste).';

export const DISCLAIMER =
  'Educational column concrete estimate. Not a structural design.';

export const COLUMN_MIXES: Record<
  ColumnMixId,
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

export function calculateConcreteColumn(input: {
  shape: ColumnShape;
  diameterM?: number;
  rectWidthM?: number;
  rectDepthM?: number;
  squareSideM?: number;
  heightM: number;
  quantity: number;
  supplyMode: SupplyMode;
  densityKgM3: number;
  bagSizeKg: number;
  wastePct: number;
  mixId: ColumnMixId;
  pricePerBagPkr?: number;
}): ConcreteColumnResult {
  if (!(input.heightM > 0)) throw new Error('Height must be positive.');
  if (!(input.quantity > 0) || !Number.isInteger(input.quantity)) {
    throw new Error('Quantity must be a positive whole number.');
  }
  if (input.wastePct < 0) throw new Error('Waste must be non-negative.');

  let oneM3: number;
  if (input.shape === 'round') {
    if (!(input.diameterM! > 0)) throw new Error('Diameter must be positive.');
    const r = input.diameterM! / 2;
    oneM3 = Math.PI * r * r * input.heightM;
  } else if (input.shape === 'rectangular') {
    if (!(input.rectWidthM! > 0) || !(input.rectDepthM! > 0)) {
      throw new Error('Rectangular sides must be positive.');
    }
    oneM3 = input.rectWidthM! * input.rectDepthM! * input.heightM;
  } else {
    if (!(input.squareSideM! > 0)) {
      throw new Error('Square side must be positive.');
    }
    oneM3 = input.squareSideM! * input.squareSideM! * input.heightM;
  }

  const volumeM3 = oneM3 * input.quantity;
  const volumeWithWasteM3 = volumeM3 * (1 + input.wastePct / 100);

  let weightKg: number | null = null;
  let bagsNeeded: number | null = null;
  let cementVolumeM3: number | null = null;
  let sandVolumeM3: number | null = null;
  let gravelVolumeM3: number | null = null;
  let totalCostPkr: number | null = null;

  if (input.supplyMode === 'premix') {
    if (!(input.densityKgM3 > 0)) throw new Error('Density must be positive.');
    if (!(input.bagSizeKg > 0)) throw new Error('Bag size must be positive.');
    weightKg = volumeWithWasteM3 * input.densityKgM3;
    bagsNeeded = Math.ceil(weightKg / input.bagSizeKg - 1e-12);
    if (input.pricePerBagPkr !== undefined && input.pricePerBagPkr >= 0) {
      totalCostPkr = round(bagsNeeded * input.pricePerBagPkr, 2);
    }
  } else {
    const m = COLUMN_MIXES[input.mixId];
    const parts = m.c + m.s + m.g;
    cementVolumeM3 = volumeWithWasteM3 * (m.c / parts);
    sandVolumeM3 = volumeWithWasteM3 * (m.s / parts);
    gravelVolumeM3 = volumeWithWasteM3 * (m.g / parts);
  }

  return {
    volumeM3: round(volumeM3, 6),
    volumeWithWasteM3: round(volumeWithWasteM3, 6),
    weightKg: weightKg === null ? null : round(weightKg, 4),
    bagsNeeded,
    cementVolumeM3:
      cementVolumeM3 === null ? null : round(cementVolumeM3, 6),
    sandVolumeM3: sandVolumeM3 === null ? null : round(sandVolumeM3, 6),
    gravelVolumeM3:
      gravelVolumeM3 === null ? null : round(gravelVolumeM3, 6),
    totalCostPkr,
    interpretation:
      input.supplyMode === 'premix'
        ? `${round(volumeM3, 4)} m³ · ${bagsNeeded} bags @${input.wastePct}% waste.`
        : `${round(volumeM3, 4)} m³ · site mix ${COLUMN_MIXES[input.mixId].label}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
