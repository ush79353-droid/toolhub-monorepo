export interface GravelDrivewayInput {
  lengthM: string;
  widthM: string;
  depthCm: string;
  densityTPerM3: string;
  pricePerM3: string;
}

export interface GravelDrivewayResult {
  areaM2: number;
  volumeM3: number;
  densityTPerM3: number;
  weightT: number;
  pricePerM3: number | null;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type GravelDrivewayFieldErrors = Partial<
  Record<keyof GravelDrivewayInput | 'form', string>
>;

/** Omni gravel driveway default crushed-stone density (tonnes/m³). */
export const DEFAULT_DENSITY_T_PER_M3 = '1.25';

export function createDefaultInput(): GravelDrivewayInput {
  return {
    lengthM: '',
    widthM: '',
    depthCm: '',
    densityTPerM3: DEFAULT_DENSITY_T_PER_M3,
    pricePerM3: '',
  };
}

export function createEmptyInput(): GravelDrivewayInput {
  return {
    lengthM: '',
    widthM: '',
    depthCm: '',
    densityTPerM3: '',
    pricePerM3: '',
  };
}

export function inputsEqual(
  a: GravelDrivewayInput,
  b: GravelDrivewayInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
