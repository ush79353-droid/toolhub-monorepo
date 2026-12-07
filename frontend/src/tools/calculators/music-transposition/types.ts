/**
 * Music Transposition Calculator — notes by interval or key→key.
 */

export type NoteId =
  | 'C'
  | 'C#'
  | 'Db'
  | 'D'
  | 'D#'
  | 'Eb'
  | 'E'
  | 'F'
  | 'F#'
  | 'Gb'
  | 'G'
  | 'G#'
  | 'Ab'
  | 'A'
  | 'A#'
  | 'Bb'
  | 'B';

export type TransposeMethod = 'interval' | 'key';
export type TransposeDirection = 'up' | 'down';

export const NOTES: readonly {
  id: NoteId;
  label: string;
  pitchClass: number;
  preferFlats: boolean;
}[] = [
  { id: 'C', label: 'C', pitchClass: 0, preferFlats: false },
  { id: 'C#', label: 'C♯', pitchClass: 1, preferFlats: false },
  { id: 'Db', label: 'D♭', pitchClass: 1, preferFlats: true },
  { id: 'D', label: 'D', pitchClass: 2, preferFlats: false },
  { id: 'D#', label: 'D♯', pitchClass: 3, preferFlats: false },
  { id: 'Eb', label: 'E♭', pitchClass: 3, preferFlats: true },
  { id: 'E', label: 'E', pitchClass: 4, preferFlats: false },
  { id: 'F', label: 'F', pitchClass: 5, preferFlats: true },
  { id: 'F#', label: 'F♯', pitchClass: 6, preferFlats: false },
  { id: 'Gb', label: 'G♭', pitchClass: 6, preferFlats: true },
  { id: 'G', label: 'G', pitchClass: 7, preferFlats: false },
  { id: 'G#', label: 'G♯', pitchClass: 8, preferFlats: false },
  { id: 'Ab', label: 'A♭', pitchClass: 8, preferFlats: true },
  { id: 'A', label: 'A', pitchClass: 9, preferFlats: false },
  { id: 'A#', label: 'A♯', pitchClass: 10, preferFlats: false },
  { id: 'Bb', label: 'B♭', pitchClass: 10, preferFlats: true },
  { id: 'B', label: 'B', pitchClass: 11, preferFlats: false },
];

/** Major-key tonics for To-key mode (same note set). */
export const KEY_NOTES = NOTES;

export const NOTE_COUNTS = [
  1, 2, 3, 4, 5, 6, 7, 8, 12, 16, 24, 32,
] as const;

export const INTERVAL_OPTIONS: readonly {
  semitones: number;
  label: string;
}[] = [
  { semitones: 0, label: 'Perfect unison / prime (0)' },
  { semitones: 1, label: 'Minor second (1)' },
  { semitones: 2, label: 'Major second (2)' },
  { semitones: 3, label: 'Minor third (3)' },
  { semitones: 4, label: 'Major third (4)' },
  { semitones: 5, label: 'Perfect fourth (5)' },
  { semitones: 6, label: 'Tritone (6)' },
  { semitones: 7, label: 'Perfect fifth (7)' },
  { semitones: 8, label: 'Minor sixth (8)' },
  { semitones: 9, label: 'Major sixth (9)' },
  { semitones: 10, label: 'Minor seventh (10)' },
  { semitones: 11, label: 'Major seventh (11)' },
  { semitones: 12, label: 'Perfect octave (12)' },
  { semitones: 13, label: 'Minor ninth (13)' },
  { semitones: 14, label: 'Major ninth (14)' },
  { semitones: 15, label: 'Minor tenth (15)' },
  { semitones: 16, label: 'Major tenth (16)' },
  { semitones: 17, label: 'Perfect eleventh (17)' },
  { semitones: 18, label: 'Augmented eleventh (18)' },
  { semitones: 19, label: 'Perfect twelfth (19)' },
  { semitones: 20, label: 'Minor thirteenth (20)' },
  { semitones: 21, label: 'Major thirteenth (21)' },
  { semitones: 24, label: 'Double octave (24)' },
];

export const MODEL_NOTE =
  'Every selected note moves by the same signed semitone amount. Key→key mode derives that amount from the tonic distance and spells results using the target key’s sharp/flat preference.';

export const DISCLAIMER =
  'Educational transposition aid. Concert vs written pitch for transposing instruments is a separate convention — this tool shifts sounding pitch classes only.';

export const GUIDANCE_NOTE =
  'Choose By interval or To key, set direction or keys, pick how many notes, enter each pitch, then read the transposed sequence.';

export interface MusicTranspositionInput {
  method: TransposeMethod;
  intervalSemitones: number;
  direction: TransposeDirection;
  originalKey: NoteId;
  targetKey: NoteId;
  noteCount: number;
  /** Parallel arrays; unused slots ignored beyond noteCount. */
  notes: NoteId[];
  /** Optional octave strings ('' = no octave). */
  octaves: string[];
}

export interface TransposedNoteRow {
  original: string;
  transposed: string;
  originalPc: number;
  transposedPc: number;
  originalOctave: number | null;
  transposedOctave: number | null;
}

export interface MusicTranspositionResult {
  method: TransposeMethod;
  direction: TransposeDirection;
  signedSemitones: number;
  intervalLabel: string;
  originalKeyLabel: string | null;
  targetKeyLabel: string | null;
  originalJoined: string;
  transposedJoined: string;
  rows: readonly TransposedNoteRow[];
  interpretation: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type MusicTranspositionFieldErrors = {
  notes?: string;
  originalKey?: string;
  targetKey?: string;
  form?: string;
};

export function createEmptyInput(): MusicTranspositionInput {
  const notes = Array.from({ length: 32 }, () => 'C' as NoteId);
  notes[0] = 'C';
  return {
    method: 'interval',
    intervalSemitones: 0,
    direction: 'up',
    originalKey: 'C',
    targetKey: 'D',
    noteCount: 1,
    notes,
    octaves: Array.from({ length: 32 }, () => ''),
  };
}

export function createBlankInput(): MusicTranspositionInput {
  return createEmptyInput();
}
