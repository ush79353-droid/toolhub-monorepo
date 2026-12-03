/**
 * Every Second Calculator — reference-based per-second projections (not a live feed).
 * Stocks = baseline + rate×elapsed; flows = rate×elapsed (session); constants = rate only.
 */

export type StatisticCategoryId =
  | 'people'
  | 'life-death'
  | 'internet'
  | 'economy'
  | 'money'
  | 'earth-universe'
  | 'nature';

export type StatisticConfidence = 'measured' | 'estimated' | 'modeled';

/** How the displayed number is derived from rate + elapsed. */
export type StatisticProjection = 'stock' | 'session-flow' | 'constant-rate';

export type StatisticFormat = 'number' | 'currency-usd' | 'percent' | 'compact';

export interface EverySecondStatistic {
  id: string;
  category: StatisticCategoryId;
  label: string;
  description?: string;
  /** Value measured over `periodSeconds` (flow/rate) or stock baseline. */
  baseValue: number;
  baseUnit: string;
  /** Seconds corresponding to baseValue for flow/rate (1 = already per-second). */
  periodSeconds: number;
  /** Stock growth amount over `growthPeriodSeconds` (stock projection only). */
  growthValue?: number;
  growthPeriodSeconds?: number;
  projection: StatisticProjection;
  format: StatisticFormat;
  precision: number;
  source: string;
  referenceYear: number;
  methodology: string;
  confidence: StatisticConfidence;
  isActive: boolean;
}

export interface StatisticCategory {
  id: StatisticCategoryId;
  title: string;
  icon: string;
  description: string;
  statistics: EverySecondStatistic[];
}

export interface StatisticDisplayRow {
  id: string;
  category: StatisticCategoryId;
  label: string;
  description?: string;
  value: number;
  formattedValue: string;
  unit: string;
  ratePerSecond: number;
  confidence: StatisticConfidence;
  source: string;
  referenceYear: number;
  methodology: string;
}

export interface EverySecondSnapshot {
  startedAtMs: number;
  asOfMs: number;
  elapsedSeconds: number;
  rows: StatisticDisplayRow[];
  disclaimer: string;
  modelNote: string;
}

export interface EverySecondInput {
  /** Category id → expanded */
  openCategories: Record<StatisticCategoryId, boolean>;
}

export const MODEL_NOTE =
  'Values are mathematical projections from published reference rates (annual/period ÷ seconds), not a live sensor feed. Stocks grow from a dated baseline; session flows accumulate from page open; physical constants show instantaneous rates.';

export const DISCLAIMER =
  'Educational estimates only. Figures depend on reference years, sampling, and modeling. Not official UN/World Bank/ITU data republishing—verify primary sources before citing.';

export const MEAN_GREGORIAN_YEAR_SECONDS = 365.2425 * 24 * 60 * 60;

export function createEmptyInput(): EverySecondInput {
  return {
    openCategories: {
      people: true,
      'life-death': true,
      internet: true,
      economy: true,
      money: true,
      'earth-universe': true,
      nature: true,
    },
  };
}

export function createBlankInput(): EverySecondInput {
  return {
    openCategories: {
      people: false,
      'life-death': false,
      internet: false,
      economy: false,
      money: false,
      'earth-universe': false,
      nature: false,
    },
  };
}
