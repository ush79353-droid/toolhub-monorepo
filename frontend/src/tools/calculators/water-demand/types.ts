export interface WaterDemandInput {
  population: string;
  waterPerCapitaLPerDay: string;
  /** Fire/unaccounted allowance factor (Omni 1.1). */
  allowanceFactor: string;
  /** Max-day ratio (Omni 1.4). */
  maxDayRatio: string;
  /** Peak-hour ratio (Omni 2.3). */
  peakHourRatio: string;
}

export interface WaterDemandResult {
  averageLPerDay: number;
  maximumLPerDay: number;
  peakLPerSec: number;
  interpretation: string;
  disclaimer: string;
}

export type WaterDemandFieldErrors = Partial<
  Record<keyof WaterDemandInput | 'form', string>
>;

export function createDefaultInput(): WaterDemandInput {
  return {
    population: '',
    waterPerCapitaLPerDay: '225',
    allowanceFactor: '1.1',
    maxDayRatio: '1.4',
    peakHourRatio: '2.3',
  };
}

export function createEmptyInput(): WaterDemandInput {
  return createDefaultInput();
}
