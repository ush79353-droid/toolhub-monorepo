/**
 * Omni Mutation Frequency Calculator.
 * μ = mutants / cells in culture
 * https://www.omnicalculator.com/biology/mutation-frequency
 */

import type { MutationFrequencyResult } from './types';

export const SOURCE_NOTE =
  'Omni: mutation frequency μ = number of observed mutants ÷ cells in culture.';

export const DISCLAIMER =
  'Educational estimate only — plating efficiency and dilution corrections may apply in lab protocols.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateMutationFrequency(input: {
  mutants: number;
  cellCulture: number;
}): MutationFrequencyResult {
  const { mutants, cellCulture } = input;
  if (!(mutants >= 0) || !Number.isFinite(mutants)) {
    throw new Error('Mutants must be a non-negative number.');
  }
  if (!(cellCulture > 0) || !Number.isFinite(cellCulture)) {
    throw new Error('Cells in culture must be a positive number.');
  }
  if (mutants > cellCulture) {
    throw new Error('Mutants cannot exceed cells in culture.');
  }

  const mutationFrequency = mutants / cellCulture;
  return {
    mutationFrequency: round(mutationFrequency, 12),
    interpretation: `Mutation frequency μ ≈ ${mutationFrequency.toExponential(4)}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
