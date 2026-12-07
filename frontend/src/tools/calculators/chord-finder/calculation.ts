/**
 * Pure chord-identification engine (no React / HTTP / Mongo).
 * Reuses Chord Calculator formula registry + spelling helpers.
 */

import {
  buildChordTones,
  chordDisplayName,
  mod12,
  parseRoot,
} from '../chord/calculation';
import { CHORD_TYPES } from '../chord/chord-types';
import type { ChordTypeId, RootNoteId } from '../chord/types';
import { ROOT_NOTES } from '../chord/types';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type ChordFinderInput,
  type ChordFinderResult,
  type ChordMatch,
  type InversionLabel,
  type NoteSlotValue,
} from './types';

const TYPE_PRIORITY: Record<string, number> = {
  maj: 100,
  min: 99,
  dom7: 90,
  maj7: 89,
  min7: 88,
  dim: 80,
  aug: 79,
  sus2: 70,
  sus4: 69,
  maj6: 65,
  min6: 64,
  power: 60,
  dim7: 55,
  halfDim7: 54,
  minMaj7: 53,
  aug7: 52,
  augMaj7: 51,
  sus7: 50,
  add9: 45,
  minAdd9: 44,
  sixNine: 43,
  maj9: 40,
  min9: 39,
  dom9: 38,
  maj11: 30,
  min11: 29,
  dom11: 28,
  maj13: 20,
  min13: 19,
  dom13: 18,
};

export function pitchClassOf(note: RootNoteId): number {
  const row = ROOT_NOTES.find((r) => r.id === note);
  if (!row) throw new Error(`Unknown note: ${note}`);
  return row.pitchClass;
}

export function labelOf(note: RootNoteId): string {
  return ROOT_NOTES.find((r) => r.id === note)?.label ?? note;
}

export function collectSelectedNotes(input: ChordFinderInput): {
  slots: RootNoteId[];
  labels: string[];
  pitchClasses: number[];
  distinctPcs: number[];
  duplicateWarning: boolean;
} {
  const raw: NoteSlotValue[] = [
    input.note1,
    input.note2,
    input.note3,
    input.note4,
    input.note5,
  ];
  const slots = raw.filter((n): n is RootNoteId => n !== 'none');
  const labels = slots.map(labelOf);
  const pitchClasses = slots.map(pitchClassOf);
  const distinctPcs: number[] = [];
  for (const pc of pitchClasses) {
    if (!distinctPcs.includes(pc)) distinctPcs.push(pc);
  }
  return {
    slots,
    labels,
    pitchClasses,
    distinctPcs,
    duplicateWarning: pitchClasses.length > distinctPcs.length,
  };
}

function setsEqual(a: readonly number[], b: readonly number[]): boolean {
  if (a.length !== b.length) return false;
  const sa = [...a].sort((x, y) => x - y);
  const sb = [...b].sort((x, y) => x - y);
  return sa.every((v, i) => v === sb[i]);
}

function isSubset(inner: readonly number[], outer: readonly number[]): boolean {
  const set = new Set(outer);
  return inner.every((pc) => set.has(pc));
}

function chordPitchClasses(
  root: RootNoteId,
  typeId: ChordTypeId
): number[] {
  const rootPc = pitchClassOf(root);
  const def = CHORD_TYPES.find((c) => c.id === typeId)!;
  const pcs: number[] = [];
  for (const tone of def.tones) {
    const pc = mod12(rootPc + tone.semitones);
    if (!pcs.includes(pc)) pcs.push(pc);
  }
  return pcs;
}

function rootIdForPitchClass(
  pc: number,
  preferFlats: boolean
): RootNoteId {
  const candidates = ROOT_NOTES.filter((r) => r.pitchClass === pc);
  if (candidates.length === 0) return 'C';
  if (preferFlats) {
    return (
      candidates.find((c) => c.id.includes('b'))?.id ??
      candidates.find((c) => !c.id.includes('#'))?.id ??
      candidates[0]!.id
    );
  }
  return (
    candidates.find((c) => c.id.includes('#'))?.id ??
    candidates.find((c) => !c.id.includes('b'))?.id ??
    candidates[0]!.id
  );
}

function preferFlatsFromNotes(notes: readonly RootNoteId[]): boolean {
  let flats = 0;
  let sharps = 0;
  for (const n of notes) {
    if (n.includes('b')) flats++;
    if (n.includes('#')) sharps++;
  }
  if (flats > sharps) return true;
  if (sharps > flats) return false;
  return notes.some((n) => n === 'F' || n.includes('b'));
}

function inversionLabel(
  root: RootNoteId,
  typeId: ChordTypeId,
  bassPc: number | null
): InversionLabel {
  if (bassPc == null) return 'Unknown';
  const tones = buildChordTones(root, typeId);
  const idx = tones.findIndex((t) => t.pitchClass === bassPc);
  if (idx < 0) return 'Unknown';
  if (idx === 0) return 'Root position';
  if (idx === 1) return 'First inversion';
  if (idx === 2) return 'Second inversion';
  if (idx === 3) return 'Third inversion';
  return 'Higher inversion';
}

