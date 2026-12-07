export interface SealantInput {
  lengthM: string;
  widthMm: string;
  depthMm: string;
  wastePct: string;
  packageMl: string;
  pricePerPackagePkr: string;
}

export interface SealantResult {
  volumeMl: number;
  actualVolumeMl: number;
  packages: number;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SealantFieldErrors = Partial<
  Record<keyof SealantInput | 'form', string>
>;

export function createDefaultInput(): SealantInput {
  return {
    lengthM: '',
    widthMm: '',
    depthMm: '',
    wastePct: '5',
    packageMl: '310',
    pricePerPackagePkr: '',
  };
}

export function createEmptyInput(): SealantInput {
  return {
    lengthM: '',
    widthMm: '',
    depthMm: '',
    wastePct: '',
    packageMl: '',
    pricePerPackagePkr: '',
  };
}

export function inputsEqual(a: SealantInput, b: SealantInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
