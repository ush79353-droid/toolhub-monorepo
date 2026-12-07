/**
 * Music Interval Calculator — spelling-aware intervals between two notes.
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

export type CalcMode = 'from-notes' | 'from-distance';
export type IntervalDirection = 'ascending' | 'descending';

export const NOTES: readonly {
  id: NoteId;
  label: string;
  letter: 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B';
  accidental: number;
  pitchClass: number;
}[] = [
  { id: 'C', label: 'C', letter: 'C', accidental: 0, pitchClass: 0 },
  { id: 'C#', label: 'C♯', letter: 'C', accidental: 1, pitchClass: 1 },
  { id: 'Db', label: 'D♭', letter: 'D', accidental: -1, pitchClass: 1 },
  { id: 'D', label: 'D', letter: 'D', accidental: 0, pitchClass: 2 },
  { id: 'D#', label: 'D♯', letter: 'D', accidental: 1, pitchClass: 3 },
  { id: 'Eb', label: 'E♭', letter: 'E', accidental: -1, pitchClass: 3 },
  { id: 'E', label: 'E', letter: 'E', accidental: 0, pitchClass: 4 },
  { id: 'F', label: 'F', letter: 'F', accidental: 0, pitchClass: 5 },
  { id: 'F#', label: 'F♯', letter: 'F', accidental: 1, pitchClass: 6 },
  { id: 'Gb', label: 'G♭', letter: 'G', accidental: -1, pitchClass: 6 },
  { id: 'G', label: 'G', letter: 'G', accidental: 0, pitchClass: 7 },
  { id: 'G#', label: 'G♯', letter: 'G', accidental: 1, pitchClass: 8 },
  { id: 'Ab', label: 'A♭', letter: 'A', accidental: -1, pitchClass: 8 },
  { id: 'A', label: 'A', letter: 'A', accidental: 0, pitchClass: 9 },
  { id: 'A#', label: 'A♯', letter: 'A', accidental: 1, pitchClass: 10 },
  { id: 'Bb', label: 'B♭', letter: 'B', accidental: -1, pitchClass: 10 },
  { id: 'B', label: 'B', letter: 'B', accidental: 0, pitchClass: 11 },
];

export const OCTAVES = [1, 2, 3, 4, 5, 6, 7] as const;

export const CALC_MODES: readonly { id: CalcMode; label: string }[] = [
  { id: 'from-notes', label: 'Calculate interval between two notes' },
  {
    id: 'from-distance',
    label: 'Identify interval names from semitone distance',
  },
];

export const MODEL_NOTE =
  'Interval quality uses both letter distance (diatonic number) and semitone distance. C→C♯ is an augmented unison; C→D♭ is a minor second — both span one semitone.';

export const DISCLAIMER =
  'Educational equal-temperament theory aid. Spelling determines interval names; sounding pitch alone does not. Double accidentals beyond common cases may be labeled approximately.';

export const GUIDANCE_NOTE =
  'Choose first and second notes (with octaves), pick ascending or descending, then calculate. The piano highlights both pitches.';

export interface MusicIntervalInput {
  calcMode: CalcMode;
  firstNote: NoteId;
  secondNote: NoteId;
  firstOctave: string;
  secondOctave: string;
  direction: IntervalDirection;
  /** Used in from-distance mode. */
  semitoneDistance: string;
}

export interface MusicIntervalResult {
  firstLabel: string;
  secondLabel: string;
  firstPitchLabel: string;
  secondPitchLabel: string;
  intervalName: string;
  quality: string;
  intervalNumber: number;
  numberName: string;
  semitones: number;
  signedSemitones: number;
  direction: IntervalDirection;
  octaveSpan: number;
  isCompound: boolean;
  isEnharmonicPair: boolean;
  interpretation: string;
  summaryText: string;
  /** Pitch numbers for keyboard (octave*12+pc). */
  firstPitch: number;
  secondPitch: number;
  modelNote: string;
  disclaimer: string;
  /** from-distance mode: alternate spellings for the same chromatic span */
  alternateNames?: readonly string[];
}

export type MusicIntervalFieldErrors = {
  firstNote?: string;
  secondNote?: string;
  firstOctave?: string;
  secondOctave?: string;
  semitoneDistance?: string;
  form?: string;
};

export function createEmptyInput(): MusicIntervalInput {
  return {
    calcMode: 'from-notes',
    firstNote: 'C',
    secondNote: 'G',
    firstOctave: '4',
    secondOctave: '4',
    direction: 'ascending',
    semitoneDistance: '7',
  };
}

export function createBlankInput(): MusicIntervalInput {
  return {
    calcMode: 'from-notes',
    firstNote: 'C',
    secondNote: 'C',
    firstOctave: '4',
    secondOctave: '4',
    direction: 'ascending',
    semitoneDistance: '',
  };
}
