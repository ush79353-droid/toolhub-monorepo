import type { ScaleFamily, ScaleId, ScaleVariation } from './types';

export interface ScaleDef {
  id: ScaleId;
  name: string;
  family: ScaleFamily;
  /** Consecutive step sizes in semitones (sum usually 12). */
  steps: readonly number[];
  /**
   * Degree numbers for spelling (1–7 style). Length = notes before octave.
   * Chromatic / symmetric scales may use 0 to force pitch-class spelling.
   */
  degrees: readonly number[];
  /** WH notation for UI; empty when not step-based friendly. */
  intervalWords: string;
  variations: readonly ScaleVariation[];
  /** Optional descending steps (melodic minor). */
  descendingSteps?: readonly number[];
  descendingDegrees?: readonly number[];
  descendingIntervalWords?: string;
}

export const SCALE_DEFS: readonly ScaleDef[] = [
  {
    id: 'major',
    name: 'Major',
    family: 'Major / minor',
    steps: [2, 2, 1, 2, 2, 2, 1],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'W – W – H – W – W – W – H',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'natural-minor',
    name: 'Natural minor',
    family: 'Major / minor',
    steps: [2, 1, 2, 2, 1, 2, 2],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'W – H – W – W – H – W – W',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'harmonic-minor',
    name: 'Harmonic minor',
    family: 'Major / minor',
    steps: [2, 1, 2, 2, 1, 3, 1],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'W – H – W – W – H – W+H – H',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'melodic-minor',
    name: 'Melodic minor',
    family: 'Major / minor',
    steps: [2, 1, 2, 2, 2, 2, 1],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'W – H – W – W – W – W – H',
    variations: ['ascending', 'descending'],
    descendingSteps: [2, 1, 2, 2, 1, 2, 2],
    descendingDegrees: [1, 2, 3, 4, 5, 6, 7],
    descendingIntervalWords: 'W – H – W – W – H – W – W (natural minor)',
  },
  {
    id: 'harmonic-major',
    name: 'Harmonic major',
    family: 'Major / minor',
    steps: [2, 2, 1, 2, 1, 3, 1],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'W – W – H – W – H – W+H – H',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'ionian',
    name: 'Ionian',
    family: 'Mode',
    steps: [2, 2, 1, 2, 2, 2, 1],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'W – W – H – W – W – W – H',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'dorian',
    name: 'Dorian',
    family: 'Mode',
    steps: [2, 1, 2, 2, 2, 1, 2],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'W – H – W – W – W – H – W',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'phrygian',
    name: 'Phrygian',
    family: 'Mode',
    steps: [1, 2, 2, 2, 1, 2, 2],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'H – W – W – W – H – W – W',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'lydian',
    name: 'Lydian',
    family: 'Mode',
    steps: [2, 2, 2, 1, 2, 2, 1],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'W – W – W – H – W – W – H',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'mixolydian',
    name: 'Mixolydian',
    family: 'Mode',
    steps: [2, 2, 1, 2, 2, 1, 2],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'W – W – H – W – W – H – W',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'aeolian',
    name: 'Aeolian',
    family: 'Mode',
    steps: [2, 1, 2, 2, 1, 2, 2],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'W – H – W – W – H – W – W',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'locrian',
    name: 'Locrian',
    family: 'Mode',
    steps: [1, 2, 2, 1, 2, 2, 2],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'H – W – W – H – W – W – W',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'major-pentatonic',
    name: 'Major pentatonic',
    family: 'Pentatonic / blues',
    steps: [2, 2, 3, 2, 3],
    degrees: [1, 2, 3, 5, 6],
    intervalWords: 'W – W – W+H – W – W+H',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'minor-pentatonic',
    name: 'Minor pentatonic',
    family: 'Pentatonic / blues',
    steps: [3, 2, 2, 3, 2],
    degrees: [1, 3, 4, 5, 7],
    intervalWords: 'W+H – W – W – W+H – W',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'egyptian-pentatonic',
    name: 'Egyptian pentatonic',
    family: 'Pentatonic / blues',
    steps: [2, 3, 2, 3, 2],
    degrees: [1, 2, 4, 5, 7],
    intervalWords: 'W – W+H – W – W+H – W',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'hirajoshi',
    name: 'Hirajoshi pentatonic',
    family: 'Pentatonic / blues',
    steps: [2, 1, 4, 1, 4],
    degrees: [1, 2, 3, 5, 6],
    intervalWords: 'W – H – 2W – H – 2W',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'major-blues',
    name: 'Major blues',
    family: 'Pentatonic / blues',
    steps: [2, 1, 1, 3, 2, 3],
    degrees: [1, 2, 2, 3, 5, 6],
    intervalWords: 'W – H – H – W+H – W – W+H',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'minor-blues',
    name: 'Minor blues',
    family: 'Pentatonic / blues',
    steps: [3, 2, 1, 1, 3, 2],
    degrees: [1, 3, 4, 4, 5, 7],
    intervalWords: 'W+H – W – H – H – W+H – W',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'chromatic',
    name: 'Chromatic',
    family: 'Symmetric / other',
    steps: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    degrees: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    intervalWords: 'H × 12',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'whole-tone',
    name: 'Whole tone',
    family: 'Symmetric / other',
    steps: [2, 2, 2, 2, 2, 2],
    degrees: [0, 0, 0, 0, 0, 0],
    intervalWords: 'W × 6',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'diminished-wh',
    name: 'Whole-half diminished',
    family: 'Symmetric / other',
    steps: [2, 1, 2, 1, 2, 1, 2, 1],
    degrees: [1, 2, 3, 4, 5, 6, 7, 7],
    intervalWords: 'W – H – W – H – W – H – W – H',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'diminished-hw',
    name: 'Half-whole diminished',
    family: 'Symmetric / other',
    steps: [1, 2, 1, 2, 1, 2, 1, 2],
    degrees: [1, 2, 3, 4, 5, 6, 7, 7],
    intervalWords: 'H – W – H – W – H – W – H – W',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'double-harmonic',
    name: 'Double harmonic major',
    family: 'Symmetric / other',
    steps: [1, 3, 1, 2, 1, 3, 1],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'H – W+H – H – W – H – W+H – H',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'neapolitan-major',
    name: 'Neapolitan major',
    family: 'Symmetric / other',
    steps: [1, 2, 2, 2, 2, 2, 1],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'H – W – W – W – W – W – H',
    variations: ['ascending', 'descending'],
  },
  {
    id: 'neapolitan-minor',
    name: 'Neapolitan minor',
    family: 'Symmetric / other',
    steps: [1, 2, 2, 2, 1, 3, 1],
    degrees: [1, 2, 3, 4, 5, 6, 7],
    intervalWords: 'H – W – W – W – H – W+H – H',
    variations: ['ascending', 'descending'],
  },
];

/** Alias used in UI lists: "Diminished" → whole-half. */
export function getScaleDef(id: ScaleId): ScaleDef {
  const def = SCALE_DEFS.find((s) => s.id === id);
  if (!def) throw new Error(`Unknown scale: ${id}`);
  return def;
}

export function variationsForScale(id: ScaleId): readonly ScaleVariation[] {
  return getScaleDef(id).variations;
}
