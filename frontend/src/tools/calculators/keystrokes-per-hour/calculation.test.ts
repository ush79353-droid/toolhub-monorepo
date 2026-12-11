/**
 * Self-check for keystrokes-per-hour conversions.
 * Run: npx tsx --test src/tools/calculators/keystrokes-per-hour/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildExplanation,
  convertTypingSpeed,
  formatSpeed,
  roundN,
} from './calculation';
import { createEmptyInput } from './types';
import {
  applyFactorChange,
  applySpeedEdit,
  evaluateKeystrokesPerHour,
  validateKeystrokesPerHourInputs,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9): void {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
}

// Test 1 — 18 WPM
{
  const s = convertTypingSpeed(18, 'wpm', 5);
  nearly(s.kpm, 90);
  nearly(s.kph, 5400);
}

// Test 2 — 40 WPM
nearly(convertTypingSpeed(40, 'wpm', 5).kph, 12000);

// Test 3 — 60 WPM
nearly(convertTypingSpeed(60, 'wpm', 5).kph, 18000);

// Test 4 — 8000 KPH
{
  const s = convertTypingSpeed(8000, 'kph', 5);
  nearly(s.wpm, 8000 / 300);
  assert.equal(formatSpeed(s.wpm, 2), '26.67');
}

// Test 5 — 9000 KPH
{
  const s = convertTypingSpeed(9000, 'kph', 5);
  nearly(s.kpm, 150);
  nearly(s.wpm, 30);
}

// Test 6 — 250 KPM
{
  const s = convertTypingSpeed(250, 'kpm', 5);
  nearly(s.wpm, 50);
  nearly(s.kph, 15000);
}

// Test 7 — custom factor
nearly(convertTypingSpeed(60, 'wpm', 6).kph, 21600);

// Test 8 — zero
{
  const s = convertTypingSpeed(0, 'wpm', 5);
  nearly(s.kpm, 0);
  nearly(s.kph, 0);
}

// Test 9 — negative WPM
{
  const input = createEmptyInput();
  input.wpm = '-20';
  input.source = 'wpm';
  assert.equal(validateKeystrokesPerHourInputs(input).ok, false);
}

// Test 10 — negative KPH
{
  const input = createEmptyInput();
  input.kph = '-100';
  input.source = 'kph';
  assert.equal(validateKeystrokesPerHourInputs(input).ok, false);
}

// Test 11 — zero factor
{
  const input = createEmptyInput();
  input.keystrokesPerWord = '0';
  assert.equal(validateKeystrokesPerHourInputs(input).ok, false);
}

// Test 12 — invalid text
{
  const input = createEmptyInput();
  input.wpm = 'abc';
  input.source = 'wpm';
  assert.equal(validateKeystrokesPerHourInputs(input).ok, false);
  assert.equal(evaluateKeystrokesPerHour(input).result, null);
}

// Test 13–15 — bidirectional
{
  let input = createEmptyInput();
  input = applySpeedEdit(input, 'wpm', '18');
  nearly(Number(input.kpm), 90);
  nearly(Number(input.kph), 5400);

  input = applySpeedEdit(input, 'kpm', '250');
  nearly(Number(input.wpm), 50);
  nearly(Number(input.kph), 15000);

  input = applySpeedEdit(input, 'kph', '9000');
  nearly(Number(input.kpm), 150);
  nearly(Number(input.wpm), 30);
}

// Test 16 — source switching consistency
{
  let input = applySpeedEdit(createEmptyInput(), 'wpm', '40');
  const a = evaluateKeystrokesPerHour(input).result!;
  input = applySpeedEdit(input, 'kph', String(a.speed.kph));
  const b = evaluateKeystrokesPerHour(input).result!;
  nearly(a.speed.wpm, b.speed.wpm);
  nearly(a.speed.kpm, b.speed.kpm);
}

// Test 17 — typing time
{
  const input = createEmptyInput();
  input.showTimeCalc = true;
  input.totalKeystrokes = '15000';
  input.timeCalcSpeedKph = '7500';
  const { result } = evaluateKeystrokesPerHour(input);
  assert.ok(result);
  nearly(result!.timeHours!, 2);
}

// Test 18 — session comparison
{
  const input = createEmptyInput();
  input.showCompare = true;
  input.sessionAValue = '6000';
  input.sessionAUnit = 'kph';
  input.sessionBValue = '7500';
  input.sessionBUnit = 'kph';
  const { result } = evaluateKeystrokesPerHour(input);
  assert.ok(result?.compare);
  nearly(result!.compare!.improvementPercent!, 25);
}

// Test 19 — reset defaults
{
  const d = createEmptyInput();
  assert.equal(d.wpm, '18');
  assert.equal(d.keystrokesPerWord, '5');
}

// Factor change
{
  let input = applySpeedEdit(createEmptyInput(), 'wpm', '60');
  input = applyFactorChange(input, '6');
  nearly(Number(input.kph), 21600);
}

// Fixture evaluate
{
  const { result, errors } = evaluateKeystrokesPerHour(createEmptyInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  nearly(result!.speed.kph, 5400);
  nearly(result!.kps, 5400 / 3600);
  nearly(result!.wordsPerHour, 18 * 60);
  assert.equal(result!.conversionTable.length, 10);
}

assert.equal(roundN(8000 / 300, 2), 26.67);

{
  const result = convertTypingSpeed(
    WORKED_EXAMPLE.inputs.value,
    WORKED_EXAMPLE.inputs.source,
    WORKED_EXAMPLE.inputs.keystrokesPerWord,
  );
  assert.equal(result.wpm, WORKED_EXAMPLE.outputs.wpm);
  assert.equal(result.kpm, WORKED_EXAMPLE.outputs.kpm);
  assert.equal(result.kph, WORKED_EXAMPLE.outputs.kph);
  assert.equal(
    buildExplanation(result, WORKED_EXAMPLE.inputs.keystrokesPerWord),
    WORKED_EXAMPLE.outputs.explanation,
  );
}

console.log('keystrokes-per-hour calculation.test.ts: ok');
