import type { SupportedCurrency } from '@/tools/shared/currency';

export type EvStatus = 'positive' | 'negative' | 'breakeven';

export const MODEL_NOTE =
  'Two-outcome EV: EV = (Pw × Vw) − (Pl × Vl) with percentages converted to decimals. Educational decision math—not a poker solver (no pot, rake, or multiway outcomes).';

export const DISCLAIMER =
  'Omega Calculators does not endorse gambling. If you or someone you know is at risk, seek professional help and set limits. Always gamble responsibly. Educational tool only.';

export const GUIDANCE_NOTE =
  'Enter win/lose probabilities (must total 100%) and the profit or loss amounts for each outcome. EV updates automatically in your selected currency label.';

export const DEFAULT_CURRENCY: SupportedCurrency = 'PKR';

export interface PokerEvInput {
  winChance: string;
  winProfit: string;
  loseChance: string;
  loseAmount: string;
  currency: SupportedCurrency;
}

export interface PokerEvResult {
  winChancePercent: number;
  loseChancePercent: number;
  winProfit: number;
  loseAmount: number;
  currency: SupportedCurrency;
  winContribution: number;
  loseContribution: number;
  expectedValue: number;
  status: EvStatus;
  statusLabel: string;
  interpretation: string;
  modelNote: string;
  disclaimer: string;
}

export type PokerEvFieldErrors = {
  form?: string;
  winChance?: string;
  winProfit?: string;
  loseChance?: string;
  loseAmount?: string;
};

export function createEmptyInput(): PokerEvInput {
  return {
    winChance: '60',
    winProfit: '500',
    loseChance: '40',
    loseAmount: '200',
    currency: DEFAULT_CURRENCY,
  };
}

export function createBlankInput(): PokerEvInput {
  return {
    winChance: '',
    winProfit: '',
    loseChance: '',
    loseAmount: '',
    currency: DEFAULT_CURRENCY,
  };
}
