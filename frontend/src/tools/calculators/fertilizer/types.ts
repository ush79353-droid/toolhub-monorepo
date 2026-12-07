export interface FertilizerInput {
  lawnAreaM2: string;
  nLabelPct: string;
  pLabelPct: string;
  kLabelPct: string;
  nRateKgHa: string;
  bagWeightKg: string;
}

export interface FertilizerResult {
  fertilizerRateKgHa: number;
  fertilizerWeightKg: number;
  appliedPRateKgHa: number;
  appliedKRateKgHa: number;
  bagCount: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FertilizerFieldErrors = Partial<
  Record<
    | 'form'
    | 'lawnAreaM2'
    | 'nLabelPct'
    | 'pLabelPct'
    | 'kLabelPct'
    | 'nRateKgHa'
    | 'bagWeightKg',
    string
  >
>;

export function createDefaultInput(): FertilizerInput {
  return {
    lawnAreaM2: '50',
    nLabelPct: '25',
    pLabelPct: '5',
    kLabelPct: '10',
    nRateKgHa: '48.824',
    bagWeightKg: '',
  };
}

export function createEmptyInput(): FertilizerInput {
  return {
    lawnAreaM2: '',
    nLabelPct: '',
    pLabelPct: '',
    kLabelPct: '',
    nRateKgHa: '',
    bagWeightKg: '',
  };
}
