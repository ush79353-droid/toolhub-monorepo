import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAgeInHours,
  getAgeInMinutes,
  getAgeInSeconds,
  getHoursBetweenDates,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAgeInHours } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('age-in-hours', () => {
  it('Jan 1→Jan 2 2024 = 24 hours', () => {
    assert.equal(getHoursBetweenDates('2024-01-01', '2024-01-02'), 24);
  });

  it('Jan 1→Jan 8 2024 = 168 hours', () => {
    assert.equal(getHoursBetweenDates('2024-01-01', '2024-01-08'), 168);
  });

  it('Jan 1→Feb 1 2024 = 744 hours', () => {
    assert.equal(getHoursBetweenDates('2024-01-01', '2024-02-01'), 744);
  });

  it('common year 2023→2024 = 8760 hours', () => {
    assert.equal(getHoursBetweenDates('2023-01-01', '2024-01-01'), 8760);
  });

  it('leap year 2024→2025 = 8784 hours', () => {
    assert.equal(getHoursBetweenDates('2024-01-01', '2025-01-01'), 8784);
  });

  it('Feb leap spans', () => {
    assert.equal(getHoursBetweenDates('2024-02-28', '2024-02-29'), 24);
    assert.equal(getHoursBetweenDates('2024-02-29', '2024-03-01'), 24);
    assert.equal(getHoursBetweenDates('2024-02-28', '2024-03-01'), 48);
    assert.equal(getHoursBetweenDates('1900-02-28', '1900-03-01'), 24);
    assert.equal(getHoursBetweenDates('2000-02-28', '2000-03-01'), 48);
  });

  it('conversions', () => {
    assert.equal(getAgeInMinutes(1), 60);
    assert.equal(getAgeInSeconds(1), 3600);
    assert.equal(getAgeInMinutes(24), 1440);
    assert.equal(getAgeInSeconds(24), 86400);
  });

  it('same date = 0 hours', () => {
    const r = calculateAgeInHours('2000-01-01', '2000-01-01');
    assert.equal(r.totalHours, 0);
    assert.equal(r.primaryLabel, '0 hours');
  });

  it('2000-01-01 to 2025-01-01 = 219168 hours', () => {
    const r = calculateAgeInHours('2000-01-01', '2025-01-01');
    assert.equal(r.totalDays, 9132);
    assert.equal(r.totalHours, 219_168);
    assert.equal(r.primaryLabel, '219,168 hours');
  });

  it('evaluate empty DOB', () => {
    const { result, errors } = evaluateAgeInHours(createEmptyInput());
    assert.equal(result, null);
    assert.ok(errors.dateOfBirth);
  });

  it('evaluate rejects current before birth', () => {
    const { result, errors } = evaluateAgeInHours({
      dateOfBirth: '2000-01-01',
      currentDate: '1999-12-31',
    });
    assert.equal(result, null);
    assert.ok(errors.currentDate);
  });

  it('evaluate fixture', () => {
    const { result, errors } = evaluateAgeInHours({
      dateOfBirth: '2000-01-01',
      currentDate: '2025-01-01',
    });
    assert.deepEqual(errors, {});
    assert.equal(result!.totalHours, 219_168);
  });

  it('locks WORKED_EXAMPLE to the engine', () => {
    const example = calculateAgeInHours(
      WORKED_EXAMPLE.inputs.dateOfBirth,
      WORKED_EXAMPLE.inputs.currentDate,
    );
    assert.equal(example.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(example.totalHours, WORKED_EXAMPLE.outputs.totalHours);
    assert.equal(example.totalMinutes, WORKED_EXAMPLE.outputs.totalMinutes);
    assert.equal(example.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
    assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
    assert.equal(example.exactAgeLabel, WORKED_EXAMPLE.outputs.exactAgeLabel);
  });
});

