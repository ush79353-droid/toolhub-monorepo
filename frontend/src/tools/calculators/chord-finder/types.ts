/**
 * Chord Finder — identify chord names from entered notes.
 */

import type { RootNoteId } from '../chord/types';
import { ROOT_NOTES } from '../chord/types';

export type { RootNoteId };
export { ROOT_NOTES };

export type NoteSlotValue = RootNoteId | 'none';

export const MODEL_NOTE =
  'Matches use pitch-class sets (inversions and note order do not change the underlying chord). Enharmonic pairs (C♯/D♭) share a pitch class. Exact matches require the same pitch-class set as a known formula; partial matches mean your notes are a subset of a larger chord.';

export const DISCLAIMER =
  'Educational identification only. Alternate names can share the same notes (e.g. C6 and Am7). Voicings, omitted tones, and genre-specific naming are not fully modeled.';

export const GUIDANCE_NOTE =
  'Choose at least three notes from the dropdowns below to find the chord you are playing. You can add up to five notes.';

export const NOTE_SLOT_OPTIONS: readonly {
  id: NoteSlotValue;
  label: string;
}[] = [
  { id: 'none', label: 'None' },
  ...ROOT_NOTES.map((n) => ({ id: n.id as NoteSlotValue, label: n.label })),
];

export interface ChordFinderInput {
  note1: NoteSlotValue;
  note2: NoteSlotValue;
  note3: NoteSlotValue;
  note4: NoteSlotValue;
  note5: NoteSlotValue;
  knowRoot: boolean;
  root: RootNoteId;
}

export type MatchKind = 'exact' | 'partial';

export type InversionLabel =
  | 'Root position'
  | 'First inversion'
  | 'Second inversion'
  | 'Third inversion'
  | 'Higher inversion'
  | 'Unknown';

export interface ChordMatch {
  chordName: string;
  rootId: RootNoteId;
  rootLabel: string;
  quality: string;
  typeLabel: string;
  formula: string;
  notesSpelled: readonly string[];
  notesJoined: string;
  inversion: InversionLabel;
  matchKind: MatchKind;
  missingDegrees: readonly string[];
  score: number;
}

export interface ChordFinderResult {
  distinctCount: number;
  inputLabels: readonly string[];
  duplicateWarning: boolean;
  primary: ChordMatch | null;
  matches: readonly ChordMatch[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type ChordFinderFieldErrors = {
  notes?: string;
  root?: string;
  form?: string;
};

export function createEmptyInput(): ChordFinderInput {
  return {
    note1: 'C',
    note2: 'E',
    note3: 'G',
    note4: 'none',
    note5: 'none',
    knowRoot: false,
    root: 'C',
  };
}

export function createBlankInput(): ChordFinderInput {
  return {
    note1: 'none',
    note2: 'none',
    note3: 'none',
    note4: 'none',
    note5: 'none',
    knowRoot: false,
    root: 'C',
  };
}
