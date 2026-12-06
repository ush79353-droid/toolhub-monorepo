export const INATTENTION_FIELDS = [
  'inattention1',
  'inattention2',
  'inattention3',
  'inattention4',
  'inattention5',
  'inattention6',
  'inattention7',
  'inattention8',
  'inattention9',
] as const;

export const HYPERACTIVITY_FIELDS = [
  'hyperactivity1',
  'hyperactivity2',
  'hyperactivity3',
  'hyperactivity4',
  'hyperactivity5',
  'hyperactivity6',
  'hyperactivity7',
  'hyperactivity8',
  'hyperactivity9',
] as const;

export const OPPOSITION_FIELDS = [
  'opposition1',
  'opposition2',
  'opposition3',
  'opposition4',
  'opposition5',
  'opposition6',
  'opposition7',
  'opposition8',
] as const;

export const SNAP_SCORE_FIELDS = [
  ...INATTENTION_FIELDS,
  ...HYPERACTIVITY_FIELDS,
  ...OPPOSITION_FIELDS,
] as const;

export type SnapScoreField = (typeof SNAP_SCORE_FIELDS)[number];

/** SNAP-IV item frequency: 0–3 for each item. */
export type SnapScoreItemScore = 0 | 1 | 2 | 3;

export type SnapScoreInput = {
  [K in SnapScoreField]: SnapScoreItemScore | null;
};

export type SnapSeverityBand =
  | 'notSignificant'
  | 'mild'
  | 'moderate'
  | 'severe';

export interface SnapSubscaleResult {
  label: string;
  total: number;
  maxTotal: number;
  formattedTotal: string;
  severityBand: SnapSeverityBand;
  severityLabel: string;
  severityNote: string;
  symptomCount: number;
  symptomCountMax: number;
  averageRating: number;
  formattedAverage: string;
}

export interface SnapAdhdScreenSummary {
  inattentionCountMeetsThreshold: boolean;
  hyperactivityCountMeetsThreshold: boolean;
  oddCountMeetsThreshold: boolean;
  adhdScreenLabel: string;
  adhdScreenNote: string;
  oddScreenLabel: string;
  oddScreenNote: string;
}

export interface SnapCombinedAdhdResult {
  total: number;
  maxTotal: number;
  formattedTotal: string;
  severityBand: SnapSeverityBand;
  severityLabel: string;
  severityNote: string;
}

export interface SnapScoreResult {
  inattention: SnapSubscaleResult;
  hyperactivity: SnapSubscaleResult;
  opposition: SnapSubscaleResult;
  combinedAdhd: SnapCombinedAdhdResult;
  screen: SnapAdhdScreenSummary;
  disclaimer: string;
  sourceNote: string;
}

export type SnapScoreFieldErrors = {
  form?: string;
};

export function createDefaultInput(): SnapScoreInput {
  return Object.fromEntries(
    SNAP_SCORE_FIELDS.map((key) => [key, null]),
  ) as SnapScoreInput;
}

export function createEmptyInput(): SnapScoreInput {
  return createDefaultInput();
}

export function inputsEqual(a: SnapScoreInput, b: SnapScoreInput): boolean {
  return SNAP_SCORE_FIELDS.every((key) => a[key] === b[key]);
}