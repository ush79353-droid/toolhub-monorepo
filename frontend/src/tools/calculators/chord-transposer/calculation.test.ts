import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ascendingInterval,
  calculateTranspose,
  rootForPitchClass,
  transposeRoot,
} from './calculation';
import { mod12 } from '../chord/calculation';
import type { ChordTransposerInput } from './types';

function run(
  partial: Partial<ChordTransposerInput> &
    Pick<ChordTransposerInput, 'root' | 'chordType'>
) {
  return calculateTranspose({
    method: 'interval',
    intervalSemitones: 0,
    destinationRoot: 'G',
    direction: 'up',
    ...partial,
  });
}

describe('Chord Transposer engine', () => {
  it('C Major up 2 → D Major (D–F#–A)', () => {
    const r = run({
      root: 'C',
      chordType: 'maj',
      intervalSemitones: 2,
      direction: 'up',
    });
    assert.equal(r.transposedRoot, 'D');
    assert.match(r.transposedChordName, /D Major/);
    assert.deepEqual([...r.transposedPitchClasses], [2, 6, 9]);
    assert.equal(r.transposedJoined.replace(/♯/g, '#'), 'D – F# – A');
  });

  it('C Major down 2 → Bb Major (Bb–D–F)', () => {
    const r = run({
      root: 'C',
      chordType: 'maj',
      intervalSemitones: 2,
      direction: 'down',
    });
    assert.equal(r.transposedRoot, 'Bb');
    assert.match(r.transposedChordName, /B♭ Major|Bb Major/);
    assert.deepEqual([...r.transposedPitchClasses], [10, 2, 5]);
  });

  it('C Major up 7 → G Major', () => {
    const r = run({
      root: 'C',
      chordType: 'maj',
      intervalSemitones: 7,
      direction: 'up',
    });
    assert.equal(r.transposedRoot, 'G');
    assert.deepEqual([...r.transposedPitchClasses], [7, 11, 2]);
  });

  it('C Major down 7 → F Major', () => {
    const r = run({
      root: 'C',
      chordType: 'maj',
      intervalSemitones: 7,
      direction: 'down',
    });
    assert.equal(r.transposedRoot, 'F');
    assert.deepEqual([...r.transposedPitchClasses], [5, 9, 0]);
  });

  it('F Major up 2 → G Major', () => {
    const r = run({
      root: 'F',
      chordType: 'maj',
      intervalSemitones: 2,
      direction: 'up',
    });
    assert.equal(r.transposedRoot, 'G');
    assert.deepEqual([...r.transposedPitchClasses], [7, 11, 2]);
  });

  it('G Major up 5 → C Major', () => {
    const r = run({
      root: 'G',
      chordType: 'maj',
      intervalSemitones: 5,
      direction: 'up',
    });
    assert.equal(r.transposedRoot, 'C');
    assert.deepEqual([...r.transposedPitchClasses], [0, 4, 7]);
  });

  it('A Minor up 2 → B Minor', () => {
    const r = run({
      root: 'A',
      chordType: 'min',
      intervalSemitones: 2,
      direction: 'up',
    });
    assert.equal(r.transposedRoot, 'B');
    assert.match(r.transposedChordName, /B Minor/);
    assert.deepEqual([...r.transposedPitchClasses], [11, 2, 6]);
  });

  it('D Minor up 7 → A Minor', () => {
    const r = run({
      root: 'D',
      chordType: 'min',
      intervalSemitones: 7,
      direction: 'up',
    });
    assert.equal(r.transposedRoot, 'A');
    assert.deepEqual([...r.transposedPitchClasses], [9, 0, 4]);
  });

  it('C7 up 2 → D7 (D–F#–A–C)', () => {
    const r = run({
      root: 'C',
      chordType: 'dom7',
      intervalSemitones: 2,
      direction: 'up',
    });
    assert.equal(r.transposedRoot, 'D');
    assert.equal(r.transposedSymbol, 'D7');
    assert.deepEqual([...r.transposedPitchClasses], [2, 6, 9, 0]);
  });

  it('Am7 up 5 → Dm7', () => {
    const r = run({
      root: 'A',
      chordType: 'min7',
      intervalSemitones: 5,
      direction: 'up',
    });
    assert.equal(r.transposedRoot, 'D');
    assert.equal(r.transposedSymbol, 'Dm7');
    assert.deepEqual([...r.transposedPitchClasses], [2, 5, 9, 0]);
  });

  it('Cmaj7 up 7 → Gmaj7', () => {
    const r = run({
      root: 'C',
      chordType: 'maj7',
      intervalSemitones: 7,
      direction: 'up',
    });
    assert.equal(r.transposedRoot, 'G');
    assert.equal(r.transposedSymbol, 'Gmaj7');
    assert.deepEqual([...r.transposedPitchClasses], [7, 11, 2, 6]);
  });

  it('Bdim up 1 → Cdim', () => {
    const r = run({
      root: 'B',
      chordType: 'dim',
      intervalSemitones: 1,
      direction: 'up',
    });
    assert.equal(r.transposedRoot, 'C');
    assert.match(r.transposedChordName, /C Diminished/);
    assert.deepEqual([...r.transposedPitchClasses], [0, 3, 6]);
  });

  it('key mode: C → destination G up lands on G', () => {
    const r = calculateTranspose({
      root: 'C',
      chordType: 'maj',
      method: 'key',
      intervalSemitones: 0,
      destinationRoot: 'G',
      direction: 'up',
    });
    assert.equal(ascendingInterval('C', 'G'), 7);
    assert.equal(r.appliedSemitones, 7);
    assert.equal(r.transposedRoot, 'G');
  });

  it('unison and octave preserve quality pitch classes', () => {
    const u = run({
      root: 'E',
      chordType: 'min',
      intervalSemitones: 0,
      direction: 'up',
    });
    const o = run({
      root: 'E',
      chordType: 'min',
      intervalSemitones: 12,
      direction: 'up',
    });
    assert.deepEqual(
      [...u.transposedPitchClasses],
      [...u.originalPitchClasses]
    );
    assert.deepEqual(
      [...o.transposedPitchClasses],
      [...o.originalPitchClasses]
    );
  });

  it('rootForPitchClass respects flat preference', () => {
    assert.equal(rootForPitchClass(10, true), 'Bb');
    assert.equal(rootForPitchClass(10, false), 'A#');
    assert.equal(rootForPitchClass(0, true), 'C');
  });

  it('transposeRoot uses modulo 12', () => {
    assert.equal(transposeRoot('B', 1, 'up'), 'C');
    assert.equal(transposeRoot('C', 1, 'down'), 'B');
    assert.equal(mod12(-1), 11);
  });
});

import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateTranspose({
    root: WORKED_EXAMPLE.inputs.root as ChordTransposerInput['root'],
    chordType: WORKED_EXAMPLE.inputs.chordType as ChordTransposerInput['chordType'],
    method: WORKED_EXAMPLE.inputs.method,
    intervalSemitones: WORKED_EXAMPLE.inputs.intervalSemitones,
    destinationRoot: WORKED_EXAMPLE.inputs.destinationRoot as ChordTransposerInput['destinationRoot'],
    direction: WORKED_EXAMPLE.inputs.direction,
  });
  assert.equal(r.transposedRoot, WORKED_EXAMPLE.outputs.transposedRoot);
  assert.equal(r.transposedChordName, WORKED_EXAMPLE.outputs.transposedChordName);
  assert.equal(r.transposedJoined, WORKED_EXAMPLE.outputs.transposedJoined);
  assert.equal(r.appliedSemitones, WORKED_EXAMPLE.outputs.appliedSemitones);
  assert.equal(r.intervalLabel, WORKED_EXAMPLE.outputs.intervalLabel);
}
