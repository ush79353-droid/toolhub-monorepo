/**
 * Pure chord-progression engine (no React / HTTP / Mongo).
 */

import {
  buildChordTones,
  chordDisplayName,
  mod12,
  parseRoot,
} from '../chord/calculation';
import type { ChordTypeId, RootNoteId } from '../chord/types';
import { getProgression } from './progressions';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type ChordProgressionInput,
  type ChordProgressionResult,
  type ChordQuality,
  type ProgressionChord,
  type ScaleMode,
} from './types';

const MAJOR_SEMITONES = [0, 2, 4, 5, 7, 9, 11] as const;
const NATURAL_MINOR_SEMITONES = [0, 2, 3, 5, 7, 8, 10] as const;
const HARMONIC_MINOR_SEMITONES = [0, 2, 3, 5, 7, 8, 11] as const;

/** Default triad qualities by degree index 0–6. */
const MAJOR_QUALITIES: readonly ChordQuality[] = [
  'major',
  'minor',
  'minor',
  'major',
  'major',
  'minor',
  'diminished',
];

const NATURAL_MINOR_QUALITIES: readonly ChordQuality[] = [
  'minor',
  'diminished',
  'major',
  'minor',
  'minor',
  'major',
  'major',
];

const HARMONIC_MINOR_QUALITIES: readonly ChordQuality[] = [
  'minor',
  'diminished',
  'augmented',
  'minor',
  'major',
  'major',
  'diminished',
];

const SHARP_NAMES = [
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
] as const;

const FLAT_NAMES = [
  'C',
  'Db',
  'D',
  'Eb',
  'E',
  'F',
  'Gb',
  'G',
  'Ab',
  'A',
  'Bb',
  'B',
] as const;

export function scaleSemitones(mode: ScaleMode): readonly number[] {
  if (mode === 'natural-minor') return NATURAL_MINOR_SEMITONES;
  if (mode === 'harmonic-minor') return HARMONIC_MINOR_SEMITONES;
  return MAJOR_SEMITONES;
}

export function scaleQualities(mode: ScaleMode): readonly ChordQuality[] {
  if (mode === 'natural-minor') return NATURAL_MINOR_QUALITIES;
  if (mode === 'harmonic-minor') return HARMONIC_MINOR_QUALITIES;
  return MAJOR_QUALITIES;
}

export function scaleModeLabel(mode: ScaleMode): string {
  if (mode === 'natural-minor') return 'Natural minor';
  if (mode === 'harmonic-minor') return 'Harmonic minor';
  return 'Major';
}

function qualityToChordType(q: ChordQuality): ChordTypeId {
  switch (q) {
    case 'major':
      return 'maj';
    case 'minor':
      return 'min';
    case 'diminished':
      return 'dim';
    case 'augmented':
      return 'aug';
    case 'dominant7':
      return 'dom7';
    case 'major7':
      return 'maj7';
    case 'minor7':
      return 'min7';
    case 'half-diminished7':
      return 'halfDim7';
    case 'diminished7':
      return 'dim7';
  }
}

function qualityLabel(q: ChordQuality): string {
  switch (q) {
    case 'major':
      return 'Major';
    case 'minor':
      return 'Minor';
    case 'diminished':
      return 'Diminished';
    case 'augmented':
      return 'Augmented';
    case 'dominant7':
      return 'Dominant 7';
    case 'major7':
      return 'Major 7';
    case 'minor7':
      return 'Minor 7';
    case 'half-diminished7':
      return 'Half-diminished 7';
    case 'diminished7':
      return 'Diminished 7';
  }
}

export function degreeRootId(
  key: RootNoteId,
  mode: ScaleMode,
  degreeIndex: number
): RootNoteId {
  const root = parseRoot(key);
  const semis = scaleSemitones(mode);
  const pc = mod12(root.pitchClass + semis[degreeIndex]!);
  const names = root.preferFlats ? FLAT_NAMES : SHARP_NAMES;
  return names[pc]! as RootNoteId;
}

