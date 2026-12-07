/**
 * Nucleic acid concentration from A260 (Omni / Beer–Lambert).
 * C (µg/mL) = (A260 / pathlength_cm) × CF × DF
 * CF: ssDNA 33, dsDNA 50, RNA 40 µg/mL (per A260 unit at 1 cm).
 * https://www.omnicalculator.com/biology/dna-concentration
 */

import type { DnaConcentrationResult } from './types';

export { CONVERSION_FACTORS } from './types';

export const SOURCE_NOTE =
  'Omni Beer–Lambert: C=(A260/l)×CF×DF; CF ssDNA=33, dsDNA=50, RNA=40 µg/mL.';

export const DISCLAIMER =
  'Assumes absorbance at λmax ≈ 260 nm and standard CF values. Contaminants and oligo sequence-specific ε are not modeled unless you enter a custom CF.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateDnaConcentration(input: {
  absorbance: number;
  pathlengthCm: number;
  dilutionFactor: number;
  conversionFactor: number;
}): DnaConcentrationResult {
  const { absorbance, pathlengthCm, dilutionFactor, conversionFactor } = input;
  if (!Number.isFinite(absorbance) || absorbance < 0) {
    throw new Error('Absorbance must be a non-negative number.');
  }
  if (!(pathlengthCm > 0) || !Number.isFinite(pathlengthCm)) {
    throw new Error('Pathlength must be a positive number (cm).');
  }
  if (!(dilutionFactor > 0) || !Number.isFinite(dilutionFactor)) {
    throw new Error('Dilution factor must be a positive number.');
  }
  if (!(conversionFactor > 0) || !Number.isFinite(conversionFactor)) {
    throw new Error('Conversion factor must be a positive number.');
  }

  const concentrationUgPerMl =
    (absorbance / pathlengthCm) * conversionFactor * dilutionFactor;

  return {
    concentrationUgPerMl: round(concentrationUgPerMl, 6),
    conversionFactor: round(conversionFactor, 6),
    interpretation: `≈ ${round(concentrationUgPerMl, 3)} µg/mL (A=${absorbance}, l=${pathlengthCm} cm, CF=${conversionFactor}, DF=${dilutionFactor}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
