export interface TapWaterInput {
  waterLitersPerDay: string;
  peopleInHousehold: string;
  tapCostPkrPerM3: string;
  bottleCapacityMl: string;
  bottleCostPkr: string;
}

export interface TapWaterResult {
  tapCostPerYearPkr: number;
  bottledCostPerYearPkr: number;
  bottledMoreExpensivePct: number | null;
  savings5y: number;
  savings10y: number;
  savings20y: number;
  savings50y: number;
  interpretation: string;
  disclaimer: string;
}

export type TapWaterFieldErrors = Partial<
  Record<keyof TapWaterInput | 'form', string>
>;

export function createDefaultInput(): TapWaterInput {
  return {
    waterLitersPerDay: '',
    peopleInHousehold: '1',
    tapCostPkrPerM3: '',
    bottleCapacityMl: '500',
    bottleCostPkr: '',
  };
}

export function createEmptyInput(): TapWaterInput {
  return createDefaultInput();
}
