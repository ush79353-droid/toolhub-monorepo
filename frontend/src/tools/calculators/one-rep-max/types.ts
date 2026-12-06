export type LiftKind = 'notSpecified' | 'squat' | 'bench' | 'deadlift';
export type WeightUnit = 'kg' | 'lb';
export type DisplayMode = 'percentages' | 'repetitions';

export interface OneRepMaxInput {
  lift: LiftKind;
  weight: string;
  unit: WeightUnit;
  reps: string;
  displayMode: DisplayMode;
}

export interface RepMaxRow {
  reps: number;
  /** Estimated max load for this rep count in the selected unit. */
  load: number;
  /** Load as a fraction of estimated 1RM (0–1). */
  fractionOfOneRm: number;
}

export interface OneRepMaxResult {
  oneRm: number;
  unit: WeightUnit;
  methodLabel: string;
  rows: RepMaxRow[];
  disclaimer: string;
}

export type OneRepMaxFieldErrors = {
  form?: string;
  weight?: string;
  reps?: string;
};

export function createDefaultInput(): OneRepMaxInput {
  return {
    lift: 'notSpecified',
    weight: '',
    unit: 'kg',
    reps: '',
    displayMode: 'percentages',
  };
}

export function createEmptyInput(): OneRepMaxInput {
  return createDefaultInput();
}

export function inputsEqual(a: OneRepMaxInput, b: OneRepMaxInput): boolean {
  return (
    a.lift === b.lift &&
    a.weight === b.weight &&
    a.unit === b.unit &&
    a.reps === b.reps &&
    a.displayMode === b.displayMode
  );
}
