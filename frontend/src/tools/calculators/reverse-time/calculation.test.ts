import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateReciprocal,
  calculateReverseTime,
  convertFromSeconds,
  convertToSeconds,
  evaluateReverseTimeInput,
  formatIntervalNumber,
  parsePositiveNumber,
} from './calculation';
import { SECONDS_PER_UNIT, createEmptyInput } from './types';
import {
  evaluateReverseTime,
  validateReverseTimeInput,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('reverse-time-calculator', () => {
  it('reciprocal of 1, 2, 5, 10', () => {
    assert.equal(calculateReciprocal(1), 1);
    assert.equal(calculateReciprocal(2), 0.5);
    assert.equal(calculateReciprocal(5), 0.2);
    assert.equal(calculateReciprocal(10), 0.1);
  });

  it('decimal frequency', () => {
    assert.ok(Math.abs(calculateReciprocal(0.5) - 2) < 1e-12);
  });

  it('rejects zero and non-positive for reciprocal', () => {
    assert.throws(() => calculateReciprocal(0));
    assert.throws(() => calculateReciprocal(-1));
  });

  it('parsePositiveNumber handles empty, invalid, negative, zero', () => {
    assert.equal(parsePositiveNumber(''), null);
    assert.ok(Number.isNaN(parsePositiveNumber('abc') as number));
    assert.equal(parsePositiveNumber('-3'), -3);
    assert.equal(parsePositiveNumber('0'), 0);
    assert.equal(parsePositiveNumber('2.5'), 2.5);
  });

  it('validateReverseTimeInput', () => {
    assert.equal(validateReverseTimeInput(2), true);
    assert.equal(validateReverseTimeInput(0), false);
    assert.equal(validateReverseTimeInput(-1), false);
  });

  it('seconds / minutes / hours / days / weeks conversions', () => {
    assert.equal(convertToSeconds(1, 'minute'), 60);
    assert.equal(convertToSeconds(1, 'hour'), 3600);
    assert.equal(convertToSeconds(1, 'day'), 86_400);
    assert.equal(convertToSeconds(1, 'week'), 604_800);
    assert.equal(convertFromSeconds(120, 'minute'), 2);
  });

  it('average Gregorian year and month', () => {
    assert.equal(SECONDS_PER_UNIT.year, 31_556_952);
    assert.equal(SECONDS_PER_UNIT.month, 2_629_746);
    assert.equal(SECONDS_PER_UNIT.year / 12, SECONDS_PER_UNIT.month);
    assert.ok(
      Math.abs(SECONDS_PER_UNIT.year / 86_400 - 365.2425) < 1e-9
    );
  });

  it('2 per second → 0.5 seconds per event', () => {
    const r = calculateReverseTime(2, 'second');
    assert.equal(r.intervalValue, 0.5);
    assert.equal(r.intervalUnit, 'second');
    assert.equal(r.secondsPerOccurrence, 0.5);
    assert.ok(Math.abs(r.frequencyHz - 2) < 1e-12);
  });

  it('5 per minute → 0.2 minutes per event', () => {
    const r = calculateReverseTime(5, 'minute');
    assert.equal(r.intervalValue, 0.2);
    assert.equal(r.secondsPerOccurrence, 12);
  });

  it('12 per hour → 1/12 hours per event', () => {
    const r = calculateReverseTime(12, 'hour');
    assert.ok(Math.abs(r.intervalValue - 1 / 12) < 1e-12);
  });

  it('1 per day → 1 day per event', () => {
    const r = calculateReverseTime(1, 'day');
    assert.equal(r.intervalValue, 1);
    assert.equal(r.primaryLine, '1 day per event');
  });

  it('very small and large frequencies stay finite', () => {
    const tiny = calculateReverseTime(1e-9, 'second');
    const huge = calculateReverseTime(1e9, 'second');
    assert.ok(Number.isFinite(tiny.intervalValue));
    assert.ok(Number.isFinite(huge.intervalValue));
    assert.ok(Number.isFinite(tiny.secondsPerOccurrence));
  });

  it('formatIntervalNumber avoids NaN/Infinity strings', () => {
    assert.equal(formatIntervalNumber(0.5), '0.5');
    assert.notEqual(formatIntervalNumber(1 / 12), 'Infinity');
  });

  it('independent fields: multiple results', () => {
    const r = evaluateReverseTimeInput({
      ...createEmptyInput(),
      perSecond: '2',
      perMinute: '5',
    });
    assert.equal(r.fieldResults.length, 2);
  });

  it('evaluate: zero shows field error, no infinite result', () => {
    const ev = evaluateReverseTime({
      ...createEmptyInput(),
      perSecond: '0',
    });
    assert.ok(ev.errors.perSecond);
    assert.ok(
      !ev.result?.fieldResults.some((f) => f.unit === 'second')
    );
  });

  it('evaluate: negative rejected', () => {
    const ev = evaluateReverseTime({
      ...createEmptyInput(),
      perHour: '-4',
    });
    assert.ok(ev.errors.perHour);
  });

  it('evaluate: empty form has no errors and empty primary', () => {
    const ev = evaluateReverseTime(createEmptyInput());
    assert.equal(ev.errors.perSecond, undefined);
    assert.ok(ev.result);
    assert.equal(ev.result?.fieldResults.length, 0);
  });

  it('unit consistency: interval seconds match 1/frequencyHz', () => {
    const r = calculateReverseTime(4, 'week');
    assert.ok(Math.abs(r.secondsPerOccurrence * r.frequencyHz - 1) < 1e-9);
  });
});

{
  const actual = calculateReverseTime(
    WORKED_EXAMPLE.inputs.value,
    WORKED_EXAMPLE.inputs.unit
  );
  assert.ok(Math.abs(actual.intervalValue - WORKED_EXAMPLE.outputs.intervalValue) < 1e-6);
  assert.equal(actual.intervalUnit, WORKED_EXAMPLE.outputs.intervalUnit);
  assert.ok(
    Math.abs(actual.secondsPerOccurrence - WORKED_EXAMPLE.outputs.secondsPerOccurrence) < 1e-6
  );
  assert.ok(Math.abs(actual.frequencyHz - WORKED_EXAMPLE.outputs.frequencyHz) < 1e-6);
  assert.equal(actual.primaryLine, WORKED_EXAMPLE.outputs.primaryLine);
}
