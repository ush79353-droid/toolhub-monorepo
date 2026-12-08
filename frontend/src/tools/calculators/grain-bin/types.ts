export type GrainBinShape = 'round' | 'rectangular';
export type GrainBinRoof = 'none' | 'conical' | 'curved';

export interface GrainBinInput {
  shape: GrainBinShape;
  roof: GrainBinRoof;
  hasHopper: boolean;
  diameterM: string;
  sidewallHeightM: string;
  roofHeightM: string;
  hopperHeightM: string;
  lengthM: string;
  widthM: string;
  grainDensityKgM3: string;
}

export interface GrainBinResult {
  volumeM3: number;
  volumeBushels: number;
  totalWeightKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type GrainBinFieldErrors = Partial<
  Record<
    | 'form'
    | 'diameterM'
    | 'sidewallHeightM'
    | 'roofHeightM'
    | 'hopperHeightM'
    | 'lengthM'
    | 'widthM'
    | 'grainDensityKgM3',
    string
  >
>;

export function createDefaultInput(): GrainBinInput {
  return {
    shape: 'round',
    roof: 'none',
    hasHopper: false,
    diameterM: '10',
    sidewallHeightM: '8',
    roofHeightM: '0',
    hopperHeightM: '0',
    lengthM: '10',
    widthM: '8',
    grainDensityKgM3: '750',
  };
}

export function createEmptyInput(): GrainBinInput {
  return {
    shape: 'round',
    roof: 'none',
    hasHopper: false,
    diameterM: '',
    sidewallHeightM: '',
    roofHeightM: '',
    hopperHeightM: '',
    lengthM: '',
    widthM: '',
    grainDensityKgM3: '',
  };
}
