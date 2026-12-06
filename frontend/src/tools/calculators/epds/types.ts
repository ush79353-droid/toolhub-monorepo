export const EPDS_FIELDS = [
  'item1',
  'item2',
  'item3',
  'item4',
  'item5',
  'item6',
  'item7',
  'item8',
  'item9',
  'item10',
] as const;

export type EpdsField = (typeof EPDS_FIELDS)[number];

/** Selected option index 0–3 for each EPDS item (top-to-bottom in the form). */
export type EpdsItemScore = 0 | 1 | 2 | 3;

export type EpdsInput = {
  [K in EpdsField]: EpdsItemScore | null;
};

export type EpdsRiskBand = 'unlikely' | 'possible' | 'likely';

export interface EpdsResult {
  total: number;
  formattedTotal: string;
  riskBand: EpdsRiskBand;
  riskLabel: string;
  riskNote: string;
  /** True when item 10 is answered with any option other than “Never” (index 3). */
  selfHarmConcern: boolean;
  selfHarmNote: string | null;
  disclaimer: string;
}

export type EpdsFieldErrors = {
  form?: string;
};

export function createDefaultInput(): EpdsInput {
  return {
    item1: null,
    item2: null,
    item3: null,
    item4: null,
    item5: null,
    item6: null,
    item7: null,
    item8: null,
    item9: null,
    item10: null,
  };
}

export function createEmptyInput(): EpdsInput {
  return createDefaultInput();
}

export function inputsEqual(a: EpdsInput, b: EpdsInput): boolean {
  return EPDS_FIELDS.every((key) => a[key] === b[key]);
}