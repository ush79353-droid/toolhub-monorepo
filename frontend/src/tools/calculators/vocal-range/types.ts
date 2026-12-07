/**
 * Vocal Range Calculator — lowest/highest notes → semitones + voice match.
 */

import { type VoiceTypeDef, type VoiceTypeId } from './voice-types';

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

export const NOTES: readonly {
  id: NoteId;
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

/** Dropdown note names (sharps preferred for chrome). */
export const CHROMATIC_NOTE_IDS: readonly NoteId[] = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
];

export const OCTAVES = [2, 3, 4, 5, 6] as const;

export const MODEL_NOTE =
  'Semitone span = MIDI(high) − MIDI(low). Voice type is the best overlap against configurable reference ranges — approximate, not a professional fach diagnosis.';

export const DISCLAIMER =
  'Educational singing aid. Comfortable range ≠ full extreme range. Classification is approximate and overlaps are normal; training and tessitura matter more than a single calculator match.';

export const GUIDANCE_NOTE =
  'Pick your lowest and highest comfortable notes. The piano and chart highlight your span; optional adjusts only change comparison ranges, not your notes.';

export interface VoiceRangeOverride {
  lowMidi: number;
  highMidi: number;
}

export interface VocalRangeInput {
  lowNote: NoteId;
  lowOctave: number;
  highNote: NoteId;
  highOctave: number;
  adjustVoiceGroups: boolean;
  /** When adjustVoiceGroups is true, per-type MIDI overrides. */
  overrides: Partial<Record<VoiceTypeId, VoiceRangeOverride>>;
}

export interface VoiceMatch {
  id: VoiceTypeId;
  name: string;
  group: string;
  color: string;
  lowLabel: string;
  highLabel: string;
  overlapSemitones: number;
  coverage: number;
  score: number;
}

export interface VocalRangeResult {
  lowLabel: string;
  highLabel: string;
  lowMidi: number;
  highMidi: number;
  semitones: number;
  intervalLabel: string;
  rangeDisplay: string;
  bestMatch: VoiceMatch | null;
  matches: readonly VoiceMatch[];
  explanation: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
  voiceTypesUsed: readonly VoiceTypeDef[];
}

export type VocalRangeFieldErrors = {
  low?: string;
  high?: string;
  form?: string;
};

export function createEmptyInput(): VocalRangeInput {
  return {
    lowNote: 'C',
    lowOctave: 3,
    highNote: 'C',
    highOctave: 5,
    adjustVoiceGroups: false,
    overrides: {},
  };
}

export function createDefaultInput(): VocalRangeInput {
  return createEmptyInput();
}

export function createBlankInput(): VocalRangeInput {
  return createEmptyInput();
}
