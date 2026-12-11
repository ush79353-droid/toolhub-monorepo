import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  applyInversion,
  availableInversions,
  buildRootPositionVoicing,
  calculateInversion,
  figuredBassFor,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateChordInversion } from './validation';
import type { ChordTypeId, RootNoteId } from '../chord/types';

function notes(
  root: RootNoteId,
  type: ChordTypeId,
  inv: number
): string[] {
  return calculateInversion({
    root,
    chordType: type,
    inversionIndex: inv,
  }).invertedNotes.slice();
}

describe('Chord inversion fixtures', () => {
  it('TEST 1–3 — C Major inversions', () => {
    assert.deepEqual(notes('C', 'maj', 0), ['C', 'E', 'G']);
    assert.deepEqual(notes('C', 'maj', 1), ['E', 'G', 'C']);
    assert.deepEqual(notes('C', 'maj', 2), ['G', 'C', 'E']);
  });

  it('TEST 4–6 — C Minor inversions', () => {
    assert.deepEqual(notes('C', 'min', 0), ['C', 'Eb', 'G']);
    assert.deepEqual(notes('C', 'min', 1), ['Eb', 'G', 'C']);
    assert.deepEqual(notes('C', 'min', 2), ['G', 'C', 'Eb']);
  });

  it('TEST 7 — D Major first', () => {
    assert.deepEqual(notes('D', 'maj', 1), ['F#', 'A', 'D']);
  });

  it('TEST 8 — D Minor second', () => {
    assert.deepEqual(notes('D', 'min', 2), ['A', 'D', 'F']);
  });

  it('TEST 9–12 — G7 inversions', () => {
    assert.deepEqual(notes('G', 'dom7', 0), ['G', 'B', 'D', 'F']);
    assert.deepEqual(notes('G', 'dom7', 1), ['B', 'D', 'F', 'G']);
    assert.deepEqual(notes('G', 'dom7', 2), ['D', 'F', 'G', 'B']);
    assert.deepEqual(notes('G', 'dom7', 3), ['F', 'G', 'B', 'D']);
  });

  it('TEST 13 — C maj7 first', () => {
    assert.deepEqual(notes('C', 'maj7', 1), ['E', 'G', 'B', 'C']);
  });

  it('TEST 14 — A min7 third', () => {
    assert.deepEqual(notes('A', 'min7', 3), ['G', 'A', 'C', 'E']);
  });

  it('TEST 15 — C dim first', () => {
    assert.deepEqual(notes('C', 'dim', 1), ['Eb', 'Gb', 'C']);
  });

  it('TEST 16 — F Major second', () => {
    assert.deepEqual(notes('F', 'maj', 2), ['C', 'F', 'A']);
  });

  it('TEST 17 — Bb Major first', () => {
    assert.deepEqual(notes('Bb', 'maj', 1), ['D', 'F', 'Bb']);
  });

  it('TEST 18 — E Major second', () => {
    assert.deepEqual(notes('E', 'maj', 2), ['B', 'E', 'G#']);
  });

  it('TEST 19 — C Aug first', () => {
    assert.deepEqual(notes('C', 'aug', 1), ['E', 'G#', 'C']);
  });

  it('TEST 20 — C Sus4 first', () => {
    assert.deepEqual(notes('C', 'sus4', 1), ['F', 'G', 'C']);
  });
});

describe('Notation and options', () => {
  it('slash and figured bass for C/E', () => {
    const r = calculateInversion({
      root: 'C',
      chordType: 'maj',
      inversionIndex: 1,
    });
    assert.equal(r.bassNote, 'E');
    assert.equal(r.slashNotation, 'C/E');
    assert.equal(r.figuredBass, '6/3');
  });

  it('triad offers 3 inversions; seventh offers 4', () => {
    assert.equal(availableInversions(3).length, 3);
    assert.equal(availableInversions(4).length, 4);
    assert.equal(figuredBassFor(3, 4), '4/2');
  });

  it('octave displacement raises bass midi', () => {
    const root = buildRootPositionVoicing('C', 'maj');
    const first = applyInversion(root, 1);
    assert.ok(first[0]!.midi > root[0]!.midi || first[0]!.note !== 'C');
    assert.equal(first[0]!.note, 'E');
    assert.ok(first.find((t) => t.note === 'C')!.midi >= 72);
  });

  it('no third inversion option conceptually for triad clamp', () => {
    const r = calculateInversion({
      root: 'C',
      chordType: 'maj',
      inversionIndex: 9,
    });
    assert.equal(r.inversionIndex, 2);
    assert.deepEqual(r.invertedNotes, ['G', 'C', 'E']);
  });

  it('default evaluates', () => {
    const { result, errors } = evaluateChordInversion(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.equal(result?.slashNotation, 'C');
  });
});

import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateInversion({
    root: WORKED_EXAMPLE.inputs.root as RootNoteId,
    chordType: WORKED_EXAMPLE.inputs.chordType as ChordTypeId,
    inversionIndex: WORKED_EXAMPLE.inputs.inversionIndex,
  });
  assert.equal(r.chordName, WORKED_EXAMPLE.outputs.chordName);
  assert.equal(r.originalJoined, WORKED_EXAMPLE.outputs.originalJoined);
  assert.equal(r.invertedJoined, WORKED_EXAMPLE.outputs.invertedJoined);
  assert.equal(r.bassNote, WORKED_EXAMPLE.outputs.bassNote);
  assert.equal(r.slashNotation, WORKED_EXAMPLE.outputs.slashNotation);
  assert.equal(r.figuredBass, WORKED_EXAMPLE.outputs.figuredBass);
  assert.equal(r.inversionLabel, WORKED_EXAMPLE.outputs.inversionLabel);
}
