/**
 * Pure chord-inversion engine (no React / HTTP / Mongo).
 * Reuses Chord Calculator spelling + formula registry.
 */

import {
  buildChordTones,
  chordDisplayName,
  parseRoot,
} from '../chord/calculation';
import { getChordType } from '../chord/chord-types';
import type { ChordTypeId, RootNoteId } from '../chord/types';
import {
  DISCLAIMER,
  MODEL_NOTE,
  inversionLabelFor,
  type ChordInversionInput,
  type ChordInversionResult,
  type VoicedTone,
} from './types';

const MIDI_C4 = 60;

export function slashChordSymbol(
  root: RootNoteId,
  chordType: ChordTypeId
): string {
  const rootAscii = root; // keep #/b ASCII for slash charts
  switch (chordType) {
    case 'maj':
      return rootAscii;
    case 'min':
      return `${rootAscii}m`;
    case 'dim':
      return `${rootAscii}dim`;
    case 'aug':
      return `${rootAscii}aug`;
    case 'sus2':
      return `${rootAscii}sus2`;
    case 'sus4':
      return `${rootAscii}sus4`;
    case 'maj7':
      return `${rootAscii}maj7`;
    case 'min7':
      return `${rootAscii}m7`;
    case 'dom7':
      return `${rootAscii}7`;
    case 'dim7':
      return `${rootAscii}dim7`;
    case 'halfDim7':
      return `${rootAscii}m7b5`;
    case 'minMaj7':
      return `${rootAscii}m(maj7)`;
    case 'aug7':
      return `${rootAscii}aug7`;
    case 'maj6':
      return `${rootAscii}6`;
    case 'min6':
      return `${rootAscii}m6`;
    case 'maj9':
      return `${rootAscii}maj9`;
    case 'min9':
      return `${rootAscii}m9`;
    case 'dom9':
      return `${rootAscii}9`;
    case 'maj11':
      return `${rootAscii}maj11`;
    case 'min11':
      return `${rootAscii}m11`;
    case 'dom11':
      return `${rootAscii}11`;
    case 'maj13':
      return `${rootAscii}maj13`;
    case 'min13':
      return `${rootAscii}m13`;
    case 'dom13':
      return `${rootAscii}13`;
    case 'add9':
      return `${rootAscii}add9`;
    case 'minAdd9':
      return `${rootAscii}m(add9)`;
    case 'power':
      return `${rootAscii}5`;
    default:
      return rootAscii;
  }
}

/**
 * Figured-bass shorthand for common triad / seventh inversions.
 * Extended chords beyond 4 tones return a descriptive label.
 */
export function figuredBassFor(
  inversionIndex: number,
  toneCount: number
): string {
  if (toneCount <= 1) return '—';
  if (toneCount === 2) {
    return inversionIndex === 0 ? '5' : '4';
  }
  if (toneCount === 3) {
    if (inversionIndex === 0) return '5/3';
    if (inversionIndex === 1) return '6/3';
    if (inversionIndex === 2) return '6/4';
  }
  if (toneCount === 4) {
    if (inversionIndex === 0) return '7';
    if (inversionIndex === 1) return '6/5';
    if (inversionIndex === 2) return '4/3';
    if (inversionIndex === 3) return '4/2';
  }
  return inversionLabelFor(inversionIndex, toneCount);
}

export function buildRootPositionVoicing(
  root: RootNoteId,
  chordType: ChordTypeId
): VoicedTone[] {
  const tones = buildChordTones(root, chordType);
  return tones.map((t) => ({
    note: t.note,
    pitchClass: t.pitchClass,
    midi: MIDI_C4 + t.semitones,
    degree: t.degree,
  }));
}

/**
 * Raise the current lowest tone by one octave, `inversionIndex` times,
 * then sort ascending by MIDI pitch.
 */
export function applyInversion(
  rootVoicing: readonly VoicedTone[],
  inversionIndex: number
): VoicedTone[] {
  const n = rootVoicing.length;
  if (n === 0) return [];
  const maxInv = n - 1;
  const idx = Math.max(0, Math.min(inversionIndex, maxInv));
  const voiced = rootVoicing.map((t) => ({ ...t }));
  for (let step = 0; step < idx; step++) {
    voiced.sort((a, b) => a.midi - b.midi);
    const lowest = voiced[0]!;
    lowest.midi += 12;
  }
  voiced.sort((a, b) => a.midi - b.midi);
  return voiced;
}

export function availableInversions(toneCount: number): {
  index: number;
  label: string;
}[] {
  const out: { index: number; label: string }[] = [];
  for (let i = 0; i < Math.max(1, toneCount); i++) {
    out.push({ index: i, label: inversionLabelFor(i, toneCount) });
  }
  return out;
}

export function calculateInversion(
  input: ChordInversionInput
): ChordInversionResult {
  const def = getChordType(input.chordType);
  const rootInfo = parseRoot(input.root);
  const rootVoicing = buildRootPositionVoicing(input.root, input.chordType);
  const options = availableInversions(rootVoicing.length);
  const safeIndex = Math.min(
    Math.max(0, input.inversionIndex),
    Math.max(0, rootVoicing.length - 1)
  );
  const inverted = applyInversion(rootVoicing, safeIndex);
  const originalNotes = rootVoicing.map((t) => t.note);
  const invertedNotes = inverted.map((t) => t.note);
  const bassNote = inverted[0]?.note ?? '—';
  const symbol = slashChordSymbol(input.root, input.chordType);
  const slashNotation =
    safeIndex === 0 ? symbol : `${symbol}/${bassNote}`;
  const chordName = chordDisplayName(input.root, input.chordType);
  const formula = def.tones.map((t) => t.degree).join(', ');
  const inversionLabel = inversionLabelFor(safeIndex, rootVoicing.length);

  const summaryText = [
    `Chord: ${chordName}`,
    `Notes: ${originalNotes.join(', ')}`,
    `Inversion: ${inversionLabel}`,
    `Voicing: ${invertedNotes.join(', ')}`,
    `Bass: ${bassNote}`,
    `Slash: ${slashNotation}`,
    `Figured bass: ${figuredBassFor(safeIndex, rootVoicing.length)}`,
  ].join('\n');

  return {
    chordName,
    rootLabel: rootInfo.label,
    typeLabel: def.label,
    formula,
    originalNotes,
    originalJoined: originalNotes.join(' – '),
    inversionIndex: safeIndex,
    inversionLabel,
    inversionOptions: options,
    invertedNotes,
    invertedJoined: invertedNotes.join(' – '),
    bassNote,
    slashNotation,
    figuredBass: figuredBassFor(safeIndex, rootVoicing.length),
    tones: inverted,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ChordInversionResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}
