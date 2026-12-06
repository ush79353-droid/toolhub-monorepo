/**
 * Chicken coop minimum floor area (Omni construction worksheet).
 *
 * total ft² = regular × rate_regular + bantam × rate_bantam
 *
 * Daytime location rates (ft² per bird), Omni table:
 *   Coop: Regular 10, Bantam 4
 *   Run:  Regular  4, Bantam 2
 *   Yard: Regular  3, Bantam 1
 *
 * Fixture: 10 regular + 12 bantam on Run → 40 + 24 = 64 ft²
 *
 * Source: https://www.omnicalculator.com/construction/chicken-coop-size
 */

import type { AreaUnit, ChickenCoopSizeResult, DayLocation } from './types';

export const SOURCE_NOTE =
  'Omni minimum coop floor: Coop 10/4, Run 4/2, Yard 3/1 ft² per regular/bantam bird. Result is coop floor only, not run or yard area.';

export const DISCLAIMER =
  'Educational animal-husbandry estimate. Local ordinances, breed behavior, and ventilation needs may require more space.';

/** [regularFt2, bantamFt2] */
export const SPACE_FT2: Record<DayLocation, readonly [number, number]> = {
  coop: [10, 4],
  run: [4, 2],
  yard: [3, 1],
};

const FT2_TO_M2 = 0.09290304;

export function calculateChickenCoopSize(input: {
  dayLocation: DayLocation;
  regularCount: number;
  bantamCount: number;
  areaUnit: AreaUnit;
}): ChickenCoopSizeResult {
  if (
    !Number.isInteger(input.regularCount) ||
    input.regularCount < 0 ||
    !Number.isInteger(input.bantamCount) ||
    input.bantamCount < 0
  ) {
    throw new Error('Bird counts must be non-negative whole numbers');
  }
  if (input.regularCount === 0 && input.bantamCount === 0) {
    throw new Error('Enter at least one chicken');
  }

  const [regularRateFt2, bantamRateFt2] = SPACE_FT2[input.dayLocation];
  const areaFt2 =
    input.regularCount * regularRateFt2 + input.bantamCount * bantamRateFt2;
  const areaM2 = areaFt2 * FT2_TO_M2;
  const displayArea =
    input.areaUnit === 'm2'
      ? Math.round(areaM2 * 1000) / 1000
      : Math.round(areaFt2 * 1000) / 1000;

  return {
    areaFt2: Math.round(areaFt2 * 1000) / 1000,
    areaM2: Math.round(areaM2 * 1000) / 1000,
    displayArea,
    areaUnit: input.areaUnit,
    regularRateFt2,
    bantamRateFt2,
    interpretation: `Minimum coop floor ≈ ${areaFt2} ft² (${areaM2.toFixed(2)} m²) using ${regularRateFt2}/${bantamRateFt2} ft² per regular/bantam bird (${input.dayLocation}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
