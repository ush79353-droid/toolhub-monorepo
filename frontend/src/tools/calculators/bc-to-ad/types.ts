/**
 * BC to AD Calculator — historical year span with no year zero (BC + AD − 1).
 */

export type HistoricalEra = 'BC' | 'AD';
export type OutputUnit = 'years' | 'centuries' | 'millennia';

export const MODEL_NOTE =
  'Traditional BC/AD (and BCE/CE) numbering has no year zero: 1 BC is followed by 1 AD. Span = BC year + AD year − 1. Centuries = years ÷ 100; millennia = years ÷ 1000 (exact decimals, not rounded in the engine).';

export const DISCLAIMER =
  'Educational historical year arithmetic only. Labels BC/AD and BCE/CE use the same numbering; this tool does not resolve disputed historical chronologies.';

export const MAX_HISTORICAL_YEAR = 999_999;

export const OUTPUT_UNIT_OPTIONS: readonly {
  value: OutputUnit;
  label: string;
}[] = [
  { value: 'years', label: 'Years' },
  { value: 'centuries', label: 'Centuries' },
  { value: 'millennia', label: 'Millennia' },
];

export interface HistoricalYear {
  year: number;
  era: HistoricalEra;
}

export interface BCToADInput {
  bcYear: string;
  adYear: string;
  outputUnit: OutputUnit;
  detailsOpen: boolean;
}

export interface BCToADResult {
  bcYear: number;
  adYear: number;
  totalYears: number;
  centuries: number;
  millennia: number;
  outputUnit: OutputUnit;
  formattedResult: string;
  formula: string;
  formulaExpanded: string;
  timelineLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type BCToADFieldErrors = {
  bcYear?: string;
  adYear?: string;
  outputUnit?: string;
  form?: string;
};

export function createEmptyInput(): BCToADInput {
  return {
    bcYear: '100',
    adYear: '2022',
    outputUnit: 'years',
    detailsOpen: true,
  };
}

export function createBlankInput(): BCToADInput {
  return {
    bcYear: '',
    adYear: '',
    outputUnit: 'years',
    detailsOpen: true,
  };
}
