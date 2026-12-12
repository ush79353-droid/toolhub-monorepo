/**
 * Independent fixtures for Video File Size Calculator (by format).
 * Run: npx tsx src/tools/calculators/video-file-size-by-format/calculation.test.ts
 */

import {
  bytesToGb,
  bytesToMb,
  durationFromHms,
  fileSizeBytesFromBitrate,
  frameCount,
  getFormatProfile,
  scaledVideoBitrateBps,
  withOverhead,
} from './calculation';
import {
  applyVideoFileSizeByFormatEdit,
  evaluateVideoFileSizeByFormat,
} from './validation';
import { BYTES_PER_MIB, createDefaultInput, FORMAT_PROFILES } from './types';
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

// TEST 1 — bitrate only 8 Mbps × 60 s
{
  const bytes = fileSizeBytesFromBitrate(8_000_000, 60);
  assert(bytes === 60_000_000, '60e6 bytes');
  approx(bytesToMb(bytes), 60, 1e-9, '60 MB');
}

// TEST 2 — video + audio
{
  const bytes = fileSizeBytesFromBitrate(8_000_000 + 320_000, 60);
  assert(bytes === 62_400_000, '62.4e6');
  approx(bytesToMb(bytes), 62.4, 1e-9, '62.4 MB');
}

// TEST 3 — two-hour 5 Mbps
{
  const bytes = fileSizeBytesFromBitrate(5_000_000, 7200);
  assert(bytes === 4_500_000_000, '4.5e9');
  approx(bytesToGb(bytes), 4.5, 1e-9, '4.5 GB');
}

// TEST 4 — frame count
assert(frameCount(30, 60) === 1800, '1800 frames');

// TEST 5 — duration conversion
{
  approx(durationFromHms(0, 1, 0), 60, 1e-12, '1 min');
  approx(durationFromHms(1, 0, 0), 3600, 1e-12, '1 h');
  approx(durationFromHms(1, 30, 0), 5400, 1e-12, '1h30');
  assert(Number.isNaN(durationFromHms(0, 60, 0)), 'bad minutes');
}

// TEST 6 — storage conversion MiB
{
  approx(60_000_000 / BYTES_PER_MIB, 60_000_000 / (1024 * 1024), 1e-12, 'MiB');
}

// TEST 7 — format switching
{
  const a = evaluateVideoFileSizeByFormat(createDefaultInput());
  const b = evaluateVideoFileSizeByFormat(
    applyVideoFileSizeByFormatEdit(createDefaultInput(), {
      formatId: 'h265-4k',
    }),
  );
  assert(a.result != null && b.result != null, 'both');
  assert(a.result!.formatId !== b.result!.formatId, 'different profiles');
  assert(
    Math.abs(a.result!.estimatedBytes - b.result!.estimatedBytes) > 1,
    'size changes',
  );
  assert(FORMAT_PROFILES.length >= 8, 'profiles');
}

// TEST 8 — invalid
{
  assert(
    evaluateVideoFileSizeByFormat(
      applyVideoFileSizeByFormatEdit(createDefaultInput(), {
        hours: '0',
        minutes: '0',
        seconds: '0',
      }),
    ).result == null,
    'zero duration',
  );
  assert(
    evaluateVideoFileSizeByFormat(
      applyVideoFileSizeByFormatEdit(createDefaultInput(), {
        fpsPreset: 'custom',
        customFps: '0',
      }),
    ).result == null,
    'zero fps',
  );
  assert(
    evaluateVideoFileSizeByFormat(
      applyVideoFileSizeByFormatEdit(createDefaultInput(), { minutes: '-1' }),
    ).result == null,
    'neg',
  );
}

// TEST 9 — dynamic FPS scales bitrate
{
  const p = getFormatProfile('h264-1080p-iphone')!;
  const at30 = scaledVideoBitrateBps(p, 30);
  const at60 = scaledVideoBitrateBps(p, 60);
  approx(at30, 8_000_000, 1e-6, '8 Mbps @30');
  approx(at60, 16_000_000, 1e-6, '16 Mbps @60');
  const longer = evaluateVideoFileSizeByFormat(
    applyVideoFileSizeByFormatEdit(createDefaultInput(), { minutes: '2' }),
  );
  const base = evaluateVideoFileSizeByFormat(createDefaultInput());
  approx(
    longer.result!.estimatedBytes / base.result!.estimatedBytes,
    2,
    1e-9,
    '2× duration',
  );
}

// TEST 10 — estimate label / overhead
{
  const payload = 60_000_000;
  approx(withOverhead(payload, 0.01), 60_600_000, 1e-6, '1% overhead');
  const ev = evaluateVideoFileSizeByFormat(createDefaultInput());
  assert(ev.result != null, 'default');
  assert(ev.result!.summaryText.startsWith('Est.'), 'est label');
  assert(ev.result!.mb > 0 && ev.result!.mib > 0, 'decimal+binary');
}

{
  const worked = evaluateVideoFileSizeByFormat({
    ...createDefaultInput(),
    formatId: WORKED_EXAMPLE.inputs.formatId,
    hours: WORKED_EXAMPLE.inputs.hours,
    minutes: WORKED_EXAMPLE.inputs.minutes,
    seconds: WORKED_EXAMPLE.inputs.seconds,
    fpsPreset: WORKED_EXAMPLE.inputs.fpsPreset,
  }).result!;
  assert(
    worked.durationSeconds === WORKED_EXAMPLE.outputs.durationSeconds,
    'worked duration',
  );
  assert(worked.fps === WORKED_EXAMPLE.outputs.fps, 'worked fps');
  assert(
    worked.estimatedBytes === WORKED_EXAMPLE.outputs.estimatedBytes,
    'worked bytes',
  );
  assert(
    Math.abs(worked.mb - WORKED_EXAMPLE.outputs.mb) < 1e-6,
    'worked mb',
  );
  assert(
    worked.summaryText === WORKED_EXAMPLE.outputs.summaryText,
    'worked summary',
  );
}

console.log(
  'video-file-size-by-format calculation.test.ts: all fixtures passed',
);
