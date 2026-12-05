import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAgeInMonths,
  getCompletedCalendarMonths,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAgeInMonths } from './validation';

describe('age-in-months', () => {
  it('Jan 15→Feb 15 2024 = 1 month', () => {
    assert.equal(getCompletedCalendarMonths('2024-01-15', '2024-02-15'), 1);
  });

  it('Jan 15→Mar 15 2024 = 2 months', () => {
    assert.equal(getCompletedCalendarMonths('2024-01-15', '2024-03-15'), 2);
  });

  it('Jan 15 2024→Jan 15 2025 = 12 months', () => {
    assert.equal(getCompletedCalendarMonths('2024-01-15', '2025-01-15'), 12);
  });

  it('Jan 15 2000→Jan 15 2025 = 300 months', () => {
    assert.equal(getCompletedCalendarMonths('2000-01-15', '2025-01-15'), 300);
  });

  it('month-end Jan 31→Feb 29 leap = 0 complete months', () => {
    const r = calculateAgeInMonths('2024-01-31', '2024-02-29');
    assert.equal(r.totalMonths, 0);
    assert.equal(r.remainingDays, 29);
  });

  it('month-end Jan 31→Mar 1 = 0 complete months + 30 days', () => {
    const r = calculateAgeInMonths('2024-01-31', '2024-03-01');
    assert.equal(r.totalMonths, 0);
    assert.equal(r.remainingDays, 30);
  });

  it('month-end Jan 30→Feb 29 = 0 complete months + 30 days', () => {
    const r = calculateAgeInMonths('2024-01-30', '2024-02-29');
    assert.equal(r.totalMonths, 0);
    assert.equal(r.remainingDays, 30);
  });

  it('Feb 29 2024→Feb 28 2025 = 11 months', () => {
    const r = calculateAgeInMonths('2024-02-29', '2025-02-28');
    assert.equal(r.totalMonths, 11);
    assert.equal(r.remainingDays, 30);
  });

  it('Feb 29→Mar 29 2024 = 1 month', () => {
    assert.equal(getCompletedCalendarMonths('2024-02-29', '2024-03-29'), 1);
  });

  it('same date = 0 months', () => {
    const r = calculateAgeInMonths('2024-01-15', '2024-01-15');
    assert.equal(r.totalMonths, 0);
    assert.equal(r.primaryLabel, '0 months');
  });

  it('Dec 31→Jan 31 = 1 month', () => {
    assert.equal(getCompletedCalendarMonths('2024-12-31', '2025-01-31'), 1);
  });

  it('Feb 29 2000→Feb 28 2001 = 11 months', () => {
    assert.equal(getCompletedCalendarMonths('2000-02-29', '2001-02-28'), 11);
  });

  it('evaluate empty DOB', () => {
    const { result, errors } = evaluateAgeInMonths(createEmptyInput());
    assert.equal(result, null);
    assert.ok(errors.dateOfBirth);
  });

  it('evaluate rejects current before birth', () => {
    const { result, errors } = evaluateAgeInMonths({
      dateOfBirth: '2024-03-15',
      currentDate: '2024-02-15',
    });
    assert.equal(result, null);
    assert.ok(errors.currentDate);
  });

  it('evaluate fixture 300 months', () => {
    const { result, errors } = evaluateAgeInMonths({
      dateOfBirth: '2000-01-15',
      currentDate: '2025-01-15',
    });
    assert.deepEqual(errors, {});
    assert.equal(result!.totalMonths, 300);
    assert.equal(result!.completedYears, 25);
    assert.equal(result!.remainingMonths, 0);
  });
});
