/**
 * Delay and Reverb Calculator — tempo-synced note / pre-delay / decay timing.
 *
 * BPM is quarter-note BPM (DAW convention). Note multipliers are relative to
 * a quarter note. Time signature selects the pulse beat unit (simple vs compound).
 */

export type TimeSignatureId =
  | '2/4'
  | '3/4'
  | '4/4'
  | '5/4'
  | '6/4'
  | '7/4'
  | '3/8'
  | '6/8'
  | '9/8'
  | '12/8';

export type NoteLengthId =
  | 'whole'
  | 'half'
  | 'quarter'
  | 'eighth'
  | 'sixteenth'
  | 'thirty-second'
  | 'sixty-fourth'
  | 'dotted-half'
  | 'dotted-quarter'
  | 'dotted-eighth'
  | 'dotted-sixteenth'
  | 'quarter-triplet'
  | 'eighth-triplet'
  | 'sixteenth-triplet';

export type PresetId =
  | 'hall'
  | 'room'
  | 'chamber'
  | 'plate'
  | 'spring'
  | 'cathedral'
  | 'custom';

export type TimingMode = 'note' | 'manual';

/** Multiplier relative to one quarter-note beat (T = 60000/BPM × M). */
export const NOTE_MULTIPLIERS: Record<NoteLengthId, number> = {
  whole: 4,
  half: 2,
  quarter: 1,
  eighth: 0.5,
  sixteenth: 0.25,
  'thirty-second': 0.125,
  'sixty-fourth': 0.0625,
  'dotted-half': 3,
  'dotted-quarter': 1.5,
  'dotted-eighth': 0.75,
  'dotted-sixteenth': 0.375,
  'quarter-triplet': 2 / 3,
  'eighth-triplet': 1 / 3,
  'sixteenth-triplet': 1 / 6,
};

export const NOTE_LENGTHS: readonly {
  id: NoteLengthId;
  label: string;
  group: 'Standard' | 'Dotted' | 'Triplet';
}[] = [
  { id: 'whole', label: 'Whole note', group: 'Standard' },
  { id: 'half', label: 'Half note', group: 'Standard' },
  { id: 'quarter', label: 'Quarter note', group: 'Standard' },
  { id: 'eighth', label: 'Eighth note', group: 'Standard' },
  { id: 'sixteenth', label: 'Sixteenth note', group: 'Standard' },
  { id: 'thirty-second', label: 'Thirty-second note', group: 'Standard' },
  { id: 'sixty-fourth', label: 'Sixty-fourth note', group: 'Standard' },
  { id: 'dotted-half', label: 'Dotted half note', group: 'Dotted' },
  { id: 'dotted-quarter', label: 'Dotted quarter note', group: 'Dotted' },
  { id: 'dotted-eighth', label: 'Dotted eighth note', group: 'Dotted' },
  { id: 'dotted-sixteenth', label: 'Dotted sixteenth note', group: 'Dotted' },
  { id: 'quarter-triplet', label: 'Quarter-note triplet', group: 'Triplet' },
  { id: 'eighth-triplet', label: 'Eighth-note triplet', group: 'Triplet' },
  {
    id: 'sixteenth-triplet',
    label: 'Sixteenth-note triplet',
    group: 'Triplet',
  },
];

export const TIME_SIGNATURES: readonly {
  id: TimeSignatureId;
  label: string;
  numerator: number;
  denominator: number;
  /** Pulse unit as quarter-note multiplier (compound = dotted quarter = 1.5). */
  beatMultiplier: number;
  beatLabel: string;
  meter: 'simple' | 'compound';
}[] = [
  {
    id: '2/4',
    label: '2/4',
    numerator: 2,
    denominator: 4,
    beatMultiplier: 1,
    beatLabel: 'Quarter note',
    meter: 'simple',
  },
  {
    id: '3/4',
    label: '3/4',
    numerator: 3,
    denominator: 4,
    beatMultiplier: 1,
    beatLabel: 'Quarter note',
    meter: 'simple',
  },
  {
    id: '4/4',
    label: '4/4',
    numerator: 4,
    denominator: 4,
    beatMultiplier: 1,
    beatLabel: 'Quarter note',
    meter: 'simple',
  },
  {
    id: '5/4',
    label: '5/4',
    numerator: 5,
    denominator: 4,
    beatMultiplier: 1,
    beatLabel: 'Quarter note',
    meter: 'simple',
  },
  {
    id: '6/4',
    label: '6/4',
    numerator: 6,
    denominator: 4,
    beatMultiplier: 1,
    beatLabel: 'Quarter note',
    meter: 'simple',
  },
  {
    id: '7/4',
    label: '7/4',
    numerator: 7,
    denominator: 4,
    beatMultiplier: 1,
    beatLabel: 'Quarter note',
    meter: 'simple',
  },
  {
    id: '3/8',
    label: '3/8',
    numerator: 3,
    denominator: 8,
    beatMultiplier: 0.5,
    beatLabel: 'Eighth note',
    meter: 'simple',
  },
  {
    id: '6/8',
    label: '6/8',
    numerator: 6,
    denominator: 8,
    beatMultiplier: 1.5,
    beatLabel: 'Dotted quarter note',
    meter: 'compound',
  },
  {
    id: '9/8',
    label: '9/8',
    numerator: 9,
    denominator: 8,
    beatMultiplier: 1.5,
    beatLabel: 'Dotted quarter note',
    meter: 'compound',
  },
  {
    id: '12/8',
    label: '12/8',
    numerator: 12,
    denominator: 8,
    beatMultiplier: 1.5,
    beatLabel: 'Dotted quarter note',
    meter: 'compound',
  },
];

