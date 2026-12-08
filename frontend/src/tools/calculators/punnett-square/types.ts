export type Genotype = 'AA' | 'Aa' | 'aa';

export interface PunnettSquareInput {
  mother: Genotype;
  father: Genotype;
}

export interface PunnettCell {
  genotype: Genotype;
  phenotype: 'A' | 'a';
}

export interface PunnettSquareResult {
  chanceAA: number;
  chanceAa: number;
  chanceaa: number;
  cells: PunnettCell[][];
  motherGametes: ('A' | 'a')[];
  fatherGametes: ('A' | 'a')[];
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PunnettSquareFieldErrors = Partial<
  Record<keyof PunnettSquareInput | 'form', string>
>;

export function createDefaultInput(): PunnettSquareInput {
  return { mother: 'AA', father: 'AA' };
}

export function createEmptyInput(): PunnettSquareInput {
  return { mother: 'AA', father: 'AA' };
}
