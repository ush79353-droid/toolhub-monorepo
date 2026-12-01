/** Pediatric BP percentiles (AAP 2017 / Flynn tables + CDC height). */

export type Sex = 'female' | 'male';
export type AgeUnit = 'mos' | 'years';
export type HeightUnit = 'cm' | 'in';

export type BpCategory =
  | 'normal'
  | 'elevated'
  | 'stage1'
  | 'stage2';

export interface PediatricBloodPressureInput {
  ageRaw: string;
  ageUnit: AgeUnit;
  sex: Sex | '';
  heightRaw: string;
  heightUnit: HeightUnit;
  systolicRaw: string;
  diastolicRaw: string;
}

export interface BpComponentResult {
  valueMmHg: number;
  percentile: number;
  p50: number;
  p90: number;
  p95: number;
  p95Plus12: number;
  category: BpCategory;
}

export interface PediatricBloodPressureResult {
  ageMonths: number;
  heightCm: number;
  heightPercentile: number;
  heightBin: number;
  systolic: BpComponentResult;
  diastolic: BpComponentResult;
  overallCategory: BpCategory;
  classificationMethod: 'percentile' | 'absolute';
  referenceVersion: string;
  methodNote: string;
  disclaimer: string;
}

export type PediatricBloodPressureFieldErrors = {
  ageRaw?: string;
  sex?: string;
  heightRaw?: string;
  systolicRaw?: string;
  diastolicRaw?: string;
};

export function createDefaultInput(): PediatricBloodPressureInput {
  return {
    ageRaw: '',
    ageUnit: 'mos',
    sex: '',
    heightRaw: '',
    heightUnit: 'cm',
    systolicRaw: '',
    diastolicRaw: '',
  };
}

export function createEmptyInput(): PediatricBloodPressureInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: PediatricBloodPressureInput,
  b: PediatricBloodPressureInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function categoryLabel(c: BpCategory): string {
  switch (c) {
    case 'normal':
      return 'Normal BP';
    case 'elevated':
      return 'Elevated BP';
    case 'stage1':
      return 'Stage 1 hypertension';
    case 'stage2':
      return 'Stage 2 hypertension';
  }
}
