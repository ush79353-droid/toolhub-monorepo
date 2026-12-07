export interface BacteriaGrowthInput {
  n0: string;
  nt: string;
  timeHours: string;
  growthRate: string;
  doublingHours: string;
}

export interface BacteriaGrowthResult {
  n0: number;
  nt: number;
  timeHours: number;
  growthRate: number;
  doublingHours: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BacteriaGrowthFieldErrors = Partial<
  Record<keyof BacteriaGrowthInput | 'form', string>
>;

export function createDefaultInput(): BacteriaGrowthInput {
  return {
    n0: '',
    nt: '',
    timeHours: '',
    growthRate: '',
    doublingHours: '',
  };
}

export function createEmptyInput(): BacteriaGrowthInput {
  return createDefaultInput();
}
