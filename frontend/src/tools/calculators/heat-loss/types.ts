export type RoomLevel =
  | 'ground'
  | 'intermediate'
  | 'top'
  | 'single';

export type InsulationPreset =
  | 'none'
  | 'mediocre'
  | 'very_well'
  | 'custom';

export interface HeatLossInput {
  lengthM: string;
  widthM: string;
  heightM: string;
  roomLevel: RoomLevel;
  insulation: InsulationPreset;
  customUValue: string;
  externalWalls: string;
  windows: string;
  doors: string;
  internalTempC: string;
  ambientTempC: string;
}

export interface HeatLossResult {
  externalWallAreaM2: number;
  heatLossCoefficientWK: number;
  deltaTC: number;
  powerW: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type HeatLossFieldErrors = Partial<
  Record<keyof HeatLossInput | 'form', string>
>;

export function createDefaultInput(): HeatLossInput {
  return {
    lengthM: '5',
    widthM: '5',
    heightM: '2.7',
    roomLevel: 'intermediate',
    insulation: 'mediocre',
    customUValue: '',
    externalWalls: '4',
    windows: '0',
    doors: '0',
    internalTempC: '20',
    ambientTempC: '-20',
  };
}

export function createEmptyInput(): HeatLossInput {
  return {
    lengthM: '',
    widthM: '',
    heightM: '',
    roomLevel: 'intermediate',
    insulation: 'mediocre',
    customUValue: '',
    externalWalls: '4',
    windows: '0',
    doors: '0',
    internalTempC: '',
    ambientTempC: '',
  };
}

export function inputsEqual(a: HeatLossInput, b: HeatLossInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
