export type CompostSurfaceType =
  | 'custom'
  | 'new_lawn_high'
  | 'new_lawn_low'
  | 'established_lawn_high'
  | 'established_lawn_low'
  | 'garden_high'
  | 'garden_low'
  | 'raised_bed_high'
  | 'raised_bed_low';

export interface CompostInput {
  lengthM: string;
  widthM: string;
  surfaceType: CompostSurfaceType;
  depthCm: string;
  pricePerM3: string;
}

export interface CompostResult {
  areaM2: number;
  depthCm: number;
  volumeM3: number;
  volumeCuFt: number;
  bags1CuFt: number;
  totalCostPkr: number | null;
  weightKg: number;
  weightLb: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CompostFieldErrors = Partial<
  Record<keyof CompostInput | 'form', string>
>;

export function createDefaultInput(): CompostInput {
  return {
    lengthM: '',
    widthM: '',
    surfaceType: 'custom',
    depthCm: '',
    pricePerM3: '',
  };
}

export function createEmptyInput(): CompostInput {
  return createDefaultInput();
}
