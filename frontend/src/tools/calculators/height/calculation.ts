/**
 * Height Calculator — pure mid-parental + unit conversion engine.
 */

import {
  CM_PER_INCH,
  DISCLAIMER,
  INCHES_PER_FOOT,
  METHOD_NOTE,
  PREDICTION_RANGE_CM,
  SEX_OFFSET_CM,
  type HeightPrediction,
  type LengthUnit,
  type Sex,
  type WeightUnit,
} from './types';

export { DISCLAIMER, METHOD_NOTE };

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  if (/infinity|nan/i.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function convertFeetInchesToCm(feet: number, inches: number): number {
  return (feet * INCHES_PER_FOOT + inches) * CM_PER_INCH;
}

export function convertHeightToCm(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'cm':
      return value;
    case 'm':
      return value * 100;
    case 'in':
      return value * CM_PER_INCH;
    case 'ft':
      return value * INCHES_PER_FOOT * CM_PER_INCH;
    default: {
      const _e: never = unit;
      return _e;
    }
  }
}

export function convertCmToUnit(cm: number, unit: LengthUnit): number {
  switch (unit) {
    case 'cm':
      return cm;
    case 'm':
      return cm / 100;
    case 'in':
      return cm / CM_PER_INCH;
    case 'ft':
      return cm / (INCHES_PER_FOOT * CM_PER_INCH);
    default: {
      const _e: never = unit;
      return _e;
    }
  }
}

export function convertCmToFeetInches(cm: number): {
  feet: number;
  inches: number;
  totalInches: number;
} {
  const totalInches = cm / CM_PER_INCH;
  let feet = Math.floor(totalInches / INCHES_PER_FOOT);
  let inches = totalInches - feet * INCHES_PER_FOOT;
  if (inches >= INCHES_PER_FOOT - 1e-10) {
    feet += 1;
    inches = 0;
  }
  if (inches < 0) inches = 0;
  return { feet, inches, totalInches };
}

export function formatImperial(feet: number, inches: number): string {
  const inRounded = Math.round(inches * 10) / 10;
  if (inRounded >= INCHES_PER_FOOT - 1e-9) {
    return `${feet + 1} ft 0 in`;
  }
  const inStr =
    Math.abs(inRounded - Math.round(inRounded)) < 1e-9
      ? String(Math.round(inRounded))
      : inRounded.toFixed(1);
  return `${feet} ft ${inStr} in`;
}

export function formatCm(cm: number, digits = 1): string {
  return `${cm.toFixed(digits)} cm`;
}

export function weightToKg(value: number, unit: WeightUnit): number {
  return unit === 'kg' ? value : value * 0.45359237;
}

export function kgToWeight(kg: number, unit: WeightUnit): number {
  return unit === 'kg' ? kg : kg / 0.45359237;
}

export function calculateMidParentalHeight(
  motherCm: number,
  fatherCm: number,
  sex: Sex,
): number {
  const offset = sex === 'male' ? SEX_OFFSET_CM : -SEX_OFFSET_CM;
  return (fatherCm + motherCm + offset) / 2;
}

export function calculateMaleHeightPrediction(
  motherCm: number,
  fatherCm: number,
): number {
  return calculateMidParentalHeight(motherCm, fatherCm, 'male');
}

export function calculateFemaleHeightPrediction(
  motherCm: number,
  fatherCm: number,
): number {
  return calculateMidParentalHeight(motherCm, fatherCm, 'female');
}

export function calculateHeightRange(predictedCm: number): {
  low: number;
  high: number;
} {
  return {
    low: predictedCm - PREDICTION_RANGE_CM,
    high: predictedCm + PREDICTION_RANGE_CM,
  };
}

export function formatHeightResult(predictedCm: number): HeightPrediction {
  const { feet, inches } = convertCmToFeetInches(predictedCm);
  const range = calculateHeightRange(predictedCm);
  return {
    sex: 'male',
    predictedCm,
    rangeLowCm: range.low,
    rangeHighCm: range.high,
    feet,
    inches,
    displayImperial: formatImperial(feet, inches),
    displayMetric: formatCm(predictedCm, 1),
    formula: '',
  };
}

export function buildPrediction(
  motherCm: number,
  fatherCm: number,
  sex: Sex,
): HeightPrediction {
  const predictedCm = calculateMidParentalHeight(motherCm, fatherCm, sex);
  const { feet, inches } = convertCmToFeetInches(predictedCm);
  const range = calculateHeightRange(predictedCm);
  const formula =
    sex === 'male'
      ? `(Father + Mother + ${SEX_OFFSET_CM}) / 2`
      : `(Father + Mother − ${SEX_OFFSET_CM}) / 2`;
  return {
    sex,
    predictedCm,
    rangeLowCm: range.low,
    rangeHighCm: range.high,
    feet,
    inches,
    displayImperial: formatImperial(feet, inches),
    displayMetric: formatCm(predictedCm, 1),
    formula,
  };
}

export function calculateUSHeightConversion(
  feet: number,
  inches: number,
): {
  totalInches: number;
  centimeters: number;
  meters: number;
} {
  const totalInches = feet * INCHES_PER_FOOT + inches;
  const centimeters = totalInches * CM_PER_INCH;
  return {
    totalInches,
    centimeters,
    meters: centimeters / 100,
  };
}

export function calculateMetricHeightConversion(centimeters: number): {
  totalInches: number;
  feet: number;
  inches: number;
} {
  return convertCmToFeetInches(centimeters);
}

/** Preserve measurement when switching length unit (single-value fields). */
export function switchLengthUnit(
  valueText: string,
  from: LengthUnit,
  to: LengthUnit,
): string {
  const n = parseNumber(valueText);
  if (n == null || n < 0) return valueText;
  const cm = convertHeightToCm(n, from);
  const next = convertCmToUnit(cm, to);
  return String(Number(next.toFixed(4)));
}

/** Convert compound ft/in ↔ single-value for unit-system switches. */
export function compoundToCm(feetText: string, inchesText: string): number | null {
  const f = parseNumber(feetText);
  const i = parseNumber(inchesText);
  if (f == null && i == null) return null;
  const feet = f ?? 0;
  const inches = i ?? 0;
  if (feet < 0 || inches < 0) return null;
  return convertFeetInchesToCm(feet, inches);
}

export function cmToCompoundTexts(cm: number): { feet: string; inches: string } {
  const { feet, inches } = convertCmToFeetInches(cm);
  return {
    feet: String(feet),
    inches: String(Number(inches.toFixed(2))),
  };
}
