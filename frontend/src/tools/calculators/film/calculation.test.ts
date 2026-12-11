/**
 * Independent fixtures for Film Calculator.
 * Run: npx tsx src/tools/calculators/film/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildFilmResult,
  feetToMeters,
  framesFromLengthFt,
  framesFromRuntime,
  framesPerMeter,
  lengthFtFromFrames,
  remainingFilmFt,
  rollsRequired,
  runtimeFromLengthFt,
  runtimeToSeconds,
} from './calculation';
import { createDefaultInput, FILM_FORMATS } from './types';
import { evaluateFilm, validateFilmInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-3) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

const fpf35 = 16;

// TEST 1 — 35mm 4-perf, 24 fps, 1000 ft
{
  const frames = framesFromLengthFt(1000, fpf35);
  approx(frames, 16000);
  const t = runtimeFromLengthFt(1000, 24, fpf35);
  approx(t, 16000 / 24, 1e-6);
  approx(t, 666.6667, 1e-3);
}

// TEST 2 — 400 ft
{
  approx(framesFromLengthFt(400, fpf35), 6400);
  approx(runtimeFromLengthFt(400, 24, fpf35), 6400 / 24, 1e-6);
}

// TEST 3 — one hour
{
  const frames = framesFromRuntime(3600, 24);
  approx(frames, 86400);
  const len = lengthFtFromFrames(frames, fpf35);
  approx(len, 5400);
  assert.equal(rollsRequired(5400, 1000), 6);
  assert.equal(rollsRequired(5400, 400), 14);
}

// TEST 4 — Super 8
{
  const fpf = 72;
  const frames = framesFromRuntime(60, 24);
  approx(frames, 1440);
  approx(lengthFtFromFrames(frames, fpf), 20);
}

// TEST 5 — 16mm
{
  approx(lengthFtFromFrames(1440, 40), 36);
}

// TEST 6 — 35mm 3-perf ≈ 21.33
{
  const fpf = FILM_FORMATS.find((f) => f.id === '35mm-3perf')!.framesPerFoot;
  approx(fpf, 21.333333, 1e-4);
  const frames = framesFromLengthFt(100, fpf);
  approx(frames, 100 * (64 / 3), 1e-6);
}

// TEST 7 — feet to meters
{
  approx(feetToMeters(1000), 304.8, 1e-9);
  approx(framesPerMeter(16), 16 / 0.3048, 1e-6);
}

// TEST 8 — roll ceilings
{
  assert.equal(rollsRequired(400, 400), 1);
  assert.equal(rollsRequired(401, 400), 2);
  assert.equal(rollsRequired(800, 400), 2);
  assert.equal(rollsRequired(1000, 1000), 1);
  assert.equal(rollsRequired(1001, 1000), 2);
  assert.equal(rollsRequired(1250, 1000), 2);
  assert.equal(rollsRequired(1250, 400), 4);
  approx(remainingFilmFt(1250, 1000), 750);
  approx(remainingFilmFt(1250, 400), 350);
}

// TEST 9 — fractional fps
{
  const frames = framesFromRuntime(100, 23.976);
  approx(frames, 2397.6, 1e-6);
  approx(runtimeFromLengthFt(100, 29.97, 16), (100 * 16) / 29.97, 1e-6);
  approx(framesFromRuntime(10, 59.94), 599.4, 1e-6);
}

// TEST 10 — invalid
{
  const blank = createDefaultInput();
  blank.fps = '0';
  assert.ok(validateFilmInput(blank).fps);
  blank.fps = '24';
  blank.mode = 'length';
  blank.length = '-1';
  assert.ok(validateFilmInput(blank).length);
  blank.length = '100';
  blank.mode = 'runtime';
  blank.hours = '0';
  blank.minutes = '0';
  blank.seconds = '0';
  assert.ok(validateFilmInput(blank).seconds);
  assert.ok(Number.isNaN(framesFromRuntime(10, 0)));
  assert.equal(runtimeToSeconds(1, 0, 0), 3600);
}

// Integration length mode 1000 ft
{
  const input = createDefaultInput();
  input.mode = 'length';
  input.length = '1000';
  input.lengthUnit = 'ft';
  input.fps = '24';
  input.formatId = '35mm-4perf';
  const { result, errors } = evaluateFilm(input);
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  approx(result!.frames, 16000);
  approx(result!.totalSeconds, 666.6667, 1e-3);
  assert.equal(result!.rolls1000, 1);
  assert.equal(result!.rolls400, 3);
}

{
  const frames = framesFromLengthFt(
    WORKED_EXAMPLE.inputs.lengthFt,
    WORKED_EXAMPLE.inputs.framesPerFoot,
  );
  const totalSeconds = runtimeFromLengthFt(
    WORKED_EXAMPLE.inputs.lengthFt,
    WORKED_EXAMPLE.inputs.fps,
    WORKED_EXAMPLE.inputs.framesPerFoot,
  );
  const example = buildFilmResult({
    formatId: WORKED_EXAMPLE.inputs.formatId,
    fps: WORKED_EXAMPLE.inputs.fps,
    totalSeconds,
    frames,
    lengthFt: WORKED_EXAMPLE.inputs.lengthFt,
  });
  assert.equal(example.frames, WORKED_EXAMPLE.outputs.frames);
  assert.ok(
    Math.abs(example.totalSeconds - WORKED_EXAMPLE.outputs.totalSeconds) < 1e-6,
  );
  assert.ok(Math.abs(example.lengthM - WORKED_EXAMPLE.outputs.lengthM) < 1e-6);
  assert.equal(example.rolls1000, WORKED_EXAMPLE.outputs.rolls1000);
  assert.equal(example.rolls400, WORKED_EXAMPLE.outputs.rolls400);
  assert.equal(example.runtimeLabel, WORKED_EXAMPLE.outputs.runtimeLabel);
}

console.log('film calculation.test.ts: ok');
