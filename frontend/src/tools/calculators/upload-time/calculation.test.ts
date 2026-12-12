import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateUploadTime,
  convertFileSizeToBinaryMB,
  convertFileSizeUnitValue,
  convertMbpsToMBps,
  convertUploadSpeedToDecimalMBps,
  formatUploadDuration,
  generateUploadTimeResult,
  splitUploadDuration,
} from './calculation';
import { evaluateUploadTime } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('mathematical fixtures', () => {
  it('40 MB / 2 MB/s → 20 s', () => {
    const mb = convertFileSizeToBinaryMB(40, 'MB');
    const speed = convertUploadSpeedToDecimalMBps(2, 'MB/s');
    assert.equal(mb, 40);
    assert.equal(speed, 2);
    assert.equal(calculateUploadTime(mb, speed), 20);
  });

  it('2 GB / 10 Mbps → 1638.4 s ≈ 27m 18s', () => {
    const mb = convertFileSizeToBinaryMB(2, 'GB');
    assert.equal(mb, 2048);
    assert.equal(convertMbpsToMBps(10), 1.25);
    const speed = convertUploadSpeedToDecimalMBps(10, 'Mbps');
    assert.equal(speed, 1.25);
    const t = calculateUploadTime(mb, speed);
    assert.equal(t, 1638.4);
    const parts = splitUploadDuration(t);
    assert.equal(parts.hours, 0);
    assert.equal(parts.minutes, 27);
    assert.equal(Math.round(parts.seconds), 18);
  });

  it('100 GB / 50 Mbps → 16384 s = 4h 33m 4s', () => {
    const mb = convertFileSizeToBinaryMB(100, 'GB');
    assert.equal(mb, 102400);
    const speed = convertUploadSpeedToDecimalMBps(50, 'Mbps');
    assert.equal(speed, 6.25);
    const t = calculateUploadTime(mb, speed);
    assert.equal(t, 16384);
    const parts = splitUploadDuration(t);
    assert.equal(parts.hours, 4);
    assert.equal(parts.minutes, 33);
    assert.equal(parts.seconds, 4);
    assert.equal(
      formatUploadDuration(t),
      '4 hours, 33 minutes, 4 seconds'
    );
  });
});

describe('unit preserve + defaults', () => {
  it('1024 KB → 1 MB when switching units', () => {
    assert.equal(convertFileSizeUnitValue(1024, 'KB', 'MB'), 1);
  });

  it('default 40 MB @ 2 MB/s evaluates to 20 s', () => {
    const { result, errors } = evaluateUploadTime(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.timeSeconds, 20);
    assert.equal(result?.displaySeconds, '20');
  });

  it('rejects zero upload speed', () => {
    const { result, errors } = evaluateUploadTime({
      fileSize: '10',
      fileSizeUnit: 'MB',
      uploadSpeed: '0',
      uploadSpeedUnit: 'Mbps',
    });
    assert.equal(result, null);
    assert.ok(errors.uploadSpeed);
  });

  it('generateUploadTimeResult is deterministic', () => {
    const a = generateUploadTimeResult({
      fileSize: 2,
      fileSizeUnit: 'GB',
      uploadSpeed: 10,
      uploadSpeedUnit: 'Mbps',
    });
    const b = generateUploadTimeResult({
      fileSize: 2,
      fileSizeUnit: 'GB',
      uploadSpeed: 10,
      uploadSpeedUnit: 'Mbps',
    });
    assert.deepEqual(a, b);
    assert.equal(a.timeSeconds, 1638.4);
  });
});

describe('WORKED_EXAMPLE', () => {
  it('matches verified literals', () => {
    const worked = generateUploadTimeResult({ ...WORKED_EXAMPLE.inputs });
    assert.equal(worked.timeSeconds, WORKED_EXAMPLE.outputs.timeSeconds);
    assert.equal(worked.displayTime, WORKED_EXAMPLE.outputs.displayTime);
    assert.equal(worked.displaySeconds, WORKED_EXAMPLE.outputs.displaySeconds);
    assert.equal(worked.summaryText, WORKED_EXAMPLE.outputs.summaryText);
  });
});
