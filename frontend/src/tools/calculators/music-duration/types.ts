/**
 * Music Duration Calculator — tempo × measures × time signature → running time.
 *
 * BPM counts the selected beat unit per minute. Measure length is converted
 * through that unit so 6/8 + dotted-quarter BPM is not confused with
 * eighth-note counting.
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
  | '12/8'
  | 'custom';

export type BeatUnitId =
  | 'whole'
  | 'half'
  | 'quarter'
  | 'eighth'
  | 'sixteenth'
  | 'dotted-half'
  | 'dotted-quarter'
  | 'dotted-eighth';

export type TempoPresetId =
  | 'manual'
  | 'largo'
  | 'grave'
  | 'lento'
  | 'adagio'
  | 'andante'
  | 'moderato'
  | 'allegretto'
  | 'allegro'
  | 'vivace'
  | 'presto'
  | 'prestissimo';

/** Fraction of a whole note for each tempo beat unit. */
export const BEAT_UNIT_WHOLE_FRACTION: Record<BeatUnitId, number> = {
  whole: 1,
  half: 1 / 2,
  quarter: 1 / 4,
  eighth: 1 / 8,
  sixteenth: 1 / 16,
  'dotted-half': 3 / 4,
  'dotted-quarter': 3 / 8,
  'dotted-eighth': 3 / 16,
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
  { id: 'custom', label: 'Custom', numerator: 4, denominator: 4 },
];

export const BEAT_UNITS: readonly { id: BeatUnitId; label: string }[] = [
  { id: 'whole', label: 'Whole note' },
  { id: 'half', label: 'Half note' },
  { id: 'quarter', label: 'Quarter note' },
  { id: 'eighth', label: 'Eighth note' },
  { id: 'sixteenth', label: 'Sixteenth note' },
  { id: 'dotted-half', label: 'Dotted half note' },
  { id: 'dotted-quarter', label: 'Dotted quarter note' },
  { id: 'dotted-eighth', label: 'Dotted eighth note' },
];

/** Representative BPM when a tempo marking is chosen (editable afterward). */
export const TEMPO_PRESETS: readonly {
  id: TempoPresetId;
  label: string;
  meaning: string;
  bpmRange: string;
  bpm: number;
}[] = [
  { id: 'manual', label: 'Manual BPM', meaning: 'Enter any tempo', bpmRange: '1–400', bpm: 120 },
  { id: 'grave', label: 'Grave', meaning: 'Very slow and solemn', bpmRange: '25–45', bpm: 40 },
  { id: 'largo', label: 'Largo', meaning: 'Very slow', bpmRange: '40–60', bpm: 50 },
  { id: 'lento', label: 'Lento', meaning: 'Slow', bpmRange: '45–60', bpm: 52 },
  { id: 'adagio', label: 'Adagio', meaning: 'Slow and expressive', bpmRange: '66–76', bpm: 70 },
  { id: 'andante', label: 'Andante', meaning: 'Walking pace', bpmRange: '76–108', bpm: 92 },
  { id: 'moderato', label: 'Moderato', meaning: 'Moderate', bpmRange: '108–120', bpm: 112 },
  { id: 'allegretto', label: 'Allegretto', meaning: 'Moderately fast', bpmRange: '112–120', bpm: 116 },
  { id: 'allegro', label: 'Allegro', meaning: 'Fast', bpmRange: '120–168', bpm: 140 },
  { id: 'vivace', label: 'Vivace', meaning: 'Lively and fast', bpmRange: '156–176', bpm: 160 },
  { id: 'presto', label: 'Presto', meaning: 'Very fast', bpmRange: '168–200', bpm: 180 },
  { id: 'prestissimo', label: 'Prestissimo', meaning: 'Extremely fast', bpmRange: '200+', bpm: 208 },
];

export const MODEL_NOTE =
  'Duration uses D = M × (beats per measure) × 60 / BPM, where beats are counted in the selected tempo beat unit. Quarter-note equivalents per measure are Q = N × 4/D for signature N/D.';

export const DISCLAIMER =
  'Educational timing aid. Real performances may include rubato, fermatas, repeats, and tempo changes not modeled here. Tempo-word BPM values are approximate.';

export const GUIDANCE_NOTE =
  'Pick a time signature and beat unit, enter BPM and measure count, then read total running time. Compound meters (6/8, 9/8, 12/8) usually use a dotted-quarter beat unit.';

export const BPM_MIN = 1;
export const BPM_MAX = 400;
export const MEASURES_MAX = 100_000;
export const STORED_KEY = 'tool-stored:music-duration-calculator';
export const STORED_MAX = 20;

export interface MusicDurationInput {
  timeSignature: TimeSignatureId;
  customNumerator: string;
  customDenominator: string;
  tempoPreset: TempoPresetId;
  bpm: string;
  beatUnit: BeatUnitId;
  measures: string;
}

export interface DurationParts {
  totalSeconds: number;
  hours: number;
  minutes: number;
  seconds: number;
  milliseconds: number;
  /** HH:MM:SS.mmm style clock (hours always shown when ≥1h). */
  clock: string;
  /** Human phrase e.g. "3 minutes 20 seconds". */
  phrase: string;
}

export interface MusicDurationResult {
  bpm: number;
  timeSignatureLabel: string;
  numerator: number;
  denominator: number;
  beatUnit: BeatUnitId;
  beatUnitLabel: string;
  measures: number;
  /** Written pulse units in the measure (numerator). */
  writtenBeatsPerMeasure: number;
  /** Beats per measure in the selected tempo beat unit. */
  beatsPerMeasure: number;
  /** Quarter-note equivalents per measure Q = N×4/D. */
  quarterEquivalentsPerMeasure: number;
  totalBeats: number;
  totalQuarterEquivalents: number;
  measureDurationSeconds: number;
  beatDurationSeconds: number;
  totalSeconds: number;
  parts: DurationParts;
  tempoLabel: string;
  interpretation: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type MusicDurationFieldErrors = {
  bpm?: string;
  measures?: string;
  customNumerator?: string;
  customDenominator?: string;
  form?: string;
};

export interface StoredDurationEntry {
  id: string;
  createdAt: string;
  bpm: number;
  timeSignatureLabel: string;
  measures: number;
  beatUnitLabel: string;
  phrase: string;
  totalSeconds: number;
}

export function createEmptyInput(): MusicDurationInput {
  return {
    timeSignature: '4/4',
    customNumerator: '4',
    customDenominator: '4',
    tempoPreset: 'manual',
    bpm: '120',
    beatUnit: 'quarter',
    measures: '100',
  };
}

export function createBlankInput(): MusicDurationInput {
  return {
    timeSignature: '4/4',
    customNumerator: '4',
    customDenominator: '4',
    tempoPreset: 'manual',
    bpm: '',
    beatUnit: 'quarter',
    measures: '',
  };
}

/** Sensible default beat unit when switching time signatures. */
export function defaultBeatUnitForSignature(
  id: TimeSignatureId,
): BeatUnitId {
  if (id === '6/8' || id === '9/8' || id === '12/8') return 'dotted-quarter';
  if (id === '3/8') return 'eighth';
  return 'quarter';
}
