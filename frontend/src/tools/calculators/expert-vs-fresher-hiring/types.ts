import type { SupportedCurrency } from '@/tools/shared/currency';

export const MODEL_NOTE =
  'Compares direct employment cash costs only: wages × tenure + one-time hiring (and fresher training). Does not measure productivity, quality, or opportunity cost.';

export const DISCLAIMER =
  'Educational hiring-cost comparison—not a recommendation to hire either profile, and not tax, benefits, or legal advice.';

export const GUIDANCE_NOTE =
  'Enter monthly wages, one-time hiring costs, and tenure for each path. Fresher training cost is a one-time total (not multiplied by the training period). Chart shows cumulative cost by month in the selected currency (default PKR).';

export type HigherCostOption = 'expert' | 'fresher' | 'equal';

export interface ExpertVsFresherInput {
  expertOpen: boolean;
  fresherOpen: boolean;
  currency: SupportedCurrency;
  expertWages: string;
  expertHiring: string;
  expertTenure: string;
  fresherWages: string;
  fresherHiring: string;
  fresherTraining: string;
  fresherTrainingMonths: string;
  fresherTenure: string;
}

export interface ChartPoint {
  month: number;
  expertCumulative: number;
  fresherCumulative: number;
}

export interface ExpertVsFresherResult {
  currency: SupportedCurrency;
  expertWages: number;
  expertHiring: number;
  expertTenure: number;
  expertTotal: number;
  fresherWages: number;
  fresherHiring: number;
  fresherTraining: number;
  fresherTrainingMonths: number;
  fresherTenure: number;
  fresherTotal: number;
  absoluteDifference: number;
  percentageDifference: number | null;
  higherCost: HigherCostOption;
  comparisonMessage: string;
  chartPoints: ChartPoint[];
  modelNote: string;
  disclaimer: string;
}

export type ExpertVsFresherFieldErrors = {
  form?: string;
  expertWages?: string;
  expertHiring?: string;
  expertTenure?: string;
  fresherWages?: string;
  fresherHiring?: string;
  fresherTraining?: string;
  fresherTrainingMonths?: string;
  fresherTenure?: string;
};

export function createEmptyInput(): ExpertVsFresherInput {
  return {
    expertOpen: true,
    fresherOpen: true,
    currency: 'PKR',
    expertWages: '',
    expertHiring: '',
    expertTenure: '12',
    fresherWages: '',
    fresherHiring: '',
    fresherTraining: '',
    fresherTrainingMonths: '6',
    fresherTenure: '12',
  };
}

export function createBlankInput(): ExpertVsFresherInput {
  return createEmptyInput();
}
