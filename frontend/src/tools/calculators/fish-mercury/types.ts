import type { FishSpeciesId } from './presets';

export type { FishSpeciesId };

export interface FishMercuryInput {
  fishId: FishSpeciesId | '';
  mercuryPpm: string;
  servingG: string;
  weightKg: string;
}

export interface FishMercuryResult {
  fishName: string;
  mercuryPpm: number;
  mercuryPerServingUg: number;
  weeklySafeLimitUg: number;
  percentOfWeeklyLimit: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FishMercuryFieldErrors = Partial<
  Record<keyof FishMercuryInput | 'form', string>
>;

export function createDefaultInput(): FishMercuryInput {
  return {
    fishId: '',
    mercuryPpm: '',
    servingG: '85',
    weightKg: '70',
  };
}

export function createEmptyInput(): FishMercuryInput {
  return createDefaultInput();
}
