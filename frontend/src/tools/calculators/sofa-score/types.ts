export type SofaDomain =
  | 'respiratory'
  | 'coagulation'
  | 'liver'
  | 'cardiovascular'
  | 'cns'
  | 'renal';

export interface SofaOption {
  readonly value: string;
  readonly label: string;
  readonly points: 0 | 1 | 2 | 3 | 4;
}

export interface SofaScoreInput {
  respiratory: string;
  coagulation: string;
  liver: string;
  cardiovascular: string;
  cns: string;
  renal: string;
}

export interface SofaScoreResult {
  respiratory: number;
  coagulation: number;
  liver: number;
  cardiovascular: number;
  cns: number;
  renal: number;
  total: number;
}

export type SofaScoreFieldErrors = {
  form?: string;
  respiratory?: string;
  coagulation?: string;
  liver?: string;
  cardiovascular?: string;
  cns?: string;
  renal?: string;
};

/** Vincent et al. 1996 / JAMA SOFA table — original strata as dropdown choices. */
export const RESPIRATORY_OPTIONS: readonly SofaOption[] = [
  { value: 'ge400', label: '≥400 (53.3) mmHg (kPa)', points: 0 },
  { value: 'lt400', label: '<400 (53.3) mmHg (kPa)', points: 1 },
  { value: 'lt300', label: '<300 (40) mmHg (kPa)', points: 2 },
  {
    value: 'lt200_support',
    label: '<200 (26.7) with respiratory support',
    points: 3,
  },
  {
    value: 'lt100_support',
    label: '<100 (13.3) with respiratory support',
    points: 4,
  },
];

export const COAGULATION_OPTIONS: readonly SofaOption[] = [
  { value: 'ge150', label: '≥150 ×10³/µL', points: 0 },
  { value: 'lt150', label: '<150 ×10³/µL', points: 1 },
  { value: 'lt100', label: '<100 ×10³/µL', points: 2 },
  { value: 'lt50', label: '<50 ×10³/µL', points: 3 },
  { value: 'lt20', label: '<20 ×10³/µL', points: 4 },
];

export const LIVER_OPTIONS: readonly SofaOption[] = [
  { value: 'lt1_2', label: '<1.2 (20) mg/dL (µmol/L)', points: 0 },
  { value: '1_2_1_9', label: '1.2–1.9 (20–32) mg/dL (µmol/L)', points: 1 },
  { value: '2_0_5_9', label: '2.0–5.9 (33–101) mg/dL (µmol/L)', points: 2 },
  { value: '6_0_11_9', label: '6.0–11.9 (102–204) mg/dL (µmol/L)', points: 3 },
  { value: 'gt12', label: '>12.0 (>204) mg/dL (µmol/L)', points: 4 },
];

export const CARDIOVASCULAR_OPTIONS: readonly SofaOption[] = [
  { value: 'map_ge70', label: 'MAP ≥70 mmHg', points: 0 },
  { value: 'map_lt70', label: 'MAP <70 mmHg', points: 1 },
  {
    value: 'dop_le5_dob',
    label: 'Dopamine ≤5 or dobutamine (any dose) µg/kg/min',
    points: 2,
  },
  {
    value: 'dop_gt5_epi_le01',
    label: 'Dopamine >5, epi ≤0.1, or norepi ≤0.1 µg/kg/min',
    points: 3,
  },
  {
    value: 'dop_gt15_epi_gt01',
    label: 'Dopamine >15, epi >0.1, or norepi >0.1 µg/kg/min',
    points: 4,
  },
];

export const CNS_OPTIONS: readonly SofaOption[] = [
  { value: 'gcs15', label: '15', points: 0 },
  { value: 'gcs13_14', label: '13–14', points: 1 },
  { value: 'gcs10_12', label: '10–12', points: 2 },
  { value: 'gcs6_9', label: '6–9', points: 3 },
  { value: 'gcs_lt6', label: '<6', points: 4 },
];

export const RENAL_OPTIONS: readonly SofaOption[] = [
  {
    value: 'cr_lt1_2',
    label: 'Creatinine <1.2 mg/dL (<110 µmol/L)',
    points: 0,
  },
  {
    value: 'cr_1_2_1_9',
    label: 'Creatinine 1.2–1.9 mg/dL (110–170 µmol/L)',
    points: 1,
  },
  {
    value: 'cr_2_0_3_4',
    label: 'Creatinine 2.0–3.4 mg/dL (171–299 µmol/L)',
    points: 2,
  },
  {
    value: 'cr_3_5_4_9_or_uop',
    label: 'Creatinine 3.5–4.9 (300–440) or urine <500 mL/day',
    points: 3,
  },
  {
    value: 'cr_gt5_or_uop',
    label: 'Creatinine >5.0 (>440 µmol/L) or urine <200 mL/day',
    points: 4,
  },
];

export const DOMAIN_OPTIONS: Record<SofaDomain, readonly SofaOption[]> = {
  respiratory: RESPIRATORY_OPTIONS,
  coagulation: COAGULATION_OPTIONS,
  liver: LIVER_OPTIONS,
  cardiovascular: CARDIOVASCULAR_OPTIONS,
  cns: CNS_OPTIONS,
  renal: RENAL_OPTIONS,
};

export function createDefaultInput(): SofaScoreInput {
  return {
    respiratory: 'ge400',
    coagulation: 'ge150',
    liver: 'lt1_2',
    cardiovascular: 'map_ge70',
    cns: 'gcs15',
    renal: 'cr_lt1_2',
  };
}

export function createEmptyInput(): SofaScoreInput {
  return {
    respiratory: '',
    coagulation: '',
    liver: '',
    cardiovascular: '',
    cns: '',
    renal: '',
  };
}

export function inputsEqual(a: SofaScoreInput, b: SofaScoreInput): boolean {
  return (
    a.respiratory === b.respiratory &&
    a.coagulation === b.coagulation &&
    a.liver === b.liver &&
    a.cardiovascular === b.cardiovascular &&
    a.cns === b.cns &&
    a.renal === b.renal
  );
}

/** µmol/L ↔ mg/dL helpers for documentation/tests (bilirubin ×17.1, creatinine ×88.4). */
export const BILIRUBIN_MG_TO_UMOL = 17.1;
export const CREATININE_MG_TO_UMOL = 88.4;
