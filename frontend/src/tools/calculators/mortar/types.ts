export type MortarUnit = 'bricks' | 'blocks';

export interface MortarInput {
  unit: MortarUnit;
  count: string;
  yieldPerBag: string;
  bagWeightKg: string;
}

export interface MortarResult {
  unit: MortarUnit;
  count: number;
  yieldPerBag: number;
  bags: number;
  bagWeightKg: number | null;
  totalWeightKg: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type MortarFieldErrors = Partial<
  Record<keyof MortarInput | 'form', string>
>;

export const DEFAULT_BRICK_YIELD = '40';
export const DEFAULT_BLOCK_YIELD = '12';

export function createDefaultInput(): MortarInput {
  return {
    unit: 'bricks',
    count: '',
    yieldPerBag: DEFAULT_BRICK_YIELD,
    bagWeightKg: '',
  };
}

export function createEmptyInput(): MortarInput {
  return {
    unit: 'bricks',
    count: '',
    yieldPerBag: '',
    bagWeightKg: '',
  };
}

export function inputsEqual(a: MortarInput, b: MortarInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
