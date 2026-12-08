import type {
  Genotype,
  PunnettCell,
  PunnettSquareInput,
  PunnettSquareResult,
} from './types';

function gametes(g: Genotype): ('A' | 'a')[] {
  if (g === 'AA') return ['A', 'A'];
  if (g === 'aa') return ['a', 'a'];
  return ['A', 'a'];
}

function combine(m: 'A' | 'a', f: 'A' | 'a'): Genotype {
  if (m === 'A' && f === 'A') return 'AA';
  if (m === 'a' && f === 'a') return 'aa';
  return 'Aa';
}

function phenotype(g: Genotype): 'A' | 'a' {
  return g === 'aa' ? 'a' : 'A';
}

function pct(count: number): number {
  return Math.round((count / 4) * 10000) / 100;
}

export function calculatePunnettSquare(
  input: PunnettSquareInput,
): PunnettSquareResult {
  const motherGametes = gametes(input.mother);
  const fatherGametes = gametes(input.father);
  const cells: PunnettCell[][] = motherGametes.map((mg) =>
    fatherGametes.map((fg) => {
      const genotype = combine(mg, fg);
      return { genotype, phenotype: phenotype(genotype) };
    }),
  );

  let aa = 0;
  let Aa = 0;
  let aaRec = 0;
  for (const row of cells) {
    for (const cell of row) {
      if (cell.genotype === 'AA') aa++;
      else if (cell.genotype === 'Aa') Aa++;
      else aaRec++;
    }
  }

  const chanceAA = pct(aa);
  const chanceAa = pct(Aa);
  const chanceaa = pct(aaRec);

  return {
    chanceAA,
    chanceAa,
    chanceaa,
    cells,
    motherGametes,
    fatherGametes,
    interpretation: `Offspring: AA ${chanceAA}%, Aa ${chanceAa}%, aa ${chanceaa}%. Phenotype A unless aa.`,
    sourceNote:
      'Classic Mendelian monohybrid Punnett square: each parent contributes one allele per gamete; 4 equally likely cells.',
    disclaimer:
      'Educational Mendelian model — ignores linkage, lethality, and incomplete dominance.',
  };
}
