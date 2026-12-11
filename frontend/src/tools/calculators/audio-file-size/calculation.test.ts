import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculatePcmAudioSize,
  durationToSeconds,
  formatBitRate,
  formatFileSize,
  pcmBitRateBps,
  pcmTotalBits,
  pcmTotalBytes,
} from './calculation';
import { evaluateAudioFileSize } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('PCM audio size math', () => {
  it('TEST 1 — CD stereo bit rate 1,411.2 kbps', () => {
    const bps = pcmBitRateBps(16, 44100, 2);
    assert.equal(bps, 1_411_200);
    assert.equal(formatBitRate(bps), '1411.2 kbps');
  });

  it('TEST 2 — 60 s CD quality → 10.584 MB', () => {
    const bits = pcmTotalBits(16, 44100, 60, 2);
    assert.equal(bits, 84_672_000);
    const bytes = pcmTotalBytes(bits);
    assert.equal(bytes, 10_584_000);
    assert.equal(formatFileSize(bytes, 'decimal'), '10.584 MB');
    const mib = bytes / 1024 ** 2;
    assert.ok(Math.abs(mib - 10.09368896484375) < 1e-9);
    assert.equal(formatFileSize(bytes, 'binary'), '10.0937 MiB');
  });

  it('TEST 3 — mono is half stereo', () => {
    const stereo = pcmTotalBytes(pcmTotalBits(16, 44100, 60, 2));
    const mono = pcmTotalBytes(pcmTotalBits(16, 44100, 60, 1));
    assert.equal(mono * 2, stereo);
  });

  it('TEST 4 — doubling duration doubles size', () => {
    const a = pcmTotalBytes(pcmTotalBits(16, 44100, 60, 2));
    const b = pcmTotalBytes(pcmTotalBits(16, 44100, 120, 2));
    assert.equal(b, a * 2);
  });

  it('TEST 5 — doubling sample rate doubles size', () => {
    const a = pcmTotalBytes(pcmTotalBits(16, 44100, 60, 2));
    const b = pcmTotalBytes(pcmTotalBits(16, 88200, 60, 2));
    assert.equal(b, a * 2);
  });

  it('TEST 6 — bit depth scales size', () => {
    const b16 = pcmTotalBytes(pcmTotalBits(16, 48000, 10, 2));
    const b24 = pcmTotalBytes(pcmTotalBits(24, 48000, 10, 2));
    assert.equal(b24, b16 * 1.5);
  });

  it('duration unit conversion', () => {
    assert.equal(durationToSeconds(1, 'minutes'), 60);
    assert.equal(durationToSeconds(1, 'hours'), 3600);
    assert.equal(durationToSeconds(90, 'seconds'), 90);
  });
});

describe('evaluateAudioFileSize', () => {
  it('default CD preset evaluates', () => {
    const { result, errors } = evaluateAudioFileSize(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.bitRateBps, 1_411_200);
    assert.equal(result!.totalBytes, 10_584_000);
  });

  it('rejects zero duration', () => {
    const { errors, result } = evaluateAudioFileSize({
      ...createEmptyInput(),
      duration: '0',
    });
    assert.ok(errors.duration);
    assert.equal(result, null);
  });

  it('32-bit float uses 32 bits/sample', () => {
    const r = calculatePcmAudioSize({
      bitDepthOption: '32float',
      sampleRateHz: 48000,
      durationSeconds: 1,
      channels: 1,
      unitSystem: 'decimal',
    });
    assert.equal(r.bitDepthBits, 32);
    assert.equal(r.totalBits, 32 * 48000);
  });

  it('large duration stays finite', () => {
    const { result, errors } = evaluateAudioFileSize({
      ...createEmptyInput(),
      duration: '100000',
      durationUnit: 'hours',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.ok(Number.isFinite(result!.totalBytes));
  });
});

{
  const example = calculatePcmAudioSize(WORKED_EXAMPLE.inputs);
  assert.equal(example.bitDepthBits, WORKED_EXAMPLE.outputs.bitDepthBits);
  assert.equal(example.sampleRateHz, WORKED_EXAMPLE.outputs.sampleRateHz);
  assert.equal(example.durationSeconds, WORKED_EXAMPLE.outputs.durationSeconds);
  assert.equal(example.channels, WORKED_EXAMPLE.outputs.channels);
  assert.equal(example.bitRateBps, WORKED_EXAMPLE.outputs.bitRateBps);
  assert.equal(example.totalBits, WORKED_EXAMPLE.outputs.totalBits);
  assert.equal(example.totalBytes, WORKED_EXAMPLE.outputs.totalBytes);
  assert.equal(example.bitRateLabel, WORKED_EXAMPLE.outputs.bitRateLabel);
  assert.equal(example.fileSizeLabel, WORKED_EXAMPLE.outputs.fileSizeLabel);
  assert.equal(example.unitSystemLabel, WORKED_EXAMPLE.outputs.unitSystemLabel);
}
