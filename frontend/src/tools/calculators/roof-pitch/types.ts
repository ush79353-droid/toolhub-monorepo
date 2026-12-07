export interface RoofPitchInput {
  riseM: string;
  runM: string;
  rafterM: string;
  pitchDeg: string;
  pitchPct: string;
  pitchX12: string;
}

export interface RoofPitchResult {
  riseM: number;
  runM: number;
  rafterM: number;
  pitchDeg: number;
  pitchPct: number;
  pitchX12: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RoofPitchFieldErrors = Partial<
  Record<keyof RoofPitchInput | 'form', string>
>;

export function createDefaultInput(): RoofPitchInput {
  return {
    riseM: '',
    runM: '',
    rafterM: '',
    pitchDeg: '',
    pitchPct: '',
    pitchX12: '',
  };
}

export function createEmptyInput(): RoofPitchInput {
  return createDefaultInput();
}

export function inputsEqual(a: RoofPitchInput, b: RoofPitchInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
