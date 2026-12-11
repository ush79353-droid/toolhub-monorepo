import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateTransferSpeed,
  calculateTransferTime,
  calculateTransferredData,
  convertFileSizeToBytes,
  convertSpeedToBitsPerSecond,
  formatTransferDuration,
  generateDataTransferResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateDataTransfer } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('data transfer formulas (SI)', () => {
  it('600 MB @ 15 Mbps → 320 s', () => {
    const bytes = convertFileSizeToBytes(600, 'MB');
    const bps = convertSpeedToBitsPerSecond(15, 'Mbit/s');
    assert.equal(calculateTransferTime(bytes, bps), 320);
  });

  it('1 GB @ 100 Mbps → 80 s', () => {
    const bytes = convertFileSizeToBytes(1, 'GB');
    const bps = convertSpeedToBitsPerSecond(100, 'Mbit/s');
    assert.equal(calculateTransferTime(bytes, bps), 80);
  });

  it('100 MB @ 10 MB/s → 10 s', () => {
    const bytes = convertFileSizeToBytes(100, 'MB');
    const bps = convertSpeedToBitsPerSecond(10, 'MB/s');
    assert.equal(calculateTransferTime(bytes, bps), 10);
  });

  it('1 GB in 100 s → 80 Mbps', () => {
    const bytes = convertFileSizeToBytes(1, 'GB');
    assert.equal(calculateTransferSpeed(bytes, 100), 80e6);
  });

  it('500 MB in 50 s → 80 Mbps', () => {
    const bytes = convertFileSizeToBytes(500, 'MB');
    assert.equal(calculateTransferSpeed(bytes, 50), 80e6);
  });

  it('100 Mbps × 60 s → 750 MB', () => {
    const bps = convertSpeedToBitsPerSecond(100, 'Mbit/s');
    assert.equal(calculateTransferredData(bps, 60), 750e6);
  });

  it('10 MB/s × 30 s → 300 MB', () => {
    const bps = convertSpeedToBitsPerSecond(10, 'MB/s');
    assert.equal(calculateTransferredData(bps, 30), 300e6);
  });

  it('IEC MiB ≠ SI MB', () => {
    assert.equal(convertFileSizeToBytes(1, 'MiB'), 1048576);
    assert.equal(convertFileSizeToBytes(1, 'MB'), 1e6);
  });
});

describe('validation defaults', () => {
  it('600 MB @ 15 Mbps → 320 s', () => {
    const { result, errors } = evaluateDataTransfer(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.timeSeconds, 320);
  });
});

describe('worked example', () => {
  it('matches WORKED_EXAMPLE literals', () => {
    const bytes = convertFileSizeToBytes(
      WORKED_EXAMPLE.inputs.fileSize,
      WORKED_EXAMPLE.inputs.fileSizeUnit,
    );
    const bps = convertSpeedToBitsPerSecond(
      WORKED_EXAMPLE.inputs.speed,
      WORKED_EXAMPLE.inputs.speedUnit,
    );
    const timeSeconds = calculateTransferTime(bytes, bps);
    assert.equal(timeSeconds, WORKED_EXAMPLE.outputs.timeSeconds);
    assert.equal(
      formatTransferDuration(timeSeconds),
      WORKED_EXAMPLE.outputs.displayTime,
    );
    const full = generateDataTransferResult({
      solveFor: 'time',
      sizeBytes: bytes,
      speedBps: bps,
      timeSeconds: 0,
      fileSizeUnit: WORKED_EXAMPLE.inputs.fileSizeUnit,
      speedUnit: WORKED_EXAMPLE.inputs.speedUnit,
    });
    assert.equal(full.timeSeconds, WORKED_EXAMPLE.outputs.timeSeconds);
    assert.equal(full.displayTime, WORKED_EXAMPLE.outputs.displayTime);
  });
});
