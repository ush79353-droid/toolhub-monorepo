/**
 * Lost Socks Calculator — Omega heuristic sock-loss estimator.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type LaundryAttitude =
  | 'love'
  | 'like'
  | 'neutral'
  | 'dislike'
  | 'hate';

export type PrecautionLevel =
  | 'none'
  | 'basic'
  | 'moderate'
  | 'careful'
  | 'maximum';

export type LaundryFrequencyUnit = 'week' | 'month';

export type ReplacementStrategy =
  | 'individual-socks'
  | 'complete-pairs'
  | 'estimated-value';

export type SockLossRiskCategory = 'low' | 'moderate' | 'high' | 'very-high';

export const ATTITUDE_LABELS: Record<LaundryAttitude, string> = {
  love: 'I love it',
  like: 'I like it',
  neutral: "It's okay",
  dislike: 'I dislike it',
  hate: 'I hate it',
};

export const PRECAUTION_LABELS: Record<PrecautionLevel, string> = {
  none: 'No special precautions',
  basic: 'Basic precautions',
  moderate: 'Moderate precautions',
  careful: 'Careful sorting and matching',
  maximum: 'Maximum precautions',
};

export const FREQUENCY_LABELS: Record<LaundryFrequencyUnit, string> = {
  week: 'Per week',
  month: 'Per month',
};

export const STRATEGY_LABELS: Record<ReplacementStrategy, string> = {
  'individual-socks': 'Replace individual socks when possible',
  'complete-pairs': 'Replace complete pairs',
  'estimated-value': 'Estimate replacement cost per missing sock',
};

export const RISK_LABELS: Record<SockLossRiskCategory, string> = {
  low: 'Low',
  moderate: 'Moderate',
  high: 'High',
  'very-high': 'Very high',
};

export interface LostSocksInput {
  peopleInHousehold: string;
  precautionLevel: PrecautionLevel;
  washTypes: string;
  numberOfWashes: string;
  washFrequencyUnit: LaundryFrequencyUnit;
  laundryAttitude: LaundryAttitude;
  socksWashedPerWeek: string;
  autoEstimateSocks: boolean;
  socksPerPersonPerDay: string;
  showMoney: boolean;
  averagePairPrice: string;
  currency: SupportedCurrency;
  socksPerPair: string;
  replacementStrategy: ReplacementStrategy;
  showAdvanced: boolean;
}

export interface LostSocksResult {
  sockLossIndex: number;
  sockLossProbability: number;
  chanceOfLosingSockPercent: number;
  expectedWeeklyLoss: number;
  expectedMonthlyLoss: number;
  expectedAnnualLoss: number;
  annualProbabilityOfAnyLoss: number | null;
  annualWashes: number;
  socksWashedPerWeek: number;
  weeklyReplacementCost: number | null;
  monthlyReplacementCost: number | null;
  annualReplacementCost: number | null;
  costPerSock: number | null;
  riskCategory: SockLossRiskCategory;
  recommendations: string[];
  assumptions: string[];
  formulaSteps: string[];
  explanation: string;
  warnings: string[];
}

export type LostSocksFieldErrors = {
  peopleInHousehold?: string;
  washTypes?: string;
  numberOfWashes?: string;
  socksWashedPerWeek?: string;
  socksPerPersonPerDay?: string;
  averagePairPrice?: string;
  socksPerPair?: string;
  form?: string;
};

export function createEmptyInput(): LostSocksInput {
  return {
    peopleInHousehold: '2',
    precautionLevel: 'basic',
    washTypes: '2',
    numberOfWashes: '4',
    washFrequencyUnit: 'week',
    laundryAttitude: 'like',
    socksWashedPerWeek: '28',
    autoEstimateSocks: true,
    socksPerPersonPerDay: '2',
    showMoney: false,
    averagePairPrice: '6',
    currency: 'USD',
    socksPerPair: '2',
    replacementStrategy: 'estimated-value',
    showAdvanced: false,
  };
}

export function createBlankInput(): LostSocksInput {
  return {
    ...createEmptyInput(),
    peopleInHousehold: '',
    washTypes: '',
    numberOfWashes: '',
    socksWashedPerWeek: '',
    socksPerPersonPerDay: '',
    averagePairPrice: '',
  };
}
