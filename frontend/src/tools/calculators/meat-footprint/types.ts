export type MeatMode = 'actual' | 'reduce';
export type ResultPeriod = 'week' | 'month' | 'year';

export interface MeatFootprintInput {
  mode: MeatMode;
  period: ResultPeriod;
  chickenServings: string;
  beefServings: string;
  porkServings: string;
  lambServings: string;
  fishServings: string;
  /** Reduction-mode target servings (used when mode=reduce). */
  chickenTarget: string;
  beefTarget: string;
  porkTarget: string;
  lambTarget: string;
  fishTarget: string;
}

export interface MeatFootprintResult {
  proteinG: number;
  co2Kg: number;
  waterL: number;
  landUseM2: number;
  feedKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type MeatFootprintFieldErrors = Partial<
  Record<keyof MeatFootprintInput | 'form', string>
>;

/** Omni serving mass (kg). */
export const SERVING_KG = 0.085;

export const PERIOD_FACTOR: Record<ResultPeriod, number> = {
  week: 1,
  month: 4.4352,
  year: 52,
};

export const MEAT_FACTORS = {
  chicken: {
    protein: 0.175,
    co2: 9.8,
    water: 4.3,
    land: 12.2,
    feed: 3.3,
    waterPollution: 48.7,
    airPollution: 102.4,
  },
  beef: {
    protein: 0.2,
    co2: 85.2,
    water: 15.4,
    land: 326.2,
    feed: 25,
    waterPollution: 301.4,
    airPollution: 318.8,
  },
  pork: {
    protein: 0.16,
    co2: 11.5,
    water: 6,
    land: 17.4,
    feed: 6.4,
    waterPollution: 76.4,
    airPollution: 142.7,
  },
  lamb: {
    protein: 0.2,
    co2: 32.7,
    water: 10.4,
    land: 369.8,
    feed: 15,
    waterPollution: 97.1,
    airPollution: 139,
  },
  fish: {
    protein: 0.23,
    co2: 12.5,
    water: 2,
    land: 8.4,
    feed: 1.4,
    waterPollution: 235.1,
    airPollution: 65.9,
  },
} as const;

export function createDefaultInput(): MeatFootprintInput {
  return {
    mode: 'actual',
    period: 'month',
    chickenServings: '0',
    beefServings: '0',
    porkServings: '0',
    lambServings: '0',
    fishServings: '0',
    chickenTarget: '0',
    beefTarget: '0',
    porkTarget: '0',
    lambTarget: '0',
    fishTarget: '0',
  };
}

export function createEmptyInput(): MeatFootprintInput {
  return createDefaultInput();
}
