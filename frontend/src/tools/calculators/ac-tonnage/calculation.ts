/**
 * AC tonnage (TR) sizing worksheet.
 *
 * Quick estimate follows ENERGY STAR room-AC capacity chart (area → BTU/h)
 * with Omni/ENERGY STAR adjustments:
 *   +1,000 BTU/h per foot of ceiling above 8 ft (Omni article)
 *   +600 BTU/h per occupant beyond the first two
 *   +4,000 BTU/h when room type is kitchen
 *   ×0.9 heavily shaded / ×1.1 very sunny (ENERGY STAR)
 *   ×0.9 good insulation (UI factor; not in ENERGY STAR chart)
 *
 * Simplified Manual J (Omni educational form):
 *   BTU/h = area_ft² × ceiling_ft + people×100 + windows×1,000 + exterior_doors×1,000
 *
 * 1 ton of refrigeration (TR) = 12,000 BTU/h.
 *
 * Sources:
 * - ENERGY STAR Room Air Conditioners sizing chart & adjustments
 *   https://www.energystar.gov/products/room_air_conditioners
 * - Omni Calculator AC Tonnage article (Manual J simplification + worked examples)
 *   https://www.omnicalculator.com/construction/ac-tonnage
 *
 * Educational planning aid only — not a substitute for ACCA Manual J / licensed HVAC design.
 */

import type {
  AreaUnit,
  Insulation,
  LengthUnit,
  Method,
  RoomType,
  Sunlight,
  AcTonnageResult,
} from './types';

export const BTU_PER_TON = 12_000;
export const STANDARD_CEILING_FT = 8;
export const EXTRA_CEILING_BTU_PER_FT = 1_000;
export const EXTRA_PERSON_BTU = 600;
export const KITCHEN_BTU = 4_000;
export const MANUAL_J_PERSON_BTU = 100;
export const MANUAL_J_WINDOW_BTU = 1_000;
export const MANUAL_J_DOOR_BTU = 1_000;

/** ENERGY STAR area bands (sq ft upper exclusive except last). */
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
  'Quick estimate uses the ENERGY STAR room-AC capacity chart with occupant, kitchen, sun, ceiling, and insulation adjustments. Manual J mode uses Omni’s simplified volume load (area×height + people/windows/doors). 1 TR = 12,000 BTU/h.';

export const DISCLAIMER =
  'Educational sizing worksheet only. Not a substitute for ACCA Manual J, local code, or a licensed HVAC contractor. Climate, envelope, ductwork, and equipment selection can change the required capacity.';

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
    // Beyond chart: continue ~13.6 BTU/ft² from the last band midpoint slope.
    return Math.round(34_000 + (areaSqFt - 2_500) * 13.6);
  }
  for (const row of ENERGY_STAR_CAPACITY_TABLE) {
    if (areaSqFt >= row.minSqFt && areaSqFt < row.maxSqFt) {
      return row.btu;
    }
  }
  return ENERGY_STAR_CAPACITY_TABLE[ENERGY_STAR_CAPACITY_TABLE.length - 1]!.btu;
}

export function sunlightFactor(sunlight: Sunlight): number {
  if (sunlight === 'shaded') return 0.9;
  if (sunlight === 'sunny') return 1.1;
  return 1;
}

export function insulationFactor(insulation: Insulation): number {
  return insulation === 'good' ? 0.9 : 1;
}

export function isKitchen(roomType: RoomType): boolean {
  return roomType === 'kitchen';
}

export function calculateQuickBtu(input: {
  areaSqFt: number;
  ceilingFt: number;
  occupants: number;
  roomType: RoomType;
  sunlight: Sunlight;
  insulation: Insulation;
}): number {
  const base = energyStarBaseBtu(input.areaSqFt);
  const ceilingExtra =
    Math.max(0, input.ceilingFt - STANDARD_CEILING_FT) * EXTRA_CEILING_BTU_PER_FT;
  const peopleExtra =
    Math.max(0, input.occupants - 2) * EXTRA_PERSON_BTU;
  const kitchenExtra = isKitchen(input.roomType) ? KITCHEN_BTU : 0;
  const adjusted = base + ceilingExtra + peopleExtra + kitchenExtra;
  return (
    adjusted *
    sunlightFactor(input.sunlight) *
    insulationFactor(input.insulation)
  );
}

export function calculateManualJBtu(input: {
  areaSqFt: number;
  ceilingFt: number;
  occupants: number;
  windows: number;
  exteriorDoors: number;
}): number {
  return (
    input.areaSqFt * input.ceilingFt +
    input.occupants * MANUAL_J_PERSON_BTU +
    input.windows * MANUAL_J_WINDOW_BTU +
    input.exteriorDoors * MANUAL_J_DOOR_BTU
  );
}

export function btuToTons(btu: number): number {
  return btu / BTU_PER_TON;
}

export function roundTons(tons: number): number {
  return Math.round(tons * 100) / 100;
}

export function formatTons(tons: number): string {
  return roundTons(tons).toFixed(2);
}

export function formatBtu(btu: number): string {
  const rounded = Math.round(btu);
  return rounded.toLocaleString('en-US');
}

export function calculateAcTonnage(input: {
  method: Method;
  areaSqFt: number;
  ceilingFt: number;
  occupants: number;
  roomType: RoomType;
  sunlight: Sunlight;
  insulation: Insulation;
  windows: number;
  exteriorDoors: number;
}): AcTonnageResult {
  if (
    !Number.isFinite(input.areaSqFt) ||
    input.areaSqFt <= 0 ||
    !Number.isFinite(input.ceilingFt) ||
    input.ceilingFt <= 0 ||
    !Number.isFinite(input.occupants) ||
    input.occupants < 0
  ) {
    throw new Error('Invalid AC tonnage inputs');
  }

  const coolingBtuPerHour =
    input.method === 'manualJ'
      ? calculateManualJBtu({
          areaSqFt: input.areaSqFt,
          ceilingFt: input.ceilingFt,
          occupants: input.occupants,
          windows: input.windows,
          exteriorDoors: input.exteriorDoors,
        })
      : calculateQuickBtu({
          areaSqFt: input.areaSqFt,
          ceilingFt: input.ceilingFt,
          occupants: input.occupants,
          roomType: input.roomType,
          sunlight: input.sunlight,
          insulation: input.insulation,
        });

  const tonnageTons = btuToTons(coolingBtuPerHour);
  const roundedTons = roundTons(tonnageTons);

  return {
    method: input.method,
    floorAreaSqFt: Math.round(input.areaSqFt * 100) / 100,
    ceilingHeightFt: Math.round(input.ceilingFt * 100) / 100,
    coolingBtuPerHour: Math.round(coolingBtuPerHour),
    tonnageTons: roundedTons,
    formattedTons: roundedTons.toFixed(2),
    formattedBtu: formatBtu(coolingBtuPerHour),
    interpretation:
      input.method === 'manualJ'
        ? `Simplified Manual J load ≈ ${formatBtu(coolingBtuPerHour)} BTU/h → ${roundedTons.toFixed(2)} TR.`
        : `Quick ENERGY STAR–based estimate ≈ ${formatBtu(coolingBtuPerHour)} BTU/h → ${roundedTons.toFixed(2)} TR.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
