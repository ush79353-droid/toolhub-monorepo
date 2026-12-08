export type CongestionId =
  | 'none'
  | 'slight'
  | 'average'
  | 'rush'
  | 'zombie'
  | 'custom';

export interface CarVsBikeInput {
  distanceKm: string;
  daysPerWeek: string;
  congestionId: CongestionId;
  customCarSpeedKmh: string;
  bikeSpeedKmh: string;
  engineId: string;
  co2GKm: string;
  noxGKm: string;
  gasPricePkrPerL: string;
  fuelEconomyLPer100Km: string;
  otherExpensesPkrYear: string;
  horizonYears: string;
}

export interface CarVsBikeResult {
  lifeExpectancyDays: number;
  co2ReductionKg: number;
  noxReductionKg: number;
  treesEquivalent: number;
  moneySavedPkr: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CarVsBikeFieldErrors = Partial<
  Record<keyof CarVsBikeInput | 'form', string>
>;

export const CONGESTION_SPEEDS: Record<
  Exclude<CongestionId, 'custom'>,
  number
> = {
  none: 40,
  slight: 32,
  average: 24,
  rush: 14.4,
  zombie: 5.5,
};

export function createDefaultInput(): CarVsBikeInput {
  return {
    distanceKm: '',
    daysPerWeek: '5',
    congestionId: 'rush',
    customCarSpeedKmh: '',
    bikeSpeedKmh: '16',
    engineId: 'petrol-2016-or-newer',
    co2GKm: '95',
    noxGKm: '0.06',
    gasPricePkrPerL: '',
    fuelEconomyLPer100Km: '',
    otherExpensesPkrYear: '0',
    horizonYears: '10',
  };
}

export function createEmptyInput(): CarVsBikeInput {
  return createDefaultInput();
}
