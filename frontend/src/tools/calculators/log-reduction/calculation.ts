/**
 * Omni Log Reduction Calculator.
 * log₁₀(initial/final); % = 100×(initial−final)/initial
 * https://www.omnicalculator.com/biology/log-reduction
 */

import type { LogReductionResult } from './types';

export const SOURCE_NOTE =
  'Omni: log reduction = log10(initial CFU / final CFU); % = 100×(1 − final/initial).';

export const DISCLAIMER =
  'Educational microbiology estimate only — not a disinfection efficacy certificate.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function cfuFromParts(mantissa: number, exponent: number): number {
  return mantissa * 10 ** exponent;
}

export function calculateLogReduction(input: {
  initialMantissa: number;
  initialExponent: number;
  finalMantissa: number;
  finalExponent: number;
}): LogReductionResult {
  const {
    initialMantissa,
    initialExponent,
    finalMantissa,
    finalExponent,
  } = input;

  if (!(initialMantissa > 0) || !Number.isFinite(initialMantissa)) {
    throw new Error('Initial CFU mantissa must be positive.');
  }
  if (!(finalMantissa > 0) || !Number.isFinite(finalMantissa)) {
    throw new Error('Final CFU mantissa must be positive.');
  }
  if (!Number.isInteger(initialExponent) || initialExponent < 0 || initialExponent > 20) {
    throw new Error('Initial exponent must be an integer from 0 to 20.');
  }
  if (!Number.isInteger(finalExponent) || finalExponent < 0 || finalExponent > 20) {
    throw new Error('Final exponent must be an integer from 0 to 20.');
  }

  const initialCfu = cfuFromParts(initialMantissa, initialExponent);
  const finalCfu = cfuFromParts(finalMantissa, finalExponent);
  if (!(initialCfu > 0) || !(finalCfu > 0)) {
    throw new Error('CFU amounts must be positive.');
  }
  if (finalCfu > initialCfu) {
    throw new Error('Final CFU must be less than or equal to initial CFU.');
  }

  const logReduction = Math.log10(initialCfu / finalCfu);
  const percentageReduction = 100 * ((initialCfu - finalCfu) / initialCfu);

  return {
    initialCfu,
    finalCfu,
    logReduction: round(logReduction, 6),
    percentageReduction: round(percentageReduction, 6),
    interpretation: `Log reduction ${round(logReduction, 4)}; percentage reduction ${round(percentageReduction, 4)}%.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
