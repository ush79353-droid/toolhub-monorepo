/**
 * White Christmas Calculator — historical frequency + custom snow-cover check.
 * Historical % = qualifying ÷ valid observations (missing years excluded).
 * Not a live forecast. Catalog counts are sourced or reconstructed from published tables.
 */

export const MODEL_NOTE =
  'Historical probability = (qualifying Dec 25 observations ÷ valid observed Dec 25 days) × 100. Missing years are omitted. Threshold is snow on the ground (depth), not necessarily fresh snowfall that day. Custom mode only checks your entered depth vs threshold.';

export const DISCLAIMER =
  'Educational climatology tool—not a Christmas weather forecast. Station records are point measurements; neighborhoods can differ. Catalog data cites published sources and may reconstruct qualifying counts from published percentages.';

export const GUIDANCE_NOTE =
  'Pick Historical mode for catalog stations or your own observation counts, or Custom mode to test whether today’s depth meets your White Christmas definition.';

export type CalcMode = 'historical' | 'custom';
export type DepthUnit = 'cm' | 'in' | 'mm';
export type TempUnit = 'C' | 'F';
export type Coverage = 'full' | 'partial' | 'none' | 'unknown';
export type QualifyStatus = 'qualifies' | 'does-not-qualify' | 'insufficient';

export const DEPTH_UNITS: readonly {
  value: DepthUnit;
  label: string;
  toCm: number;
}[] = [
  { value: 'cm', label: 'cm', toCm: 1 },
  { value: 'in', label: 'in', toCm: 2.54 },
  { value: 'mm', label: 'mm', toCm: 0.1 },
];

export interface CatalogStation {
  id: string;
  label: string;
  city: string;
  region: string;
  country: string;
  /** Years of usable Dec 25 snow-depth observations. */
  validYears: number;
  /**
   * Published % chance of ≥1 inch on ground (for reconstruction when
   * explicit qualifying counts are not listed in the source table).
   */
  publishedPct1Inch: number | null;
  /** Explicit qualifying count when the source states it. */
  qualifyingExplicit: number | null;
  periodLabel: string;
  thresholdInches: number;
  source: string;
  sourceUrl: string;
  notes?: string;
}

export interface WhiteChristmasInput {
  mode: CalcMode;
  stationId: string;
  useCustomCounts: boolean;
  customLocationLabel: string;
  customQualifying: string;
  customValid: string;
  customPeriodLabel: string;
  thresholdValue: string;
  thresholdUnit: DepthUnit;
  snowDepth: string;
  snowDepthUnit: DepthUnit;
  freshSnowfall: string;
  freshUnit: DepthUnit;
  coverage: Coverage;
  temperature: string;
  tempUnit: TempUnit;
  observationDate: string;
}

export interface HistoricalResult {
  locationLabel: string;
  periodLabel: string;
  thresholdCm: number;
  thresholdLabel: string;
  qualifyingYears: number;
  validYears: number;
  probabilityPercent: number;
  dataAvailable: boolean;
  unavailableReason: string | null;
  source: string;
  sourceUrl: string;
  reconstructionNote: string | null;
}

export interface CustomResult {
  snowDepthCm: number | null;
  freshSnowfallCm: number | null;
  coverage: Coverage;
  temperatureC: number | null;
  observationDate: string;
  thresholdCm: number;
  thresholdLabel: string;
  status: QualifyStatus;
  statusText: string;
}

export interface WhiteChristmasResult {
  mode: CalcMode;
  historical: HistoricalResult | null;
  custom: CustomResult | null;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type WcFieldErrors = {
  form?: string;
  stationId?: string;
  customQualifying?: string;
  customValid?: string;
  thresholdValue?: string;
  snowDepth?: string;
  freshSnowfall?: string;
  temperature?: string;
  observationDate?: string;
};

export function createEmptyInput(): WhiteChristmasInput {
  return {
    mode: 'historical',
    stationId: 'minneapolis-st-paul',
    useCustomCounts: false,
    customLocationLabel: '',
    customQualifying: '',
    customValid: '',
    customPeriodLabel: 'User-entered observations',
    thresholdValue: '1',
    thresholdUnit: 'in',
    snowDepth: '2.5',
    snowDepthUnit: 'cm',
    freshSnowfall: '0',
    freshUnit: 'cm',
    coverage: 'full',
    temperature: '-5',
    tempUnit: 'C',
    observationDate: '',
  };
}

export function createBlankInput(): WhiteChristmasInput {
  return {
    ...createEmptyInput(),
    stationId: 'custom',
    useCustomCounts: true,
    customQualifying: '',
    customValid: '',
    thresholdValue: '',
    snowDepth: '',
    freshSnowfall: '',
    temperature: '',
    observationDate: '',
  };
}
