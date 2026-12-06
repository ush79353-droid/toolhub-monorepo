/**
 * Air conditioner room-size (BTU / watt) worksheet.
 *
 * ENERGY STAR room-AC capacity chart (sq ft → BTU/h) with adjustments:
 *   +1,000 BTU/h per foot of ceiling above 8 ft
 *   +600 BTU/h per occupant beyond the first two
 *   +4,000 BTU/h for kitchens
 *   ×0.9 heavily shaded / ×1.1 very sunny
 *
 * 1 W ≈ 3.412142 BTU/h → watts = BTU/h ÷ 3.412142
 *
 * Sources:
 * - ENERGY STAR Room Air Conditioners sizing chart
 *   https://www.energystar.gov/products/room_air_conditioners
 * - Omni Calculator air-conditioner room size / BTU calculator
 *
 * Educational sizing aid only — not ACCA Manual J.
 */

import type {
  AcRoomSizeResult,
  AreaUnit,
  CapacityUnit,
  LengthUnit,
  Mode,
  RoomType,
  Sunlight,
} from './types';

export const STANDARD_CEILING_FT = 8;
export const EXTRA_CEILING_BTU_PER_FT = 1_000;
export const EXTRA_PERSON_BTU = 600;
export const KITCHEN_BTU = 4_000;
export const BTU_PER_WATT = 3.412142;

export const ENERGY_STAR_CAPACITY_TABLE: ReadonlyArray<{
  minSqFt: number;
  maxSqFt: number;
  btu: number;
}> = [
  { minSqFt: 0, maxSqFt: 100, btu: 5_000 },
  { minSqFt: 100, maxSqFt: 150, btu: 5_000 },
  { minSqFt: 150, maxSqFt: 250, btu: 6_000 },
  { minSqFt: 250, maxSqFt: 300, btu: 7_000 },
  { minSqFt: 300, maxSqFt: 350, btu: 8_000 },
  { minSqFt: 350, maxSqFt: 400, btu: 9_000 },
  { minSqFt: 400, maxSqFt: 450, btu: 10_000 },
  { minSqFt: 450, maxSqFt: 550, btu: 12_000 },
  { minSqFt: 550, maxSqFt: 700, btu: 14_000 },
  { minSqFt: 700, maxSqFt: 1_000, btu: 18_000 },
  { minSqFt: 1_000, maxSqFt: 1_200, btu: 21_000 },
  { minSqFt: 1_200, maxSqFt: 1_400, btu: 23_000 },
  { minSqFt: 1_400, maxSqFt: 1_500, btu: 24_000 },
  { minSqFt: 1_500, maxSqFt: 2_000, btu: 30_000 },
  { minSqFt: 2_000, maxSqFt: 2_500, btu: 34_000 },
];

export const SOURCE_NOTE =
  'Recommended capacity follows the ENERGY STAR room-AC square-footage chart with ceiling, occupant, kitchen, and sun adjustments. Watts = BTU/h ÷ 3.412142.';

export const DISCLAIMER =
  'Educational sizing worksheet only. Not a substitute for ACCA Manual J, local code, or a licensed HVAC contractor.';

const FT_PER_M = 1 / 0.3048;
const SQFT_PER_SQM = 1 / 0.09290304;

export function lengthToFeet(value: number, unit: LengthUnit): number {
  return unit === 'm' ? value * FT_PER_M : value;
}

export function areaToSqFt(value: number, unit: AreaUnit): number {
  return unit === 'sqm' ? value * SQFT_PER_SQM : value;
}

export function feetToLength(feet: number, unit: LengthUnit): number {
  return unit === 'm' ? feet / FT_PER_M : feet;
}

export function sqFtToArea(sqFt: number, unit: AreaUnit): number {
  return unit === 'sqm' ? sqFt / SQFT_PER_SQM : sqFt;
}

export function energyStarBaseBtu(areaSqFt: number): number {
  if (!Number.isFinite(areaSqFt) || areaSqFt < 0) {
    throw new Error('Invalid floor area');
  }
  if (areaSqFt > 2_500) {
    return Math.round(34_000 + (areaSqFt - 2_500) * 13.6);
  }
  for (const row of ENERGY_STAR_CAPACITY_TABLE) {
    if (areaSqFt >= row.minSqFt && areaSqFt < row.maxSqFt) return row.btu;
  }
  return ENERGY_STAR_CAPACITY_TABLE[ENERGY_STAR_CAPACITY_TABLE.length - 1]!.btu;
}

