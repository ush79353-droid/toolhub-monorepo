/**
 * Metabolic syndrome — NCEP ATP III criteria harmonized with AHA/NHLBI (2004).
 *
 * Meeting ≥3 of 5 risk factors qualifies under this consensus screening definition.
 * Each factor may also count when the patient is on drug treatment for that abnormality
 * (self-reported via checkboxes in the UI).
 *
 * Waist (US cutoffs): men >40 in (>101 cm); women >35 in (>88 cm).
 * Triglycerides: ≥150 mg/dL (≥1.7 mmol/L) or triglyceride-lowering therapy.
 * HDL: men <40 mg/dL (<1.03 mmol/L); women <50 mg/dL (<1.29 mmol/L) or HDL-raising therapy.
 * Blood pressure: systolic ≥130 mmHg OR diastolic ≥85 mmHg or antihypertensive therapy.
 * Fasting glucose: ≥100 mg/dL (≥5.6 mmol/L) or glucose-lowering therapy.
 *
 * Sources: NCEP ATP III (JAMA 2001); Grundy SM et al., Circulation 2004 (harmonization);
 * NHLBI / AHA metabolic syndrome overview.
 *
 * Educational screening only — not a diagnosis.
 */

import type {
  MetabolicCriterionKey,
  MetabolicSyndromeBand,
  MetabolicSyndromeCriterionStatus,
  MetabolicSyndromeInput,
  MetabolicSyndromeResult,
  PatientSex,
} from './types';

export const CHOL_MG_PER_MMOL = 38.67;
export const TRIG_MG_PER_MMOL = 88.57;
export const GLUCOSE_MG_PER_MMOL = 18.0182;
export const INCH_TO_CM = 2.54;

/** US waist thresholds (prompt / Omni ATP III teaching cutoffs). */
export const WAIST_MEN_IN = 40;
export const WAIST_WOMEN_IN = 35;
export const WAIST_MEN_CM = 101;
export const WAIST_WOMEN_CM = 88;

export const TRIG_THRESHOLD_MG_DL = 150;
export const TRIG_THRESHOLD_MMOL_L = 1.7;

export const HDL_MEN_MG_DL = 40;
export const HDL_WOMEN_MG_DL = 50;
export const HDL_MEN_MMOL_L = 1.03;
export const HDL_WOMEN_MMOL_L = 1.29;

export const BP_SYSTOLIC_MM_HG = 130;
export const BP_DIASTOLIC_MM_HG = 85;

export const FASTING_GLUCOSE_MG_DL = 100;
export const FASTING_GLUCOSE_MMOL_L = 5.6;

export const DIAGNOSTIC_CRITERIA_MIN = 3;
export const CRITERIA_TOTAL = 5;

export const SOURCE_NOTE =
  'NCEP ATP III (2001) metabolic syndrome factors as harmonized by the American Heart Association and National Heart, Lung, and Blood Institute (Grundy SM et al., Circulation 2004). Screening definition: ≥3 of 5 listed risk factors, including pharmacologic treatment where noted.';

export const DISCLAIMER =
  'Educational screening worksheet only. Checking or clearing boxes does not prove health or disease. Metabolic syndrome is a clinical construct confirmed with examination and laboratory testing — not a substitute for medical advice, diagnosis, or treatment.';

export type WaistUnit = 'in' | 'cm';
export type LipidUnit = 'mg/dL' | 'mmol/L';
export type GlucoseUnit = 'mg/dL' | 'mmol/L';

export function trigToMgDl(value: number, unit: LipidUnit): number {
  return unit === 'mmol/L' ? value * TRIG_MG_PER_MMOL : value;
}

export function hdlToMgDl(value: number, unit: LipidUnit): number {
  return unit === 'mmol/L' ? value * CHOL_MG_PER_MMOL : value;
}

export function glucoseToMgDl(value: number, unit: GlucoseUnit): number {
  return unit === 'mmol/L' ? value * GLUCOSE_MG_PER_MMOL : value;
}

export function waistToNative(
  value: number,
  unit: WaistUnit,
): { in: number; cm: number } {
  if (unit === 'in') {
    return { in: value, cm: value * INCH_TO_CM };
  }
  return { in: value / INCH_TO_CM, cm: value };
}

/** Strictly greater than sex-specific US waist cutoffs in the entered unit (prompt: >40 in / >101 cm men, >35 in / >88 cm women). */
export function isWaistObesity(
  waist: number,
  unit: WaistUnit,
  sex: Exclude<PatientSex, ''>,
): boolean {
  if (!(waist > 0)) return false;
  if (unit === 'in') {
    return sex === 'male'
      ? waist > WAIST_MEN_IN
      : waist > WAIST_WOMEN_IN;
  }
  return sex === 'male' ? waist > WAIST_MEN_CM : waist > WAIST_WOMEN_CM;
}

