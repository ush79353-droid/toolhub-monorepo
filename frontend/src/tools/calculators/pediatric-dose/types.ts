/** Liquid pediatric dose volume from prescribed dose + concentration. */

export type DoseMassUnit = 'mg' | 'ug';

export type DoseBasis = 'perKgDay' | 'perKgDose' | 'perDay' | 'perDose';

export type WeightUnit = 'kg' | 'lb';

export type DoseFrequency =
  | 'qd'
  | 'bid'
  | 'tid'
  | 'qid'
  | 'q24h'
  | 'q12h'
  | 'q8h'
  | 'q6h'
  | 'q4h'
  | 'q3h'
  | 'q2h'
  | 'q1h';

export interface PediatricDoseInput {
  doseAmount: string;
  doseMassUnit: DoseMassUnit;
  doseBasis: DoseBasis;
  weight: string;
  weightUnit: WeightUnit;
  frequency: DoseFrequency;
  concentrationMass: string;
  concentrationMassUnit: DoseMassUnit;
  concentrationVolume: string;
}

export interface PediatricDoseResult {
  mlPerDose: number;
  mlPerDay: number;
  formattedMlPerDose: string;
  formattedMlPerDay: string;
  dosesPerDay: number;
  concentrationMgPerMl: number;
  doseMgNormalized: number;
  weightKg: number;
  basisLabel: string;
  frequencyLabel: string;
  sourceNote: string;
  disclaimer: string;
}

export type PediatricDoseFieldErrors = {
  form?: string;
  doseAmount?: string;
  weight?: string;
  concentrationMass?: string;
  concentrationVolume?: string;
};

export function createDefaultInput(): PediatricDoseInput {
  return {
    doseAmount: '',
    doseMassUnit: 'mg',
    doseBasis: 'perKgDay',
    weight: '',
    weightUnit: 'kg',
    frequency: 'qd',
    concentrationMass: '',
    concentrationMassUnit: 'mg',
    concentrationVolume: '1',
  };
}

export function createEmptyInput(): PediatricDoseInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: PediatricDoseInput,
  b: PediatricDoseInput,
): boolean {
  return (
    a.doseAmount === b.doseAmount &&
    a.doseMassUnit === b.doseMassUnit &&
    a.doseBasis === b.doseBasis &&
    a.weight === b.weight &&
    a.weightUnit === b.weightUnit &&
    a.frequency === b.frequency &&
    a.concentrationMass === b.concentrationMass &&
    a.concentrationMassUnit === b.concentrationMassUnit &&
    a.concentrationVolume === b.concentrationVolume
  );
}
