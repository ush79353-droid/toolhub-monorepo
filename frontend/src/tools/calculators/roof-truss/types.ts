export type RoofTrussGoal = 'trussCount' | 'rafterLength';
export type RiseOrPitch = 'rise' | 'pitch';

export interface RoofTrussInput {
  goal: RoofTrussGoal;
  basis: RiseOrPitch;
  riseM: string;
  runM: string;
  pitchPercent: string;
  roofLengthM: string;
  spacingM: string;
  includeInstall: boolean;
  trussPrice: string;
  installRate: string;
  installDuration: string;
}

export interface RoofTrussResult {
  goal: RoofTrussGoal;
  riseM: number | null;
  runM: number | null;
  rafterLengthM: number | null;
  trussCount: number | null;
  materialCost: number | null;
  installCost: number | null;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RoofTrussFieldErrors = Partial<
  Record<keyof RoofTrussInput | 'form', string>
>;

export function createDefaultInput(): RoofTrussInput {
  return {
    goal: 'trussCount',
    basis: 'rise',
    riseM: '',
    runM: '',
    pitchPercent: '',
    roofLengthM: '',
    spacingM: '0.6',
    includeInstall: false,
    trussPrice: '',
    installRate: '',
    installDuration: '',
  };
}

export function createEmptyInput(): RoofTrussInput {
  return {
    ...createDefaultInput(),
    spacingM: '',
  };
}

export function inputsEqual(a: RoofTrussInput, b: RoofTrussInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
