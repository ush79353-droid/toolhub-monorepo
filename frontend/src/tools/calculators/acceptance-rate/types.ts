/**
 * Acceptance Rate Calculator — admissions statistics (illustrative).
 * Not an individual admission probability or institutional ranking.
 */

export type SolveTarget = 'rate' | 'accepted' | 'total';

export type SelectivityBand =
  | 'very_low'
  | 'low'
  | 'moderate'
  | 'high'
  | 'very_high'
  | 'undefined';

export const SOLVE_TARGET_LABELS: Record<SolveTarget, string> = {
  rate: 'Acceptance rate (%)',
  accepted: 'Number accepted',
  total: 'Total applicants',
};

export const SELECTIVITY_LABELS: Record<SelectivityBand, string> = {
  very_low: 'Very low acceptance rate (0–10%)',
  low: 'Low acceptance rate (above 10–25%)',
  moderate: 'Moderate acceptance rate (above 25–50%)',
  high: 'High acceptance rate (above 50–75%)',
  very_high: 'Very high acceptance rate (above 75–100%)',
  undefined: 'Undefined',
};

export interface HistoryRow {
  id: string;
  year: string;
  total: string;
  accepted: string;
}

export interface AcceptanceRateInput {
  solveTarget: SolveTarget;
  total: string;
  accepted: string;
  rate: string;
  showHistory: boolean;
  history: HistoryRow[];
  showScenario: boolean;
  scenarioExtraApplicants: string;
  scenarioExtraAccepted: string;
  showTarget: boolean;
  targetRate: string;
}

export interface AcceptanceRateBreakdown {
  total: number;
  accepted: number;
  rejected: number;
  ratePercent: number;
  rejectionPercent: number;
  ratioSimplified: string;
  selectivity: SelectivityBand;
  interpretation: string;
  acceptedIsEstimate: boolean;
  totalIsEstimate: boolean;
  historyRates: { year: string; rate: number }[];
  yoyPp: number | null;
  yoyRelative: number | null;
  scenario: null | {
    newTotal: number;
    newAccepted: number;
    newRate: number;
    changePp: number;
  };
  target: null | {
    targetAccepted: number;
    targetRejected: number;
    rounded: boolean;
  };
  chartAccepted: number;
  chartRejected: number;
}

export interface AcceptanceRateResult {
  solveTarget: SolveTarget;
  breakdown: AcceptanceRateBreakdown;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type AcceptanceRateFieldErrors = {
  form?: string;
  total?: string;
  accepted?: string;
  rate?: string;
  history?: string;
  scenarioExtraApplicants?: string;
  scenarioExtraAccepted?: string;
  targetRate?: string;
};

export function createEmptyInput(): AcceptanceRateInput {
  return {
    solveTarget: 'rate',
    total: '',
    accepted: '',
    rate: '',
    showHistory: false,
    history: [
      { id: 'h1', year: '2023', total: '20000', accepted: '4000' },
      { id: 'h2', year: '2024', total: '25000', accepted: '3750' },
      { id: 'h3', year: '2025', total: '30000', accepted: '3600' },
    ],
    showScenario: false,
    scenarioExtraApplicants: '500',
    scenarioExtraAccepted: '50',
    showTarget: false,
    targetRate: '20',
  };
}

export function createBlankInput(): AcceptanceRateInput {
  return {
    ...createEmptyInput(),
    total: '',
    accepted: '',
    rate: '',
    history: createEmptyInput().history.map((h) => ({
      ...h,
      total: '',
      accepted: '',
    })),
    scenarioExtraApplicants: '',
    scenarioExtraAccepted: '',
    targetRate: '',
  };
}