export function isElevatedTriglycerides(
  triglycerides: number,
  unit: LipidUnit,
): boolean {
  if (unit === 'mmol/L') {
    return triglycerides >= TRIG_THRESHOLD_MMOL_L;
  }
  return triglycerides >= TRIG_THRESHOLD_MG_DL;
}

export function isLowHdl(
  hdl: number,
  unit: LipidUnit,
  sex: Exclude<PatientSex, ''>,
): boolean {
  if (unit === 'mmol/L') {
    const threshold =
      sex === 'male' ? HDL_MEN_MMOL_L : HDL_WOMEN_MMOL_L;
    return hdl < threshold;
  }
  const threshold =
    sex === 'male' ? HDL_MEN_MG_DL : HDL_WOMEN_MG_DL;
  return hdl < threshold;
}

/** Harmonized ATP III / AHA: elevated if either component meets cutoff (OR). */
export function isElevatedBloodPressure(
  systolicMmHg: number,
  diastolicMmHg: number,
): boolean {
  return (
    systolicMmHg >= BP_SYSTOLIC_MM_HG || diastolicMmHg >= BP_DIASTOLIC_MM_HG
  );
}

export function isElevatedFastingGlucose(
  glucose: number,
  unit: GlucoseUnit,
): boolean {
  if (unit === 'mmol/L') {
    return glucose >= FASTING_GLUCOSE_MMOL_L;
  }
  return glucose >= FASTING_GLUCOSE_MG_DL;
}

const CRITERION_LABELS: Record<MetabolicCriterionKey, string> = {
  waistObesity: 'Abdominal obesity (elevated waist circumference)',
  elevatedTriglycerides: 'Elevated triglycerides or triglyceride-lowering therapy',
  lowHdl: 'Low HDL cholesterol or HDL-raising therapy',
  elevatedBloodPressure:
    'Elevated blood pressure or antihypertensive therapy',
  elevatedFastingGlucose:
    'Elevated fasting glucose or glucose-lowering therapy',
};

export function countCriteriaMet(input: MetabolicSyndromeInput): number {
  let n = 0;
  if (input.waistObesity) n += 1;
  if (input.elevatedTriglycerides) n += 1;
  if (input.lowHdl) n += 1;
  if (input.elevatedBloodPressure) n += 1;
  if (input.elevatedFastingGlucose) n += 1;
  return n;
}

export function classifyCriteriaCount(count: number): MetabolicSyndromeBand {
  if (count === 0) return 'noneMet';
  if (count < DIAGNOSTIC_CRITERIA_MIN) return 'belowThreshold';
  return 'meetsDefinition';
}

function headlineForBand(band: MetabolicSyndromeBand, count: number): string {
  switch (band) {
    case 'noneMet':
      return 'No checked metabolic syndrome risk factors';
    case 'belowThreshold':
      return `${count} of ${CRITERIA_TOTAL} criteria checked — below the usual ≥3 screening threshold`;
    case 'meetsDefinition':
      return `${count} of ${CRITERIA_TOTAL} criteria checked — meets the consensus ≥3-of-5 screening pattern`;
    default:
      return '';
  }
}

function interpretationForBand(band: MetabolicSyndromeBand): string {
  switch (band) {
    case 'noneMet':
      return 'You do not appear to have any checked risk factors for metabolic syndrome under this self-screening list, which is encouraging — but unchecked boxes do not prove normal labs or waist size. Confirm with your clinician when appropriate.';
    case 'belowThreshold':
      return 'Fewer than three factors are checked, so this worksheet would not flag the usual ATP III / AHA–NHLBI metabolic syndrome screening pattern. Some checked items may still warrant follow-up individually with a healthcare professional.';
    case 'meetsDefinition':
      return 'Three or more factors are checked (including medication-treated abnormalities), matching the consensus screening definition for metabolic syndrome. This is not a diagnosis — clinical evaluation, examination, and laboratory confirmation are required, and lifestyle or medical management should follow professional guidance.';
    default:
      return '';
  }
}

export function buildCriterionStatus(
  input: MetabolicSyndromeInput,
): MetabolicSyndromeCriterionStatus[] {
  const keys: MetabolicCriterionKey[] = [
    'waistObesity',
    'elevatedTriglycerides',
    'lowHdl',
    'elevatedBloodPressure',
    'elevatedFastingGlucose',
  ];
  return keys.map((key) => ({
    key,
    label: CRITERION_LABELS[key],
    met: input[key],
  }));
}

export function calculateMetabolicSyndrome(
  input: MetabolicSyndromeInput,
): MetabolicSyndromeResult {
  const criteriaMet = countCriteriaMet(input);
  const band = classifyCriteriaCount(criteriaMet);

  return {
    criteriaMet,
    criteriaTotal: CRITERIA_TOTAL,
    band,
    headline: headlineForBand(band, criteriaMet),
    interpretation: interpretationForBand(band),
    criteria: buildCriterionStatus(input),
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}