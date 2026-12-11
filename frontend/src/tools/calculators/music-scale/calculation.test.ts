import assert from 'node:assert/strict';
import { calculateMusicScale } from './calculation';
import { evaluateMusicScale } from './validation';
import {
  createEmptyInput,
  type MusicScaleInput,
  type ScaleId,
} from './types';
import { WORKED_EXAMPLE } from './worked-example';

function run(
  root: MusicScaleInput['root'],
  scaleId: ScaleId,
  variation: MusicScaleInput['variation'] = 'ascending',
) {
  return calculateMusicScale({
    root,
    scaleId,
    variation,
    display: 'everything',
  });
}

function notes(r: ReturnType<typeof run>): string {
  return r.notes.join(' – ');
}

// TEST 1 — C major
assert.equal(notes(run('C', 'major')), 'C – D – E – F – G – A – B');
assert.deepEqual([...run('C', 'major').stepPattern], [2, 2, 1, 2, 2, 2, 1]);

// TEST 2 — A natural minor
assert.equal(notes(run('A', 'natural-minor')), 'A – B – C – D – E – F – G');

// TEST 3 — A harmonic minor
assert.equal(notes(run('A', 'harmonic-minor')), 'A – B – C – D – E – F – G#');

// TEST 4 — A melodic minor ascending
assert.equal(notes(run('A', 'melodic-minor', 'ascending')), 'A – B – C – D – E – F# – G#');

// Melodic minor descending = natural minor order from tonic
assert.equal(
  notes(run('A', 'melodic-minor', 'descending')),
  'A – G – F – E – D – C – B',
);

// TEST 5 — C Ionian
assert.equal(notes(run('C', 'ionian')), 'C – D – E – F – G – A – B');

// TEST 6 — D Dorian
assert.equal(notes(run('D', 'dorian')), 'D – E – F – G – A – B – C');

// TEST 7 — E Phrygian
assert.equal(notes(run('E', 'phrygian')), 'E – F – G – A – B – C – D');

// TEST 8 — F Lydian
assert.equal(notes(run('F', 'lydian')), 'F – G – A – B – C – D – E');

// TEST 9 — G Mixolydian
assert.equal(notes(run('G', 'mixolydian')), 'G – A – B – C – D – E – F');

// TEST 10 — C major pentatonic
assert.equal(notes(run('C', 'major-pentatonic')), 'C – D – E – G – A');

// TEST 11 — A minor pentatonic
assert.equal(notes(run('A', 'minor-pentatonic')), 'A – C – D – E – G');

// TEST 12 — A minor blues
assert.equal(notes(run('A', 'minor-blues')), 'A – C – D – D# – E – G');

// TEST 13 — C chromatic (12 pcs)
{
  const r = run('C', 'chromatic');
  assert.equal(r.toneCount, 12);
  assert.deepEqual(
    [...r.pitchClasses].sort((a, b) => a - b),
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  );
}

// TEST 14 — flat-leaning root spelling (E♭ major)
assert.equal(notes(run('Ds', 'major')), 'Eb – F – G – Ab – Bb – C – D');

// TEST 15 — validation
{
  const bad = evaluateMusicScale({
    ...createEmptyInput(),
    scaleId: 'major' as ScaleId,
    variation: 'natural',
  });
  assert.equal(bad.result, null);
  assert.ok(bad.errors.variation);
}

// Default
{
  const ev = evaluateMusicScale(createEmptyInput());
  assert.ok(ev.result);
  assert.equal(notes(ev.result!), 'C – D – E – F – G – A – B');
}

{
  const example = calculateMusicScale(WORKED_EXAMPLE.inputs);
  assert.equal(example.scaleName, WORKED_EXAMPLE.outputs.scaleName);
  assert.equal(example.notesJoined, WORKED_EXAMPLE.outputs.notesJoined);
  assert.equal(example.notesPrettyJoined, WORKED_EXAMPLE.outputs.notesPrettyJoined);
  assert.equal(example.formulaDegrees, WORKED_EXAMPLE.outputs.formulaDegrees);
  assert.equal(example.intervalPattern, WORKED_EXAMPLE.outputs.intervalPattern);
  assert.equal(example.toneCount, WORKED_EXAMPLE.outputs.toneCount);
  assert.equal(example.variation, WORKED_EXAMPLE.outputs.variation);
}

console.log('music-scale calculation.test.ts: ok');
