import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateChronologicalAge,
  calculateTotalElapsedDays,
  MEAN_GREGORIAN_YEAR_DAYS,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAgeInYearsMonthsAndDays } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('age-in-years-months-and-days', () => {
  it('same date = 0/0/0', () => {
    const r = calculateChronologicalAge('2000-01-15', '2000-01-15');
    assert.equal(r.years, 0);
    assert.equal(r.months, 0);
    assert.equal(r.days, 0);
  });

  it('one full calendar year', () => {
    const r = calculateChronologicalAge('2024-01-15', '2025-01-15');
    assert.equal(r.years, 1);
    assert.equal(r.months, 0);
    assert.equal(r.days, 0);
  });

  it('birthday not yet occurred', () => {
    const r = calculateChronologicalAge('2000-01-15', '2025-01-14');
    assert.equal(r.years, 24);
    assert.equal(r.months, 11);
    assert.equal(r.days, 30);
  });

  it('Jan 15 2000→Jan 15 2025 = 25/0/0', () => {
    const r = calculateChronologicalAge('2000-01-15', '2025-01-15');
    assert.equal(r.years, 25);
    assert.equal(r.months, 0);
    assert.equal(r.days, 0);
    assert.equal(r.totalDays, 9132);
  });

  it('April 4 1989→July 5 2022 = 33/3/1', () => {
    const r = calculateChronologicalAge('1989-04-04', '2022-07-05');
    assert.equal(r.years, 33);
    assert.equal(r.months, 3);
    assert.equal(r.days, 1);
    assert.equal(r.formattedAge, '33 years, 3 months, 1 day');
  });

  it('Dec 31→Jan 1 = 0/0/1', () => {
    const r = calculateChronologicalAge('2024-12-31', '2025-01-01');
    assert.equal(r.years, 0);
    assert.equal(r.months, 0);
    assert.equal(r.days, 1);
  });

  it('leap and month-end spans', () => {
    assert.equal(calculateTotalElapsedDays('2024-02-29', '2024-02-29'), 0);
    const a = calculateChronologicalAge('2024-02-29', '2025-02-28');
    assert.equal(a.years, 0);
    assert.equal(a.months, 11);
    assert.equal(a.days, 30);
    assert.equal(calculateTotalElapsedDays('2024-02-28', '2024-02-29'), 1);
    assert.equal(calculateTotalElapsedDays('1900-02-28', '1900-03-01'), 1);
    assert.equal(calculateTotalElapsedDays('2000-02-28', '2000-03-01'), 2);
  });

  it('Jan 31→Feb 28 non-leap incomplete month', () => {
    const r = calculateChronologicalAge('2025-01-31', '2025-02-28');
    assert.equal(r.years, 0);
    assert.equal(r.months, 0);
    assert.ok(r.days >= 28);
  });

  it('decimal age', () => {
    const r = calculateChronologicalAge('2000-01-15', '2025-01-15');
    assert.ok(
      Math.abs(r.decimalYears - 9132 / MEAN_GREGORIAN_YEAR_DAYS) < 1e-12
    );
  });

  it('evaluate empty DOB', () => {
    const { result, errors } = evaluateAgeInYearsMonthsAndDays(
      createEmptyInput()
    );
    assert.equal(result, null);
    assert.ok(errors.dateOfBirth);
  });

  it('evaluate rejects current before birth', () => {
    const { result, errors } = evaluateAgeInYearsMonthsAndDays({
      dateOfBirth: '2000-01-01',
      currentDate: '1999-12-31',
    });
    assert.equal(result, null);
    assert.ok(errors.currentDate);
  });

  it('evaluate fixture', () => {
    const { result, errors } = evaluateAgeInYearsMonthsAndDays({
      dateOfBirth: '1989-04-04',
      currentDate: '2022-07-05',
    });
    assert.deepEqual(errors, {});
    assert.equal(result!.years, 33);
    assert.equal(result!.months, 3);
    assert.equal(result!.days, 1);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateChronologicalAge(
      WORKED_EXAMPLE.inputs.dateOfBirth,
      WORKED_EXAMPLE.inputs.currentDate
    );
    assert.equal(r.years, WORKED_EXAMPLE.outputs.years);
    assert.equal(r.months, WORKED_EXAMPLE.outputs.months);
    assert.equal(r.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(r.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(r.totalMonths, WORKED_EXAMPLE.outputs.totalMonths);
    assert.ok(Math.abs(r.decimalYears - WORKED_EXAMPLE.outputs.decimalYears) < 1e-6);
    assert.equal(r.formattedAge, WORKED_EXAMPLE.outputs.formattedAge);
    assert.equal(r.birthDateLabel, WORKED_EXAMPLE.outputs.birthDateLabel);
    assert.equal(r.currentDateLabel, WORKED_EXAMPLE.outputs.currentDateLabel);
    assert.equal(r.exactAgeLabel, WORKED_EXAMPLE.outputs.exactAgeLabel);
    assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  });
});
