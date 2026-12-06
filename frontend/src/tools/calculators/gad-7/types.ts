export const GAD7_FIELDS = [
  'nervousAnxious',
  'cannotStopWorrying',
  'worryTooMuch',
  'troubleRelaxing',
  'restless',
  'irritable',
  'fearAwful',
] as const;

export type Gad7Field = (typeof GAD7_FIELDS)[number];

/** GAD-7 item frequency: 0–3 for each of the seven items. */
export type Gad7ItemScore = 0 | 1 | 2 | 3;

export type Gad7Input = {
  [K in Gad7Field]: Gad7ItemScore | null;
};

export type Gad7SeverityBand = 'minimal' | 'mild' | 'moderate' | 'severe';

export interface Gad7Result {
  total: number;
  formattedTotal: string;
  severityBand: Gad7SeverityBand;
  severityLabel: string;
  severityNote: string;
  screenPositive: boolean;
  screenLabel: string;
  screenNote: string;
  disclaimer: string;
}

export type Gad7FieldErrors = {
  form?: string;
};

export function createDefaultInput(): Gad7Input {
  return {
    nervousAnxious: null,
    cannotStopWorrying: null,
    worryTooMuch: null,
    troubleRelaxing: null,
    restless: null,
    irritable: null,
    fearAwful: null,
  };
}

export function createEmptyInput(): Gad7Input {
  return createDefaultInput();
}

export function inputsEqual(a: Gad7Input, b: Gad7Input): boolean {
  return GAD7_FIELDS.every((key) => a[key] === b[key]);
}