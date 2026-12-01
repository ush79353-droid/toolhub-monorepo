/**
 * Baby eye color — educational 3-allele Mendelian approximation.
 *
 * Alleles B (brown) > G (green) > b (blue). Phenotype from genotype:
 * any B → brown; else any G → green; else blue.
 * Parental genotype mixture percentages weight each Mendelian 2×2.
 *
 * Not a polygenic predictor. Source framing matches the simplified
 * educational model used by common public calculators (Omni-style).
 */

import type {
  BabyEyeColorInput,
  BabyEyeColorResult,
  GenotypeId,
  GenotypeMix,
} from './types';
import { genotypesForColor } from './types';

export const SOURCE_NOTE =
  'Educational 3-allele Mendelian approximation (B > G > b). Real eye color is polygenic (~16 genes). Not a genetic test.';

export const DISCLAIMER =
  'Simplified educational model only — not a clinical genetic prediction or ancestry result.';

type Allele = 'B' | 'G' | 'b';

const GENOTYPE_ALLELES: Record<GenotypeId, [Allele, Allele]> = {
  'brown-brown': ['B', 'B'],
  'brown-green': ['B', 'G'],
  'brown-blue': ['B', 'b'],
  'green-green': ['G', 'G'],
  'green-blue': ['G', 'b'],
  'blue-blue': ['b', 'b'],
};

function phenotype(a: Allele, b: Allele): 'brown' | 'green' | 'blue' {
  if (a === 'B' || b === 'B') return 'brown';
  if (a === 'G' || b === 'G') return 'green';
  return 'blue';
}

function mixWeight(mix: GenotypeMix, id: GenotypeId): number {
  return Math.max(0, mix[id] ?? 0) / 100;
}

export function calculateBabyEyeColor(
  input: BabyEyeColorInput,
): BabyEyeColorResult {
  let brown = 0;
  let green = 0;
  let blue = 0;

  const fatherIds = genotypesForColor(input.fatherColor);
  const motherIds = genotypesForColor(input.motherColor);

  for (const fId of fatherIds) {
    const fW = mixWeight(input.fatherGenes, fId);
    if (fW === 0) continue;
    const [f1, f2] = GENOTYPE_ALLELES[fId];
    for (const mId of motherIds) {
      const mW = mixWeight(input.motherGenes, mId);
      if (mW === 0) continue;
      const [m1, m2] = GENOTYPE_ALLELES[mId];
      const pairWeight = fW * mW;
      const kids: [Allele, Allele][] = [
        [f1, m1],
        [f1, m2],
        [f2, m1],
        [f2, m2],
      ];
      for (const [a, b] of kids) {
        const p = phenotype(a, b);
        const w = pairWeight * 0.25;
        if (p === 'brown') brown += w;
        else if (p === 'green') green += w;
        else blue += w;
      }
    }
  }

  // Round to hundredths of a percent at presentation; keep sum ≈ 100.
  const brownPercent = round2(brown * 100);
  const greenPercent = round2(green * 100);
  let bluePercent = round2(blue * 100);
  const sum = brownPercent + greenPercent + bluePercent;
  if (Math.abs(sum - 100) > 0 && Math.abs(sum - 100) < 0.05) {
    bluePercent = round2(100 - brownPercent - greenPercent);
  }

  return {
    brownPercent,
    greenPercent,
    bluePercent,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
