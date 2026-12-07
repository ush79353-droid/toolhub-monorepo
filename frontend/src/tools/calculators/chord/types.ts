/**
 * Chord Calculator — root + quality → spelled chord tones.
 */

export type RootNoteId =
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

export type ChordTypeId =
  | 'maj'
  | 'min'
  | 'dim'
  | 'aug'
  | 'sus2'
  | 'sus4'
  | 'maj7'
  | 'min7'
  | 'dom7'
  | 'minMaj7'
  | 'halfDim7'
  | 'dim7'
  | 'augMaj7'
  | 'aug7'
  | 'maj6'
  | 'min6'
  | 'maj9'
  | 'min9'
  | 'dom9'
  | 'maj11'
  | 'min11'
  | 'dom11'
  | 'maj13'
  | 'min13'
  | 'dom13'
  | 'add9'
  | 'minAdd9'
  | 'sixNine'
  | 'power'
  | 'sus7';

export type KeyId =
  | 'none'
  | 'C'
  | 'G'
  | 'D'
  | 'A'
  | 'E'
  | 'B'
  | 'F#'
  | 'Db'
  | 'Ab'
  | 'Eb'
  | 'Bb'
  | 'F'
  | 'Am'
  | 'Em'
  | 'Bm'
  | 'F#m'
  | 'C#m'
  | 'G#m'
  | 'D#m'
  | 'Bbm'
  | 'Fm'
  | 'Cm'
  | 'Gm'
  | 'Dm';

export interface ChordToneFormula {
  /** Scale-degree token shown in UI, e.g. "b3", "7", "9". */
  degree: string;
  /** Semitones above root (may exceed 12 for extensions). */
  semitones: number;
  /** Diatonic degree number 1–13. */
  degreeNumber: number;
  /** Accidental applied to the diatonic letter: -2 bb, -1 b, 0 nat, 1 #, 2 ##. */
  alteration: number;
  /** Interval name for display. */
  intervalName: string;
}

export interface ChordTypeDef {
  id: ChordTypeId;
  label: string;
  shortName: string;
  group: 'Triads' | 'Sevenths' | 'Sixths' | 'Extended' | 'Other';
  tones: readonly ChordToneFormula[];
}

export const MODEL_NOTE =
  'Notes are spelled from the root letter and chord-degree formula (not a pure sharp-only chromatic map). Double accidentals may be simplified to a common enharmonic for readability (e.g. dim7 bb7 → A from C).';

export const DISCLAIMER =
  'Educational chord-tone spelling. Instrument fingerings, voicings, and omitted extensions (common in jazz) are out of scope.';

export const GUIDANCE_NOTE =
  'Pick a root and chord type. Optional key checks whether all chord tones belong to that major or natural-minor key. The keyboard highlights pitch classes in the chord.';

export const ROOT_NOTES: readonly {
  id: RootNoteId;
  label: string;
  pitchClass: number;
}[] = [
  { id: 'C', label: 'C', pitchClass: 0 },
  { id: 'C#', label: 'C♯', pitchClass: 1 },
  { id: 'Db', label: 'D♭', pitchClass: 1 },
  { id: 'D', label: 'D', pitchClass: 2 },
  { id: 'D#', label: 'D♯', pitchClass: 3 },
  { id: 'Eb', label: 'E♭', pitchClass: 3 },
  { id: 'E', label: 'E', pitchClass: 4 },
  { id: 'F', label: 'F', pitchClass: 5 },
  { id: 'F#', label: 'F♯', pitchClass: 6 },
  { id: 'Gb', label: 'G♭', pitchClass: 6 },
  { id: 'G', label: 'G', pitchClass: 7 },
  { id: 'G#', label: 'G♯', pitchClass: 8 },
  { id: 'Ab', label: 'A♭', pitchClass: 8 },
  { id: 'A', label: 'A', pitchClass: 9 },
  { id: 'A#', label: 'A♯', pitchClass: 10 },
  { id: 'Bb', label: 'B♭', pitchClass: 10 },
  { id: 'B', label: 'B', pitchClass: 11 },
];

export const KEY_OPTIONS: readonly {
  id: KeyId;
  label: string;
}[] = [
  { id: 'none', label: 'None (optional)' },
  { id: 'C', label: 'C major' },
  { id: 'G', label: 'G major' },
  { id: 'D', label: 'D major' },
  { id: 'A', label: 'A major' },
  { id: 'E', label: 'E major' },
  { id: 'B', label: 'B major' },
  { id: 'F#', label: 'F♯ major' },
  { id: 'Db', label: 'D♭ major' },
  { id: 'Ab', label: 'A♭ major' },
  { id: 'Eb', label: 'E♭ major' },
  { id: 'Bb', label: 'B♭ major' },
  { id: 'F', label: 'F major' },
  { id: 'Am', label: 'A natural minor' },
  { id: 'Em', label: 'E natural minor' },
  { id: 'Bm', label: 'B natural minor' },
  { id: 'F#m', label: 'F♯ natural minor' },
  { id: 'C#m', label: 'C♯ natural minor' },
  { id: 'G#m', label: 'G♯ natural minor' },
  { id: 'D#m', label: 'D♯ natural minor' },
  { id: 'Bbm', label: 'B♭ natural minor' },
  { id: 'Fm', label: 'F natural minor' },
  { id: 'Cm', label: 'C natural minor' },
  { id: 'Gm', label: 'G natural minor' },
  { id: 'Dm', label: 'D natural minor' },
];

export interface ChordInput {
  root: RootNoteId;
  chordType: ChordTypeId;
  key: KeyId;
}

export interface ChordToneResult {
  degree: string;
  intervalName: string;
  note: string;
  pitchClass: number;
  semitones: number;
}

export interface ChordResult {
  chordName: string;
  rootLabel: string;
  typeLabel: string;
  notes: readonly string[];
  notesJoined: string;
  formula: string;
  intervals: readonly string[];
  intervalsJoined: string;
  tones: readonly ChordToneResult[];
  pitchClasses: readonly number[];
  inSelectedKey: boolean | null;
  keyLabel: string | null;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type ChordFieldErrors = {
  form?: string;
};

export function createEmptyInput(): ChordInput {
  return {
    root: 'C',
    chordType: 'maj',
    key: 'none',
  };
}

export function createBlankInput(): ChordInput {
  return {
    root: 'C',
    chordType: 'maj',
    key: 'none',
  };
}
