/**
 * Independent fixtures for Video Frame Size Calculator.
 * Run: npx tsx src/tools/calculators/video-frame-size/calculation.test.ts
 */

import {
  bytesToUnit,
  durationFromHms,
  frameSizeBytes,
  totalFrames,
  videoSizeBytes,
} from './calculation';
import {
  applyVideoFrameSizeEdit,
  evaluateVideoFrameSize,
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

// TEST 1 — default frame size 1920×1080×24
{
  const b = frameSizeBytes(1920, 1080, 24);
  assert(b === 6_220_800, '6220800 bytes');
  approx(bytesToUnit(b, 'MB'), 6.2208, 1e-9, '6.2208 MB');
  approx(bytesToUnit(b, 'MiB'), 6_220_800 / (1024 * 1024), 1e-9, 'MiB');
}

// TEST 2 — 4K
{
  const b = frameSizeBytes(3840, 2160, 24);
  assert(b === 24_883_200, '4K bytes');
  approx(bytesToUnit(b, 'MB'), 24.8832, 1e-9, '24.8832 MB');
}

// TEST 3 — total frames
assert(totalFrames(24, 60) === 1440, '1440 frames');

// TEST 4 — one-minute 1080p24
{
  const frame = frameSizeBytes(1920, 1080, 24);
  const total = videoSizeBytes(frame, 24, 60);
  assert(total === 8_957_952_000, '8957952000');
}

// TEST 5 — 640×480 @30 ×1s
{
  const frame = frameSizeBytes(640, 480, 24);
  assert(frame === 921_600, 'frame');
  assert(videoSizeBytes(frame, 30, 1) === 27_648_000, 'total');
}

// TEST 6 — FPS changes total, not frame
{
  const frame = frameSizeBytes(1920, 1080, 24);
  const a = videoSizeBytes(frame, 24, 60);
  const b = videoSizeBytes(frame, 30, 60);
  assert(a !== b, 'total changes');
  assert(frameSizeBytes(1920, 1080, 24) === frame, 'frame same');
}

// TEST 7 — color depth proportional
{
  const a = frameSizeBytes(100, 100, 24);
  const b = frameSizeBytes(100, 100, 48);
  assert(b === a * 2, '2× depth');
}

// TEST 8 — resolution
{
  const a = frameSizeBytes(1920, 1080, 24);
  const b = frameSizeBytes(1280, 720, 24);
  approx(a / b, 2.25, 1e-9, '2.25× pixels');
}

// TEST 9 — duration
{
  approx(durationFromHms(1, 30, 0), 5400, 1e-12, '1h30');
  assert(Number.isNaN(durationFromHms(0, 60, 0)), 'bad min');
}

// TEST 10 — storage conversions
{
  approx(bytesToUnit(1_000_000, 'MB'), 1, 1e-12, '1 MB');
  approx(bytesToUnit(1_048_576, 'MiB'), 1, 1e-12, '1 MiB');
  approx(bytesToUnit(1_000_000_000, 'GB'), 1, 1e-12, '1 GB');
}

// TEST 11 — invalid
{
  assert(
    evaluateVideoFrameSize(
      applyVideoFrameSizeEdit(createDefaultInput(), { width: '0' }),
    ).result == null,
    'zero w',
  );
  assert(
    evaluateVideoFrameSize(
      applyVideoFrameSizeEdit(createDefaultInput(), { height: '-10' }),
    ).result == null,
    'neg h',
  );
  assert(
    evaluateVideoFrameSize(
      applyVideoFrameSizeEdit(createDefaultInput(), {
        fpsPreset: 'custom',
        customFps: '0',
      }),
    ).result == null,
    'fps 0',
  );
  assert(
    evaluateVideoFrameSize(
      applyVideoFrameSizeEdit(createDefaultInput(), {
        hours: '0',
        minutes: '0',
        seconds: '0',
      }),
    ).result == null,
    'zero dur',
  );
}

// Default evaluate
{
  const ev = evaluateVideoFrameSize(createDefaultInput());
  assert(ev.result != null, 'default');
  assert(ev.result!.frameBytes === 6_220_800, 'default frame');
  assert(ev.result!.totalBytes === 8_957_952_000, 'default 1 min');
}

{
  const worked = evaluateVideoFrameSize({
    ...createDefaultInput(),
    ...WORKED_EXAMPLE.inputs,
  }).result!;
  assert(
    worked.frameBytes === WORKED_EXAMPLE.outputs.frameBytes,
    'worked frame bytes',
  );
  assert(
    worked.totalBytes === WORKED_EXAMPLE.outputs.totalBytes,
    'worked total bytes',
  );
  assert(
    worked.frameDisplay === WORKED_EXAMPLE.outputs.frameDisplay,
    'worked frame display',
  );
  assert(
    worked.totalDisplay === WORKED_EXAMPLE.outputs.totalDisplay,
    'worked total display',
  );
}

console.log('video-frame-size calculation.test.ts: all fixtures passed');
