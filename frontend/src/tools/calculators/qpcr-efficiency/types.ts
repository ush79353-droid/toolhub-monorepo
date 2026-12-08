export interface QpcrEfficiencyInput {
  slope: string;
}

export interface QpcrEfficiencyResult {
  amplificationFactor: number;
  efficiencyPercent: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type QpcrEfficiencyFieldErrors = Partial<
  Record<keyof QpcrEfficiencyInput | 'form', string>
>;

export function createDefaultInput(): QpcrEfficiencyInput {
  return { slope: '-3.32' };
}

export function createEmptyInput(): QpcrEfficiencyInput {
  return { slope: '' };
}
