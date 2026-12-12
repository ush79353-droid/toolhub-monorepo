import assert from 'node:assert/strict';
import {
  adjustedSpeechSeconds,
  buildComparisonRows,
  calculateDurationSeconds,
  calculateWPM,
  calculateWordCount,
  calculateWordsPerMinute,
  countWordsInText,
  durationValueToSeconds,
  formatDuration,
  round2,
  secondsToUnit,
} from './calculation';
import { createEmptyInput, SPEAKING_PRESETS, READING_PRESETS } from './types';
import { evaluateWordsPerMinute } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Presets
assert.equal(SPEAKING_PRESETS.slow, 100);
assert.equal(SPEAKING_PRESETS.average, 130);
assert.equal(SPEAKING_PRESETS.fast, 160);
assert.equal(READING_PRESETS.slow, 170);
assert.equal(READING_PRESETS.average, 200);
assert.equal(READING_PRESETS.fast, 230);

// Duration: 650 / 130 = 5 min
assert.equal(calculateDurationSeconds(650, 130), 300);
assert.equal(formatDuration(300), '5 min 00 sec');

// 1000 / 200 = 5 min reading
assert.equal(calculateDurationSeconds(1000, 200), 300);

// 1000 / 130 ≈ 7 min 41.54 sec → format rounds
assert.equal(formatDuration(calculateDurationSeconds(1000, 130)), '7 min 42 sec');

// Slow / fast speaking
assert.equal(calculateDurationSeconds(1000, 100), 600);
assert.equal(calculateDurationSeconds(1000, 160), 375);
assert.equal(formatDuration(375), '6 min 15 sec');

// Custom speaking
assert.equal(round2(calculateDurationSeconds(275, 145)), round2((275 / 145) * 60));

// Reverse WPM: 600 words / 4 min = 150
assert.equal(calculateWPM(600, 240), 150);

// Words from time: 140 × 10 min = 1400
assert.equal(calculateWordCount(140, 600), 1400);

// Zero words
assert.equal(calculateDurationSeconds(0, 130), 0);

// Invalid WPM
assert.throws(() => calculateDurationSeconds(10, 0));
assert.throws(() => calculateDurationSeconds(10, -5));
assert.throws(() => calculateWPM(10, 0));

// Reading presets durations
assert.ok(Math.abs(calculateDurationSeconds(1000, 170) - (1000 / 170) * 60) < 1e-9);
assert.ok(Math.abs(calculateDurationSeconds(1000, 230) - (1000 / 230) * 60) < 1e-9);

// Conversions
assert.equal(durationValueToSeconds(2, 'minutes'), 120);
assert.equal(durationValueToSeconds(1, 'hours'), 3600);
assert.equal(secondsToUnit(120, 'minutes'), 2);
assert.equal(secondsToUnit(3600, 'hours'), 1);
assert.equal(formatDuration(125), '2 min 05 sec');
assert.equal(formatDuration(90 * 60), '1 hr 30 min 00 sec');

// Word counter
assert.equal(countWordsInText('Hello, world!'), 2);
assert.equal(countWordsInText("don't well-known"), 2);
assert.equal(countWordsInText('  one   two  '), 2);

// Comparison table uses engine
{
  const rows = buildComparisonRows(1000);
  assert.equal(rows[0].wpm, 100);
  assert.equal(rows[0].formatted, '10 min 00 sec');
  assert.equal(rows[1].formatted, '7 min 42 sec');
  assert.equal(rows[2].formatted, '6 min 15 sec');
  assert.equal(rows[3].formatted, '5 min 00 sec');
}

// Full duration mode
{
  const result = calculateWordsPerMinute({
    mode: 'duration',
    wordCount: 1000,
    speakingWpm: 130,
    readingWpm: 200,
    focus: 'speaking',
    durationSeconds: null,
    pauseSecondsPerMinute: 0,
    fixedExtraSeconds: 0,
    showSpeechAdvanced: false,
    pasteWordCount: null,
  });
  assert.equal(result.speakingFormatted, '7 min 42 sec');
  assert.equal(result.readingFormatted, '5 min 00 sec');
  assert.ok(result.timeDifferenceSeconds != null && result.timeDifferenceSeconds > 0);
}

// Speed mode
{
  const result = calculateWordsPerMinute({
    mode: 'speed',
    wordCount: 600,
    speakingWpm: 130,
    readingWpm: 200,
    focus: 'speaking',
    durationSeconds: 240,
    pauseSecondsPerMinute: 0,
    fixedExtraSeconds: 0,
    showSpeechAdvanced: false,
    pasteWordCount: null,
  });
  assert.equal(result.computedWpm, 150);
}

// Word-count mode
{
  const result = calculateWordsPerMinute({
    mode: 'wordCount',
    wordCount: 0,
    speakingWpm: 140,
    readingWpm: 200,
    focus: 'speaking',
    durationSeconds: 600,
    pauseSecondsPerMinute: 0,
    fixedExtraSeconds: 0,
    showSpeechAdvanced: false,
    pasteWordCount: null,
  });
  assert.equal(result.computedWordCount, 1400);
}

// Advanced pauses
{
  const base = 300;
  const adj = adjustedSpeechSeconds({
    baseSeconds: base,
    pauseSecondsPerMinute: 5,
    fixedExtraSeconds: 30,
  });
  // 5 min * 5 sec/min = 25 + 30 = 55 extra → 355
  assert.equal(adj, 355);
}

// Default evaluate
{
  const { result, errors } = evaluateWordsPerMinute(createEmptyInput());
  assert.equal(errors.wordCount, undefined);
  assert.ok(result);
  assert.equal(result!.wordCount, 1000);
  assert.equal(result!.speakingWpm, 130);
  assert.equal(result!.readingWpm, 200);
  assert.equal(result!.speakingFormatted, '7 min 42 sec');
  assert.equal(result!.readingFormatted, '5 min 00 sec');
}

// Custom WPM validation
{
  const input = createEmptyInput();
  input.speakingPreset = 'custom';
  input.customSpeakingWpm = '0';
  const { result, errors } = evaluateWordsPerMinute(input);
  assert.ok(errors.customSpeakingWpm);
  assert.equal(result, null);
}

{
  const result = calculateWordsPerMinute(WORKED_EXAMPLE.inputs);
  assert.equal(result.speakingFormatted, WORKED_EXAMPLE.outputs.speakingFormatted);
  assert.equal(result.readingFormatted, WORKED_EXAMPLE.outputs.readingFormatted);
  assert.ok(
    Math.abs(
      (result.speakingSeconds ?? 0) - WORKED_EXAMPLE.outputs.speakingSeconds
    ) < 1e-6
  );
  assert.equal(result.readingSeconds, WORKED_EXAMPLE.outputs.readingSeconds);
  assert.ok(
    Math.abs(
      (result.timeDifferenceSeconds ?? 0) -
        WORKED_EXAMPLE.outputs.timeDifferenceSeconds
    ) < 1e-6
  );
}

console.log('words-per-minute calculation.test.ts: ok');
