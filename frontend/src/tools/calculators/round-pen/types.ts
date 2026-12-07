export interface RoundPenInput {
  diameterM: string;
  circumferenceM: string;
  panelLengthM: string;
  panelCount: string;
}

export interface RoundPenResult {
  diameterM: number;
  circumferenceM: number;
  panelLengthM: number;
  panelCount: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RoundPenFieldErrors = Partial<
  Record<keyof RoundPenInput | 'form', string>
>;

export function createDefaultInput(): RoundPenInput {
  return {
    diameterM: '',
    circumferenceM: '',
    panelLengthM: '',
    panelCount: '',
  };
}

export function createEmptyInput(): RoundPenInput {
  return createDefaultInput();
}

export function inputsEqual(a: RoundPenInput, b: RoundPenInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
