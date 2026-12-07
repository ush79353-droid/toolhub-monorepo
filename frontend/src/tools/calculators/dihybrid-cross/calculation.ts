/**
 * Dihybrid Punnett square (two independent loci A/a and B/b).
 * Gametes = allele pairs; offspring genotype sorted per locus (A before a, B before b).
 * https://www.omnicalculator.com/biology/dihybrid-cross-punnett-square
 */

import type {
  DihybridCrossResult,
  DihybridGenotypeShare,
  GeneA,
  GeneB,
} from './types';

export const SOURCE_NOTE =
  'Independent assortment dihybrid Punnett: 4×4 gamete combinations; percentages from 16 cells.';

export const DISCLAIMER =
  'Ideal Mendelian model — linkage, lethality, and incomplete dominance are not modeled.';

function allelesA(g: GeneA): [string, string] {
  if (g === 'AA') return ['A', 'A'];
  if (g === 'aa') return ['a', 'a'];
  return ['A', 'a'];
}

function allelesB(g: GeneB): [string, string] {
  if (g === 'BB') return ['B', 'B'];
  if (g === 'bb') return ['b', 'b'];
  return ['B', 'b'];
}

function gametes(geneA: GeneA, geneB: GeneB): string[] {
  const a = allelesA(geneA);
  const b = allelesB(geneB);
  const out: string[] = [];
  for (const x of a) {
    for (const y of b) {
      out.push(`${x}${y}`);
    }
  }
  return out;
}

function combine(mother: string, father: string): string {
  const a = [mother[0], father[0]].sort((p, q) => {
    if (p === q) return 0;
    return p === 'A' ? -1 : 1;
  });
  const b = [mother[1], father[1]].sort((p, q) => {
    if (p === q) return 0;
    return p === 'B' ? -1 : 1;
  });
  return `${a[0]}${a[1]}${b[0]}${b[1]}`;
}

function phenotype(genotype: string): string {
  const aDom = genotype[0] === 'A' || genotype[1] === 'A';
  const bDom = genotype[2] === 'B' || genotype[3] === 'B';
  return `${aDom ? 'A_' : 'aa'}${bDom ? 'B_' : 'bb'}`;
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateDihybridCross(input: {
  motherA: GeneA;
  motherB: GeneB;
  fatherA: GeneA;
  fatherB: GeneB;
}): DihybridCrossResult {
  const motherGametes = gametes(input.motherA, input.motherB);
  const fatherGametes = gametes(input.fatherA, input.fatherB);
  const square: string[][] = motherGametes.map((mg) =>
    fatherGametes.map((fg) => combine(mg, fg)),
  );

  const counts = new Map<string, number>();
  for (const row of square) {
    for (const cell of row) {
      counts.set(cell, (counts.get(cell) ?? 0) + 1);
    }
  }
  const total = 16;
  const genotypeShares: DihybridGenotypeShare[] = [...counts.entries()]
    .sort(([g1], [g2]) => g1.localeCompare(g2))
    .map(([genotype, count]) => ({
      genotype,
      count,
      percent: round((count / total) * 100, 4),
    }));

  const pheno = new Map<string, number>();
  for (const [genotype, count] of counts) {
    const p = phenotype(genotype);
    pheno.set(p, (pheno.get(p) ?? 0) + count);
  }
  const phenotypeShares = [...pheno.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([p, count]) => ({
      phenotype: p,
      percent: round((count / total) * 100, 4),
    }));

  const sum = genotypeShares.reduce((s, g) => s + g.percent, 0);

  return {
    motherGametes,
    fatherGametes,
    square,
    genotypeShares,
    phenotypeShares,
    interpretation: `${genotypeShares.length} genotypes; percents sum ≈ ${round(sum, 2)}%.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
