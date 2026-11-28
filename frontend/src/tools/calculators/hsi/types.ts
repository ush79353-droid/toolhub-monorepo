/** Heaviness of Smoking Index (HSI) — two FTND items, sum 0–6. */

export type TimeToFirst = '' | 'within5' | '6to30' | '31to60' | 'after60';
export type CigarettesPerDay = '' | 'le10' | '11to20' | '21to30' | 'ge31';

export interface HsiInput {
  timeToFirst: TimeToFirst;
  cigarettesPerDay: CigarettesPerDay;
}

export type HsiLevel = 'low' | 'moderate' | 'high';

export interface HsiResult {
  totalScore: number;
  level: HsiLevel;
  interpretation: string;
  disclaimer: string;
  sourceNote: string;
}

export type HsiFieldErrors = Record<string, never>;

export function createDefaultInput(): HsiInput {
  return { timeToFirst: '', cigarettesPerDay: '' };
}

export function createEmptyInput(): HsiInput {
  return createDefaultInput();
}

export function inputsEqual(a: HsiInput, b: HsiInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
