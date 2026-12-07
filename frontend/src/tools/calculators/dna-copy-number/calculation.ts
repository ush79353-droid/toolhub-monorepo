/**
 * DNA/RNA copy number (Omni).
 * copies/µL = (C_ng_per_µL × N_A) / (L_bp × 1e9 × w_Da)
 * PCR (ideal): N_final = N_initial × 2^n
 * https://www.omnicalculator.com/biology/dna-copy-number
 */

import type { DnaCopyNumberResult } from './types';

export const AVOGADRO = 6.022e23;
export const NG_PER_G = 1e9;

export const SOURCE_NOTE =
  'Omni: copies/µL=(C×N_A)/(L×1e9×w); w dsDNA=660, ssDNA=330, ssRNA=340 Da; PCR N×2^n.';

export const DISCLAIMER =
  'Ideal 100% PCR efficiency assumed. Contaminants, oligo-specific MW, and reagent limits are not modeled.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateDnaCopyNumber(input: {
  concentrationNgPerUl: number;
  templateLengthBp: number;
  baseWeightDa: number;
  resultExponent: number;
  pcrCycles: number | null;
}): DnaCopyNumberResult {
  const {
    concentrationNgPerUl,
    templateLengthBp,
    baseWeightDa,
    resultExponent,
    pcrCycles,
  } = input;

  if (!(concentrationNgPerUl > 0) || !Number.isFinite(concentrationNgPerUl)) {
    throw new Error('Concentration must be a positive number (ng/µL).');
  }
  if (!(templateLengthBp > 0) || !Number.isFinite(templateLengthBp)) {
    throw new Error('Template length must be a positive number (bp).');
  }
  if (!(baseWeightDa > 0) || !Number.isFinite(baseWeightDa)) {
    throw new Error('Base weight must be a positive number (Da).');
  }
  if (!Number.isFinite(resultExponent) || resultExponent < 0) {
    throw new Error('Result exponent must be a non-negative number.');
  }

  const copiesPerUl =
    (concentrationNgPerUl * AVOGADRO) /
    (templateLengthBp * NG_PER_G * baseWeightDa);

  const divisor = 10 ** resultExponent;
  const displayMantissa = copiesPerUl / divisor;

  let pcrCopiesAfter: number | null = null;
  if (pcrCycles != null) {
    if (!(pcrCycles >= 0) || !Number.isFinite(pcrCycles)) {
      throw new Error('PCR cycles must be a non-negative number.');
    }
    pcrCopiesAfter = copiesPerUl * 2 ** pcrCycles;
  }

  return {
    copiesPerUl,
    displayMantissa: round(displayMantissa, 6),
    resultExponent,
    pcrCopiesAfter,
    interpretation: `≈ ${round(displayMantissa, 3)} × 10^${resultExponent} copies/µL (${round(copiesPerUl, 0)} copies/µL).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
