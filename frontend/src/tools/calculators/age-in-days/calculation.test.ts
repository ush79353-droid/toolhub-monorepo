import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAgeInDays,
  calculateCompletedWeeks,
  getDaysBetweenDates,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAgeInDays } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('age-in-days', () => {
  it('Jan 1→Jan 2 2024 = 1 day', () => {
    assert.equal(getDaysBetweenDates('2024-01-01', '2024-01-02'), 1);
  });

  it('Jan 1→Jan 8 2024 = 7 days', () => {
    assert.equal(getDaysBetweenDates('2024-01-01', '2024-01-08'), 7);
  });

  it('Jan 1→Feb 1 2024 = 31 days', () => {
    assert.equal(getDaysBetweenDates('2024-01-01', '2024-02-01'), 31);
  });

  it('common year 2023→2024 = 365 days', () => {
    assert.equal(getDaysBetweenDates('2023-01-01', '2024-01-01'), 365);
  });

  it('leap year 2024→2025 = 366 days', () => {
    assert.equal(getDaysBetweenDates('2024-01-01', '2025-01-01'), 366);
  });

  it('Feb 28→29 2024 = 1; Feb 29→Mar 1 = 1; Feb 28→Mar 1 = 2', () => {
    assert.equal(getDaysBetweenDates('2024-02-28', '2024-02-29'), 1);
    assert.equal(getDaysBetweenDates('2024-02-29', '2024-03-01'), 1);
    assert.equal(getDaysBetweenDates('2024-02-28', '2024-03-01'), 2);
  });

  it('1900 non-leap Feb 28→Mar 1 = 1; 2000 leap = 2', () => {
    assert.equal(getDaysBetweenDates('1900-02-28', '1900-03-01'), 1);
    assert.equal(getDaysBetweenDates('2000-02-28', '2000-03-01'), 2);
  });

  it('same dates = 0', () => {
    const r = calculateAgeInDays('2000-01-01', '2000-01-01');
    assert.equal(r.totalDays, 0);
    assert.equal(r.primaryLabel, '0 days');
  });

  it('2000-01-01 to 2025-01-01 = 9132 days', () => {
    const r = calculateAgeInDays('2000-01-01', '2025-01-01');
    assert.equal(r.totalDays, 9132);
    assert.equal(r.primaryLabel, '9,132 days');
  });

  it('weeks conversion', () => {
    assert.deepEqual(calculateCompletedWeeks(7), {
      weeks: 1,
      remainingDays: 0,
    });
    assert.deepEqual(calculateCompletedWeeks(8), {
      weeks: 1,
      remainingDays: 1,
    });
    assert.deepEqual(calculateCompletedWeeks(365), {
      weeks: 52,
      remainingDays: 1,
    });
    assert.deepEqual(calculateCompletedWeeks(366), {
      weeks: 52,
      remainingDays: 2,
    });
  });

  it('evaluate empty DOB', () => {
    const { result, errors } = evaluateAgeInDays(createEmptyInput());
    assert.equal(result, null);
    assert.ok(errors.dateOfBirth);
  });

  it('evaluate rejects as-of before birth', () => {
    const { result, errors } = evaluateAgeInDays({
      dateOfBirth: '2000-01-01',
      asOfDate: '1999-12-31',
    });
    assert.equal(result, null);
    assert.ok(errors.asOfDate);
  });

  it('evaluate fixture', () => {
    const { result, errors } = evaluateAgeInDays({
      dateOfBirth: '2000-01-01',
      asOfDate: '2025-01-01',
    });
    assert.deepEqual(errors, {});
    assert.equal(result!.totalDays, 9132);
  });

  it('locks WORKED_EXAMPLE to the engine', () => {
    const example = calculateAgeInDays(
      WORKED_EXAMPLE.inputs.dateOfBirth,
      WORKED_EXAMPLE.inputs.asOfDate,
    );
    assert.equal(example.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(example.totalWeeks, WORKED_EXAMPLE.outputs.totalWeeks);
    assert.equal(example.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
    assert.equal(example.years, WORKED_EXAMPLE.outputs.years);
    assert.equal(example.months, WORKED_EXAMPLE.outputs.months);
    assert.equal(example.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
    assert.equal(example.exactAgeLabel, WORKED_EXAMPLE.outputs.exactAgeLabel);
  });
});

