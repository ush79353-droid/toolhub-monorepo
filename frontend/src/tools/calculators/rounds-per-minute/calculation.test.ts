import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateRPM,
  convertTimeToSeconds,
  formatRPMResult,
  generateRpmResult,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateRpm } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('rounds-per-minute-calculator', () => {
  it('90 rounds / 1 minute = 90 RPM', () => {
    assert.equal(calculateRPM(90, 1, 'minutes'), 90);
    const r = generateRpmResult({
      rounds: 90,
      time: 1,
      timeUnit: 'minutes',
    });
    assert.equal(r.rpm, 90);
    assert.equal(r.rpmDisplay, '90');
  });

  it('120 rounds / 2 minutes = 60 RPM', () => {
    assert.equal(calculateRPM(120, 2, 'minutes'), 60);
  });

  it('60 rounds / 30 seconds = 120 RPM', () => {
    assert.equal(convertTimeToSeconds(30, 'seconds'), 30);
    assert.equal(calculateRPM(60, 30, 'seconds'), 120);
  });

  it('300 rounds / 0.5 hours = 10 RPM', () => {
    assert.equal(convertTimeToSeconds(0.5, 'hours'), 1800);
    assert.equal(calculateRPM(300, 0.5, 'hours'), 10);
  });

  it('evaluate demo fixture and reject invalids', () => {
    const ok = evaluateRpm(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.rpm, 90);

    const blank = evaluateRpm(createBlankInput());
    assert.equal(blank.result, null);
    assert.match(blank.errors.rounds ?? '', /rounds/);
    assert.match(blank.errors.time ?? '', /time/);

    const zero = evaluateRpm({
      rounds: '0',
      time: '1',
      timeUnit: 'minutes',
    });
    assert.equal(zero.result, null);
    assert.match(zero.errors.rounds ?? '', /greater than zero/);

    const negTime = evaluateRpm({
      rounds: '10',
      time: '-1',
      timeUnit: 'seconds',
    });
    assert.equal(negTime.result, null);

    assert.equal(formatRPMResult(90.123456), '90.123');
    assert.equal(formatRPMResult(5.12345), '5.1235');
  });
});

{
  const r = generateRpmResult(WORKED_EXAMPLE.inputs);
  assert.equal(r.timeSeconds, WORKED_EXAMPLE.outputs.timeSeconds);
  assert.equal(r.rpm, WORKED_EXAMPLE.outputs.rpm);
  assert.equal(r.rpmDisplay, WORKED_EXAMPLE.outputs.rpmDisplay);
  assert.equal(r.timeUnitLabel, WORKED_EXAMPLE.outputs.timeUnitLabel);
}
