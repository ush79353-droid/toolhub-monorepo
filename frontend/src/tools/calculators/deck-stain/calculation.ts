/**
 * Deck stain volume (Omni construction deck-stain calculator).
 *
 * floor = L × W
 * railing (with) = railingLength × railingHeight   (Omni simple estimate)
 * railing (custom) = user area
 * steps = N × stepWidth × 1 ft tread depth         (Omni default tread depth)
 * gallons = (totalAreaFt2 × coats) / coverageFt2PerGal
 *
 * FAQ fixture: 20×20 ft, 1 coat, 175 ft²/gal → 400/175 ≈ 2.286 gal
 *
 * Source: https://www.omnicalculator.com/construction/deck-stain
 */

import type { AreaUnit, DeckStainResult, LengthUnit } from './types';

export const SOURCE_NOTE =
  'Omni deck stain: total area = floor + optional railing + optional steps; stain gal = area × coats / coverage (default 175 ft²/gal).';

export const DISCLAIMER =
  'Educational estimate. Wood porosity, brand coverage, and waste can change how much stain you need.';

export const DEFAULT_TREAD_DEPTH_FT = 1;

const FT2_TO_M2 = 0.09290304;
const GAL_TO_L = 3.785411784;

export function lengthToFeet(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'ft':
      return value;
    case 'in':
      return value / 12;
    case 'm':
      return value / 0.3048;
    case 'cm':
      return value / 30.48;
    default:
      throw new Error('Invalid length unit');
  }
}

export function areaToFt2(value: number, unit: AreaUnit): number {
  return unit === 'ft2' ? value : value / FT2_TO_M2;
}

export function coverageToFt2PerGal(
  value: number,
  unit: 'ft2_gal' | 'm2_l',
): number {
  if (unit === 'ft2_gal') return value;
  // m²/L → ft²/gal: (m²/L) * (1/FT2_TO_M2) * GAL_TO_L
  return (value / FT2_TO_M2) * GAL_TO_L;
}

export function calculateDeckStain(input: {
  floorLengthFt: number;
  floorWidthFt: number;
  railingAreaFt2: number;
  stepsAreaFt2: number;
  coats: number;
  coverageFt2PerGal: number;
}): DeckStainResult {
  if (!(input.floorLengthFt > 0) || !(input.floorWidthFt > 0)) {
    throw new Error('Floor length and width must be positive');
  }
  if (!(input.railingAreaFt2 >= 0) || !(input.stepsAreaFt2 >= 0)) {
    throw new Error('Railing and steps areas must be non-negative');
  }
  if (!(input.coats > 0) || !Number.isFinite(input.coats)) {
    throw new Error('Coats must be positive');
  }
  if (!(input.coverageFt2PerGal > 0)) {
    throw new Error('Coverage must be positive');
  }

  const floorAreaFt2 = input.floorLengthFt * input.floorWidthFt;
  const totalAreaFt2 =
    floorAreaFt2 + input.railingAreaFt2 + input.stepsAreaFt2;
  const gallons = (totalAreaFt2 * input.coats) / input.coverageFt2PerGal;
  const liters = gallons * GAL_TO_L;

  return {
    floorAreaFt2: Math.round(floorAreaFt2 * 1000) / 1000,
    railingAreaFt2: Math.round(input.railingAreaFt2 * 1000) / 1000,
    stepsAreaFt2: Math.round(input.stepsAreaFt2 * 1000) / 1000,
    totalAreaFt2: Math.round(totalAreaFt2 * 1000) / 1000,
    gallons: Math.round(gallons * 1000) / 1000,
    liters: Math.round(liters * 1000) / 1000,
    coats: input.coats,
    coverageFt2PerGal: input.coverageFt2PerGal,
    interpretation: `${totalAreaFt2.toFixed(1)} ft² × ${input.coats} coat(s) ÷ ${input.coverageFt2PerGal} ft²/gal ≈ ${gallons.toFixed(3)} US gal (${liters.toFixed(2)} L).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
