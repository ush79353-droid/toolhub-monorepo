import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAgeInMinutes,
  getAgeInHours,
  getAgeInSeconds,
  getMinutesBetweenDates,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAgeInMinutes } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('age-in-minutes', () => {
  it('Jan 1→Jan 2 2024 = 1440 minutes', () => {
    assert.equal(getMinutesBetweenDates('2024-01-01', '2024-01-02'), 1440);
  });

  it('Jan 1→Jan 8 2024 = 10080 minutes', () => {
    assert.equal(getMinutesBetweenDates('2024-01-01', '2024-01-08'), 10080);
  });

  it('Jan 1→Feb 1 2024 = 44640 minutes', () => {
    assert.equal(getMinutesBetweenDates('2024-01-01', '2024-02-01'), 44640);
  });

  it('common year 2023→2024 = 525600 minutes', () => {
    assert.equal(getMinutesBetweenDates('2023-01-01', '2024-01-01'), 525600);
  });

  it('leap year 2024→2025 = 527040 minutes', () => {
    assert.equal(getMinutesBetweenDates('2024-01-01', '2025-01-01'), 527040);
  });

  it('Feb leap spans', () => {
    assert.equal(getMinutesBetweenDates('2024-02-28', '2024-02-29'), 1440);
    assert.equal(getMinutesBetweenDates('2024-02-29', '2024-03-01'), 1440);
    assert.equal(getMinutesBetweenDates('2024-02-28', '2024-03-01'), 2880);
    assert.equal(getMinutesBetweenDates('1900-02-28', '1900-03-01'), 1440);
    assert.equal(getMinutesBetweenDates('2000-02-28', '2000-03-01'), 2880);
  });

  it('conversions', () => {
    assert.equal(getAgeInHours(60), 1);
    assert.equal(getAgeInSeconds(1), 60);
    assert.equal(getAgeInHours(1440), 24);
    assert.equal(getAgeInSeconds(1440), 86400);
  });

  it('same date = 0 minutes', () => {
    const r = calculateAgeInMinutes('2000-01-01', '2000-01-01');
    assert.equal(r.totalMinutes, 0);
    assert.equal(r.primaryLabel, '0 minutes');
  });

  it('2000-01-01 to 2025-01-01 = 13150080 minutes', () => {
    const r = calculateAgeInMinutes('2000-01-01', '2025-01-01');
    assert.equal(r.totalDays, 9132);
    assert.equal(r.totalMinutes, 13_150_080);
    assert.equal(r.primaryLabel, '13,150,080 minutes');
  });

  it('evaluate empty DOB', () => {
    const { result, errors } = evaluateAgeInMinutes(createEmptyInput());
    assert.equal(result, null);
    assert.ok(errors.dateOfBirth);
  });

  it('evaluate rejects current before birth', () => {
    const { result, errors } = evaluateAgeInMinutes({
      dateOfBirth: '2000-01-01',
      currentDate: '1999-12-31',
    });
    assert.equal(result, null);
    assert.ok(errors.currentDate);
  });

  it('evaluate fixture', () => {
    const { result, errors } = evaluateAgeInMinutes({
      dateOfBirth: '2000-01-01',
      currentDate: '2025-01-01',
    });
    assert.deepEqual(errors, {});
    assert.equal(result!.totalMinutes, 13_150_080);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateAgeInMinutes(
      WORKED_EXAMPLE.inputs.dateOfBirth,
      WORKED_EXAMPLE.inputs.currentDate
    );
    assert.equal(r.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(r.totalMinutes, WORKED_EXAMPLE.outputs.totalMinutes);
    assert.equal(r.totalHours, WORKED_EXAMPLE.outputs.totalHours);
    assert.equal(r.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
    assert.equal(r.totalWeeks, WORKED_EXAMPLE.outputs.totalWeeks);
    assert.equal(r.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
    assert.equal(r.years, WORKED_EXAMPLE.outputs.years);
    assert.equal(r.months, WORKED_EXAMPLE.outputs.months);
    assert.equal(r.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(r.totalMonths, WORKED_EXAMPLE.outputs.totalMonths);
    assert.equal(r.birthDateLabel, WORKED_EXAMPLE.outputs.birthDateLabel);
    assert.equal(r.currentDateLabel, WORKED_EXAMPLE.outputs.currentDateLabel);
    assert.equal(r.exactAgeLabel, WORKED_EXAMPLE.outputs.exactAgeLabel);
    assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  });
});
