/**
 * BPM Calculator — tap tempo, beat/bar duration, note values.
 *
 * Convention: the BPM number counts the selected beat unit per minute
 * (quarter, eighth, dotted quarter, or dotted eighth).
 */

export type TimeSignatureId =
  | '2/4'
  | '3/4'
  | '4/4'
  | '5/4'
  | '6/4'
  | '3/8'
  | '6/8'
  | '9/8'
  | '12/8';

export type BeatUnitId =
  | 'quarter'
  | 'eighth'
  | 'dotted-quarter'
  | 'dotted-eighth';

export type NoteValueId =
  | 'whole'
  | 'half'
  | 'quarter'
  | 'eighth'
  | 'sixteenth'
  | 'thirty-second';

export const MODEL_NOTE =
  'BPM counts the selected beat unit per minute. Note and bar durations follow that convention; standard “quarter-note BPM” formulas apply when the beat unit is a quarter note.';

export const DISCLAIMER =
  'Educational music-tempo tool. Tempo-word ranges are approximate and not universal standards. Tap tempo estimates depend on your tapping consistency.';

export const GUIDANCE_NOTE =
  'Tap along with a song, or enter BPM with a time signature and beat unit. Bar, beat, and note durations update live.';

/** Fraction of a whole note for each beat unit. */
export const BEAT_UNIT_WHOLE_FRACTION: Record<BeatUnitId, number> = {
  quarter: 1 / 4,
  eighth: 1 / 8,
  'dotted-quarter': 3 / 8,
  'dotted-eighth': 3 / 16,
};

export const NOTE_WHOLE_FRACTION: Record<NoteValueId, number> = {
  whole: 1,
  half: 1 / 2,
  quarter: 1 / 4,
  eighth: 1 / 8,
  sixteenth: 1 / 16,
  'thirty-second': 1 / 32,
};

export const TIME_SIGNATURES: readonly {
  id: TimeSignatureId;
  label: string;
  numerator: number;
  denominator: number;
}[] = [
  { id: '2/4', label: '2/4', numerator: 2, denominator: 4 },
  { id: '3/4', label: '3/4', numerator: 3, denominator: 4 },
  { id: '4/4', label: '4/4', numerator: 4, denominator: 4 },
  { id: '5/4', label: '5/4', numerator: 5, denominator: 4 },
  { id: '6/4', label: '6/4', numerator: 6, denominator: 4 },
  { id: '3/8', label: '3/8', numerator: 3, denominator: 8 },
  { id: '6/8', label: '6/8', numerator: 6, denominator: 8 },
  { id: '9/8', label: '9/8', numerator: 9, denominator: 8 },
  { id: '12/8', label: '12/8', numerator: 12, denominator: 8 },
];

export const BEAT_UNITS: readonly {
  id: BeatUnitId;
  label: string;
}[] = [
  { id: 'quarter', label: 'Quarter note' },
  { id: 'eighth', label: 'Eighth note' },
  { id: 'dotted-quarter', label: 'Dotted quarter note' },
  { id: 'dotted-eighth', label: 'Dotted eighth note' },
];

export const NOTE_LABELS: readonly {
  id: NoteValueId;
  label: string;
}[] = [
  { id: 'whole', label: 'Whole note' },
  { id: 'half', label: 'Half note' },
  { id: 'quarter', label: 'Quarter note' },
  { id: 'eighth', label: 'Eighth note' },
  { id: 'sixteenth', label: 'Sixteenth note' },
  { id: 'thirty-second', label: 'Thirty-second note' },
];

/** Ignore accidental doubles; ignore pauses longer than this when averaging. */
export const TAP_MIN_INTERVAL_MS = 100;
export const TAP_MAX_INTERVAL_MS = 3000;
export const TAP_HISTORY_LIMIT = 12;

export interface BpmInput {
  bpm: string;
  timeSignature: TimeSignatureId;
  beatUnit: BeatUnitId;
  /** Manual count: number of beats. */
  countBeats: string;
  /** Manual count: elapsed seconds. */
  countSeconds: string;
}

export interface NoteDurationRow {
  id: NoteValueId;
  label: string;
  seconds: number;
  milliseconds: number;
  secondsLabel: string;
  msLabel: string;
}

export interface BpmResult {
  bpm: number;
  beatUnit: BeatUnitId;
  beatUnitLabel: string;
  timeSignature: TimeSignatureId;
  beatDurationSeconds: number;
  beatDurationMs: number;
  barDurationSeconds: number;
  barDurationMs: number;
  tempoLabel: string;
  notes: readonly NoteDurationRow[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type BpmFieldErrors = {
  bpm?: string;
  countBeats?: string;
  countSeconds?: string;
  form?: string;
};

export interface TapTempoState {
  timestampsMs: readonly number[];
  bpm: number | null;
  tapCount: number;
  averageIntervalMs: number | null;
  lastIntervalMs: number | null;
}

export function createEmptyInput(): BpmInput {
  return {
    bpm: '120',
    timeSignature: '4/4',
    beatUnit: 'quarter',
    countBeats: '',
    countSeconds: '',
  };
}

export function createBlankInput(): BpmInput {
  return {
    bpm: '',
    timeSignature: '4/4',
    beatUnit: 'quarter',
    countBeats: '',
    countSeconds: '',
  };
}

export function createEmptyTapState(): TapTempoState {
  return {
    timestampsMs: [],
    bpm: null,
    tapCount: 0,
    averageIntervalMs: null,
    lastIntervalMs: null,
  };
}
