import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDownloadSpeed,
  calculateDownloadTime,
  calculateTransferredData,
  convertFileSizeToBytes,
  convertSpeedToBitsPerSecond,
  formatBandwidth,
} from './calculation';
import { evaluateBandwidth } from './validation';
import { createEmptyInput } from './types';

describe('formulas (SI decimal)', () => {
  it('100 MB at 100 Mbps → 8 s', () => {
    const bytes = convertFileSizeToBytes(100, 'MB');
    const bps = convertSpeedToBitsPerSecond(100, 'Mbit/s');
    assert.equal(calculateDownloadTime(bytes, bps), 8);
  });

  it('500 MB at 100 Mbps → 40 s', () => {
    const bytes = convertFileSizeToBytes(500, 'MB');
    const bps = convertSpeedToBitsPerSecond(100, 'Mbit/s');
    assert.equal(calculateDownloadTime(bytes, bps), 40);
  });

  it('1 GB at 100 Mbps → 80 s', () => {
    const bytes = convertFileSizeToBytes(1, 'GB');
    const bps = convertSpeedToBitsPerSecond(100, 'Mbit/s');
    assert.equal(calculateDownloadTime(bytes, bps), 80);
  });

  it('100 MB at 50 Mbps → 16 s', () => {
    const bytes = convertFileSizeToBytes(100, 'MB');
    const bps = convertSpeedToBitsPerSecond(50, 'Mbit/s');
    assert.equal(calculateDownloadTime(bytes, bps), 16);
  });

  it('500 MB in 40 s → 100 Mbps', () => {
    const bytes = convertFileSizeToBytes(500, 'MB');
    const bps = calculateDownloadSpeed(bytes, 40);
    assert.equal(bps, 100e6);
  });

  it('50 Mbps for 60 s → 375 MB', () => {
    const bps = convertSpeedToBitsPerSecond(50, 'Mbit/s');
    const bytes = calculateTransferredData(bps, 60);
    assert.equal(bytes, 375e6);
  });

  it('100 Mbps → 12.5 MB/s', () => {
    const bps = convertSpeedToBitsPerSecond(100, 'Mbit/s');
    assert.equal(bps / 8 / 1e6, 12.5);
    assert.equal(formatBandwidth(bps), '100 Mbit/s');
  });
});

describe('validation defaults', () => {
  it('100 MB / 100 Mbps solve time → 8 seconds', () => {
    const { result, errors } = evaluateBandwidth(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.timeSeconds, 8);
    assert.equal(result?.displayTime, '8 seconds');
  });
});
