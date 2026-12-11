/**
 * Independent fixtures for Blink-free Photo Calculator.
 * Run: npx tsx src/tools/calculators/blink-free-photo/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  atLeastOneSuccessProbability,
  buildBlinkFreeResult,
  buildChartSeries,
  groupFailureProbability,
  groupSuccessProbability,
  individualOpenProbability,
  photosForConfidence,
} from './calculation';
import { createDefaultInput, defaultOpenProbability } from './types';
import { evaluateBlinkFree, validateBlinkFreeInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-4) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// Defaults: good 23/24, bad 15/16
{
  approx(individualOpenProbability('good'), 23 / 24);
  approx(individualOpenProbability('bad'), 15 / 16);
  approx(defaultOpenProbability('good'), 23 / 24);
}

// TEST 1 — single person
{
  const p = individualOpenProbability('good');
  approx(groupSuccessProbability(p, 1), p);
}

// TEST 2 — group probability decreases with N
{
  const p = individualOpenProbability('good');
  const a = groupSuccessProbability(p, 2);
  const b = groupSuccessProbability(p, 10);
  assert.ok(b < a && a < p);
}

// TEST 3 — multiple photographs
{
  const ps = groupSuccessProbability(individualOpenProbability('good'), 5);
  const pf = groupFailureProbability(ps);
  approx(atLeastOneSuccessProbability(pf, 3), 1 - pf ** 3);
}

// TEST 4 — required photographs (N=5 good → ~80.83%, T=3 for 99%)
{
  const ps = groupSuccessProbability(individualOpenProbability('good'), 5);
  approx(ps, 0.8083, 5e-4);
  assert.equal(photosForConfidence(ps, 0.99), 3);
  const pf = 1 - ps;
  const achieved = atLeastOneSuccessProbability(pf, 3);
  assert.ok(achieved >= 0.99 - 1e-9);
}

// TEST 5 — lighting: bad light lower PS, more photos
{
  const good = groupSuccessProbability(individualOpenProbability('good'), 5);
  const bad = groupSuccessProbability(individualOpenProbability('bad'), 5);
  assert.ok(bad < good);
  approx(bad, 0.724, 0.02); // ~0.9375^5 ≈ 0.724
  assert.equal(photosForConfidence(bad, 0.99), 4);
}

// TEST 6 — chart sizes
{
  const pts = buildChartSeries({ lower: 1, upper: 10 });
  assert.equal(pts[0].people, 1);
  assert.equal(pts[pts.length - 1].people, 10);
  assert.ok(pts.every((p) => p.photosGood >= 1 && p.photosBad >= 1));
  assert.ok(pts[pts.length - 1].photosBad >= pts[0].photosBad);
}

// TEST 7 — probability boundaries
{
  assert.equal(groupSuccessProbability(0, 5), 0);
  assert.equal(groupSuccessProbability(1, 5), 1);
  assert.equal(photosForConfidence(1, 0.99), 1);
  assert.ok(Number.isNaN(photosForConfidence(0, 0.99)));
}

// TEST 8 — confidence levels
{
  const ps = groupSuccessProbability(individualOpenProbability('good'), 5);
  assert.equal(photosForConfidence(ps, 0.5), 1);
  assert.ok(photosForConfidence(ps, 0.9) >= 1);
  assert.equal(photosForConfidence(ps, 0.95), 2);
  assert.equal(photosForConfidence(ps, 0.99), 3);
}

// TEST 9 — invalid inputs
{
  const blank = createDefaultInput();
  blank.people = '0';
  assert.ok(validateBlinkFreeInput(blank).people);
  blank.people = '-2';
  assert.ok(validateBlinkFreeInput(blank).people);
  blank.people = '5.5';
  assert.ok(validateBlinkFreeInput(blank).people);
  blank.people = '5';
  blank.probability = '1.5';
  assert.ok(validateBlinkFreeInput(blank).probability);
  blank.probability = '0.95';
  blank.chartLower = '10';
  blank.chartUpper = '5';
  assert.ok(validateBlinkFreeInput(blank).chartUpper);
}

// Integration default
{
  const { result, errors } = evaluateBlinkFree(createDefaultInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  assert.equal(result!.photosNeeded, 3);
  approx(result!.ps, 0.8083, 5e-4);
}

{
  const worked = buildBlinkFreeResult({
    people: WORKED_EXAMPLE.inputs.people,
    light: WORKED_EXAMPLE.inputs.light,
    pOpen: WORKED_EXAMPLE.inputs.pOpen,
    chartLower: WORKED_EXAMPLE.inputs.chartLower,
    chartUpper: WORKED_EXAMPLE.inputs.chartUpper,
    confidence: WORKED_EXAMPLE.inputs.confidence,
  });
  assert.ok(Math.abs(worked.pBlink - WORKED_EXAMPLE.outputs.pBlink) < 1e-6);
  assert.ok(Math.abs(worked.ps - WORKED_EXAMPLE.outputs.ps) < 1e-6);
  assert.ok(Math.abs(worked.pf - WORKED_EXAMPLE.outputs.pf) < 1e-6);
  assert.equal(worked.photosNeeded, WORKED_EXAMPLE.outputs.photosNeeded);
  assert.ok(
    Math.abs(worked.atLeastOneSuccess - WORKED_EXAMPLE.outputs.atLeastOneSuccess) <
      1e-6,
  );
}

console.log('blink-free-photo calculation.test.ts: ok');
