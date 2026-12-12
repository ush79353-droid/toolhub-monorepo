/**
 * Independent mathematical fixtures for Time Lapse Calculator.
 * Run: npx tsx src/tools/calculators/time-lapse/calculation.test.ts
 */

import {
  buildTimeLapseResult,
  bytesToStorage,
  captureIntervalSeconds,
  fromSeconds,
  memoryBytes,
  photoCount,
  storageToBytes,
  toSeconds,
} from './calculation';
import { applyTimeLapseEdit, evaluateTimeLapse } from './validation';
import { BYTES_PER_MB, createDefaultInput } from './types';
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

// TEST 1 — basic
assert(photoCount(30, 24) === 720, '720 photos');

// TEST 2 — one-minute clip
assert(photoCount(60, 24) === 1440, '1440 photos');

// TEST 3 — 30 fps
assert(photoCount(30, 30) === 900, '900 photos');

// TEST 4 — capture interval
approx(captureIntervalSeconds(1800, 720), 2.5, 1e-12, '2.5 s interval');

// TEST 5 — memory
{
  const bytes = memoryBytes(720, 5 * BYTES_PER_MB);
  approx(bytesToStorage(bytes, 'MB'), 3600, 1e-9, '3600 MB');
  approx(bytesToStorage(bytes, 'GB'), 3600 / 1024, 1e-9, '~3.5156 GB');
}

// TEST 6 — large
assert(photoCount(300, 30) === 9000, '9000 photos');

// TEST 7 — zero / invalid via evaluate
{
  const z = evaluateTimeLapse(
    applyTimeLapseEdit(createDefaultInput(), { clipLength: '0' }),
  );
  assert(z.result == null, 'zero clip rejected');
}

// TEST 8 — invalid negatives
{
  const neg = evaluateTimeLapse(
    applyTimeLapseEdit(createDefaultInput(), { recordingTime: '-10' }),
  );
  assert(neg.result == null, 'negative recording rejected');
  const negFps = evaluateTimeLapse(
    applyTimeLapseEdit(createDefaultInput(), {
      fpsPreset: 'custom',
      customFps: '-24',
    }),
  );
  assert(negFps.result == null, 'negative fps rejected');
  const negImg = evaluateTimeLapse(
    applyTimeLapseEdit(createDefaultInput(), { imageSize: '-1' }),
  );
  assert(negImg.result == null, 'negative image size rejected');
}

// TEST 9 — unit conversions
{
  approx(toSeconds(1, 'min'), 60, 1e-12, '1 min');
  approx(toSeconds(1, 'h'), 3600, 1e-12, '1 h');
  approx(toSeconds(1, 'd'), 86400, 1e-12, '1 d');
  approx(fromSeconds(120, 'min'), 2, 1e-12, '120 s → 2 min');
  approx(storageToBytes(1, 'KB'), 1024, 1e-12, '1 KB');
  approx(storageToBytes(1, 'MB'), 1024 ** 2, 1e-12, '1 MB');
  approx(storageToBytes(1, 'GB'), 1024 ** 3, 1e-12, '1 GB');
  approx(bytesToStorage(1024 ** 2, 'KB'), 1024, 1e-12, 'MB→KB');
}

// TEST 10 — dynamic default
{
  const ev = evaluateTimeLapse(createDefaultInput());
  assert(ev.result != null, 'default evaluates');
  assert(ev.result!.photoCount === 720, 'default photos');
  approx(ev.result!.captureIntervalSeconds, 2.5, 1e-12, 'default interval');
  approx(ev.result!.memoryMb, 3600, 1e-6, 'default memory MB');
  approx(ev.result!.memoryGb, 3600 / 1024, 1e-9, 'default memory GB');

  const longer = evaluateTimeLapse(
    applyTimeLapseEdit(createDefaultInput(), { clipLength: '60' }),
  );
  assert(longer.result!.photoCount === 1440, '60s clip');
  approx(longer.result!.captureIntervalSeconds, 1800 / 1440, 1e-12, 'interval');
}

// TEST 11 — rounding ceil
{
  assert(photoCount(10.1, 24) === Math.ceil(10.1 * 24), 'ceil photos');
  assert(Number.isInteger(photoCount(30, 24)), 'integer photos');
}

{
  const worked = buildTimeLapseResult({ ...WORKED_EXAMPLE.inputs });
  assert(worked.photoCount === WORKED_EXAMPLE.outputs.photoCount, 'worked photos');
  assert(
    Math.abs(worked.captureIntervalSeconds - WORKED_EXAMPLE.outputs.captureIntervalSeconds) < 1e-6,
    'worked interval',
  );
  assert(worked.memoryBytes === WORKED_EXAMPLE.outputs.memoryBytes, 'worked memoryBytes');
  assert(worked.memoryMb === WORKED_EXAMPLE.outputs.memoryMb, 'worked memoryMb');
  assert(
    Math.abs(worked.memoryGb - WORKED_EXAMPLE.outputs.memoryGb) < 1e-6,
    'worked memoryGb',
  );
  assert(worked.summaryText === WORKED_EXAMPLE.outputs.summaryText, 'worked summary');
}

console.log('time-lapse calculation.test.ts: all fixtures passed');
