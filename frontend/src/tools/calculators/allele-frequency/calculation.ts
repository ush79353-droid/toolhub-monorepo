/**
 * Autosomal recessive allele frequencies from disease prevalence under HWE.
 * f = q² (affected), q = √f, p = 1 − q; genotypes p² + 2pq + q² = 1.
 * Source: https://www.omnicalculator.com/biology/allele-frequency
 */

import type { AlleleFrequencyResult, DiseaseFrequencyMode } from './types';

export const SOURCE_NOTE =
  'Hardy–Weinberg: disease frequency f = q² for autosomal recessive; p = 1 − q.';

export const DISCLAIMER =
  'Educational estimate assuming HWE and autosomal recessive disease. Not a clinical diagnosis or genetic counseling substitute.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function diseaseFrequencyFromInput(
  occurrence: number,
  mode: DiseaseFrequencyMode,
): number {
  if (mode === 'proportion') {
    if (!(occurrence > 1)) {
      throw new Error('Occurrence “1 in N” needs N greater than 1.');
    }
    return 1 / occurrence;
  }
  if (!(occurrence >= 0) || !(occurrence <= 100)) {
    throw new Error('Percentage must be between 0 and 100.');
  }
  return occurrence / 100;
}

export function calculateAlleleFrequency(input: {
  occurrence: number;
  mode: DiseaseFrequencyMode;
}): AlleleFrequencyResult {
  const diseaseFrequency = diseaseFrequencyFromInput(
    input.occurrence,
    input.mode,
  );
  if (!(diseaseFrequency >= 0) || !(diseaseFrequency <= 1)) {
    throw new Error('Disease frequency must be between 0 and 1.');
  }

  const q = Math.sqrt(diseaseFrequency);
  const p = 1 - q;
  if (!(p >= 0) || !(q >= 0) || !Number.isFinite(p) || !Number.isFinite(q)) {
    throw new Error('Could not compute finite allele frequencies.');
  }

  const pSquared = p * p;
  const twoPq = 2 * p * q;
  const qSquared = q * q;
  const hweSum = pSquared + twoPq + qSquared;
  if (Math.abs(hweSum - 1) > 1e-10) {
    throw new Error('Hardy–Weinberg check failed.');
  }

  const carrierOneIn =
    twoPq > 0 && Number.isFinite(1 / twoPq) ? 1 / twoPq : null;

  const pR = round(p, 6);
  const qR = round(q, 6);
  const interpretation =
    carrierOneIn != null
      ? `p ≈ ${pR}, q ≈ ${qR}; carrier frequency 2pq ≈ ${round(twoPq, 6)} (≈ 1 in ${Math.round(carrierOneIn)}).`
      : `p ≈ ${pR}, q ≈ ${qR}.`;

  return {
    diseaseFrequency: round(diseaseFrequency, 12),
    p: pR,
    q: qR,
    pSquared: round(pSquared, 12),
    twoPq: round(twoPq, 12),
    qSquared: round(qSquared, 12),
    carrierOneIn:
      carrierOneIn == null ? null : round(carrierOneIn, 4),
    interpretation,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
