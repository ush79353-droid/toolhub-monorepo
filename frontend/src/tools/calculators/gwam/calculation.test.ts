/**
 * Self-check for GWAM formulas.
 * Run: npx tsx --test src/tools/calculators/gwam/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateGWAM,
  fromMinutes,
  netWpmFromWords,
  roundN,
  standardWordsFromCharacters,
  toMinutes,
  wordLevelAccuracy,
  wordsPerSecond,
} from './calculation';
import { createEmptyInput } from './types';
import {
  convertTimeUnitValue as convertUnit,
  evaluateGwam,
  validateGwamInputs,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9): void {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
}

// Test 1 — 200 words / 90 sec
nearly(calculateGWAM(200, toMinutes(90, 'seconds')), 200 / 1.5);
nearly(roundN(200 / 1.5, 2), 133.33);

// Test 2 — 40 / 30 sec
nearly(calculateGWAM(40, toMinutes(30, 'seconds')), 80);

// Test 3 — 100 / 2 min
nearly(calculateGWAM(100, 2), 50);

// Test 4 — 600 / 10 min
nearly(calculateGWAM(600, 10), 60);

// Test 5 — hours
nearly(calculateGWAM(600, toMinutes(0.5, 'hours')), 20);

// Test 6 — zero words
nearly(calculateGWAM(0, 2), 0);

// Test 7 — zero time
{
  const input = createEmptyInput();
  input.timeValue = '0';
  assert.equal(validateGwamInputs(input).ok, false);
}

// Test 8 — negative words
{
  const input = createEmptyInput();
  input.totalWords = '-5';
  assert.equal(validateGwamInputs(input).ok, false);
}

// Test 9 — decimal words
{
  const input = createEmptyInput();
  input.totalWords = '2.5';
  assert.equal(validateGwamInputs(input).ok, false);
}

// Test 10 — negative time
{
  const input = createEmptyInput();
  input.timeValue = '-10';
  assert.equal(validateGwamInputs(input).ok, false);
}

// Test 11 — Net WPM
nearly(netWpmFromWords(100, 8, 2), 46);

// Test 12 — Accuracy
nearly(wordLevelAccuracy(100, 8)!, 92);

// Test 13 — Standard five-character
nearly(standardWordsFromCharacters(500), 100);
nearly(100 / 2, 50);
{
  const input = createEmptyInput();
  input.wordMode = 'standard5';
  input.totalCharacters = '500';
  input.timeValue = '2';
  input.timeUnit = 'minutes';
  const { result } = evaluateGwam(input);
  assert.ok(result);
  nearly(result!.gwam, 50);
}

// Test 14 — WPS
nearly(wordsPerSecond(200, 90), 200 / 90);

// Test 15 — Estimator
{
  const input = createEmptyInput();
  input.showEstimator = true;
  input.estimateWords = '1200';
  input.estimateGwam = '60';
  const { result } = evaluateGwam(input);
  assert.ok(result);
  nearly(result!.estimateMinutes!, 20);
}

// Test 16 — Unit conversion preserves duration
{
  const mins = toMinutes(90, 'seconds');
  nearly(mins, 1.5);
  nearly(fromMinutes(mins, 'minutes'), 1.5);
  const converted = convertUnit('90', 'seconds', 'minutes');
  nearly(Number(converted), 1.5);
  const input = createEmptyInput();
  input.totalWords = '200';
  input.timeValue = '90';
  input.timeUnit = 'seconds';
  const a = evaluateGwam(input).result!;
  input.timeValue = convertUnit('90', 'seconds', 'minutes');
  input.timeUnit = 'minutes';
  const b = evaluateGwam(input).result!;
  nearly(a.gwam, b.gwam);
}

// Test 17 — Reset defaults
{
  const d = createEmptyInput();
  assert.equal(d.totalWords, '200');
  assert.equal(d.timeValue, '90');
  assert.equal(d.timeUnit, 'seconds');
}

// Fixture evaluate 200/90s
{
  const { result, errors } = evaluateGwam(createEmptyInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  nearly(result!.gwam, 200 / 1.5);
  nearly(result!.wordsPerSecond, 200 / 90);
}

// Accuracy N/A at zero words
assert.equal(wordLevelAccuracy(0, 0), null);

{
  const minutes = toMinutes(
    WORKED_EXAMPLE.inputs.timeValue,
    WORKED_EXAMPLE.inputs.timeUnit,
  );
  assert.ok(
    Math.abs(minutes - WORKED_EXAMPLE.outputs.typingTimeMinutes) < 1e-6,
  );
  const gwam = calculateGWAM(WORKED_EXAMPLE.inputs.totalWords, minutes);
  assert.ok(Math.abs(gwam - WORKED_EXAMPLE.outputs.gwam) < 1e-6);
}

console.log('gwam calculation.test.ts: ok');
