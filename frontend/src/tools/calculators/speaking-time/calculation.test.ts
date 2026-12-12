/**
 * Self-check for speaking time.
 * Run: npx tsx --test src/tools/calculators/speaking-time/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  adjustedDurationSeconds,
  analyzeSpeechText,
  baseSecondsFromTotal,
  formatDuration,
  hoursToWords,
  minutesToWords,
  secondsToWords,
  wordsToSeconds,
  computeSpeakingTime,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateSpeakingTime, validateSpeakingTimeInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(wordsToSeconds(1400, 140), 600);
assert.equal(wordsToSeconds(350, 140), 150);
assert.equal(wordsToSeconds(500, 100), 300);
assert.equal(wordsToSeconds(750, 150), 300);
assert.equal(wordsToSeconds(1000, 200), 300);
assert.equal(minutesToWords(15, 140), 2100);
assert.equal(minutesToWords(30, 140), 4200);
assert.equal(hoursToWords(1, 140), 8400);
assert.equal(wordsToSeconds(0, 140), 0);
assert.equal(secondsToWords(90, 140), 210);

assert.throws(() => wordsToSeconds(10, 0));
assert.throws(() => wordsToSeconds(-1, 140));
assert.throws(() => secondsToWords(-5, 140));

assert.equal(formatDuration(45), '0 min 45 sec');
assert.equal(formatDuration(90), '1 min 30 sec');
assert.equal(formatDuration(600), '10 min 00 sec');
assert.equal(formatDuration(3750), '1 hr 2 min 30 sec');
assert.notEqual(formatDuration(179.6).includes('60 sec'), true);

{
  const total = adjustedDurationSeconds({
    baseSeconds: 600,
    pauseSecondsPerMinute: 5,
    fixedPauseSeconds: 0,
    introClosingSeconds: 0,
  });
  assert.equal(total, 650);
}

{
  const base = baseSecondsFromTotal({
    totalSeconds: 650,
    pauseSecondsPerMinute: 5,
    fixedPauseSeconds: 0,
    introClosingSeconds: 0,
  });
  assert.ok(Math.abs(base - 600) < 1e-9);
  assert.equal(Math.floor(secondsToWords(base, 140)), 1400);
}

assert.equal(analyzeSpeechText('').wordCount, 0);
assert.equal(analyzeSpeechText('Hello   world').wordCount, 2);
assert.equal(analyzeSpeechText('Hello\n\nworld').paragraphCount, 2);
assert.equal(analyzeSpeechText('Hello, world!').wordCount, 2);
assert.equal(analyzeSpeechText('---').wordCount, 0);
assert.ok(analyzeSpeechText('café résumé').wordCount >= 2);

{
  const r = computeSpeakingTime({
    mode: 'wordsToTime',
    wordCount: 1400,
    wpm: 140,
    durationSeconds: 0,
    pauseSecondsPerMinute: 0,
    fixedPauseSeconds: 0,
    introClosingSeconds: 0,
    speechText: '',
    showPlanner: false,
    targetMinutes: 10,
  });
  assert.equal(r.baseDurationSeconds, 600);
  assert.equal(r.formattedBase, '10 min 00 sec');
  assert.ok(Number.isFinite(r.durationMinutes));
}

{
  const bad = { ...createEmptyInput(), customWpm: '0', speedPreset: 'custom' as const };
  assert.equal(validateSpeakingTimeInputs(bad).ok, false);
}

{
  const bad = { ...createEmptyInput(), wordCount: '-5' };
  assert.equal(validateSpeakingTimeInputs(bad).ok, false);
}

{
  const { result } = evaluateSpeakingTime({
    ...createEmptyInput(),
    mode: 'wordsToTime',
    wordCount: '1400',
    speedPreset: 'standard',
  });
  assert.ok(result);
  assert.equal(result!.baseDurationSeconds, 600);
}

{
  const r = computeSpeakingTime({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.baseDurationSeconds, WORKED_EXAMPLE.outputs.baseDurationSeconds);
  assert.equal(r.adjustedDurationSeconds, WORKED_EXAMPLE.outputs.adjustedDurationSeconds);
  assert.ok(Math.abs(r.durationMinutes - WORKED_EXAMPLE.outputs.durationMinutes) < 1e-6);
  assert.equal(r.formattedBase, WORKED_EXAMPLE.outputs.formattedBase);
  assert.equal(r.formattedAdjusted, WORKED_EXAMPLE.outputs.formattedAdjusted);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('speaking-time calculation.test.ts: ok');
