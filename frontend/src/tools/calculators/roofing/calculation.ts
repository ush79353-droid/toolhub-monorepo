/**
 * Roofing Calculator — area from pitch/angle + material takeoff with waste/cost/packages.
 */

import type {
  AreaInput,
  AreaResult,
  MaterialInput,
  MaterialResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';
import {
  areaSymbol,
  formatNum,
  fromM2,
  toM2,
  toMeters,
  type AreaUnit,
} from './units';

export const PITCH_RISES = Array.from({ length: 25 }, (_, i) => i); // 0/12 … 24/12

export function calculateRoofPitchAngle(rise: number, run = 12): number {
  if (!(rise >= 0) || !(run > 0)) {
    throw new Error('Pitch rise/run must be valid.');
  }
  return (Math.atan(rise / run) * 180) / Math.PI;
}

export function calculateRoofSlopeFactorFromPitch(
  rise: number,
  run = 12,
): number {
  if (!(rise >= 0) || !(run > 0)) {
    throw new Error('Pitch rise/run must be valid.');
  }
  return Math.sqrt(1 + (rise / run) ** 2);
}

export function calculateRoofSlopeFactorFromAngle(angleDeg: number): number {
  if (!(angleDeg >= 0) || !(angleDeg < 90)) {
    throw new Error('Roof angle must be ≥ 0° and < 90°.');
  }
  const rad = (angleDeg * Math.PI) / 180;
  return 1 / Math.cos(rad);
}

export function calculateExtendedFootprintArea(
  baseAreaM2: number,
  eavesM: number,
): number {
  if (!(baseAreaM2 > 0)) throw new Error('Base area must be positive.');
  if (!(eavesM >= 0)) throw new Error('Eaves must be ≥ 0.');
  // Approximate square footprint: side = √A, then (side + 2E)²
  const side = Math.sqrt(baseAreaM2);
  return (side + 2 * eavesM) ** 2;
}

export function calculateRoofArea(
  baseAreaM2: number,
  slopeFactor: number,
  eavesM: number,
  useSquareApprox: boolean,
): { roofAreaM2: number; eavesApplied: boolean; eavesNote: string } {
  if (!(baseAreaM2 > 0)) throw new Error('House base area must be positive.');
  if (!(slopeFactor >= 1) || !Number.isFinite(slopeFactor)) {
    throw new Error('Invalid slope factor.');
  }

  if (eavesM > 0 && useSquareApprox) {
    const extended = calculateExtendedFootprintArea(baseAreaM2, eavesM);
    return {
      roofAreaM2: extended * slopeFactor,
      eavesApplied: true,
      eavesNote:
        'Eaves applied using approximate square footprint (side = √base area). Labelled estimate only—real L×W is more accurate.',
    };
  }

  return {
    roofAreaM2: baseAreaM2 * slopeFactor,
    eavesApplied: false,
    eavesNote:
      eavesM > 0
        ? 'Eaves stick-out was entered but not applied: footprint length and width are unknown. Enable approximate square footprint, or measure each roof plane.'
        : 'No eaves overhang applied.',
  };
}

export function slopeTableRow(rise: number): {
  pitch: string;
  angle: number;
  factor: number;
} {
  const angle = calculateRoofPitchAngle(rise);
  const factor = calculateRoofSlopeFactorFromPitch(rise);
  return {
    pitch: `${rise}/12`,
    angle: Number(angle.toFixed(1)),
    factor: Number(factor.toFixed(3)),
  };
}

export function calculateArea(input: AreaInput): AreaResult {
  const base = Number(input.baseArea);
  if (!Number.isFinite(base) || !(base > 0)) {
    throw new Error('Enter a positive house base area.');
  }
  const baseAreaM2 = toM2(base, input.baseUnit);
  const eavesRaw = input.eaves.trim() === '' ? 0 : Number(input.eaves);
  if (!Number.isFinite(eavesRaw) || eavesRaw < 0) {
    throw new Error('Eaves stick-out must be ≥ 0.');
  }
  const eavesM = toMeters(eavesRaw, input.eavesUnit);

  let slopeFactor: number;
  let angleDeg: number;
  let pitchRise: number | null;
  let pitchLabel: string;

  if (input.mode === 'pitch') {
    pitchRise = input.pitchRise;
    if (!Number.isInteger(pitchRise) || pitchRise < 0 || pitchRise > 24) {
      throw new Error('Select a roof pitch from 0/12 to 24/12.');
    }
    slopeFactor = calculateRoofSlopeFactorFromPitch(pitchRise);
    angleDeg = calculateRoofPitchAngle(pitchRise);
    pitchLabel = `${pitchRise}/12`;
  } else {
    angleDeg = Number(input.angleDeg);
    if (!Number.isFinite(angleDeg) || angleDeg < 0 || angleDeg >= 90) {
      throw new Error('Roof angle must be ≥ 0° and < 90°.');
    }
    slopeFactor = calculateRoofSlopeFactorFromAngle(angleDeg);
    pitchRise = null;
    pitchLabel = `${formatNum(angleDeg, 2)}°`;
  }

  const { roofAreaM2, eavesApplied, eavesNote } = calculateRoofArea(
    baseAreaM2,
    slopeFactor,
    eavesM,
    input.squareFootprintApprox,
  );

  const roofAreaDisplay = fromM2(roofAreaM2, input.baseUnit);
  const sym = areaSymbol(input.baseUnit);

  let cost: number | null = null;
  let costLabel: string | null = null;
  if (input.price.trim() !== '') {
    const price = Number(input.price);
    if (!Number.isFinite(price) || price < 0) {
      throw new Error('Price must be ≥ 0.');
    }
    const areaInPriceUnit = fromM2(roofAreaM2, input.priceUnit);
    cost = areaInPriceUnit * price;
    costLabel = `${formatNum(cost, 2)} (at ${formatNum(price, 4)} per ${areaSymbol(input.priceUnit)})`;
  }

  const primaryValue = `${formatNum(roofAreaDisplay, 4)} ${sym}`;
  const summaryText = [
    'Roofing Area Calculator — Omega Calculators',
    `House base: ${formatNum(base, 4)} ${sym}`,
    `Mode: ${input.mode === 'pitch' ? `pitch ${pitchLabel}` : `angle ${formatNum(angleDeg, 3)}°`}`,
    `Angle: ${formatNum(angleDeg, 3)}°`,
    `Slope factor: ${formatNum(slopeFactor, 6)}`,
    `Estimated roof area: ${primaryValue}`,
    eavesNote,
    costLabel ? `Estimated cost: ${costLabel}` : '',
    '',
    MODEL_NOTE,
    DISCLAIMER,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    baseAreaM2,
    baseAreaDisplay: base,
    baseUnit: input.baseUnit,
    pitchRise,
    pitchLabel,
    angleDeg,
    slopeFactor,
    eavesApplied,
    eavesNote,
    roofAreaM2,
    roofAreaDisplay,
    cost,
    costLabel,
    primaryLabel: 'Estimated roof surface area',
    primaryValue,
    summaryText,
  };
}

export function calculateMaterial(input: MaterialInput): MaterialResult {
  const roof = Number(input.roofArea);
  if (!Number.isFinite(roof) || !(roof > 0)) {
    throw new Error('Enter a positive roof area.');
  }
  const roofAreaM2 = toM2(roof, input.roofUnit);

  let wastePercent = 0;
  if (input.wasteEnabled) {
    wastePercent = Number(input.wastePercent);
    if (!Number.isFinite(wastePercent) || wastePercent < 0 || wastePercent > 100) {
      throw new Error('Waste allowance must be between 0 and 100%.');
    }
  }

  const wasteAreaM2 = roofAreaM2 * (wastePercent / 100);
  const requiredAreaM2 = roofAreaM2 + wasteAreaM2;
  const sym = areaSymbol(input.roofUnit);

  let cost: number | null = null;
  let costLabel: string | null = null;
  if (input.price.trim() !== '') {
    const price = Number(input.price);
    if (!Number.isFinite(price) || price < 0) {
      throw new Error('Price must be ≥ 0.');
    }
    const areaInPriceUnit = fromM2(requiredAreaM2, input.priceUnit);
    cost = areaInPriceUnit * price;
    costLabel = `${formatNum(cost, 2)} (at ${formatNum(price, 4)} per ${areaSymbol(input.priceUnit)})`;
  }

  let packages: number | null = null;
  if (input.packageEnabled) {
    const coverage = Number(input.coveragePerPackage);
    if (!Number.isFinite(coverage) || !(coverage > 0)) {
      throw new Error('Enter positive coverage per package.');
    }
    const coverageM2 = toM2(coverage, input.coverageUnit);
    packages = Math.ceil(requiredAreaM2 / coverageM2 - 1e-12);
  }

  const requiredDisplay = fromM2(requiredAreaM2, input.roofUnit);
  const primaryValue = `${formatNum(requiredDisplay, 4)} ${sym}`;
  const summaryText = [
    'Roofing Material Calculator — Omega Calculators',
    `Roof area: ${formatNum(roof, 4)} ${sym}`,
    `Waste: ${wastePercent}% (${formatNum(fromM2(wasteAreaM2, input.roofUnit), 4)} ${sym})`,
    `Required material area: ${primaryValue}`,
    costLabel ? `Estimated cost: ${costLabel}` : '',
    packages != null ? `Packages: ${packages}` : '',
    '',
    DISCLAIMER,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    roofAreaM2,
    roofAreaDisplay: roof,
    roofUnit: input.roofUnit,
    wastePercent,
    wasteAreaM2,
    wasteAreaDisplay: fromM2(wasteAreaM2, input.roofUnit),
    requiredAreaM2,
    requiredAreaDisplay: requiredDisplay,
    cost,
    costLabel,
    packages,
    primaryLabel: 'Required material area',
    primaryValue,
    summaryText,
  };
}

/** Transfer area result into material input (same unit as area result display). */
export function materialFromAreaResult(
  area: AreaResult,
  current: MaterialInput,
): MaterialInput {
  return {
    ...current,
    roofArea: String(fromM2(area.roofAreaM2, area.baseUnit)),
    roofUnit: area.baseUnit as AreaUnit,
  };
}
