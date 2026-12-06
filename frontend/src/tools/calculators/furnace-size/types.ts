export type ClimateIndicator = 'zone' | 'outdoor_temp';
export type ClimateZone = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type InsulationLevel = 'light' | 'average' | 'heavy';
export type SunlightLevel = 'sunny' | 'neither' | 'shaded';

export interface FurnaceSizeInput {
  indicator: ClimateIndicator;
  climateZone: ClimateZone;
  outdoorTempC: string;
  floorAreaM2: string;
  insulation: InsulationLevel;
  sunlight: SunlightLevel;
  efficiencyPercent: string;
}

export interface FurnaceSizeResult {
  btuMinPerFt2: number;
  btuMaxPerFt2: number;
  floorAreaFt2: number;
  sunlightFactor: number;
  insulationFactor: number;
  efficiency: number;
  minCapacityBtuH: number;
  maxCapacityBtuH: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FurnaceSizeFieldErrors = Partial<
  Record<keyof FurnaceSizeInput | 'form', string>
>;

export function createDefaultInput(): FurnaceSizeInput {
  return {
    indicator: 'zone',
    climateZone: 1,
    outdoorTempC: '',
    floorAreaM2: '100',
    insulation: 'average',
    sunlight: 'neither',
    efficiencyPercent: '100',
  };
}

export function createEmptyInput(): FurnaceSizeInput {
  return {
    indicator: 'zone',
    climateZone: 1,
    outdoorTempC: '',
    floorAreaM2: '',
    insulation: 'average',
    sunlight: 'neither',
    efficiencyPercent: '100',
  };
}

export function inputsEqual(a: FurnaceSizeInput, b: FurnaceSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
