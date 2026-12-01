/** Pediatric maintenance fluids — Holliday–Segar + 4–2–1. */

export type WeightUnit = 'kg' | 'lb';

export interface MaintenanceFluidsInput {
  weightRaw: string;
  weightUnit: WeightUnit;
}

export interface MaintenanceFluidsResult {
  weightKg: number;
  dailyMl: number;
  hourly421Ml: number;
  dailyDividedBy24: number;
  bolus20MlPerKg: number;
  bolusNote: string;
  disclaimer: string;
  sourceNote: string;
}

export type MaintenanceFluidsFieldErrors = {
  weightRaw?: string;
};

export function createDefaultInput(): MaintenanceFluidsInput {
  return { weightRaw: '', weightUnit: 'kg' };
}

export function createEmptyInput(): MaintenanceFluidsInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: MaintenanceFluidsInput,
  b: MaintenanceFluidsInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
