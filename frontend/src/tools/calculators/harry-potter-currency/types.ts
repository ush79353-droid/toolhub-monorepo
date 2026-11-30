/**
 * Harry Potter Currency Calculator — Galleons / Sickles / Knuts.
 * Fan-oriented fictional converter; not an official franchise product. No FX.
 */

export const KNUTS_PER_SICKLE = 29n;
export const SICKLES_PER_GALLEON = 17n;
export const KNUTS_PER_GALLEON = 493n; // 17 × 29

export type CalcMode = 'mixed' | 'fromDenomination';
export type Denomination = 'galleons' | 'sickles' | 'knuts';

export const DENOMINATION_LABELS: Record<Denomination, string> = {
  galleons: 'Galleons',
  sickles: 'Sickles',
  knuts: 'Knuts',
};

export const MODEL_NOTE =
  'Uses the fictional British wizarding ratios: 1 Galleon = 17 Sickles = 493 Knuts; 1 Sickle = 29 Knuts. Exact integer math in Knuts. Not an official Harry Potter product and not a real-world FX converter.';

export interface HarryPotterCurrencyInput {
  mode: CalcMode;
  galleons: string;
  sickles: string;
  knuts: string;
  fromDenomination: Denomination;
  fromAmount: string;
}

export interface WizardingCurrency {
  galleons: bigint;
  sickles: bigint;
  knuts: bigint;
}

export interface HarryPotterCurrencyResult {
  totalKnuts: bigint;
  normalized: WizardingCurrency;
  totalSicklesExact: string;
  totalGalleonsExact: string;
  totalSicklesApprox: string;
  totalGalleonsApprox: string;
  breakdownLines: string[];
  displayNormalized: string;
  modelNote: string;
}

export type HarryPotterCurrencyFieldErrors = Partial<
  Record<'form' | 'galleons' | 'sickles' | 'knuts' | 'fromAmount', string>
>;

export function createEmptyInput(): HarryPotterCurrencyInput {
  return {
    mode: 'mixed',
    galleons: '2',
    sickles: '5',
    knuts: '10',
    fromDenomination: 'galleons',
    fromAmount: '1',
  };
}

export function createBlankInput(): HarryPotterCurrencyInput {
  return {
    ...createEmptyInput(),
    galleons: '',
    sickles: '',
    knuts: '',
    fromAmount: '',
  };
}

export const EXAMPLE_PRESETS = [
  {
    id: 'ex1',
    label: '2G 5S 10K',
    patch: {
      mode: 'mixed' as const,
      galleons: '2',
      sickles: '5',
      knuts: '10',
    },
  },
  {
    id: 'ex2',
    label: 'Normalize 35S 60K',
    patch: {
      mode: 'mixed' as const,
      galleons: '0',
      sickles: '35',
      knuts: '60',
    },
  },
  {
    id: 'ex3',
    label: '1 Galleon',
    patch: {
      mode: 'fromDenomination' as const,
      fromDenomination: 'galleons' as const,
      fromAmount: '1',
    },
  },
] as const;
