export interface PlywoodInput {
  lengthM: string;
  widthM: string;
  areaM2: string;
  sheetLengthCm: string;
  sheetWidthCm: string;
  wastePercent: string;
  pricePerM2: string;
}

export interface PlywoodResult {
  areaM2: number;
  sheetAreaM2: number;
  areaWithWasteM2: number;
  sheets: number;
  purchasedAreaM2: number;
  costWholeSheets: number | null;
  costAreaBased: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PlywoodFieldErrors = Partial<
  Record<keyof PlywoodInput | 'form', string>
>;

export function createDefaultInput(): PlywoodInput {
  return {
    lengthM: '',
    widthM: '',
    areaM2: '',
    sheetLengthCm: '130',
    sheetWidthCm: '20',
    wastePercent: '10',
    pricePerM2: '10',
  };
}

export function createEmptyInput(): PlywoodInput {
  return {
    lengthM: '',
    widthM: '',
    areaM2: '',
    sheetLengthCm: '',
    sheetWidthCm: '',
    wastePercent: '',
    pricePerM2: '',
  };
}

export function inputsEqual(a: PlywoodInput, b: PlywoodInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
