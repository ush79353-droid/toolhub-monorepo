/**
 * Pure vocal-range engine (no React / HTTP / Mongo).
 * MIDI: n = 12 × (octave + 1) + pitchClass; C4 = 60.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  NOTES,
  type NoteId,
  type VocalRangeInput,
  type VocalRangeResult,
  type VoiceMatch,
  type VoiceRangeOverride,
} from './types';
import {
  DEFAULT_VOICE_TYPES,
  type VoiceTypeDef,
  type VoiceTypeId,
} from './voice-types';

export function pitchClassOf(note: NoteId): number {
  const row = NOTES.find((n) => n.id === note);
  if (!row) throw new Error(`Unknown note ${note}`);
  return row.pitchClass;
}

export function noteLabelOf(note: NoteId): string {
  return NOTES.find((n) => n.id === note)?.label ?? note;
}

export function midiFromNote(note: NoteId, octave: number): number {
  return 12 * (octave + 1) + pitchClassOf(note);
}

export function labelFromMidi(midi: number, preferFlats = false): string {
  const pc = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  const sharpIds: NoteId[] = [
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
  const flatIds: NoteId[] = [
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
  ];
  const id = (preferFlats ? flatIds : sharpIds)[pc]!;
  return `${noteLabelOf(id)}${octave}`;
}

export function formatInterval(semitones: number): string {
  if (semitones === 0) return 'unison (0 semitones)';
  const octaves = Math.floor(semitones / 12);
  const rem = semitones % 12;
  if (octaves === 0) return `${semitones} semitone${semitones === 1 ? '' : 's'}`;
  if (rem === 0) {
    return `${octaves} octave${octaves === 1 ? '' : 's'} (${semitones} semitones)`;
  }
  return `${octaves} octave${octaves === 1 ? '' : 's'} + ${rem} semitone${rem === 1 ? '' : 's'} (${semitones} semitones)`;
}

export function overlapSemitones(
  aLow: number,
  aHigh: number,
  bLow: number,
  bHigh: number,
): number {
  return Math.max(0, Math.min(aHigh, bHigh) - Math.max(aLow, bLow));
}

export function resolveVoiceTypes(
  adjust: boolean,
  overrides: Partial<Record<VoiceTypeId, VoiceRangeOverride>>,
): VoiceTypeDef[] {
  return DEFAULT_VOICE_TYPES.map((v) => {
    if (!adjust) return { ...v };
    const o = overrides[v.id];
    if (!o) return { ...v };
    return {
      ...v,
      lowMidi: o.lowMidi,
      highMidi: o.highMidi,
      lowLabel: labelFromMidi(o.lowMidi),
      highLabel: labelFromMidi(o.highMidi),
    };
  });
}

/**
 * Match user span [low, high] against voice refs by overlap coverage.
 * score = overlap / userSpan (primary) then absolute overlap.
 */
export function matchVoiceTypes(
  lowMidi: number,
  highMidi: number,
  voices: readonly VoiceTypeDef[],
): VoiceMatch[] {
  const userSpan = Math.max(1, highMidi - lowMidi);
  const matches: VoiceMatch[] = voices.map((v) => {
    const overlap = overlapSemitones(
      lowMidi,
      highMidi,
      v.lowMidi,
      v.highMidi,
    );
    const coverage = overlap / userSpan;
    const score = coverage * 1000 + overlap;
    return {
      id: v.id,
      name: v.name,
      group: v.group,
      color: v.color,
      lowLabel: v.lowLabel,
      highLabel: v.highLabel,
      overlapSemitones: overlap,
      coverage,
      score,
    };
  });
  return matches.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}

export function calculateVocalRange(
  input: VocalRangeInput,
): VocalRangeResult {
  const lowMidi = midiFromNote(input.lowNote, input.lowOctave);
  const highMidi = midiFromNote(input.highNote, input.highOctave);
  if (highMidi < lowMidi) {
    throw new Error('Highest note must be at or above the lowest note.');
  }

  const semitones = highMidi - lowMidi;
  const lowLabel = `${noteLabelOf(input.lowNote)}${input.lowOctave}`;
  const highLabel = `${noteLabelOf(input.highNote)}${input.highOctave}`;
  const voices = resolveVoiceTypes(
    input.adjustVoiceGroups,
    input.overrides,
  );
  const matches = matchVoiceTypes(lowMidi, highMidi, voices);
  const best = matches[0] ?? null;
  const strong = matches.filter((m) => m.coverage >= 0.55 && m.overlapSemitones > 0);
  const explanation =
    best == null || best.overlapSemitones === 0
      ? 'Your selected span does not overlap the configured reference ranges strongly — classification is inconclusive.'
      : strong.length > 1
        ? `Best overlap: ${best.name} (${Math.round(best.coverage * 100)}% of your span). Also overlapping: ${strong
            .slice(1, 4)
            .map((m) => m.name)
            .join(', ')}. Overlaps are normal; tessitura and timbre matter.`
        : `Closest reference match: ${best.name} (${best.group}), covering ${Math.round(best.coverage * 100)}% of your selected span against ${best.lowLabel}–${best.highLabel}.`;

  return {
    lowLabel,
    highLabel,
    lowMidi,
    highMidi,
    semitones,
    intervalLabel: formatInterval(semitones),
    rangeDisplay: `${lowLabel} – ${highLabel}`,
    bestMatch: best && best.overlapSemitones > 0 ? best : null,
    matches,
    explanation,
    summaryText: `Vocal range ${lowLabel}–${highLabel}: ${semitones} st (${formatInterval(semitones)})${best && best.overlapSemitones > 0 ? `; ≈ ${best.name}` : ''}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    voiceTypesUsed: voices,
  };
}

export function formatResultSummary(
  result: VocalRangeResult,
  pageUrl: string,
): string {
  return [
    'Vocal Range Calculator',
    result.summaryText,
    result.explanation,
    pageUrl,
  ].join('\n');
}

/** All selectable pitches C2–B6 as MIDI for dropdowns. */
export function buildNoteOptions(): readonly {
  midi: number;
  note: NoteId;
  octave: number;
  label: string;
}[] {
  const out: {
    midi: number;
    note: NoteId;
    octave: number;
    label: string;
  }[] = [];
  for (let oct = 2; oct <= 6; oct++) {
    for (const note of [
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
    ] as const) {
      const midi = midiFromNote(note, oct);
      out.push({
        midi,
        note,
        octave: oct,
        label: `${noteLabelOf(note)}${oct}`,
      });
    }
  }
  return out;
}