export function sunlightFactor(sunlight: Sunlight): number {
  if (sunlight === 'shaded') return 0.9;
  if (sunlight === 'sunny') return 1.1;
  return 1;
}

export function btuToWatts(btu: number): number {
  return btu / BTU_PER_WATT;
}

export function wattsToBtu(watts: number): number {
  return watts * BTU_PER_WATT;
}

export function capacityToBtu(value: number, unit: CapacityUnit): number {
  return unit === 'w' ? wattsToBtu(value) : value;
}

export function calculateRecommendedBtu(input: {
  areaSqFt: number;
  ceilingFt: number;
  occupants: number;
  roomType: RoomType;
  sunlight: Sunlight;
}): number {
  const base = energyStarBaseBtu(input.areaSqFt);
  const ceilingExtra =
    Math.max(0, input.ceilingFt - STANDARD_CEILING_FT) * EXTRA_CEILING_BTU_PER_FT;
  const peopleExtra = Math.max(0, input.occupants - 2) * EXTRA_PERSON_BTU;
  const kitchenExtra = input.roomType === 'kitchen' ? KITCHEN_BTU : 0;
  return Math.round(
    (base + ceilingExtra + peopleExtra + kitchenExtra) *
      sunlightFactor(input.sunlight),
  );
}

export function classifyCheck(
  recommendedBtu: number,
  currentBtu: number,
): 'undersized' | 'ok' | 'oversized' {
  const ratio = currentBtu / recommendedBtu;
  if (ratio < 0.9) return 'undersized';
  if (ratio > 1.2) return 'oversized';
  return 'ok';
}

export function formatBtu(btu: number): string {
  return `${Math.round(btu).toLocaleString('en-US')} BTU/h`;
}

export function formatWatts(watts: number): string {
  return `${Math.round(watts).toLocaleString('en-US')} W`;
}

export function calculateAcRoomSize(input: {
  mode: Mode;
  areaSqFt: number;
  ceilingFt: number;
  occupants: number;
  roomType: RoomType;
  sunlight: Sunlight;
  currentCapacityBtu: number | null;
}): AcRoomSizeResult {
  if (
    !Number.isFinite(input.areaSqFt) ||
    input.areaSqFt <= 0 ||
    !Number.isFinite(input.ceilingFt) ||
    input.ceilingFt <= 0 ||
    !Number.isFinite(input.occupants) ||
    input.occupants < 0
  ) {
    throw new Error('Invalid AC room size inputs');
  }

  const recommendedBtuPerHour = calculateRecommendedBtu(input);
  const recommendedWatts = btuToWatts(recommendedBtuPerHour);
  const currentBtuPerHour = input.currentCapacityBtu;
  const checkStatus =
    input.mode === 'check' && currentBtuPerHour != null
      ? classifyCheck(recommendedBtuPerHour, currentBtuPerHour)
      : null;

  let interpretation =
    input.mode === 'purchase'
      ? `Recommended cooling capacity ≈ ${formatWatts(recommendedWatts)} (${formatBtu(recommendedBtuPerHour)}).`
      : `Recommended ≈ ${formatWatts(recommendedWatts)} (${formatBtu(recommendedBtuPerHour)}).`;

  if (checkStatus === 'undersized') {
    interpretation +=
      ' Your current unit looks undersized versus this ENERGY STAR–based estimate.';
  } else if (checkStatus === 'oversized') {
    interpretation +=
      ' Your current unit looks larger than this estimate (possible short-cycling risk).';
  } else if (checkStatus === 'ok') {
    interpretation += ' Your current unit is near the estimated capacity band.';
  }

  return {
    mode: input.mode,
    floorAreaSqFt: Math.round(input.areaSqFt * 100) / 100,
    recommendedBtuPerHour: Math.round(recommendedBtuPerHour),
    recommendedWatts: Math.round(recommendedWatts),
    formattedBtu: formatBtu(recommendedBtuPerHour),
    formattedWatts: formatWatts(recommendedWatts),
    currentBtuPerHour,
    checkStatus,
    interpretation,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
