/**
 * Independent fixtures for Frames to Timecode Calculator.
 * Run: npx tsx src/tools/calculators/frames-to-timecode/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildFramesToTimecodeResult,
  dfToFrames,
  durationSeconds,
  formatTimecode,
  framesToDfComponents,
  framesToNdfComponents,
  fpsValue,
  ndfToFrames,
  resolveFrameRate,
} from './calculation';
import { createDefaultInput } from './types';
import {
  evaluateFramesToTimecode,
  validateFramesToTimecodeInput,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-6) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — 24 fps, 1000 → 00:00:41:16
{
  const tc = framesToNdfComponents(1000, 24);
  assert.equal(formatTimecode(tc.hours, tc.minutes, tc.seconds, tc.frames), '00:00:41:16');
}

// TEST 2 — 25 fps, 1000 → 00:00:40:00
{
  const tc = framesToNdfComponents(1000, 25);
  assert.equal(formatTimecode(tc.hours, tc.minutes, tc.seconds, tc.frames), '00:00:40:00');
}

// TEST 3 — 30 NDF, 1000 → 00:00:33:10
{
  const tc = framesToNdfComponents(1000, 30);
  assert.equal(formatTimecode(tc.hours, tc.minutes, tc.seconds, tc.frames), '00:00:33:10');
}

// TEST 4 — 60 fps, 1000 → 00:00:16:40
{
  const tc = framesToNdfComponents(1000, 60);
  assert.equal(formatTimecode(tc.hours, tc.minutes, tc.seconds, tc.frames), '00:00:16:40');
}

// TEST 5 — 2400 @ 24 → 100 s / 00:01:40:00
{
  approx(durationSeconds(2400, 24), 100);
  const tc = framesToNdfComponents(2400, 24);
  assert.equal(formatTimecode(tc.hours, tc.minutes, tc.seconds, tc.frames), '00:01:40:00');
}

// TEST 6 — 29.97 rational duration
{
  const spec = resolveFrameRate('29.97', null)!;
  approx(fpsValue(spec), 30000 / 1001);
  approx(durationSeconds(1800, fpsValue(spec)), 1800 * 1001 / 30000);
}

// TEST 7 — DF first-minute boundary: frame 1800 → 00:01:00:02
{
  // Frames 0–1799 = 00:00:00:00–00:00:59:29; next label skips :00/:01.
  const tc = framesToDfComponents(1800, 30);
  assert.equal(formatTimecode(tc.hours, tc.minutes, tc.seconds, tc.frames), '00:01:00:02');
  const before = framesToDfComponents(1799, 30);
  assert.equal(formatTimecode(before.hours, before.minutes, before.seconds, before.frames), '00:00:59:29');
}

// TEST 8 — tenth minute: no drop at 00:10:00:00
{
  // frames in 10 DF minutes = 17982
  const tc = framesToDfComponents(17982, 30);
  assert.equal(formatTimecode(tc.hours, tc.minutes, tc.seconds, tc.frames), '00:10:00:00');
}

// TEST 9 — reverse round-trip NDF + DF
{
  const f = ndfToFrames(1, 2, 3, 4, 24);
  const back = framesToNdfComponents(f, 24);
  assert.equal(back.hours, 1);
  assert.equal(back.minutes, 2);
  assert.equal(back.seconds, 3);
  assert.equal(back.frames, 4);

  const dfFrames = dfToFrames(0, 1, 0, 2, 30);
  assert.equal(dfFrames, 1800);
  const dfBack = framesToDfComponents(dfFrames, 30);
  assert.equal(dfBack.minutes, 1);
  assert.equal(dfBack.seconds, 0);
  assert.equal(dfBack.frames, 2);

  // invalid DF label 00:01:00:00
  assert.ok(Number.isNaN(dfToFrames(0, 1, 0, 0, 30)));
}

// TEST 10 — large count
{
  const tc = framesToNdfComponents(24 * 3600 * 10, 24); // 10 hours
  assert.equal(tc.hours, 10);
  assert.equal(tc.minutes, 0);
  assert.equal(tc.seconds, 0);
  assert.equal(tc.frames, 0);
}

// TEST 11 — invalid
{
  const blank = createDefaultInput();
  blank.frames = '-1';
  assert.ok(validateFramesToTimecodeInput(blank).frames);
  blank.frames = '1.5';
  assert.ok(validateFramesToTimecodeInput(blank).frames);
  blank.frames = '100';
  blank.rateId = '24';
  blank.tcMode = 'df';
  assert.ok(validateFramesToTimecodeInput(blank).tcMode);
}

// TEST 12 — precision + integration
{
  const input = createDefaultInput();
  const { result, errors } = evaluateFramesToTimecode(input);
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  assert.equal(result!.timecode, '00:00:41:16');

  const r2997 = buildFramesToTimecodeResult({
    frames: 1800,
    spec: resolveFrameRate('29.97', null)!,
    tcMode: 'ndf',
  });
  approx(r2997.durationSeconds, 1800 * 1001 / 30000);
}

// 59.94 DF smoke — first minute has 3600 frames, then skip 4 labels
{
  const tc = framesToDfComponents(3600, 60);
  assert.equal(formatTimecode(tc.hours, tc.minutes, tc.seconds, tc.frames), '00:01:00:04');
}

{
  const example = buildFramesToTimecodeResult({
    frames: WORKED_EXAMPLE.inputs.frames,
    spec: resolveFrameRate(WORKED_EXAMPLE.inputs.rateId, null)!,
    tcMode: WORKED_EXAMPLE.inputs.tcMode,
  });
  assert.equal(example.timecode, WORKED_EXAMPLE.outputs.timecode);
  assert.equal(example.fps, WORKED_EXAMPLE.outputs.fps);
  assert.equal(example.fpsLabel, WORKED_EXAMPLE.outputs.fpsLabel);
  assert.equal(example.nominal, WORKED_EXAMPLE.outputs.nominal);
  assert.equal(example.tcMode, WORKED_EXAMPLE.outputs.tcMode);
  assert.ok(
    Math.abs(example.durationSeconds - WORKED_EXAMPLE.outputs.durationSeconds) <
      1e-6,
  );
  assert.equal(example.tcHours, WORKED_EXAMPLE.outputs.tcHours);
  assert.equal(example.tcMinutes, WORKED_EXAMPLE.outputs.tcMinutes);
  assert.equal(example.tcSeconds, WORKED_EXAMPLE.outputs.tcSeconds);
  assert.equal(example.tcFrames, WORKED_EXAMPLE.outputs.tcFrames);
}

console.log('frames-to-timecode calculation.test.ts: ok');
