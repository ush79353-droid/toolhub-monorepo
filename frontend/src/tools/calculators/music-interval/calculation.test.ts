import assert from 'node:assert/strict';
import {
  calculateInterval,
  namesForSemitoneDistance,
  pitchNumber,
} from './calculation';
import { evaluateMusicInterval } from './validation';
import { createEmptyInput, type MusicIntervalInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function iv(
  firstNote: MusicIntervalInput['firstNote'],
  secondNote: MusicIntervalInput['secondNote'],
  firstOctave: number,
  secondOctave: number,
  direction: MusicIntervalInput['direction'] = 'ascending',
) {
  return calculateInterval({
    firstNote,
    secondNote,
    firstOctave,
    secondOctave,
    direction,
  });
}

// TEST 1 — C to G
{
  const r = iv('C', 'G', 4, 4);
  assert.equal(r.intervalName, 'Perfect fifth');
  assert.equal(r.semitones, 7);
  assert.equal(r.direction, 'ascending');
}

// TEST 2 — C to E
{
  const r = iv('C', 'E', 4, 4);
  assert.equal(r.intervalName, 'Major third');
  assert.equal(r.semitones, 4);
}

// TEST 3 — C to E♭
{
  const r = iv('C', 'Eb', 4, 4);
  assert.equal(r.intervalName, 'Minor third');
  assert.equal(r.semitones, 3);
}

// TEST 4 — C to F
{
  const r = iv('C', 'F', 4, 4);
  assert.equal(r.intervalName, 'Perfect fourth');
  assert.equal(r.semitones, 5);
}

// TEST 5 — C to B
{
  const r = iv('C', 'B', 4, 4);
  assert.equal(r.intervalName, 'Major seventh');
  assert.equal(r.semitones, 11);
}

// TEST 6 — C4 to C5
{
  const r = iv('C', 'C', 4, 5);
  assert.equal(r.intervalName, 'Perfect octave');
  assert.equal(r.semitones, 12);
}

// TEST 7 — C to C♯
{
  const r = iv('C', 'C#', 4, 4);
  assert.equal(r.intervalName, 'Augmented unison');
  assert.equal(r.semitones, 1);
}

// TEST 8 — C to D♭
{
  const r = iv('C', 'Db', 4, 4);
  assert.equal(r.intervalName, 'Minor second');
  assert.equal(r.semitones, 1);
}

// TEST 9 — C to F♯
{
  const r = iv('C', 'F#', 4, 4);
  assert.equal(r.intervalName, 'Augmented fourth');
  assert.equal(r.semitones, 6);
}

// TEST 10 — C to G♭
{
  const r = iv('C', 'Gb', 4, 4);
  assert.equal(r.intervalName, 'Diminished fifth');
  assert.equal(r.semitones, 6);
}

// TEST 11 — C4 to G3 descending
{
  const r = iv('C', 'G', 4, 3, 'descending');
  assert.equal(r.intervalName, 'Perfect fourth');
  assert.equal(r.semitones, 5);
  assert.equal(r.direction, 'descending');
  assert.equal(r.signedSemitones, -5);
}

// TEST 12 — C4 to D5 major ninth
{
  const r = iv('C', 'D', 4, 5);
  assert.equal(r.intervalName, 'Major ninth');
  assert.equal(r.semitones, 14);
  assert.equal(r.intervalNumber, 9);
}

// TEST 13 — enharmonic pitch classes
{
  assert.equal(pitchNumber('C#', 4), pitchNumber('Db', 4));
  assert.equal(pitchNumber('D#', 4), pitchNumber('Eb', 4));
  assert.equal(pitchNumber('F#', 4), pitchNumber('Gb', 4));
  assert.equal(pitchNumber('G#', 4), pitchNumber('Ab', 4));
  assert.equal(pitchNumber('A#', 4), pitchNumber('Bb', 4));
  assert.notEqual(iv('C', 'C#', 4, 4).intervalName, iv('C', 'Db', 4, 4).intervalName);
}

// TEST 14 — validation
{
  const miss = evaluateMusicInterval({
    ...createEmptyInput(),
    firstOctave: '9',
  });
  assert.equal(miss.result, null);
  assert.ok(miss.errors.firstOctave);

  const badSemi = evaluateMusicInterval({
    ...createEmptyInput(),
    calcMode: 'from-distance',
    semitoneDistance: '99',
  });
  assert.equal(badSemi.result, null);
  assert.ok(badSemi.errors.semitoneDistance);
}

// Distance mode names
{
  const names = namesForSemitoneDistance(6);
  assert.ok(names.includes('Augmented fourth'));
  assert.ok(names.includes('Diminished fifth'));
}

// Default evaluate
{
  const ev = evaluateMusicInterval(createEmptyInput());
  assert.ok(ev.result);
  assert.equal(ev.result!.intervalName, 'Perfect fifth');
}

{
  const r = calculateInterval({
    firstNote: WORKED_EXAMPLE.inputs.firstNote,
    secondNote: WORKED_EXAMPLE.inputs.secondNote,
    firstOctave: WORKED_EXAMPLE.inputs.firstOctave,
    secondOctave: WORKED_EXAMPLE.inputs.secondOctave,
    direction: WORKED_EXAMPLE.inputs.direction,
  });
  assert.equal(r.intervalName, WORKED_EXAMPLE.outputs.intervalName);
  assert.equal(r.semitones, WORKED_EXAMPLE.outputs.semitones);
  assert.equal(r.direction, WORKED_EXAMPLE.outputs.direction);
  assert.equal(r.firstPitchLabel, WORKED_EXAMPLE.outputs.firstPitchLabel);
  assert.equal(r.secondPitchLabel, WORKED_EXAMPLE.outputs.secondPitchLabel);
}

console.log('music-interval calculation.test.ts: ok');
