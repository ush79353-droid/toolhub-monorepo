import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAgeInWeeks,
  getCompletedWeeks,
  getDecimalWeeks,
  getElapsedDays,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAgeInWeeks } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('age-in-weeks', () => {
  it('one day = 1/7 weeks', () => {
    assert.equal(getDecimalWeeks(1), 1 / 7);
  });

  it('seven days = 1 week', () => {
    assert.equal(getDecimalWeeks(7), 1);
    assert.deepEqual(getCompletedWeeks(7), { weeks: 1, remainingDays: 0 });
  });

  it('fourteen days = 2 weeks', () => {
    assert.equal(getDecimalWeeks(14), 2);
    assert.deepEqual(getCompletedWeeks(14), { weeks: 2, remainingDays: 0 });
  });

  it('twenty-eight days = 4 weeks', () => {
    assert.equal(getDecimalWeeks(28), 4);
  });

  it('365 days ≈ 52.142857 weeks; 52w + 1d', () => {
    assert.ok(Math.abs(getDecimalWeeks(365) - 365 / 7) < 1e-12);
    assert.deepEqual(getCompletedWeeks(365), { weeks: 52, remainingDays: 1 });
  });

  it('366 days ≈ 52.285714 weeks', () => {
    assert.ok(Math.abs(getDecimalWeeks(366) - 366 / 7) < 1e-12);
  });

  it('Jan 15 2000→Jan 15 2025 = 9132 days / 1304w + 4d', () => {
    const r = calculateAgeInWeeks('2000-01-15', '2025-01-15');
    assert.equal(r.totalDays, 9132);
    assert.equal(r.completedWeeks, 1304);
    assert.equal(r.remainingDays, 4);
    assert.ok(Math.abs(r.decimalWeeks - 9132 / 7) < 1e-12);
  });

  it('same date = 0 weeks', () => {
    const r = calculateAgeInWeeks('2000-01-01', '2000-01-01');
    assert.equal(r.decimalWeeks, 0);
    assert.equal(r.completedWeeks, 0);
    assert.equal(r.primaryLabel, '0 weeks');
  });

  it('Feb leap spans', () => {
    assert.equal(getElapsedDays('2024-02-28', '2024-03-01'), 2);
    assert.equal(getElapsedDays('2025-02-28', '2025-03-01'), 1);
    assert.equal(getElapsedDays('2024-02-29', '2024-03-01'), 1);
    assert.equal(getElapsedDays('1900-02-28', '1900-03-01'), 1);
    assert.equal(getElapsedDays('2000-02-28', '2000-03-01'), 2);
  });

  it('8 days = 1 week + 1 day; 13 = 1w + 6d', () => {
    assert.deepEqual(getCompletedWeeks(8), { weeks: 1, remainingDays: 1 });
    assert.deepEqual(getCompletedWeeks(13), { weeks: 1, remainingDays: 6 });
  });

  it('evaluate empty DOB', () => {
    const { result, errors } = evaluateAgeInWeeks(createEmptyInput());
    assert.equal(result, null);
    assert.ok(errors.dateOfBirth);
  });

  it('evaluate rejects current before birth', () => {
    const { result, errors } = evaluateAgeInWeeks({
      dateOfBirth: '2000-01-01',
      currentDate: '1999-12-31',
    });
    assert.equal(result, null);
    assert.ok(errors.currentDate);
  });

  it('evaluate fixture', () => {
    const { result, errors } = evaluateAgeInWeeks({
      dateOfBirth: '2000-01-15',
      currentDate: '2025-01-15',
    });
    assert.deepEqual(errors, {});
    assert.equal(result!.completedWeeks, 1304);
    assert.equal(result!.remainingDays, 4);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateAgeInWeeks(
      WORKED_EXAMPLE.inputs.dateOfBirth,
      WORKED_EXAMPLE.inputs.currentDate
    );
    assert.equal(r.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.ok(Math.abs(r.decimalWeeks - WORKED_EXAMPLE.outputs.decimalWeeks) < 1e-6);
    assert.equal(r.completedWeeks, WORKED_EXAMPLE.outputs.completedWeeks);
    assert.equal(r.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
    assert.equal(r.totalMonths, WORKED_EXAMPLE.outputs.totalMonths);
    assert.equal(r.completedYears, WORKED_EXAMPLE.outputs.completedYears);
    assert.equal(r.remainingMonths, WORKED_EXAMPLE.outputs.remainingMonths);
    assert.equal(r.remainingDaysInAge, WORKED_EXAMPLE.outputs.remainingDaysInAge);
    assert.ok(Math.abs(r.approxMonths - WORKED_EXAMPLE.outputs.approxMonths) < 1e-6);
    assert.equal(r.birthDateLabel, WORKED_EXAMPLE.outputs.birthDateLabel);
    assert.equal(r.currentDateLabel, WORKED_EXAMPLE.outputs.currentDateLabel);
    assert.equal(r.exactAgeLabel, WORKED_EXAMPLE.outputs.exactAgeLabel);
    assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  });
});
