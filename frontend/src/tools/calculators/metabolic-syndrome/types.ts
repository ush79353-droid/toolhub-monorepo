/** NCEP ATP III / AHA–NHLBI harmonized metabolic syndrome screening (five criteria). */

export type PatientSex = 'male' | 'female' | '';

export type MetabolicCriterionKey =
  | 'waistObesity'
  | 'elevatedTriglycerides'
  | 'lowHdl'
  | 'elevatedBloodPressure'
  | 'elevatedFastingGlucose';

export interface MetabolicSyndromeInput {
  sex: PatientSex;
  waistObesity: boolean;
  elevatedTriglycerides: boolean;
  lowHdl: boolean;
  elevatedBloodPressure: boolean;
  elevatedFastingGlucose: boolean;
}

export type MetabolicSyndromeBand =
  | 'noneMet'
  | 'belowThreshold'
  | 'meetsDefinition';

export interface MetabolicSyndromeCriterionStatus {
  key: MetabolicCriterionKey;
  label: string;
  met: boolean;
}

export interface MetabolicSyndromeResult {
  criteriaMet: number;
  criteriaTotal: number;
  band: MetabolicSyndromeBand;
  headline: string;
  interpretation: string;
  criteria: MetabolicSyndromeCriterionStatus[];
  sourceNote: string;
  disclaimer: string;
}

export type MetabolicSyndromeFieldErrors = Record<string, never>;

export function createDefaultInput(): MetabolicSyndromeInput {
  return {
    sex: '',
    waistObesity: false,
    elevatedTriglycerides: false,
    lowHdl: false,
    elevatedBloodPressure: false,
    elevatedFastingGlucose: false,
  };
}

export function createEmptyInput(): MetabolicSyndromeInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: MetabolicSyndromeInput,
  b: MetabolicSyndromeInput,
): boolean {
  return (
    a.sex === b.sex &&
    a.waistObesity === b.waistObesity &&
    a.elevatedTriglycerides === b.elevatedTriglycerides &&
    a.lowHdl === b.lowHdl &&
    a.elevatedBloodPressure === b.elevatedBloodPressure &&
    a.elevatedFastingGlucose === b.elevatedFastingGlucose
  );
}