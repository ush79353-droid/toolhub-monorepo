/** Approximate bolt torque ↔ clamping force (Omni worksheet). */

export type BoltPreset =
  | 'mild-steel-dry'
  | 'mild-steel-zinc'
  | 'custom-k';

export type LubePreset =
  | 'none'
  | 'sae30'
  | 'custom-l';

export type SolveMode = 'torque-from-force' | 'force-from-torque';

export interface BoltTorqueInput {
  boltPreset: BoltPreset;
  kValue: string;
  diameterMm: string;
  lubePreset: LubePreset;
  lubePercent: string;
  solveMode: SolveMode;
  forceN: string;
  torqueNm: string;
}

export interface BoltTorqueResult {
  k: number;
  lubePercent: number;
  diameterM: number;
  forceN: number;
  torqueNm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BoltTorqueFieldErrors = {
  form?: string;
  kValue?: string;
  diameterMm?: string;
  lubePercent?: string;
  forceN?: string;
  torqueNm?: string;
};

export const BOLT_K: Record<Exclude<BoltPreset, 'custom-k'>, number> = {
  'mild-steel-dry': 0.2,
  'mild-steel-zinc': 0.2,
};

export const LUBE_PCT: Record<Exclude<LubePreset, 'custom-l'>, number> = {
  none: 0,
  sae30: 40,
};

export function createDefaultInput(): BoltTorqueInput {
  return {
    boltPreset: 'mild-steel-dry',
    kValue: '0.2',
    diameterMm: '',
    lubePreset: 'none',
    lubePercent: '0',
    solveMode: 'torque-from-force',
    forceN: '',
    torqueNm: '',
  };
}

export function createEmptyInput(): BoltTorqueInput {
  return {
    ...createDefaultInput(),
    kValue: '',
    lubePercent: '',
  };
}

export function inputsEqual(a: BoltTorqueInput, b: BoltTorqueInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
