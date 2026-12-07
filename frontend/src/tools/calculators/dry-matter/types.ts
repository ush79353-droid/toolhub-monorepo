export type DryMatterMode = 'check' | 'compare';

export interface AsFedNutrients {
  proteinPct: string;
  fatPct: string;
  fiberPct: string;
  moisturePct: string;
}

export interface DryMatterInput {
  mode: DryMatterMode;
  product1: AsFedNutrients;
  product2: AsFedNutrients;
}

export interface DryMatterNutrientResult {
  proteinDmPct: number;
  fatDmPct: number;
  fiberDmPct: number;
  othersDmPct: number;
  othersAsFedPct: number;
  dryMatterPct: number;
  finalTotalDmPct: number;
}

export interface DryMatterResult {
  mode: DryMatterMode;
  product1: DryMatterNutrientResult;
  product2: DryMatterNutrientResult | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DryMatterFieldErrors = Partial<
  Record<
    | 'form'
    | 'proteinPct'
    | 'fatPct'
    | 'fiberPct'
    | 'moisturePct'
    | 'proteinPct2'
    | 'fatPct2'
    | 'fiberPct2'
    | 'moisturePct2',
    string
  >
>;

export function emptyNutrients(): AsFedNutrients {
  return {
    proteinPct: '',
    fatPct: '',
    fiberPct: '',
    moisturePct: '',
  };
}

export function createDefaultInput(): DryMatterInput {
  return {
    mode: 'check',
    product1: emptyNutrients(),
    product2: emptyNutrients(),
  };
}

export function createEmptyInput(): DryMatterInput {
  return createDefaultInput();
}
