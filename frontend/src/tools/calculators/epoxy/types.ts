export type EpoxyShape = 'rectangular' | 'circular';

export interface EpoxyInput {
  thicknessMm: string;
  shape: EpoxyShape;
  lengthCm: string;
  widthCm: string;
  diameterCm: string;
}

export interface EpoxyResult {
  areaCm2: number;
  volumeMl: number;
  volumeL: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type EpoxyFieldErrors = Partial<
  Record<keyof EpoxyInput | 'form', string>
>;

export function createDefaultInput(): EpoxyInput {
  return {
    thicknessMm: '',
    shape: 'rectangular',
    lengthCm: '',
    widthCm: '',
    diameterCm: '',
  };
}

export function createEmptyInput(): EpoxyInput {
  return createDefaultInput();
}

export function inputsEqual(a: EpoxyInput, b: EpoxyInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
