/**
 * Chord Inversion Calculator — root/type → ordered voicing by inversion.
 */

import type { ChordTypeId, RootNoteId } from '../chord/types';
import { ROOT_NOTES } from '../chord/types';
import { CHORD_TYPES } from '../chord/chord-types';

export type { ChordTypeId, RootNoteId };
export { ROOT_NOTES };

/** Chord types exposed in this calculator (subset of shared registry). */
export const INVERSION_CHORD_TYPES = CHORD_TYPES.filter((c) =>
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
      'aug7',
      'maj6',
      'min6',
      'maj9',
      'min9',
      'dom9',
      'maj11',
      'min11',
      'dom11',
      'maj13',
      'min13',
      'dom13',
      'add9',
      'minAdd9',
      'power',
    ] as ChordTypeId[]
  ).includes(c.id)
);

export const MODEL_NOTE =
  'Inversions rotate which chord tone is in the bass by raising lower tones an octave. The pitch-class set and chord quality stay the same; slash notation Chord/Bass names the bass.';

export const DISCLAIMER =
  'Educational voicing aid. Real scores may use different octaves, doublings, or non-chord bass notes that are not standard inversions.';

export const GUIDANCE_NOTE =
  'Pick a root and chord type, then choose an inversion. The bass note and slash spelling update automatically.';

export interface ChordInversionInput {
  root: RootNoteId;
  chordType: ChordTypeId;
  /** 0 = root position, 1 = first, … */
  inversionIndex: number;
}

export interface VoicedTone {
  note: string;
  pitchClass: number;
  /** MIDI-like absolute pitch for ordering (C4 = 60). */
  midi: number;
  degree: string;
}

export interface ChordInversionResult {
  chordName: string;
  rootLabel: string;
  typeLabel: string;
  formula: string;
  originalNotes: readonly string[];
  originalJoined: string;
  inversionIndex: number;
  inversionLabel: string;
  inversionOptions: readonly { index: number; label: string }[];
  invertedNotes: readonly string[];
  invertedJoined: string;
  bassNote: string;
  slashNotation: string;
  figuredBass: string;
  tones: readonly VoicedTone[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type ChordInversionFieldErrors = {
  form?: string;
};

export function createEmptyInput(): ChordInversionInput {
  return {
    root: 'C',
    chordType: 'maj',
    inversionIndex: 0,
  };
}

export function createBlankInput(): ChordInversionInput {
  return createEmptyInput();
}

export function inversionLabelFor(index: number, toneCount: number): string {
  if (index <= 0) return 'Root position';
  if (index === 1) return 'First inversion';
  if (index === 2) return 'Second inversion';
  if (index === 3) return 'Third inversion';
  if (index === 4) return 'Fourth inversion';
  if (index >= toneCount) return `Inversion ${index}`;
  const ordinals = [
    'Zeroth',
    'First',
    'Second',
    'Third',
    'Fourth',
    'Fifth',
    'Sixth',
    'Seventh',
  ];
  return `${ordinals[index] ?? `${index}th`} inversion`;
}
