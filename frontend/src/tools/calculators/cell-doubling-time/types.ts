export interface CellDoublingTimeInput {
  n0: string;
  nt: string;
  timeHours: string;
  growthRate: string;
  doublingHours: string;
}

export interface CellDoublingTimeResult {
  n0: number;
  nt: number;
  timeHours: number;
  growthRate: number;
  doublingHours: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CellDoublingTimeFieldErrors = Partial<
  Record<keyof CellDoublingTimeInput | 'form', string>
>;

export function createDefaultInput(): CellDoublingTimeInput {
  return {
    n0: '',
    nt: '',
    timeHours: '',
    growthRate: '',
    doublingHours: '',
  };
}

export function createEmptyInput(): CellDoublingTimeInput {
  return createDefaultInput();
}
