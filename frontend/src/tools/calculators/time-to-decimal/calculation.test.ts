import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDecimalHours,
  calculateDecimalMinutes,
  calculateDecimalSeconds,
  convertTimeToDecimal,
  formatDecimalValue,
  validateTimeInput,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateTimeToDecimal } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('time-to-decimal-calculator', () => {
  it('zero time', () => {
    const r = convertTimeToDecimal({ hours: 0, minutes: 0, seconds: 0 });
    assert.equal(r.decimalHours, 0);
    assert.equal(r.decimalMinutes, 0);
    assert.equal(r.decimalSeconds, 0);
  });

  it('01:00:00', () => {
    const r = convertTimeToDecimal({ hours: 1, minutes: 0, seconds: 0 });
    assert.equal(r.decimalHours, 1);
    assert.equal(r.decimalMinutes, 60);
    assert.equal(r.decimalSeconds, 3600);
  });

  it('00:30:00 and 00:00:30', () => {
    const m = convertTimeToDecimal({ hours: 0, minutes: 30, seconds: 0 });
    assert.equal(m.decimalHours, 0.5);
    assert.equal(m.decimalMinutes, 30);
    const s = convertTimeToDecimal({ hours: 0, minutes: 0, seconds: 30 });
    assert.equal(s.decimalHours, 30 / 3600);
    assert.equal(s.decimalSeconds, 30);
  });

  it('screenshot fixture 02:30:35', () => {
    const r = convertTimeToDecimal({ hours: 2, minutes: 30, seconds: 35 });
    assert.equal(r.decimalSeconds, 9035);
    assert.ok(Math.abs(r.decimalHours - 2.5097222222) < 1e-9);
    assert.ok(Math.abs(r.decimalMinutes - 150.5833333333) < 1e-9);
    assert.equal(calculateDecimalSeconds({ hours: 2, minutes: 30, seconds: 35 }), 9035);
    assert.equal(calculateDecimalHours({ hours: 2, minutes: 30, seconds: 35 }), 9035 / 3600);
    assert.equal(calculateDecimalMinutes({ hours: 2, minutes: 30, seconds: 35 }), 9035 / 60);
  });

  it('10:45:15 and 23:59:59', () => {
    const a = convertTimeToDecimal({ hours: 10, minutes: 45, seconds: 15 });
    assert.equal(a.decimalSeconds, 10 * 3600 + 45 * 60 + 15);
    const b = convertTimeToDecimal({ hours: 23, minutes: 59, seconds: 59 });
    assert.equal(b.decimalSeconds, 23 * 3600 + 59 * 60 + 59);
  });

  it('large hours and unit identity', () => {
    const r = convertTimeToDecimal({ hours: 100, minutes: 0, seconds: 0 });
    assert.equal(r.decimalHours, 100);
    assert.equal(r.decimalMinutes, 6000);
    assert.equal(r.decimalSeconds, 360000);
    assert.equal(r.decimalHours * 3600, r.decimalSeconds);
    assert.equal(r.decimalMinutes * 60, r.decimalSeconds);
  });

  it('formatDecimalValue', () => {
    assert.equal(formatDecimalValue(9035), '9035');
    assert.match(formatDecimalValue(9035 / 3600), /^2\.5097222222/);
  });

  it('validateTimeInput rejects bad ranges', () => {
    assert.equal(validateTimeInput({ hours: 1, minutes: 60, seconds: 0 }), false);
    assert.equal(validateTimeInput({ hours: -1, minutes: 0, seconds: 0 }), false);
    assert.equal(validateTimeInput({ hours: 1, minutes: 0, seconds: 0 }), true);
  });

  it('evaluate defaults and empty/invalid', () => {
    const ok = evaluateTimeToDecimal(createEmptyInput());
    assert.equal(ok.result?.decimalSeconds, 9035);

    const empty = evaluateTimeToDecimal({ hours: '', minutes: '0', seconds: '0' });
    assert.ok(empty.errors.hours);
    assert.equal(empty.result, null);

    const badMin = evaluateTimeToDecimal({
      hours: '1',
      minutes: '60',
      seconds: '0',
    });
    assert.ok(badMin.errors.minutes);

    const decimal = evaluateTimeToDecimal({
      hours: '1.5',
      minutes: '0',
      seconds: '0',
    });
    assert.ok(decimal.errors.hours);
  });
});

{
  const worked = convertTimeToDecimal({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(worked.decimalHours - WORKED_EXAMPLE.outputs.decimalHours) < 1e-6);
  assert.ok(Math.abs(worked.decimalMinutes - WORKED_EXAMPLE.outputs.decimalMinutes) < 1e-6);
  assert.equal(worked.decimalSeconds, WORKED_EXAMPLE.outputs.decimalSeconds);
  assert.equal(worked.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.equal(worked.formattedHours, WORKED_EXAMPLE.outputs.formattedHours);
  assert.equal(worked.formattedMinutes, WORKED_EXAMPLE.outputs.formattedMinutes);
  assert.equal(worked.formattedSeconds, WORKED_EXAMPLE.outputs.formattedSeconds);
  assert.equal(worked.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
}
