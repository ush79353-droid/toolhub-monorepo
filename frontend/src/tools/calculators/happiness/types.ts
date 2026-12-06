export const SHS_FIELDS = [
  'generalHappy',
  'comparedToPeers',
  'happyCharacterization',
  'unhappyCharacterization',
] as const;

export type ShsField = (typeof SHS_FIELDS)[number];

export type ShsItemScore = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface ShsInput {
  generalHappy: ShsItemScore | null;
  comparedToPeers: ShsItemScore | null;
  happyCharacterization: ShsItemScore | null;
  unhappyCharacterization: ShsItemScore | null;
}

export interface ShsResult {
  /** Reverse-scored item 4 value used in the mean. */
  item4Adjusted: ShsItemScore;
  mean: number;
  formattedMean: string;
  interpretationSummary: string;
  interpretationNote: string;
  sourceCitation: string;
  disclaimer: string;
}

export type ShsFieldErrors = {
  form?: string;
};

export function createDefaultInput(): ShsInput {
  return {
    generalHappy: null,
    comparedToPeers: null,
    happyCharacterization: null,
    unhappyCharacterization: null,
  };
}

export function createEmptyInput(): ShsInput {
  return createDefaultInput();
}

export function inputsEqual(a: ShsInput, b: ShsInput): boolean {
  return SHS_FIELDS.every((key) => a[key] === b[key]);
}