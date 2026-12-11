import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  generateProgression,
  parseProgressionNumerals,
  parseRomanToken,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateChordProgression } from './validation';

function names(key: Parameters<typeof generateProgression>[0], mode: Parameters<typeof generateProgression>[1], roman: string) {
  const g = generateProgression(key, mode, roman);
  assert.equal(g.error, undefined, g.error);
  return g.chords.map((c) => c.chordName);
}

describe('Progression fixtures', () => {
  it('TEST 1 — C major I V vi IV', () => {
    assert.deepEqual(names('C', 'major', 'I - V - vi - IV'), [
      'C',
      'G',
      'Am',
      'F',
    ]);
  });
  it('TEST 2 — G major I V vi IV', () => {
    assert.deepEqual(names('G', 'major', 'I - V - vi - IV'), [
      'G',
      'D',
      'Em',
      'C',
    ]);
  });
  it('TEST 3 — D major I V vi IV', () => {
    assert.deepEqual(names('D', 'major', 'I - V - vi - IV'), [
      'D',
      'A',
      'Bm',
      'G',
    ]);
  });
  it('TEST 4 — A major I V vi IV', () => {
    assert.deepEqual(names('A', 'major', 'I - V - vi - IV'), [
      'A',
      'E',
      'F#m',
      'D',
    ]);
  });
  it('TEST 5 — C I IV V', () => {
    assert.deepEqual(names('C', 'major', 'I - IV - V'), ['C', 'F', 'G']);
  });
  it('TEST 6 — C I vi IV V', () => {
    assert.deepEqual(names('C', 'major', 'I - vi - IV - V'), [
      'C',
      'Am',
      'F',
      'G',
    ]);
  });
  it('TEST 7 — C vi IV I V', () => {
    assert.deepEqual(names('C', 'major', 'vi - IV - I - V'), [
      'Am',
      'F',
      'C',
      'G',
    ]);
  });
  it('TEST 8 — C ii V I', () => {
    assert.deepEqual(names('C', 'major', 'ii - V - I'), ['Dm', 'G', 'C']);
  });
  it('TEST 9 — A minor i VI III VII', () => {
    assert.deepEqual(
      names('A', 'natural-minor', 'i - VI - III - VII'),
      ['Am', 'F', 'C', 'G']
    );
  });
  it('TEST 10 — A minor i iv v', () => {
    assert.deepEqual(names('A', 'natural-minor', 'i - iv - v'), [
      'Am',
      'Dm',
      'Em',
    ]);
  });
  it('TEST 11 — G ii V I', () => {
    assert.deepEqual(names('G', 'major', 'ii - V - I'), ['Am', 'D', 'G']);
  });
  it('TEST 12 — F I IV V', () => {
    assert.deepEqual(names('F', 'major', 'I - IV - V'), ['F', 'Bb', 'C']);
  });
});

describe('Parser and evaluation', () => {
  it('rejects invalid tokens', () => {
    const p = parseProgressionNumerals('I - foo - V');
    assert.ok(p.error);
  });

  it('parses vii°', () => {
    const t = parseRomanToken('vii°');
    assert.equal(t.degree, 7);
    assert.equal(t.explicitQuality, 'diminished');
  });

  it('twelve-bar blues length', () => {
    const g = generateProgression(
      'C',
      'major',
      'I - I - I - I - IV - IV - I - I - V - IV - I - V'
    );
    assert.equal(g.chords.length, 12);
  });

  it('default preset evaluates to C G Am F', () => {
    const { result, errors } = evaluateChordProgression(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.equal(result?.chordsJoined, 'C – G – Am – F');
  });

  it('harmonic minor raises leading tone on VII', () => {
    // A harmonic minor: degree 7 = G#
    const g = generateProgression('A', 'harmonic-minor', 'VII');
    assert.equal(g.chords[0]?.rootNote, 'G#');
  });
});

import { WORKED_EXAMPLE } from './worked-example';

{
  const g = generateProgression(
    WORKED_EXAMPLE.inputs.key as 'C',
    WORKED_EXAMPLE.inputs.mode as 'major',
    WORKED_EXAMPLE.inputs.roman
  );
  assert.equal(g.error, undefined, g.error);
  assert.equal(g.numeralsJoined, WORKED_EXAMPLE.outputs.numeralsJoined);
  assert.deepEqual(
    g.chords.map((c) => c.chordName),
    WORKED_EXAMPLE.outputs.chordNames.slice()
  );
}
