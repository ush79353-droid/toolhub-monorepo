/**
 * Independent fixtures for semitone engine.
 * Run: npx tsx src/tools/calculators/semitone/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateSemitone,
  centsBetweenHz,
  centsFromSemitones,
  formatTrimmed,
  frequencyAboveBySemitones,
  semitonesBetweenHz,
} from './calculation';
import { evaluateSemitone, validateSemitoneInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-9) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

const n432to440 = 12 * Math.log2(440 / 432);
const c432to440 = 1200 * Math.log2(440 / 432);

// TEST 1 — 432 → 440
{
  approx(semitonesBetweenHz(432, 440), n432to440);
  approx(centsBetweenHz(432, 440), c432to440);
  approx(n432to440, 0.317666542, 1e-6);
  approx(c432to440, 31.7666542, 1e-5);
  const r = calculateSemitone({ frequency1: '432', frequency2: '440' });
  assert.equal(r.direction, 'up');
  assert.equal(r.semitonesLabel, `${formatTrimmed(n432to440, 5)} st`);
  assert.equal(r.centsLabel, `${formatTrimmed(c432to440, 3)} cent`);
}

// TEST 2 — 440 → 432 (negative)
{
  approx(semitonesBetweenHz(440, 432), -n432to440);
  approx(centsBetweenHz(440, 432), -c432to440);
  const r = calculateSemitone({ frequency1: '440', frequency2: '432' });
  assert.equal(r.direction, 'down');
}

// TEST 3 — one semitone up
{
  const f2 = frequencyAboveBySemitones(440, 1);
  approx(semitonesBetweenHz(440, f2), 1, 1e-12);
  approx(centsBetweenHz(440, f2), 100, 1e-10);
}

// TEST 4 — one semitone down
{
  const f2 = frequencyAboveBySemitones(440, -1);
  approx(semitonesBetweenHz(440, f2), -1, 1e-12);
  approx(centsBetweenHz(440, f2), -100, 1e-10);
}

// TEST 5 — octave up
{
  approx(semitonesBetweenHz(440, 880), 12);
  approx(centsBetweenHz(440, 880), 1200);
}

// TEST 6 — octave down
{
  approx(semitonesBetweenHz(880, 440), -12);
  approx(centsBetweenHz(880, 440), -1200);
}

// TEST 7 — identical
{
  approx(semitonesBetweenHz(440, 440), 0);
  approx(centsBetweenHz(440, 440), 0);
  const r = calculateSemitone({ frequency1: '440', frequency2: '440' });
  assert.equal(r.direction, 'unison');
  assert.equal(r.semitonesLabel, '0 st');
  assert.equal(r.centsLabel, '0 cent');
}

// TEST 8 — doubling
{
  approx(semitonesBetweenHz(100, 200), 12);
}

// TEST 9 — cents = 100 × semitones
{
  const n = semitonesBetweenHz(432, 440);
  approx(centsFromSemitones(n), centsBetweenHz(432, 440), 1e-12);
  approx(centsBetweenHz(432, 440), 100 * n, 1e-12);
}

// TEST 10 — invalid inputs
{
  const bad = validateSemitoneInput({ frequency1: '0', frequency2: '-1' });
  assert.ok(bad.frequency1);
  assert.ok(bad.frequency2);
  const empty = evaluateSemitone({ frequency1: '', frequency2: '' });
  assert.equal(empty.result, null);
  const okTiny = evaluateSemitone({
    frequency1: '1e-6',
    frequency2: '1e-6',
  });
  assert.ok(okTiny.result);
  assert.equal(okTiny.result!.semitones, 0);
}

// TEST 11 — evaluate happy path
{
  const ok = evaluateSemitone({ frequency1: '432', frequency2: '440' });
  assert.ok(ok.result);
  assert.equal(ok.result!.direction, 'up');
}

{
  const example = calculateSemitone({
    frequency1: WORKED_EXAMPLE.inputs.frequency1,
    frequency2: WORKED_EXAMPLE.inputs.frequency2,
  });
  assert.equal(example.frequency1Hz, WORKED_EXAMPLE.outputs.frequency1Hz);
  assert.equal(example.frequency2Hz, WORKED_EXAMPLE.outputs.frequency2Hz);
  assert.ok(Math.abs(example.ratio - WORKED_EXAMPLE.outputs.ratio) < 1e-6);
  assert.ok(Math.abs(example.semitones - WORKED_EXAMPLE.outputs.semitones) < 1e-6);
  assert.ok(Math.abs(example.cents - WORKED_EXAMPLE.outputs.cents) < 1e-6);
  assert.equal(example.semitonesLabel, WORKED_EXAMPLE.outputs.semitonesLabel);
  assert.equal(example.centsLabel, WORKED_EXAMPLE.outputs.centsLabel);
  assert.equal(example.direction, WORKED_EXAMPLE.outputs.direction);
}

console.log('semitone calculation.test.ts: ok');
