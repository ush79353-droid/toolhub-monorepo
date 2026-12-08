/**
 * Omni Mutation Rate Calculator — three methods.
 * 1) Per-locus phenotypic: μ = x / (2N)
 * 2) Per-site genomic: μ = mutants / (generations × sequenceSize)
 * 3) Per-division fluctuation: μ = −ln(P0) / N  (P0 = zero-mutant fraction)
 * https://www.omnicalculator.com/biology/mutation-rate
 */

import type { MutationRateMethod, MutationRateResult } from './types';

export const SOURCE_NOTE =
  'Omni: phenotypic x/(2N); genomic mutants/(gens×sites); fluctuation −ln(P0)/N.';

export const DISCLAIMER =
  'Educational estimate only — method assumptions (diploid locus, P0 fraction, sites) must match your experiment.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateMutationRate(input: {
  method: MutationRateMethod;
  mutantOffsprings: number;
  totalOffsprings: number;
  mutants: number;
  generations: number;
  sequenceSize: number;
  zeroMutants: number;
  totalCells: number;
}): MutationRateResult {
  const { method } = input;

  if (method === 'phenotypic') {
    if (!(input.mutantOffsprings >= 0) || !(input.totalOffsprings > 0)) {
      throw new Error('Enter non-negative mutants and positive total offspring.');
    }
    if (input.mutantOffsprings > input.totalOffsprings) {
      throw new Error('Mutant offspring cannot exceed total offspring.');
    }
    const mutationRate =
      input.mutantOffsprings / (2 * input.totalOffsprings);
    return {
      method,
      mutationRate: round(mutationRate, 12),
      interpretation: `Per-locus phenotypic μ ≈ ${mutationRate.toExponential(4)} (x/(2N)).`,
      sourceNote: SOURCE_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  if (method === 'genomic') {
    if (
      !(input.mutants >= 0) ||
      !(input.generations > 0) ||
      !(input.sequenceSize > 0)
    ) {
      throw new Error(
        'Enter non-negative mutants and positive generations and sequence size.',
      );
    }
    const mutationRate =
      input.mutants / (input.generations * input.sequenceSize);
    return {
      method,
      mutationRate: round(mutationRate, 12),
      interpretation: `Per-site genomic μ ≈ ${mutationRate.toExponential(4)}.`,
      sourceNote: SOURCE_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  if (!(input.zeroMutants > 0) || !(input.zeroMutants <= 1)) {
    throw new Error('P0 (zero-mutant fraction) must be in (0, 1].');
  }
  if (!(input.totalCells > 0)) {
    throw new Error('Total cells N must be positive.');
  }
  const mutationRate = -Math.log(input.zeroMutants) / input.totalCells;
  return {
    method,
    mutationRate: round(mutationRate, 12),
    interpretation: `Fluctuation μ ≈ ${mutationRate.toExponential(4)} (−ln(P0)/N).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
