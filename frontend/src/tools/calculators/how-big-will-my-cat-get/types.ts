export interface HowBigWillMyCatGetInput {
  ageWeeks: string;
  weightKg: string;
}

export interface HowBigWillMyCatGetResult {
  ageWeeks: number;
  weightKg: number;
  finalSizeKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type HowBigWillMyCatGetFieldErrors = Partial<
  Record<'form' | 'ageWeeks' | 'weightKg', string>
>;

export function createDefaultInput(): HowBigWillMyCatGetInput {
  return { ageWeeks: '12', weightKg: '1.5' };
}

export function createEmptyInput(): HowBigWillMyCatGetInput {
  return { ageWeeks: '', weightKg: '' };
}