function scoreMatch(args: {
  kind: 'exact' | 'partial';
  typeId: ChordTypeId;
  rootMatchesPreferred: boolean;
  /** First entered note (bass/voicing hint) equals candidate root. */
  rootMatchesBass: boolean;
  missingCount: number;
  toneCount: number;
}): number {
  let score = TYPE_PRIORITY[args.typeId] ?? 10;
  if (args.kind === 'exact') score += 1000;
  else score += 200 - args.missingCount * 40;
  if (args.rootMatchesPreferred) score += 500;
  // Prefer interpretations whose root is the first entered note (common bass).
  if (args.rootMatchesBass) score += 300;
  // Prefer denser exact matches slightly less than simpler ones already via TYPE_PRIORITY;
  // tiny tie-break: fewer formula tones when scores otherwise equal.
  score -= args.toneCount * 0.01;
  return score;
}

export function identifyChords(input: ChordFinderInput): ChordFinderResult {
  const collected = collectSelectedNotes(input);
  const preferFlats = preferFlatsFromNotes(collected.slots);
  const bassPc =
    collected.pitchClasses.length > 0 ? collected.pitchClasses[0]! : null;

  const preferredRootPc =
    input.knowRoot ? pitchClassOf(input.root) : null;

  const rootCandidates: RootNoteId[] = [];
  if (input.knowRoot) {
    rootCandidates.push(input.root);
  } else {
    for (const pc of collected.distinctPcs) {
      rootCandidates.push(rootIdForPitchClass(pc, preferFlats));
    }
  }

  const matches: ChordMatch[] = [];
  const seen = new Set<string>();

  for (const root of rootCandidates) {
    for (const def of CHORD_TYPES) {
      const typeId = def.id;
      // Power chord: allow exact 2-note match; skip for partial unless 2 notes.
      const chordPcs = chordPitchClasses(root, typeId);
      const exact = setsEqual(collected.distinctPcs, chordPcs);
      const partial =
        !exact &&
        collected.distinctPcs.length >= 3 &&
        isSubset(collected.distinctPcs, chordPcs) &&
        chordPcs.length - collected.distinctPcs.length <= 2;

      // Two-note power special case
      const powerExact =
        typeId === 'power' &&
        collected.distinctPcs.length === 2 &&
        setsEqual(collected.distinctPcs, chordPcs);

      if (!exact && !partial && !powerExact) continue;
      if (collected.distinctPcs.length < 3 && typeId !== 'power') continue;
      if (collected.distinctPcs.length === 2 && typeId !== 'power') continue;

      const kind = exact || powerExact ? 'exact' : 'partial';
      const missing = def.tones
        .filter((t) => {
          const pc = mod12(pitchClassOf(root) + t.semitones);
          return !collected.distinctPcs.includes(pc);
        })
        .map((t) => t.degree);

      const key = `${root}|${typeId}|${kind}`;
      if (seen.has(key)) continue;
      seen.add(key);

      const spelled = buildChordTones(root, typeId).map((t) => t.note);
      const rootInfo = parseRoot(root);
      const match: ChordMatch = {
        chordName: chordDisplayName(root, typeId),
        rootId: root,
        rootLabel: rootInfo.label,
        quality: def.shortName,
        typeLabel: def.label,
        formula: def.tones.map((t) => t.degree).join(', '),
        notesSpelled: spelled,
        notesJoined: spelled.join(', '),
        inversion: inversionLabel(root, typeId, bassPc),
        matchKind: kind,
        missingDegrees: kind === 'partial' ? missing : [],
        score: scoreMatch({
          kind,
          typeId,
          rootMatchesPreferred:
            preferredRootPc != null &&
            preferredRootPc === pitchClassOf(root),
          rootMatchesBass:
            bassPc != null && bassPc === pitchClassOf(root),
          missingCount: missing.length,
          toneCount: def.tones.length,
        }),
      };
      matches.push(match);
    }
  }

  matches.sort((a, b) => b.score - a.score);

  const primary = matches[0] ?? null;
  const summaryText = primary
    ? [
        `Likely: ${primary.chordName} (${primary.matchKind})`,
        `Notes: ${primary.notesJoined}`,
        `Formula: ${primary.formula}`,
        `Inversion: ${primary.inversion}`,
        ...matches.slice(1, 5).map((m) => `Also: ${m.chordName} (${m.matchKind})`),
      ].join('\n')
    : 'No standard chord match found.';

  return {
    distinctCount: collected.distinctPcs.length,
    inputLabels: collected.labels,
    duplicateWarning: collected.duplicateWarning,
    primary,
    matches,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ChordFinderResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}
