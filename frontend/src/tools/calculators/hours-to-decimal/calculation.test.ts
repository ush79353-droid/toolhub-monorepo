import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDecimalToHours,
  calculateHoursToDecimal,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateHoursToDecimal } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('hours-to-decimal-calculator', () => {
  it('1h 30m → 1.5 decimal hours', () => {
    const r = calculateHoursToDecimal(1, 30, 0);
    assert.equal(r.decimalHours, 1.5);
    assert.equal(r.decimalMinutes, 90);
    assert.equal(r.decimalSeconds, 5400);
  });

  it('2h 20m 30s → ~2.3416666667 hours', () => {
    const r = calculateHoursToDecimal(2, 20, 30);
    assert.ok(Math.abs(r.decimalHours - 2.3416666667) < 1e-9);
    assert.equal(r.decimalMinutes, 140.5);
    assert.equal(r.decimalSeconds, 8430);
  });

  it('table fixtures hours→decimal', () => {
    assert.equal(calculateHoursToDecimal(2, 15, 0).decimalHours, 2.25);
    assert.equal(calculateHoursToDecimal(0, 45, 0).decimalHours, 0.75);
    assert.equal(calculateHoursToDecimal(0, 30, 0).decimalHours, 0.5);
    assert.ok(
      Math.abs(calculateHoursToDecimal(1, 0, 30).decimalHours - 1.0083333333) <
        1e-9
    );
    assert.ok(
      Math.abs(calculateHoursToDecimal(0, 0, 30).decimalHours - 0.0083333333) <
        1e-9
    );
    assert.equal(calculateHoursToDecimal(0, 0, 0).decimalHours, 0);
  });

  it('1.5 decimal hours → 1h 30m', () => {
    const r = calculateDecimalToHours(1.5, 'decimalHours');
    assert.equal(r.clockHours, 1);
    assert.equal(r.clockMinutes, 30);
    assert.equal(r.clockSeconds, 0);
  });

  it('2.25 decimal hours → 2h 15m', () => {
    const r = calculateDecimalToHours(2.25, 'decimalHours');
    assert.equal(r.clockHours, 2);
    assert.equal(r.clockMinutes, 15);
  });

  it('90 decimal minutes → 1h 30m', () => {
    const r = calculateDecimalToHours(90, 'decimalMinutes');
    assert.equal(r.clockHours, 1);
    assert.equal(r.clockMinutes, 30);
  });

  it('3600 decimal seconds → 1h', () => {
    const r = calculateDecimalToHours(3600, 'decimalSeconds');
    assert.equal(r.clockHours, 1);
    assert.equal(r.clockMinutes, 0);
    assert.equal(r.clockSeconds, 0);
  });

  it('0.5 decimal hours → 30 minutes', () => {
    const r = calculateDecimalToHours(0.5, 'decimalHours');
    assert.equal(r.clockHours, 0);
    assert.equal(r.clockMinutes, 30);
  });

  it('1.0083333333 hours ≈ 1h 0m 30s', () => {
    const r = calculateDecimalToHours(1.0083333333, 'decimalHours');
    assert.equal(r.clockHours, 1);
    assert.equal(r.clockMinutes, 0);
    assert.equal(r.clockSeconds, 30);
  });

  it('evaluate hours-to-decimal mode', () => {
    const { result, errors } = evaluateHoursToDecimal({
      ...createEmptyInput(),
      hours: '1',
      minutes: '30',
      seconds: '0',
    });
    assert.deepEqual(errors, {});
    assert.equal(result?.decimalHours, 1.5);
  });

  it('evaluate decimal-to-hours mode', () => {
    const { result, errors } = evaluateHoursToDecimal({
      ...createEmptyInput(),
      mode: 'decimal-to-hours',
      decimalHours: '2.25',
      lastDecimalField: 'decimalHours',
    });
    assert.deepEqual(errors, {});
    assert.equal(result?.clockHours, 2);
    assert.equal(result?.clockMinutes, 15);
  });

  it('validation rejects minutes > 59', () => {
    const { errors, result } = evaluateHoursToDecimal({
      ...createEmptyInput(),
      minutes: '60',
    });
    assert.ok(errors.minutes);
    assert.equal(result, null);
  });
});

{
  const example = calculateHoursToDecimal(
    WORKED_EXAMPLE.inputs.hours,
    WORKED_EXAMPLE.inputs.minutes,
    WORKED_EXAMPLE.inputs.seconds,
  );
  assert.equal(example.decimalHours, WORKED_EXAMPLE.outputs.decimalHours);
  assert.equal(example.decimalMinutes, WORKED_EXAMPLE.outputs.decimalMinutes);
  assert.equal(example.decimalSeconds, WORKED_EXAMPLE.outputs.decimalSeconds);
  assert.equal(
    example.formattedDecimalHours,
    WORKED_EXAMPLE.outputs.formattedDecimalHours,
  );
  assert.equal(
    example.formattedDecimalMinutes,
    WORKED_EXAMPLE.outputs.formattedDecimalMinutes,
  );
  assert.equal(
    example.formattedDecimalSeconds,
    WORKED_EXAMPLE.outputs.formattedDecimalSeconds,
  );
  assert.equal(example.formattedClock, WORKED_EXAMPLE.outputs.formattedClock);
  assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
}

console.log('hours-to-decimal calculation.test.ts: ok');
