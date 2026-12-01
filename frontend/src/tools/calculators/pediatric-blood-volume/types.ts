/** Pediatric estimated blood volume by age-group mL/kg factor. */

export type WeightUnit = 'kg' | 'lb';

export type AgeGroup =
  | 'premature'
  | 'infant_lt_3mo'
  | 'child_gt_3mo'
  | 'adolescent_male'
  | 'adolescent_female';

export interface PediatricBloodVolumeInput {
  weightRaw: string;
  weightUnit: WeightUnit;
  ageGroup: AgeGroup;
}

export interface PediatricBloodVolumeResult {
  volumeMl: number;
  weightKg: number;
  mlPerKg: number;
  ageGroupLabel: string;
  rangeNote: string;
  formulaNote: string;
  disclaimer: string;
}

export type PediatricBloodVolumeFieldErrors = {
  weightRaw?: string;
};

export function createDefaultInput(): PediatricBloodVolumeInput {
  return {
    weightRaw: '',
    weightUnit: 'kg',
    ageGroup: 'child_gt_3mo',
  };
}

export function createEmptyInput(): PediatricBloodVolumeInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: PediatricBloodVolumeInput,
  b: PediatricBloodVolumeInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
