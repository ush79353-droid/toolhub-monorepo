export interface RectangleFencePerimeterInput {
  lengthM: string;
  widthM: string;
  includeGate: boolean;
  gateWidthM: string;
}

export interface RectangleFencePerimeterResult {
  areaM2: number;
  areaHa: number;
  perimeterM: number;
  gateWidthM: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RectangleFencePerimeterFieldErrors = Partial<
  Record<keyof RectangleFencePerimeterInput | 'form', string>
>;

export function createDefaultInput(): RectangleFencePerimeterInput {
  return {
    lengthM: '',
    widthM: '',
    includeGate: false,
    gateWidthM: '',
  };
}

export function createEmptyInput(): RectangleFencePerimeterInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: RectangleFencePerimeterInput,
  b: RectangleFencePerimeterInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
