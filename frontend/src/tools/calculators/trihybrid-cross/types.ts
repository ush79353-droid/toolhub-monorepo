export type GeneA = 'AA' | 'Aa' | 'aa';
export type GeneB = 'BB' | 'Bb' | 'bb';
export type GeneC = 'CC' | 'Cc' | 'cc';

export interface TrihybridCrossInput {
  motherA: GeneA;
  motherB: GeneB;
  motherC: GeneC;
  fatherA: GeneA;
  fatherB: GeneB;
  fatherC: GeneC;
}

export interface TrihybridGenotypeShare {
  genotype: string;
  percent: number;
  count: number;
}

export interface TrihybridCrossResult {
  motherGametes: string[];
  fatherGametes: string[];
  square: string[][];
  genotypeShares: TrihybridGenotypeShare[];
  phenotypeShares: { phenotype: string; percent: number }[];
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type TrihybridCrossFieldErrors = Partial<
  Record<keyof TrihybridCrossInput | 'form', string>
>;

export function createDefaultInput(): TrihybridCrossInput {
  return {
    motherA: 'Aa',
    motherB: 'Bb',
    motherC: 'Cc',
    fatherA: 'Aa',
    fatherB: 'Bb',
    fatherC: 'Cc',
  };
}

export function createEmptyInput(): TrihybridCrossInput {
  return createDefaultInput();
}
