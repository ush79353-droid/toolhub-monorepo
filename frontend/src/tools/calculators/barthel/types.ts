export const BARTHEL_ITEMS = [
  'feeding',
  'bathing',
  'grooming',
  'dressing',
  'bowelControl',
  'bladderControl',
  'toiletUse',
  'transfers',
  'mobility',
  'stairs',
] as const;

export type BarthelItem = (typeof BARTHEL_ITEMS)[number];

export type FeedingScore = 0 | 5 | 10;
export type BathingScore = 0 | 5;
export type GroomingScore = 0 | 5;
export type DressingScore = 0 | 5 | 10;
export type BowelScore = 0 | 5 | 10;
export type BladderScore = 0 | 5 | 10;
export type ToiletScore = 0 | 5 | 10;
export type TransfersScore = 0 | 5 | 10 | 15;
export type MobilityScore = 0 | 5 | 10 | 15;
export type StairsScore = 0 | 5 | 10;

export interface BarthelInput {
  feeding: FeedingScore | null;
  bathing: BathingScore | null;
  grooming: GroomingScore | null;
  dressing: DressingScore | null;
  bowelControl: BowelScore | null;
  bladderControl: BladderScore | null;
  toiletUse: ToiletScore | null;
  transfers: TransfersScore | null;
  mobility: MobilityScore | null;
  stairs: StairsScore | null;
}

export type BarthelBand =
  | 'independent'
  | 'slightlyDependent'
  | 'moderatelyDependent'
  | 'severelyDependent'
  | 'totallyDependent';

export interface BarthelItemScore {
  key: BarthelItem;
  label: string;
  points: number;
}

export interface BarthelResult {
  itemScores: BarthelItemScore[];
  total: number;
  band: BarthelBand;
  bandLabel: string;
  disclaimer: string;
}

export type BarthelFieldErrors = {
  form?: string;
};

export function createDefaultInput(): BarthelInput {
  return {
    feeding: null,
    bathing: null,
    grooming: null,
    dressing: null,
    bowelControl: null,
    bladderControl: null,
    toiletUse: null,
    transfers: null,
    mobility: null,
    stairs: null,
  };
}

export function createEmptyInput(): BarthelInput {
  return createDefaultInput();
}

export function inputsEqual(a: BarthelInput, b: BarthelInput): boolean {
  return BARTHEL_ITEMS.every((key) => a[key] === b[key]);
}