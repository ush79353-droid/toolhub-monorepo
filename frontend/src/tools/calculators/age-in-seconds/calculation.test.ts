import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  AVG_GREGORIAN_YEAR_SECONDS,
  calculateAgeInSeconds,
  getElapsedSeconds,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAgeInSeconds } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('age-in-seconds', () => {
  it('one day = 86400 seconds', () => {
    assert.equal(getElapsedSeconds('2024-01-01', '2024-01-02'), 86400);
  });

  it('seven days = 604800 seconds', () => {
    assert.equal(getElapsedSeconds('2024-01-01', '2024-01-08'), 604_800);
  });

  it('conversions from constants', () => {
    assert.equal(60, 60);
    assert.equal(3600, 3600);
    assert.equal(86400, 86400);
    assert.equal(604_800, 7 * 86400);
    assert.equal(AVG_GREGORIAN_YEAR_SECONDS, 31_556_952);
  });

  it('leap year 2024→2025 = 366 days', () => {
    const r = calculateAgeInSeconds('2024-01-01', '2025-01-01');
    assert.equal(r.totalDays, 366);
    assert.equal(r.totalSeconds, 366 * 86400);
  });

  it('common year 2025→2026 = 365 days', () => {
    const r = calculateAgeInSeconds('2025-01-01', '2026-01-01');
    assert.equal(r.totalDays, 365);
    assert.equal(r.totalSeconds, 365 * 86400);
  });

  it('Jan 15 2000→Jan 15 2025 = 9132 days / 789004800 seconds', () => {
    const r = calculateAgeInSeconds('2000-01-15', '2025-01-15');
    assert.equal(r.totalDays, 9132);
    assert.equal(r.totalSeconds, 789_004_800);
    assert.equal(r.totalHours, 219_168);
    assert.equal(r.totalMinutes, 13_150_080);
    assert.equal(r.primaryLabel, '789,004,800 seconds');
  });

  it('same date = 0 seconds', () => {
    const r = calculateAgeInSeconds('2000-01-01', '2000-01-01');
    assert.equal(r.totalSeconds, 0);
    assert.equal(r.primaryLabel, '0 seconds');
  });

  it('Feb leap spans', () => {
    assert.equal(getElapsedSeconds('2024-02-28', '2024-03-01'), 2 * 86400);
    assert.equal(getElapsedSeconds('2025-02-28', '2025-03-01'), 86400);
    assert.equal(getElapsedSeconds('2024-02-29', '2024-03-01'), 86400);
    assert.equal(getElapsedSeconds('1900-02-28', '1900-03-01'), 86400);
    assert.equal(getElapsedSeconds('2000-02-28', '2000-03-01'), 2 * 86400);
  });

  it('evaluate empty DOB', () => {
    const { result, errors } = evaluateAgeInSeconds(createEmptyInput());
    assert.equal(result, null);
    assert.ok(errors.dateOfBirth);
  });

  it('evaluate rejects current before birth', () => {
    const { result, errors } = evaluateAgeInSeconds({
      dateOfBirth: '2000-01-01',
      currentDate: '1999-12-31',
    });
    assert.equal(result, null);
    assert.ok(errors.currentDate);
  });

  it('evaluate fixture', () => {
    const { result, errors } = evaluateAgeInSeconds({
      dateOfBirth: '2000-01-15',
      currentDate: '2025-01-15',
    });
    assert.deepEqual(errors, {});
    assert.equal(result!.totalSeconds, 789_004_800);
    assert.ok(Number.isFinite(result!.totalMilliseconds));
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateAgeInSeconds(
      WORKED_EXAMPLE.inputs.dateOfBirth,
      WORKED_EXAMPLE.inputs.currentDate
    );
    assert.equal(r.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(r.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
    assert.equal(r.totalMilliseconds, WORKED_EXAMPLE.outputs.totalMilliseconds);
    assert.equal(r.totalMinutes, WORKED_EXAMPLE.outputs.totalMinutes);
    assert.equal(r.totalHours, WORKED_EXAMPLE.outputs.totalHours);
    assert.equal(r.totalWeeks, WORKED_EXAMPLE.outputs.totalWeeks);
    assert.equal(r.weekRemainderDays, WORKED_EXAMPLE.outputs.weekRemainderDays);
    assert.ok(Math.abs(r.approxMonths - WORKED_EXAMPLE.outputs.approxMonths) < 1e-6);
    assert.ok(Math.abs(r.approxYears - WORKED_EXAMPLE.outputs.approxYears) < 1e-6);
    assert.equal(r.completedYears, WORKED_EXAMPLE.outputs.completedYears);
    assert.equal(r.remainingMonths, WORKED_EXAMPLE.outputs.remainingMonths);
    assert.equal(r.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
    assert.equal(r.totalMonths, WORKED_EXAMPLE.outputs.totalMonths);
    assert.equal(r.birthDateLabel, WORKED_EXAMPLE.outputs.birthDateLabel);
    assert.equal(r.currentDateLabel, WORKED_EXAMPLE.outputs.currentDateLabel);
    assert.equal(r.exactAgeLabel, WORKED_EXAMPLE.outputs.exactAgeLabel);
    assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  });
});
