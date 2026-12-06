/**
 * Furnace BTU capacity range (Omni Construction Furnace Size).
 *
 * size = BTU_rec × A_ft² × F_s × F_i × e
 *
 * Zone BTU/h·ft² min–max (Omni table):
 * 1 (≥21°C) 30–35 … 9 (≤−25°C) 100–110 (treat 100+ max as 110)
 *
 * F_s: shaded 1.1, neither 1.0, sunny 0.9
 * F_i: light 1.1, average 1.0, heavy 0.9
 * e: furnace efficiency as fraction (default 1.0)
 *
 * Sample (Zone 5, 1500 ft², heavy, sunny, 90%):
 * min 55×1500×0.9×0.9×0.9 = 60,142.5 BTU/h (Omni article arithmetic typo noted).
 */

import type {
  ClimateZone,
  FurnaceSizeResult,
  InsulationLevel,
  SunlightLevel,
} from './types';

export const SOURCE_NOTE =
  'Omni furnace size: BTU_rec×area×sun×insulation×efficiency; climate zone table.';

export const DISCLAIMER =
  'Educational estimate only — not a Manual J load calculation or certified HVAC design.';

const FT2_PER_M2 = 10.76391041671;

export const ZONE_BTU: Record<ClimateZone, { min: number; max: number }> = {
  1: { min: 30, max: 35 },
  2: { min: 35, max: 40 },
  3: { min: 40, max: 45 },
  4: { min: 45, max: 55 },
  5: { min: 55, max: 70 },
  6: { min: 70, max: 80 },
  7: { min: 80, max: 90 },
  8: { min: 90, max: 100 },
  9: { min: 100, max: 110 },
};

export function zoneFromOutdoorTempC(tempC: number): ClimateZone {
  if (tempC >= 21) return 1;
  if (tempC >= 16) return 2;
  if (tempC >= 11) return 3;
  if (tempC >= 6) return 4;
  if (tempC >= -4) return 5;
  if (tempC >= -9) return 6;
  if (tempC >= -19) return 7;
  if (tempC >= -24) return 8;
  return 9;
}

export function sunlightFactor(level: SunlightLevel): number {
  if (level === 'shaded') return 1.1;
  if (level === 'sunny') return 0.9;
  return 1;
}

export function insulationFactor(level: InsulationLevel): number {
  if (level === 'light') return 1.1;
  if (level === 'heavy') return 0.9;
  return 1;
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateFurnaceSize(input: {
  climateZone: ClimateZone;
  floorAreaM2: number;
  insulation: InsulationLevel;
  sunlight: SunlightLevel;
  efficiencyPercent: number;
}): FurnaceSizeResult {
  if (!(input.floorAreaM2 > 0)) throw new Error('Floor area must be positive');
  if (
    !(input.efficiencyPercent > 0) ||
    input.efficiencyPercent > 100
  ) {
    throw new Error('Efficiency must be between 0 and 100%');
  }
  const band = ZONE_BTU[input.climateZone];
  const areaFt2 = input.floorAreaM2 * FT2_PER_M2;
  const Fs = sunlightFactor(input.sunlight);
  const Fi = insulationFactor(input.insulation);
  const e = input.efficiencyPercent / 100;
  const minCapacityBtuH = band.min * areaFt2 * Fs * Fi * e;
  const maxCapacityBtuH = band.max * areaFt2 * Fs * Fi * e;
  return {
    btuMinPerFt2: band.min,
    btuMaxPerFt2: band.max,
    floorAreaFt2: round(areaFt2, 4),
    sunlightFactor: Fs,
    insulationFactor: Fi,
    efficiency: e,
    minCapacityBtuH: round(minCapacityBtuH, 2),
    maxCapacityBtuH: round(maxCapacityBtuH, 2),
    interpretation: `Furnace capacity ${round(minCapacityBtuH, 0)}–${round(maxCapacityBtuH, 0)} BTU/h (Zone ${input.climateZone}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
