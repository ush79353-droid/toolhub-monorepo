export type RafterGoal = 'rafterLength' | 'trussCount';
export type RiseOrPitch = 'rise' | 'pitch';

export interface RafterLengthInput {
  goal: RafterGoal;
  basis: RiseOrPitch;
  riseM: string;
  runM: string;
  pitchPercent: string;
  roofLengthM: string;
  spacingM: string;
  trussPrice: string;
}

export interface RafterLengthResult {
  goal: RafterGoal;
  riseM: number | null;
  runM: number | null;
  pitchRatio: number | null;
  rafterLengthM: number | null;
  trussCount: number | null;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RafterLengthFieldErrors = Partial<
  Record<keyof RafterLengthInput | 'form', string>
>;

export function createDefaultInput(): RafterLengthInput {
  return {
    goal: 'rafterLength',
    basis: 'rise',
    riseM: '',
    runM: '',
    pitchPercent: '',
    roofLengthM: '',
    spacingM: '',
    trussPrice: '',
  };
}

export function createEmptyInput(): RafterLengthInput {
  return createDefaultInput();
}

export function inputsEqual(a: RafterLengthInput, b: RafterLengthInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