/**
 * Parse a single Roman token into degree (1–7) + quality hints.
 * Supports ° / o / dim, +, aug, and optional 7 / maj7 / m7b5.
 */
export function parseRomanToken(raw: string): {
  degree: number;
  /** Case-implied triad quality before diatonic merge. */
  caseMajor: boolean;
  explicitQuality: ChordQuality | null;
  display: string;
  error?: string;
} {
  const token = raw.trim().replace(/\s+/g, '');
  if (!token) {
    return {
      degree: 0,
      caseMajor: true,
      explicitQuality: null,
      display: '',
      error: 'Empty numeral.',
    };
  }

  const m = token.match(
    /^(b|#)?(VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii|i)(°|o|\^|dim|\+|aug)?(maj7|m7b5|ø7|7|M7)?$/i
  );
  if (!m) {
    return {
      degree: 0,
      caseMajor: true,
      explicitQuality: null,
      display: token,
      error: `Unrecognized Roman numeral “${token}”.`,
    };
  }

  const accidental = m[1] ?? '';
  if (accidental) {
    return {
      degree: 0,
      caseMajor: true,
      explicitQuality: null,
      display: token,
      error: `Accidental prefixes like “${accidental}” are not supported in this generator.`,
    };
  }

  const roman = m[2]!;
  const alterRaw = m[3] ?? '';
  const alter = alterRaw.toLowerCase();
  const seventh = (m[4] ?? '').toLowerCase();

  const map: Record<string, number> = {
    i: 1,
    ii: 2,
    iii: 3,
    iv: 4,
    v: 5,
    vi: 6,
    vii: 7,
  };
  const degree = map[roman.toLowerCase()];
  if (!degree) {
    return {
      degree: 0,
      caseMajor: true,
      explicitQuality: null,
      display: token,
      error: `Invalid degree “${roman}”.`,
    };
  }

  const caseMajor = roman === roman.toUpperCase();
  let explicitQuality: ChordQuality | null = null;

  if (alter === '°' || alter === 'o' || alter === 'dim') {
    explicitQuality = 'diminished';
  } else if (alter === '+' || alter === 'aug' || alter === '^') {
    explicitQuality = 'augmented';
  }

  if (seventh === '7') {
    const base =
      explicitQuality ?? (caseMajor ? 'major' : 'minor');
    if (base === 'major') explicitQuality = 'dominant7';
    else if (base === 'minor') explicitQuality = 'minor7';
    else if (base === 'diminished') explicitQuality = 'diminished7';
  } else if (seventh === 'maj7' || seventh === 'm7') {
    explicitQuality = seventh === 'maj7' ? 'major7' : 'minor7';
  } else if (seventh === 'm7b5' || seventh === 'ø7') {
    explicitQuality = 'half-diminished7';
  }

  return { degree, caseMajor, explicitQuality, display: token };
}

export function splitProgressionTokens(input: string): string[] {
  return input
    .split(/[-–—|,/]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function parseProgressionNumerals(input: string): {
  tokens: ReturnType<typeof parseRomanToken>[];
  error?: string;
} {
  const parts = splitProgressionTokens(input);
  if (parts.length === 0) {
    return { tokens: [], error: 'Enter at least one Roman numeral.' };
  }
  const tokens = parts.map(parseRomanToken);
  const bad = tokens.find((t) => t.error);
  if (bad?.error) return { tokens, error: bad.error };
  return { tokens };
}

export function buildProgressionChord(
  key: RootNoteId,
  mode: ScaleMode,
  degree: number,
  quality: ChordQuality,
  numeralDisplay: string
): ProgressionChord {
  const degreeIndex = degree - 1;
  const rootId = degreeRootId(key, mode, degreeIndex);
  const typeId = qualityToChordType(quality);
  const tones = buildChordTones(rootId, typeId);
  const name = chordDisplayName(rootId, typeId);
  // Prefer compact pop labels for triads: Am instead of "A Minor"
  let chordName = name;
  if (quality === 'minor' && typeId === 'min') {
    chordName = `${tones[0]?.note ?? rootId}m`;
  } else if (quality === 'major' && typeId === 'maj') {
    chordName = tones[0]?.note ?? rootId;
  } else if (quality === 'diminished' && typeId === 'dim') {
    chordName = `${tones[0]?.note ?? rootId}dim`;
  } else if (quality === 'augmented' && typeId === 'aug') {
    chordName = `${tones[0]?.note ?? rootId}aug`;
  }

  return {
    numeral: numeralDisplay,
    degree,
    quality,
    qualityLabel: qualityLabel(quality),
    chordName,
    rootNote: tones[0]?.note ?? rootId,
  };
}

/**
 * Merge Roman case/symbols with diatonic defaults.
 * Explicit ° / + / 7 win. Otherwise dim/aug degrees stay diatonic;
 * major/minor degrees follow capitalization (so V in minor → major).
 */
export function resolveQuality(
  mode: ScaleMode,
  degree: number,
  caseMajor: boolean,
  explicitQuality: ChordQuality | null
): ChordQuality {
  if (explicitQuality != null) return explicitQuality;
  const diatonic = scaleQualities(mode)[degree - 1]!;
  if (diatonic === 'diminished' || diatonic === 'augmented') return diatonic;
  return caseMajor ? 'major' : 'minor';
}

export function generateProgression(
  key: RootNoteId,
  mode: ScaleMode,
  numeralsText: string
): { chords: ProgressionChord[]; error?: string; numeralsJoined: string } {
  const parsed = parseProgressionNumerals(numeralsText);
  if (parsed.error) {
    return { chords: [], error: parsed.error, numeralsJoined: '' };
  }

  const chords: ProgressionChord[] = [];
  for (const tok of parsed.tokens) {
    const finalQuality = resolveQuality(
      mode,
      tok.degree,
      tok.caseMajor,
      tok.explicitQuality
    );
    chords.push(
      buildProgressionChord(key, mode, tok.degree, finalQuality, tok.display)
    );
  }

  return {
    chords,
    numeralsJoined: chords.map((c) => c.numeral).join(' – '),
  };
}

export function calculateProgression(
  input: ChordProgressionInput
): ChordProgressionResult {
  let numeralsText = input.customNumerals;
  let progressionName = 'Custom progression';
  let mode = input.scaleMode;

  if (input.inputMode === 'preset') {
    const preset = getProgression(input.presetId);
    if (!preset) {
      return emptyResult(input, 'Unknown progression preset.');
    }
    numeralsText = preset.numerals;
    progressionName = preset.name;
    mode = preset.scaleMode;
  }

  const gen = generateProgression(input.key, mode, numeralsText);
  if (gen.error) {
    return emptyResult(input, gen.error);
  }

  const rootInfo = parseRoot(input.key);
  const keyLabel = `${rootInfo.label} ${scaleModeLabel(mode)}`;
  const chordsJoined = gen.chords.map((c) => c.chordName).join(' – ');

  const summaryText = [
    `Progression: ${progressionName}`,
    `Key: ${keyLabel}`,
    `Roman: ${gen.numeralsJoined}`,
    `Chords: ${chordsJoined}`,
  ].join('\n');

  return {
    progressionName,
    keyLabel,
    scaleModeLabel: scaleModeLabel(mode),
    numeralsJoined: gen.numeralsJoined,
    chordsJoined,
    chords: gen.chords,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

function emptyResult(
  input: ChordProgressionInput,
  message: string
): ChordProgressionResult {
  const rootInfo = parseRoot(input.key);
  return {
    progressionName: message,
    keyLabel: `${rootInfo.label} ${scaleModeLabel(input.scaleMode)}`,
    scaleModeLabel: scaleModeLabel(input.scaleMode),
    numeralsJoined: '',
    chordsJoined: '',
    chords: [],
    summaryText: message,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ChordProgressionResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}
