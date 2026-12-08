/**
 * BTU Calculator — pure engines (AC sizing + general thermal load).
 */

import type {
  AcBtuInput,
  AcBtuResult,
  AcClimate,
  AcInsulation,
  AcRoomType,
  AcSunExposure,
  AreaUnit,
  GeneralBtuInput,
  GeneralBtuResult,
  GeneralInsulation,
  LengthUnit,
  TempDiffUnit,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { DISCLAIMER, MODEL_NOTE };

export const SQFT_PER_SQM = 10.7639;
export const FT_PER_M = 3.28084;
export const CUFT_PER_CUM = 35.3147;
export const WATTS_TO_BTU_PER_HOUR = 3.412142;
export const BTU_PER_SQFT_BASE = 20;
export const STANDARD_CEILING_FT = 8;
export const EXTRA_PERSON_BTU = 600;
export const BTU_ROUND_INCREMENT = 500;

export const AC_INSULATION_FACTOR: Readonly<Record<AcInsulation, number>> = {
  excellent: 0.9,
  good: 0.95,
  average: 1,
  poor: 1.15,
};

export const AC_SUN_FACTOR: Readonly<Record<AcSunExposure, number>> = {
  low: 0.9,
  average: 1,
  high: 1.1,
};

export const AC_CLIMATE_FACTOR: Readonly<Record<AcClimate, number>> = {
  cold: 0.9,
  moderate: 1,
  hot: 1.1,
  'very-hot': 1.2,
};

export const AC_ROOM_TYPE_FACTOR: Readonly<Record<AcRoomType, number>> = {
  bedroom: 1,
  living: 1.05,
  kitchen: 1.2,
  office: 1.05,
  dining: 1.05,
  other: 1,
};

export const GENERAL_THERMAL_COEFFICIENT: Readonly<
  Record<GeneralInsulation, number>
> = {
  poor: 1.5,
  normal: 1.2,
  good: 0.9,
  excellent: 0.7,
};

export function areaToSqFt(value: number, unit: AreaUnit): number {
  return unit === 'sqm' ? value * SQFT_PER_SQM : value;
}

export function sqFtToArea(sqFt: number, unit: AreaUnit): number {
  return unit === 'sqm' ? sqFt / SQFT_PER_SQM : sqFt;
}

export function lengthToFeet(value: number, unit: LengthUnit): number {
  return unit === 'm' ? value * FT_PER_M : value;
}

export function feetToLength(feet: number, unit: LengthUnit): number {
  return unit === 'm' ? feet / FT_PER_M : feet;
}

export function lengthToMeters(value: number, unit: LengthUnit): number {
  return unit === 'ft' ? value / FT_PER_M : value;
}

export function metersToLength(meters: number, unit: LengthUnit): number {
  return unit === 'ft' ? meters * FT_PER_M : meters;
}

export function tempDiffToCelsius(value: number, unit: TempDiffUnit): number {
  return unit === 'f' ? (value * 5) / 9 : value;
}

export function celsiusDiffToUnit(c: number, unit: TempDiffUnit): number {
  return unit === 'f' ? c * 1.8 : c;
}

export function wattsToBtuPerHour(watts: number): number {
  return watts * WATTS_TO_BTU_PER_HOUR;
}

export function roundToNearestBtu(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.max(
    BTU_ROUND_INCREMENT,
    Math.round(value / BTU_ROUND_INCREMENT) * BTU_ROUND_INCREMENT,
  );
}

export function formatBtu(btu: number): string {
  return `${Math.round(btu).toLocaleString('en-US')} BTU/hr`;
}

export function convertAcAreaUnit(
  input: AcBtuInput,
  nextUnit: AreaUnit,
): AcBtuInput {
  if (input.sizeUnit === nextUnit) return input;
  const n = Number(input.size);
  if (!Number.isFinite(n) || input.size.trim() === '') {
    return { ...input, sizeUnit: nextUnit };
  }
  const sqFt = areaToSqFt(n, input.sizeUnit);
  const converted = sqFtToArea(sqFt, nextUnit);
  return {
    ...input,
    sizeUnit: nextUnit,
    size: String(Math.round(converted * 1000) / 1000),
  };
}

export function convertAcCeilingUnit(
  input: AcBtuInput,
  nextUnit: LengthUnit,
): AcBtuInput {
  if (input.ceilingUnit === nextUnit) return input;
  const n = Number(input.ceilingHeight);
  if (!Number.isFinite(n) || input.ceilingHeight.trim() === '') {
    return { ...input, ceilingUnit: nextUnit };
  }
  const ft = lengthToFeet(n, input.ceilingUnit);
  const converted = feetToLength(ft, nextUnit);
  return {
    ...input,
    ceilingUnit: nextUnit,
    ceilingHeight: String(Math.round(converted * 1000) / 1000),
  };
}

export function convertGeneralLengthUnit(
  input: GeneralBtuInput,
  nextUnit: LengthUnit,
): GeneralBtuInput {
  if (input.lengthUnit === nextUnit) return input;
  const convertField = (raw: string): string => {
    if (raw.trim() === '') return raw;
    const n = Number(raw);
    if (!Number.isFinite(n)) return raw;
    const m = lengthToMeters(n, input.lengthUnit);
    return String(Math.round(metersToLength(m, nextUnit) * 1000) / 1000);
  };
  return {
    ...input,
    lengthUnit: nextUnit,
    width: convertField(input.width),
    length: convertField(input.length),
    ceilingHeight: convertField(input.ceilingHeight),
  };
}

export function convertGeneralTempUnit(
  input: GeneralBtuInput,
  nextUnit: TempDiffUnit,
): GeneralBtuInput {
  if (input.tempUnit === nextUnit) return input;
  const n = Number(input.tempDiff);
  if (!Number.isFinite(n) || input.tempDiff.trim() === '') {
    return { ...input, tempUnit: nextUnit };
  }
  const c = tempDiffToCelsius(n, input.tempUnit);
  const converted = celsiusDiffToUnit(c, nextUnit);
  return {
    ...input,
    tempUnit: nextUnit,
    tempDiff: String(Math.round(converted * 1000) / 1000),
  };
}

export function calculateAcBtu(args: {
  size: number;
  sizeUnit: AreaUnit;
  ceilingHeight: number;
  ceilingUnit: LengthUnit;
  people: number;
  roomType: AcRoomType;
  insulation: AcInsulation;
  sunExposure: AcSunExposure;
  climate: AcClimate;
}): AcBtuResult {
  const areaSqFt = areaToSqFt(args.size, args.sizeUnit);
  const ceilingFt = lengthToFeet(args.ceilingHeight, args.ceilingUnit);
  const baseBtu = areaSqFt * BTU_PER_SQFT_BASE;
  const heightFactor = ceilingFt / STANDARD_CEILING_FT;
  const adjustedBaseBtu = baseBtu * heightFactor;
  const occupancyBtu = Math.max(0, args.people - 2) * EXTRA_PERSON_BTU;
  const insulationFactor = AC_INSULATION_FACTOR[args.insulation];
  const sunFactor = AC_SUN_FACTOR[args.sunExposure];
  const climateFactor = AC_CLIMATE_FACTOR[args.climate];
  const roomTypeFactor = AC_ROOM_TYPE_FACTOR[args.roomType];
  const rawBtu =
    adjustedBaseBtu *
      insulationFactor *
      sunFactor *
      climateFactor *
      roomTypeFactor +
    occupancyBtu;
  const estimatedBtuPerHour = roundToNearestBtu(rawBtu);

  return {
    areaSqFt: Math.round(areaSqFt * 100) / 100,
    ceilingFt: Math.round(ceilingFt * 100) / 100,
    people: args.people,
    roomType: args.roomType,
    insulation: args.insulation,
    sunExposure: args.sunExposure,
    climate: args.climate,
    baseBtu: Math.round(baseBtu),
    heightFactor: Math.round(heightFactor * 1000) / 1000,
    adjustedBaseBtu: Math.round(adjustedBaseBtu),
    occupancyBtu,
    insulationFactor,
    sunFactor,
    climateFactor,
    roomTypeFactor,
    rawBtu: Math.round(rawBtu),
    estimatedBtuPerHour,
    summaryText: `Estimated cooling capacity: ${formatBtu(estimatedBtuPerHour)}`,
    explanation: `≈ ${formatBtu(estimatedBtuPerHour)} for ${Math.round(areaSqFt)} sq ft, ${args.people} occupant(s), ${args.roomType} room.`,
  };
}

export function calculateGeneralBtu(args: {
  width: number;
  length: number;
  ceilingHeight: number;
  lengthUnit: LengthUnit;
  insulation: GeneralInsulation;
  tempDiff: number;
  tempUnit: TempDiffUnit;
}): GeneralBtuResult {
  const widthM = lengthToMeters(args.width, args.lengthUnit);
  const lengthM = lengthToMeters(args.length, args.lengthUnit);
  const ceilingM = lengthToMeters(args.ceilingHeight, args.lengthUnit);
  const volumeM3 = widthM * lengthM * ceilingM;
  const tempDiffC = tempDiffToCelsius(args.tempDiff, args.tempUnit);
  const thermalCoefficient = GENERAL_THERMAL_COEFFICIENT[args.insulation];
  const watts = volumeM3 * tempDiffC * thermalCoefficient;
  const rawBtuPerHour = wattsToBtuPerHour(watts);
  const estimatedBtuPerHour = roundToNearestBtu(rawBtuPerHour);

  return {
    widthM: Math.round(widthM * 1000) / 1000,
    lengthM: Math.round(lengthM * 1000) / 1000,
    ceilingM: Math.round(ceilingM * 1000) / 1000,
    volumeM3: Math.round(volumeM3 * 100) / 100,
    tempDiffC: Math.round(tempDiffC * 1000) / 1000,
    insulation: args.insulation,
    thermalCoefficient,
    watts: Math.round(watts * 10) / 10,
    rawBtuPerHour: Math.round(rawBtuPerHour),
    estimatedBtuPerHour,
    summaryText: `Estimated heating/cooling: ${formatBtu(estimatedBtuPerHour)}`,
    explanation: `Volume ${Math.round(volumeM3 * 100) / 100} m³ × ΔT ${Math.round(tempDiffC * 100) / 100} °C × coeff ${thermalCoefficient} → ${Math.round(watts)} W ≈ ${formatBtu(estimatedBtuPerHour)}.`,
  };
}

export function formatAcSummary(result: AcBtuResult, pageUrl: string): string {
  return [
    result.summaryText,
    result.explanation,
    `Area: ${result.areaSqFt} sq ft`,
    `Ceiling: ${result.ceilingFt} ft`,
    pageUrl,
  ].join('\n');
}

export function formatGeneralSummary(
  result: GeneralBtuResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    result.explanation,
    `Volume: ${result.volumeM3} m³`,
    `Thermal load: ${result.watts} W`,
    pageUrl,
  ].join('\n');
}