export interface PresetDef {
  id: PresetId;
  label: string;
  description: string;
  /** Creative starting points — not acoustic RT60 measurements. */
  preDelayNote: NoteLengthId;
  decayNote: NoteLengthId;
  /** Optional extra decay scale (e.g. cathedral ≈ 2× whole). */
  decayScale: number;
}

export const PRESETS: readonly PresetDef[] = [
  {
    id: 'hall',
    label: 'Hall',
    description: 'Spacious hall-style starting point.',
    preDelayNote: 'sixteenth',
    decayNote: 'whole',
    decayScale: 1,
  },
  {
    id: 'room',
    label: 'Room',
    description: 'Shorter, natural room-style starting point.',
    preDelayNote: 'thirty-second',
    decayNote: 'half',
    decayScale: 1,
  },
  {
    id: 'chamber',
    label: 'Chamber',
    description: 'Smooth chamber-style starting point.',
    preDelayNote: 'sixteenth',
    decayNote: 'dotted-half',
    decayScale: 1,
  },
  {
    id: 'plate',
    label: 'Plate',
    description: 'Dense plate-style starting point.',
    preDelayNote: 'sixty-fourth',
    decayNote: 'dotted-quarter',
    decayScale: 1,
  },
  {
    id: 'spring',
    label: 'Spring',
    description: 'Characteristic spring-style starting point.',
    preDelayNote: 'thirty-second',
    decayNote: 'quarter',
    decayScale: 1.5,
  },
  {
    id: 'cathedral',
    label: 'Cathedral',
    description: 'Long, expansive cathedral-style starting point.',
    preDelayNote: 'eighth',
    decayNote: 'whole',
    decayScale: 2,
  },
  {
    id: 'custom',
    label: 'Custom',
    description: 'Configure pre-delay and decay freely.',
    preDelayNote: 'sixteenth',
    decayNote: 'whole',
    decayScale: 1,
  },
];

export const BPM_MIN = 1;
export const BPM_MAX = 999;

export const MODEL_NOTE =
  'BPM is treated as quarter-note tempo. Note durations use T = 60000/BPM × multiplier. Preset pre-delay and decay values are creative tempo-synced starting points—not measured room RT60.';

export const DISCLAIMER =
  'Educational timing aid for effect plugins. Acoustic reverb depends on space and processing; presets are suggestions only.';

export const GUIDANCE_NOTE =
  'Enter BPM, pick a time signature and note length, then choose a reverb preset or set pre-delay and decay manually / by note.';

export interface DelayReverbInput {
  bpm: string;
  timeSignature: TimeSignatureId;
  noteLength: NoteLengthId;
  preset: PresetId;
  preDelayMode: TimingMode;
  preDelayNote: NoteLengthId;
  preDelayMs: string;
  decayMode: TimingMode;
  decayNote: NoteLengthId;
  decayMs: string;
}

export interface DelayReverbResult {
  bpm: number;
  timeSignature: TimeSignatureId;
  timeSignatureLabel: string;
  meter: 'simple' | 'compound';
  beatLabel: string;
  beatDurationMs: number;
  beatDurationLabel: string;
  noteLength: NoteLengthId;
  noteLabel: string;
  noteMultiplier: number;
  noteDurationMs: number;
  noteDurationLabel: string;
  noteDurationSecondsLabel: string;
  preset: PresetId;
  presetLabel: string;
  presetDescription: string;
  preDelayMode: TimingMode;
  preDelayNote: NoteLengthId;
  preDelayNoteLabel: string;
  preDelayMs: number;
  preDelayLabel: string;
  decayMode: TimingMode;
  decayNote: NoteLengthId;
  decayNoteLabel: string;
  decayScale: number;
  decayMs: number;
  decayLabel: string;
  totalMs: number;
  totalLabel: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type DelayReverbFieldErrors = {
  bpm?: string;
  preDelayMs?: string;
  decayMs?: string;
  form?: string;
};

export function getPreset(id: PresetId): PresetDef {
  return PRESETS.find((p) => p.id === id) ?? PRESETS[0]!;
}

export function createEmptyInput(): DelayReverbInput {
  const hall = getPreset('hall');
  return {
    bpm: '120',
    timeSignature: '4/4',
    noteLength: 'quarter',
    preset: 'hall',
    preDelayMode: 'note',
    preDelayNote: hall.preDelayNote,
    preDelayMs: '',
    decayMode: 'note',
    decayNote: hall.decayNote,
    decayMs: '',
  };
}

export function createBlankInput(): DelayReverbInput {
  return createEmptyInput();
}

export function applyPresetToInput(
  input: DelayReverbInput,
  presetId: PresetId
): DelayReverbInput {
  if (presetId === 'custom') {
    return { ...input, preset: 'custom' };
  }
  const preset = getPreset(presetId);
  return {
    ...input,
    preset: presetId,
    preDelayMode: 'note',
    preDelayNote: preset.preDelayNote,
    decayMode: 'note',
    decayNote: preset.decayNote,
  };
}
