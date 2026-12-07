/**
 * Chord Transposer — root + quality → transpose by interval or destination key.
 */

import type { ChordTypeId, RootNoteId } from '../chord/types';
import { ROOT_NOTES } from '../chord/types';
import { CHORD_TYPES } from '../chord/chord-types';

export type { ChordTypeId, RootNoteId };
export { ROOT_NOTES };

/** Chord forms exposed in the transposer UI (subset of shared registry). */
export const TRANSPOSER_CHORD_TYPES = CHORD_TYPES.filter((c) =>
  (
    [
      'maj',
      'min',
      'dim',
      'aug',
      'sus2',
      'sus4',
      'maj7',
      'min7',
      'dom7',
      'dim7',
      'halfDim7',
      'minMaj7',
      'maj6',
      'min6',
      'add9',
      'maj9',
      'min9',
      'dom9',
      'dom11',
      'dom13',
    ] as ChordTypeId[]
  ).includes(c.id)
);

export type TransposeMethod = 'interval' | 'key';
export type TransposeDirection = 'up' | 'down';

export interface IntervalOption {
  semitones: number;
  id: string;
  label: string;
}

/** Named transposition intervals (semitones). */
export const INTERVAL_OPTIONS: readonly IntervalOption[] = [
  { semitones: 0, id: 'p1', label: 'Perfect unison (0)' },
  { semitones: 1, id: 'm2', label: 'Minor second (1)' },
  { semitones: 2, id: 'M2', label: 'Major second (2)' },
  { semitones: 3, id: 'm3', label: 'Minor third (3)' },
  { semitones: 4, id: 'M3', label: 'Major third (4)' },
  { semitones: 5, id: 'P4', label: 'Perfect fourth (5)' },
  { semitones: 6, id: 'TT', label: 'Tritone (6)' },
  { semitones: 7, id: 'P5', label: 'Perfect fifth (7)' },
  { semitones: 8, id: 'm6', label: 'Minor sixth (8)' },
  { semitones: 9, id: 'M6', label: 'Major sixth (9)' },
  { semitones: 10, id: 'm7', label: 'Minor seventh (10)' },
  { semitones: 11, id: 'M7', label: 'Major seventh (11)' },
  { semitones: 12, id: 'P8', label: 'Octave (12)' },
];

export const MODEL_NOTE =
  'Every chord tone moves by the same semitone interval. Chord quality is preserved; only the root (and spelled notes) change. Enharmonic spellings follow the destination root preference.';

export const DISCLAIMER =
  'Educational transposition aid. Real scores may choose alternate enharmonics or key signatures for voice-leading reasons.';

export const GUIDANCE_NOTE =
  'Pick a root and chord form, then transpose by a named interval or a destination key. Choose up or down; results update live.';

export interface ChordTransposerInput {
  root: RootNoteId;
  chordType: ChordTypeId;
  method: TransposeMethod;
  /** Used when method === 'interval'. */
  intervalSemitones: number;
  /** Used when method === 'key' — destination pitch for interval distance. */
  destinationRoot: RootNoteId;
  direction: TransposeDirection;
}

export interface ChordTransposerResult {
  originalChordName: string;
  originalSymbol: string;
  originalNotes: readonly string[];
  originalJoined: string;
  originalRootLabel: string;
  typeLabel: string;
  formula: string;
  method: TransposeMethod;
  direction: TransposeDirection;
  appliedSemitones: number;
  intervalLabel: string;
  transpositionSummary: string;
  transposedChordName: string;
  transposedSymbol: string;
  transposedRoot: RootNoteId;
  transposedRootLabel: string;
  transposedNotes: readonly string[];
  transposedJoined: string;
  originalPitchClasses: readonly number[];
  transposedPitchClasses: readonly number[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type ChordTransposerFieldErrors = {
  form?: string;
};

export function createEmptyInput(): ChordTransposerInput {
  return {
    root: 'C',
    chordType: 'maj',
    method: 'interval',
    intervalSemitones: 0,
    destinationRoot: 'G',
    direction: 'up',
  };
}

export function createBlankInput(): ChordTransposerInput {
  return createEmptyInput();
}
