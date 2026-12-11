/**
 * Independent fixtures for Image File Size Calculator.
 * Run: npx tsx src/tools/calculators/image-file-size/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  bitsPerPixelFromChannels,
  bitsToBytes,
  buildImageFileSizeResult,
  bytesToUnit,
  pickDefaultSizeUnit,
  resolveBitsPerPixel,
  totalPixels,
  uncompressedBits,
} from './calculation';
import { createDefaultInput } from './types';
import {
  evaluateImageFileSize,
  validateImageFileSizeInput,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-6) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — 640 × 480, 24-bit
{
  const w = 640;
  const h = 480;
  const bpp = 24;
  assert.equal(totalPixels(w, h), 307_200);
  assert.equal(uncompressedBits(w, h, bpp), 7_372_800);
  assert.equal(bitsToBytes(7_372_800), 921_600);
  approx(bytesToUnit(921_600, 'KiB'), 900, 1e-9);
  approx(bytesToUnit(921_600, 'MiB'), 921_600 / 1024 ** 2, 1e-9);
  approx(bytesToUnit(921_600, 'MiB'), 0.87890625, 1e-9);
}

// TEST 2 — Full HD 24-bit
{
  const bits = uncompressedBits(1920, 1080, 24);
  const bytes = bitsToBytes(bits);
  assert.equal(totalPixels(1920, 1080), 2_073_600);
  assert.equal(bytes, 6_220_800);
  approx(bytesToUnit(bytes, 'MiB'), 6_220_800 / 1024 ** 2, 1e-9);
}

// TEST 3 — Full HD 32-bit
{
  const bytes = bitsToBytes(uncompressedBits(1920, 1080, 32));
  assert.equal(bytes, 8_294_400);
  approx(bytesToUnit(bytes, 'MiB'), 8_294_400 / 1024 ** 2, 1e-9);
}

// TEST 4 — 4K 24-bit
{
  assert.equal(totalPixels(3840, 2160), 8_294_400);
  assert.equal(bitsToBytes(uncompressedBits(3840, 2160, 24)), 24_883_200);
  approx(bytesToUnit(24_883_200, 'MiB'), 24_883_200 / 1024 ** 2, 1e-9);
}

// TEST 5 — 1-bit
{
  assert.equal(uncompressedBits(1000, 1000, 1), 1_000_000);
  assert.equal(bitsToBytes(1_000_000), 125_000);
}

// TEST 6 — Unit conversions
{
  const bytes = 1024 ** 3;
  assert.equal(bytesToUnit(bytes, 'bits'), bytes * 8);
  assert.equal(bytesToUnit(bytes, 'bytes'), bytes);
  assert.equal(bytesToUnit(bytes, 'KiB'), 1024 ** 2);
  assert.equal(bytesToUnit(bytes, 'MiB'), 1024);
  assert.equal(bytesToUnit(bytes, 'GiB'), 1);
  approx(bytesToUnit(1_000_000, 'KB'), 1000, 1e-9);
  approx(bytesToUnit(1_000_000, 'MB'), 1, 1e-9);
  approx(bytesToUnit(1e9, 'GB'), 1, 1e-9);
  assert.equal(pickDefaultSizeUnit(500), 'bytes');
  assert.equal(pickDefaultSizeUnit(2048), 'KiB');
  assert.equal(pickDefaultSizeUnit(3 * 1024 ** 2), 'MiB');
}

// TEST 7 — Color channels (no double-count)
{
  assert.equal(bitsPerPixelFromChannels(8, 1), 8);
  assert.equal(bitsPerPixelFromChannels(8, 3), 24);
  assert.equal(bitsPerPixelFromChannels(8, 4), 32);
  assert.equal(bitsPerPixelFromChannels(16, 3), 48);

  assert.equal(
    resolveBitsPerPixel({
      colorMode: 'preset-bpp',
      bitDepthPreset: '24',
      customBitsPerPixel: null,
      bitsPerChannel: 8,
      channels: 3,
    }),
    24,
  );

  assert.equal(
    resolveBitsPerPixel({
      colorMode: 'rgb',
      bitDepthPreset: '24',
      customBitsPerPixel: null,
      bitsPerChannel: 8,
      channels: null,
    }),
    24,
  );

  assert.equal(
    resolveBitsPerPixel({
      colorMode: 'rgba',
      bitDepthPreset: '32',
      customBitsPerPixel: null,
      bitsPerChannel: 8,
      channels: null,
    }),
    32,
  );

  assert.equal(
    resolveBitsPerPixel({
      colorMode: 'rgb',
      bitDepthPreset: 'custom',
      customBitsPerPixel: null,
      bitsPerChannel: 16,
      channels: null,
    }),
    48,
  );
}

// TEST 8 — Invalid inputs
{
  const bad = validateImageFileSizeInput({
    ...createDefaultInput(),
    widthPx: '0',
    heightPx: '-10',
    customBitsPerPixel: '0',
    bitDepthPreset: 'custom',
  });
  assert.ok(bad.widthPx);
  assert.ok(bad.heightPx);
  assert.ok(bad.customBitsPerPixel);

  const frac = validateImageFileSizeInput({
    ...createDefaultInput(),
    widthPx: '640.5',
  });
  assert.ok(frac.widthPx);

  const evaled = evaluateImageFileSize({
    ...createDefaultInput(),
    widthPx: '',
  });
  assert.equal(evaled.result, null);
}

// TEST 9 — Dynamic evaluate happy path + resolution does not change size
{
  const a = evaluateImageFileSize(createDefaultInput());
  assert.ok(a.result);
  assert.equal(a.result!.totalBytes, 921_600);
  approx(a.result!.kib, 900, 1e-9);

  const b = evaluateImageFileSize({
    ...createDefaultInput(),
    resolution: '300',
  });
  assert.ok(b.result);
  assert.equal(b.result!.totalBytes, a.result!.totalBytes);
  assert.ok(b.result!.printWidth != null);
  approx(b.result!.printWidth!, 640 / 300, 1e-9);
}

// TEST 10 — Precision / channel path equals preset bpp
{
  const preset = evaluateImageFileSize({
    ...createDefaultInput(),
    colorMode: 'preset-bpp',
    bitDepthPreset: '24',
  });
  const rgb = evaluateImageFileSize({
    ...createDefaultInput(),
    colorMode: 'rgb',
    bitsPerChannel: '8',
  });
  assert.equal(preset.result!.totalBytes, rgb.result!.totalBytes);
  assert.ok(!Number.isNaN(preset.result!.totalBits));
  assert.ok(Number.isFinite(preset.result!.mib));
}

{
  const example = buildImageFileSizeResult(WORKED_EXAMPLE.inputs);
  assert.equal(example.totalPixels, WORKED_EXAMPLE.outputs.totalPixels);
  assert.equal(example.totalBits, WORKED_EXAMPLE.outputs.totalBits);
  assert.equal(example.totalBytes, WORKED_EXAMPLE.outputs.totalBytes);
  assert.ok(Math.abs(example.kib - WORKED_EXAMPLE.outputs.kib) < 1e-6);
  assert.ok(Math.abs(example.mib - WORKED_EXAMPLE.outputs.mib) < 1e-6);
  assert.ok(
    Math.abs(example.primaryValue - WORKED_EXAMPLE.outputs.primaryValue) < 1e-6,
  );
  assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  assert.equal(example.colorModeLabel, WORKED_EXAMPLE.outputs.colorModeLabel);
  assert.equal(example.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('image-file-size calculation.test.ts: ok');
