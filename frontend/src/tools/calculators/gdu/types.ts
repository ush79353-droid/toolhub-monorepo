export type GduTempUnit = 'C' | 'F';

export interface GduInput {
  unit: GduTempUnit;
  maxCropTemp: string;
  baseTemp: string;
  maxTemp: string;
  minTemp: string;
}

export interface GduResult {
  unit: GduTempUnit;
  gdu: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type GduFieldErrors = Partial<
  Record<
    'form' | 'maxCropTemp' | 'baseTemp' | 'maxTemp' | 'minTemp',
    string
  >
>;

export function createDefaultInput(): GduInput {
  return {
    unit: 'C',
    maxCropTemp: '30',
    baseTemp: '10',
    maxTemp: '25',
    minTemp: '15',
  };
}

export function createEmptyInput(): GduInput {
  return {
    unit: 'C',
    maxCropTemp: '',
    baseTemp: '',
    maxTemp: '',
    minTemp: '',
  };
}
