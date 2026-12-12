/**
 * Independent mathematical fixtures for Timecode to Frames Calculator.
 * Run: npx tsx src/tools/calculators/timecode-to-frames/calculation.test.ts
 */

import {
  buildTimecodeToFramesResult,
  fpsValue,
  ndfToFrames,
  resolveFrameRate,
  timecodeToFramesSimple,
  timecodeToSeconds,
  timecodeToTotalFrames,
} from './calculation';
import {
  applyTimecodeToFramesEdit,
  evaluateTimecodeToFrames,
} from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(
  actual: number,
  expected: number,
  tol: number,
  label: string,
): void {
  assert(
    Number.isFinite(actual) && Math.abs(actual - expected) <= tol,
    `${label}: expected ~${expected}, got ${actual}`,
  );
}

// TEST 1 — 00:00:35:13 @ 24
{
  assert(timecodeToFramesSimple(0, 0, 35, 13, 24) === 853, '853 frames');
  assert(ndfToFrames(0, 0, 35, 13, 24) === 853, 'ndf 853');
}

// TEST 2 — one minute @ 24
{
  assert(ndfToFrames(0, 1, 0, 0, 24) === 1440, '1440');
}

// TEST 3 — one hour @ 24
{
  assert(ndfToFrames(1, 0, 0, 0, 24) === 86400, '86400');
}

// TEST 4 — one hour @ 25
{
  assert(ndfToFrames(1, 0, 0, 0, 25) === 90000, '90000');
}

// TEST 5 — one hour @ 30
{
  assert(ndfToFrames(1, 0, 0, 0, 30) === 108000, '108000');
}

// TEST 6 — one hour @ 60
{
  assert(ndfToFrames(1, 0, 0, 0, 60) === 216000, '216000');
}

// TEST 7 — zero
{
  assert(ndfToFrames(0, 0, 0, 0, 24) === 0, '0 frames');
  assert(timecodeToSeconds(0, 0, 0) === 0, '0 s');
}

// TEST 8 — fractional 23.976 (24000/1001), NDF nominal 24
{
  const spec = resolveFrameRate('23.976', null)!;
  approx(fpsValue(spec), 24000 / 1001, 1e-12, 'exact 23.976');
  assert(spec.nominal === 24, 'nominal 24');
  // Same labels as 24 fps NDF frame count
  assert(
    timecodeToTotalFrames(0, 0, 35, 13, spec, 'ndf') === 853,
    '23.976 NDF labels → 853',
  );
  // Duration uses exact fps
  const ev = evaluateTimecodeToFrames(
    applyTimecodeToFramesEdit(createDefaultInput(), { rateId: '23.976' }),
  );
  assert(ev.result != null, '23.976 evaluates');
  approx(
    ev.result!.durationSecondsExact,
    853 / (24000 / 1001),
    1e-9,
    'exact duration',
  );
}

// TEST 9 — validation
{
  const badM = evaluateTimecodeToFrames(
    applyTimecodeToFramesEdit(createDefaultInput(), { minutes: '60' }),
  );
  assert(badM.result == null, 'minutes 60 rejected');

  const badS = evaluateTimecodeToFrames(
    applyTimecodeToFramesEdit(createDefaultInput(), { seconds: '60' }),
  );
  assert(badS.result == null, 'seconds 60 rejected');

  const badF = evaluateTimecodeToFrames(
    applyTimecodeToFramesEdit(createDefaultInput(), { frames: '24' }),
  );
  assert(badF.result == null, 'frames >= fps rejected');

  const neg = evaluateTimecodeToFrames(
    applyTimecodeToFramesEdit(createDefaultInput(), { hours: '-1' }),
  );
  assert(neg.result == null, 'negative hours rejected');

  const badRate = evaluateTimecodeToFrames(
    applyTimecodeToFramesEdit(createDefaultInput(), {
      rateId: 'custom',
      customFps: '0',
    }),
  );
  assert(badRate.result == null, 'zero fps rejected');
}

// TEST 10 — dynamic default + FAQ example 01:31:50:18 @ 24
{
  const def = evaluateTimecodeToFrames(createDefaultInput());
  assert(def.result != null && def.result.totalFrames === 853, 'default 853');

  const long = evaluateTimecodeToFrames(
    applyTimecodeToFramesEdit(createDefaultInput(), {
      hours: '1',
      minutes: '31',
      seconds: '50',
      frames: '18',
    }),
  );
  assert(long.result != null, 'long TC');
  // ((1*3600+31*60+50)*24)+18 = (3600+1860+50)*24+18 = 5510*24+18 = 132240+18 = 132258
  assert(long.result!.totalFrames === 132258, `got ${long.result!.totalFrames}`);

  const at30 = evaluateTimecodeToFrames(
    applyTimecodeToFramesEdit(createDefaultInput(), { rateId: '30' }),
  );
  assert(at30.result!.totalFrames === 35 * 30 + 13, '30 fps same TC');
}

// TEST 11 — formatting / large counts
{
  const hour60 = evaluateTimecodeToFrames(
    applyTimecodeToFramesEdit(createDefaultInput(), {
      rateId: '60',
      hours: '1',
      minutes: '0',
      seconds: '0',
      frames: '0',
    }),
  );
  assert(hour60.result!.totalFrames === 216000, '216000');
  assert(
    hour60.result!.summaryText.includes('216000'),
    'summary has raw frame count',
  );
}

{
  const spec = resolveFrameRate(WORKED_EXAMPLE.inputs.rateId, null)!;
  const worked = buildTimecodeToFramesResult({
    hours: WORKED_EXAMPLE.inputs.hours,
    minutes: WORKED_EXAMPLE.inputs.minutes,
    seconds: WORKED_EXAMPLE.inputs.seconds,
    tcFrames: WORKED_EXAMPLE.inputs.tcFrames,
    spec,
    tcMode: WORKED_EXAMPLE.inputs.tcMode,
  });
  assert(worked != null, 'worked example result');
  assert(worked!.timecode === WORKED_EXAMPLE.outputs.timecode, 'timecode');
  assert(worked!.totalFrames === WORKED_EXAMPLE.outputs.totalFrames, 'frames');
  assert(worked!.frameIndex === WORKED_EXAMPLE.outputs.frameIndex, 'index');
  assert(worked!.fps === WORKED_EXAMPLE.outputs.fps, 'fps');
  assert(worked!.fpsLabel === WORKED_EXAMPLE.outputs.fpsLabel, 'fpsLabel');
  assert(worked!.nominal === WORKED_EXAMPLE.outputs.nominal, 'nominal');
  assert(worked!.tcMode === WORKED_EXAMPLE.outputs.tcMode, 'mode');
  assert(
    worked!.elapsedSecondsNominal === WORKED_EXAMPLE.outputs.elapsedSecondsNominal,
    'elapsed',
  );
  approx(
    worked!.durationSecondsExact,
    WORKED_EXAMPLE.outputs.durationSecondsExact,
    1e-6,
    'duration',
  );
  assert(
    worked!.summaryText === WORKED_EXAMPLE.outputs.summaryText,
    'summary',
  );
}

console.log('timecode-to-frames calculation.test.ts: all fixtures passed');
