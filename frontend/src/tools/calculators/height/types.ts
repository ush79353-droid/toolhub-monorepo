/**
 * Height Calculator — mid-parental adult-height estimate + unit converter.
 * Child age/height/weight are contextual; no unverified Khamis–Roche.
 */

export type Sex = 'male' | 'female';
export type UnitSystem = 'us' | 'metric' | 'other';
export type LengthUnit = 'cm' | 'm' | 'in' | 'ft';
export type WeightUnit = 'kg' | 'lb';

export const CM_PER_INCH = 2.54;
export const INCHES_PER_FOOT = 12;
export const SEX_OFFSET_CM = 13;
export const PREDICTION_RANGE_CM = 8.5;
export const AGE_MIN = 0;
export const AGE_MAX = 18;
export const HEIGHT_CM_MIN = 30;
export const HEIGHT_CM_MAX = 250;
export const WEIGHT_KG_MIN = 1;
export const WEIGHT_KG_MAX = 200;

export const DISCLAIMER =
  'Educational estimate only — not a medical prediction. Adult height depends on genetics, nutrition, health, hormones, and environment. Consult a clinician for growth concerns.';

export const METHOD_NOTE =
  'Prediction uses the mid-parental height method (±8.5 cm indicative range). Child age, current height, and weight are shown for context; a validated growth-chart or bone-age method is not applied here.';

export const GUIDANCE_NOTE =
  'Modify the values and click the Calculate button to use.';

export interface CompoundHeight {
  feet: string;
  inches: string;
}

export interface OtherHeight {
  value: string;
  unit: LengthUnit;
}

export interface ChildHeightInput {
  unitSystem: UnitSystem;
  age: string;
  sex: Sex;
  /** Metric / other single-value height */
  childHeight: string;
  childHeightUnit: LengthUnit;
  childFeet: string;
  childInches: string;
  childWeight: string;
  childWeightUnit: WeightUnit;
  motherHeight: string;
  motherHeightUnit: LengthUnit;
  motherFeet: string;
  motherInches: string;
  fatherHeight: string;
  fatherHeightUnit: LengthUnit;
  fatherFeet: string;
  fatherInches: string;
}

export interface ParentHeightInput {
  unitSystem: UnitSystem;
  motherHeight: string;
  motherHeightUnit: LengthUnit;
  motherFeet: string;
  motherInches: string;
  fatherHeight: string;
  fatherHeightUnit: LengthUnit;
  fatherFeet: string;
  fatherInches: string;
}

export interface ConverterUsInput {
  feet: string;
  inches: string;
}

export interface ConverterMetricInput {
  centimeters: string;
}

export interface HeightPrediction {
  sex: Sex;
  predictedCm: number;
  rangeLowCm: number;
  rangeHighCm: number;
  feet: number;
  inches: number;
  displayImperial: string;
  displayMetric: string;
  formula: string;
}

export interface ChildHeightResult {
  sex: Sex;
  ageYears: number;
  childHeightCm: number;
  childWeightKg: number;
  motherHeightCm: number;
  fatherHeightCm: number;
  prediction: HeightPrediction;
  methodNote: string;
  summaryText: string;
}

export interface ParentHeightResult {
  motherHeightCm: number;
  fatherHeightCm: number;
  boy: HeightPrediction;
  girl: HeightPrediction;
  summaryText: string;
}

export interface ConverterUsResult {
  feet: number;
  inches: number;
  totalInches: number;
  centimeters: number;
  meters: number;
  display: string;
}

export interface ConverterMetricResult {
  centimeters: number;
  totalInches: number;
  feet: number;
  inches: number;
  display: string;
}

export interface ChildFieldErrors {
  form?: string;
  age?: string;
  sex?: string;
  childHeight?: string;
  childWeight?: string;
  motherHeight?: string;
  fatherHeight?: string;
}

export interface ParentFieldErrors {
  form?: string;
  motherHeight?: string;
  fatherHeight?: string;
}

export interface ConverterUsErrors {
  feet?: string;
  inches?: string;
}

export interface ConverterMetricErrors {
  centimeters?: string;
}

export function createDefaultChildInput(): ChildHeightInput {
  return {
    unitSystem: 'us',
    age: '5.2',
    sex: 'male',
    childHeight: '',
    childHeightUnit: 'cm',
    childFeet: '',
    childInches: '',
    childWeight: '',
    childWeightUnit: 'lb',
    motherHeight: '',
    motherHeightUnit: 'cm',
    motherFeet: '',
    motherInches: '',
    fatherHeight: '',
    fatherHeightUnit: 'cm',
    fatherFeet: '',
    fatherInches: '',
  };
}

export function createBlankChildInput(): ChildHeightInput {
  return {
    ...createDefaultChildInput(),
    age: '',
  };
}

export function createDefaultParentInput(): ParentHeightInput {
  return {
    unitSystem: 'us',
    motherHeight: '',
    motherHeightUnit: 'cm',
    motherFeet: '',
    motherInches: '',
    fatherHeight: '',
    fatherHeightUnit: 'cm',
    fatherFeet: '',
    fatherInches: '',
  };
}

export function createBlankParentInput(): ParentHeightInput {
  return createDefaultParentInput();
}

export function createDefaultConverterUs(): ConverterUsInput {
  return { feet: '', inches: '' };
}

export function createDefaultConverterMetric(): ConverterMetricInput {
  return { centimeters: '' };
}
