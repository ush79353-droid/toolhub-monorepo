/**
 * Omni Hardy–Weinberg Equilibrium.
 * Genotypes: pᵢ² and 2pᵢpⱼ for allele frequencies summing to 1 (2–5 alleles).
 * Carrier mode: disease “1 in N” → q=√(1/N), p=1−q, carriers=2pq.
 * https://www.omnicalculator.com/biology/hardy-weinberg-equilibrium
 */

import type {
  AlleleCount,
  GenotypeFreq,
  HardyWeinbergResult,
  HweMode,
} from './types';

export const SOURCE_NOTE =
  'Omni HWE: genotype freqs pᵢ² & 2pᵢpⱼ; carrier mode q=√(1/N), 2pq carriers.';

export const DISCLAIMER =
  'Educational HWE estimate assuming random mating and no selection/migration/mutation — not clinical genetic counseling.';

const ALLELE_LABELS = ['p', 'q', 'r', 's', 't'] as const;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function genotypeFrequencies(alleles: number[]): GenotypeFreq[] {
  const out: GenotypeFreq[] = [];
  for (let i = 0; i < alleles.length; i++) {
    for (let j = i; j < alleles.length; j++) {
      const li = ALLELE_LABELS[i];
      const lj = ALLELE_LABELS[j];
      const freq =
        i === j ? alleles[i] * alleles[j] : 2 * alleles[i] * alleles[j];
      out.push({
        label: i === j ? `${li}${lj}` : `${li}${lj}`,
        frequency: round(freq, 6),
      });
    }
  }
  return out;
}

export function calculateHardyWeinberg(input: {
  mode: HweMode;
  alleleCount: AlleleCount;
  frequencies: number[];
  diseaseOneInN?: number | null;
}): HardyWeinbergResult {
  if (input.mode === 'carrier') {
    const n = input.diseaseOneInN;
    if (n == null || !(n > 1) || !Number.isFinite(n)) {
      throw new Error('Enter disease occurrence as 1 in N with N > 1.');
    }
    const diseaseFrequency = 1 / n;
    const alleleQ = Math.sqrt(diseaseFrequency);
    const alleleP = 1 - alleleQ;
    if (alleleP < 0) {
      throw new Error('Disease frequency is too high for a real allele frequency.');
    }
    const carrierFrequency = 2 * alleleP * alleleQ;
    const genotypes = [
      { label: 'pp', frequency: round(alleleP * alleleP, 6) },
      { label: 'pq', frequency: round(carrierFrequency, 6) },
      { label: 'qq', frequency: round(alleleQ * alleleQ, 6) },
    ];
    return {
      mode: 'carrier',
      genotypes,
      carrierFrequency: round(carrierFrequency, 6),
      carrierPercent: round(carrierFrequency * 100, 4),
      carrierOneIn: Math.round(1 / carrierFrequency),
      diseaseFrequency: round(diseaseFrequency, 8),
      alleleQ: round(alleleQ, 6),
      alleleP: round(alleleP, 6),
      interpretation: `Disease 1 in ${n} → q≈${round(alleleQ, 4)}, carriers ≈ ${round(carrierFrequency * 100, 2)}% (≈1 in ${Math.round(1 / carrierFrequency)}).`,
      sourceNote: SOURCE_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const freqs = input.frequencies.slice(0, input.alleleCount);
  if (freqs.length !== input.alleleCount) {
    throw new Error(`Enter ${input.alleleCount} allele frequencies.`);
  }
  for (const f of freqs) {
    if (!Number.isFinite(f) || f < 0 || f > 1) {
      throw new Error('Each allele frequency must be between 0 and 1.');
    }
  }
  const sum = freqs.reduce((a, b) => a + b, 0);
  if (Math.abs(sum - 1) > 1e-6) {
    throw new Error('Allele frequencies must sum to 1.');
  }

  const genotypes = genotypeFrequencies(freqs);
  return {
    mode: 'genotypes',
    genotypes,
    carrierFrequency: null,
    carrierPercent: null,
    carrierOneIn: null,
    diseaseFrequency: null,
    alleleQ: null,
    alleleP: null,
    interpretation: `HWE genotypes for ${input.alleleCount} alleles (sum pᵢ=1).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
