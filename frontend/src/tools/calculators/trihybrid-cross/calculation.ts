/**
 * Trihybrid Punnett square (independent loci A/a, B/b, C/c).
 * 8×8 gamete grid → 64 offspring cells.
 * https://www.omnicalculator.com/biology/trihybrid-cross-punnett-square
 */

import type {
  GeneA,
  GeneB,
  GeneC,
  TrihybridCrossResult,
  TrihybridGenotypeShare,
} from './types';

export const SOURCE_NOTE =
  'Independent assortment trihybrid Punnett: 8×8 gamete combinations; percentages from 64 cells.';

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

function allelesC(g: GeneC): [string, string] {
  if (g === 'CC') return ['C', 'C'];
  if (g === 'cc') return ['c', 'c'];
  return ['C', 'c'];
}

export function gametes(geneA: GeneA, geneB: GeneB, geneC: GeneC): string[] {
  const a = allelesA(geneA);
  const b = allelesB(geneB);
  const c = allelesC(geneC);
  const out: string[] = [];
  for (const x of a) {
    for (const y of b) {
      for (const z of c) {
        out.push(`${x}${y}${z}`);
      }
    }
  }
  return out;
}

function sortPair(p: string, q: string, dom: string): [string, string] {
  if (p === q) return [p, q];
  return p === dom ? [p, q] : [q, p];
}

export function combine(mother: string, father: string): string {
  const a = sortPair(mother[0], father[0], 'A');
  const b = sortPair(mother[1], father[1], 'B');
  const c = sortPair(mother[2], father[2], 'C');
  return `${a[0]}${a[1]}${b[0]}${b[1]}${c[0]}${c[1]}`;
}

function phenotype(genotype: string): string {
  const aDom = genotype[0] === 'A' || genotype[1] === 'A';
  const bDom = genotype[2] === 'B' || genotype[3] === 'B';
  const cDom = genotype[4] === 'C' || genotype[5] === 'C';
  return `${aDom ? 'A_' : 'aa'}${bDom ? 'B_' : 'bb'}${cDom ? 'C_' : 'cc'}`;
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateTrihybridCross(input: {
  motherA: GeneA;
  motherB: GeneB;
  motherC: GeneC;
  fatherA: GeneA;
  fatherB: GeneB;
  fatherC: GeneC;
}): TrihybridCrossResult {
  const motherGametes = gametes(input.motherA, input.motherB, input.motherC);
  const fatherGametes = gametes(input.fatherA, input.fatherB, input.fatherC);
  const square: string[][] = motherGametes.map((mg) =>
    fatherGametes.map((fg) => combine(mg, fg)),
  );

  const counts = new Map<string, number>();
  for (const row of square) {
    for (const cell of row) {
      counts.set(cell, (counts.get(cell) ?? 0) + 1);
    }
  }
  const total = 64;
  const genotypeShares: TrihybridGenotypeShare[] = [...counts.entries()]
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
    interpretation: `${genotypeShares.length} genotypes across 64 cells; percents sum ≈ ${round(sum, 2)}%.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
