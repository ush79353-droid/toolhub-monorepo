import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDownloadTime,
  calculateDownloadableFileSize,
  calculateRequiredDownloadSpeed,
  convertFileSizeToBytes,
  convertSpeedToBitsPerSecond,
  formatDownloadDuration,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateDownloadTime } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('download time formulas (SI)', () => {
  it('1 GB @ 100 Mbps → 80 s', () => {
    assert.equal(
      calculateDownloadTime(
        convertFileSizeToBytes(1, 'GB'),
        convertSpeedToBitsPerSecond(100, 'Mbit/s')
      ),
      80
    );
  });

  it('5 GB @ 50 Mbps → 800 s', () => {
    assert.equal(
      calculateDownloadTime(
        convertFileSizeToBytes(5, 'GB'),
        convertSpeedToBitsPerSecond(50, 'Mbit/s')
      ),
      800
    );
    assert.equal(formatDownloadDuration(800), '13 minutes 20 seconds');
  });

  it('100 MB @ 10 MB/s → 10 s', () => {
    assert.equal(
      calculateDownloadTime(
        convertFileSizeToBytes(100, 'MB'),
        convertSpeedToBitsPerSecond(10, 'MB/s')
      ),
      10
    );
  });

  it('600 MB @ 15 Mbps → 320 s', () => {
    assert.equal(
      calculateDownloadTime(
        convertFileSizeToBytes(600, 'MB'),
        convertSpeedToBitsPerSecond(15, 'Mbit/s')
      ),
      320
    );
  });

  it('1 GB in 100 s → 80 Mbps', () => {
    assert.equal(
      calculateRequiredDownloadSpeed(convertFileSizeToBytes(1, 'GB'), 100),
      80e6
    );
  });

  it('500 MB in 50 s → 80 Mbps', () => {
    assert.equal(
      calculateRequiredDownloadSpeed(convertFileSizeToBytes(500, 'MB'), 50),
      80e6
    );
  });

  it('100 Mbps × 60 s → 750 MB', () => {
    assert.equal(
      calculateDownloadableFileSize(
        convertSpeedToBitsPerSecond(100, 'Mbit/s'),
        60
      ),
      750e6
    );
  });

  it('20 GB @ 20 Mbps → 8000 s', () => {
    assert.equal(
      calculateDownloadTime(
        convertFileSizeToBytes(20, 'GB'),
        convertSpeedToBitsPerSecond(20, 'Mbit/s')
      ),
      8000
    );
  });
});

describe('validation defaults', () => {
  it('1 GB @ 100 Mbps → 80 s', () => {
    const { result, errors } = evaluateDownloadTime(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.timeSeconds, 80);
  });
});

describe('worked example', () => {
  it('locks WORKED_EXAMPLE to engine output', () => {
    const timeSeconds = calculateDownloadTime(
      convertFileSizeToBytes(
        WORKED_EXAMPLE.inputs.fileSize,
        WORKED_EXAMPLE.inputs.fileSizeUnit
      ),
      convertSpeedToBitsPerSecond(
        WORKED_EXAMPLE.inputs.speed,
        WORKED_EXAMPLE.inputs.speedUnit
      )
    );
    assert.equal(timeSeconds, WORKED_EXAMPLE.outputs.timeSeconds);
    assert.equal(
      formatDownloadDuration(timeSeconds),
      WORKED_EXAMPLE.outputs.displayTime
    );
  });
});
