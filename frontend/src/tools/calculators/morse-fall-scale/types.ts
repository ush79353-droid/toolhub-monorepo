export const MORSE_BINARY_FIELDS = [
  'historyOfFalling',
  'secondaryDiagnosis',
  'intravenousTherapy',
] as const;

export const MORSE_CHOICE_FIELDS = [
  'ambulatoryAid',
  'gait',
  'mentalStatus',
] as const;

export const MORSE_FIELDS = [
  ...MORSE_BINARY_FIELDS,
  ...MORSE_CHOICE_FIELDS,
] as const;

export type MorseBinaryField = (typeof MORSE_BINARY_FIELDS)[number];
export type MorseChoiceField = (typeof MORSE_CHOICE_FIELDS)[number];
export type MorseField = (typeof MORSE_FIELDS)[number];

/** Ambulatory aid weights: none/bed rest/nurse assist, crutches/cane/walker, furniture. */
export type AmbulatoryAid = 'none' | 'crutches' | 'furniture';

/** Gait weights: normal/bed rest/wheelchair, weak, impaired. */
export type GaitStatus = 'normal' | 'weak' | 'impaired';

/** Mental status weights: oriented vs overestimates/forgets. */
export type MentalStatus = 'oriented' | 'overestimates';

export interface MorseInput {
  historyOfFalling: boolean | null;
  secondaryDiagnosis: boolean | null;
  intravenousTherapy: boolean | null;
  ambulatoryAid: AmbulatoryAid | null;
  gait: GaitStatus | null;
  mentalStatus: MentalStatus | null;
}

export type MorseBand = 'low' | 'medium' | 'high';

export interface MorseItemScore {
  key: MorseField;
  label: string;
  points: number;
}

export interface MorseResult {
  itemScores: MorseItemScore[];
  total: number;
  band: MorseBand;
  bandLabel: string;
  interpretationSentence: string;
  preventionGuidance: string;
  disclaimer: string;
}

export type MorseFieldErrors = {
  form?: string;
};

export function createDefaultInput(): MorseInput {
  return {
    historyOfFalling: null,
    secondaryDiagnosis: null,
    intravenousTherapy: null,
    ambulatoryAid: null,
    gait: null,
    mentalStatus: null,
  };
}

export function createEmptyInput(): MorseInput {
  return createDefaultInput();
}

export function inputsEqual(a: MorseInput, b: MorseInput): boolean {
  return MORSE_FIELDS.every((key) => a[key] === b[key]);
}
