export type GeneA = 'AA' | 'Aa' | 'aa';
export type GeneB = 'BB' | 'Bb' | 'bb';

export interface DihybridCrossInput {
  motherA: GeneA;
  motherB: GeneB;
  fatherA: GeneA;
  fatherB: GeneB;
}

export interface DihybridGenotypeShare {
  genotype: string;
  percent: number;
  count: number;
}

export interface DihybridCrossResult {
  motherGametes: string[];
  fatherGametes: string[];
  square: string[][];
  genotypeShares: DihybridGenotypeShare[];
  phenotypeShares: { phenotype: string; percent: number }[];
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DihybridCrossFieldErrors = Partial<
  Record<keyof DihybridCrossInput | 'form', string>
>;

export function createDefaultInput(): DihybridCrossInput {
  return {
    motherA: 'Aa',
    motherB: 'Bb',
    fatherA: 'Aa',
    fatherB: 'Bb',
  };
}

export function createEmptyInput(): DihybridCrossInput {
  return createDefaultInput();
}
