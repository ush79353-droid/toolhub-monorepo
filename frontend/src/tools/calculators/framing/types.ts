export interface FramingInput {
  wallLengthM: string;
  ocSpacingCm: string;
  pricePerStud: string;
  wastePercent: string;
}

export interface FramingResult {
  wallLengthM: number;
  ocSpacingM: number;
  studsNeeded: number;
  purchaseStuds: number;
  wastePercent: number;
  pricePerStud: number | null;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FramingFieldErrors = Partial<
  Record<keyof FramingInput | 'form', string>
>;

export function createDefaultInput(): FramingInput {
  return {
    wallLengthM: '8',
    ocSpacingCm: '40',
    pricePerStud: '',
    wastePercent: '15',
  };
}

export function createEmptyInput(): FramingInput {
  return {
    wallLengthM: '',
    ocSpacingCm: '40',
    pricePerStud: '',
    wastePercent: '15',
  };
}

export function inputsEqual(a: FramingInput, b: FramingInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
