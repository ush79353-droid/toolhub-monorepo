/**
 * Chord Progression Generator — Roman numerals × key → chord names.
 */

import type { RootNoteId } from '../chord/types';
import { ROOT_NOTES } from '../chord/types';

export type { RootNoteId };
export { ROOT_NOTES };

export type ScaleMode = 'major' | 'natural-minor' | 'harmonic-minor';

export type InputMode = 'preset' | 'custom';

export type ChordQuality =
  | 'major'
  | 'minor'
  | 'diminished'
  | 'augmented'
  | 'dominant7'
  | 'major7'
  | 'minor7'
  | 'half-diminished7'
  | 'diminished7';

export const MODEL_NOTE =
  'Chords are built from the selected scale’s diatonic degrees. Roman numerals use capitalization for major/augmented and lowercase for minor/diminished; ° marks diminished. Progressions transpose by rewriting scale-degree roots in the chosen key.';

export const DISCLAIMER =
  'Educational diatonic generator. Borrowed chords, secondary dominants, and modal interchange are outside the default major/natural-minor/harmonic-minor models.';

export const GUIDANCE_NOTE =
  'Choose a preset progression or enter Roman numerals yourself, then pick a key. Results update as you change inputs.';

export interface ProgressionDef {
  id: string;
  name: string;
  description: string;
  numerals: string;
  scaleMode: ScaleMode;
  style: string;
}

export interface ChordProgressionInput {
  inputMode: InputMode;
  presetId: string;
  customNumerals: string;
  key: RootNoteId;
  /** Explicit scale; presets may override when switching presets. */
  scaleMode: ScaleMode;
}

export interface ProgressionChord {
  numeral: string;
  degree: number;
  quality: ChordQuality;
  qualityLabel: string;
  chordName: string;
  rootNote: string;
}

export interface ChordProgressionResult {
  progressionName: string;
  keyLabel: string;
  scaleModeLabel: string;
  numeralsJoined: string;
  chordsJoined: string;
  chords: readonly ProgressionChord[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type ChordProgressionFieldErrors = {
  custom?: string;
  form?: string;
};

export function createEmptyInput(): ChordProgressionInput {
  return {
    inputMode: 'preset',
    presetId: 'pop',
    customNumerals: 'I - V - vi - IV',
    key: 'C',
    scaleMode: 'major',
  };
}

export function createBlankInput(): ChordProgressionInput {
  return {
    inputMode: 'preset',
    presetId: 'pop',
    customNumerals: '',
    key: 'C',
    scaleMode: 'major',
  };
}
