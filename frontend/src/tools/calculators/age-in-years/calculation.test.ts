import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAgeInYears,
  formatAgeInYears,
  getElapsedDays,
  MEAN_GREGORIAN_YEAR_DAYS,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAgeInYears } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('age-in-years', () => {
  it('same date = 0 years', () => {
    const r = calculateAgeInYears('2000-01-15', '2000-01-15');
    assert.equal(r.completedYears, 0);
    assert.equal(r.remainingMonths, 0);
    assert.equal(r.remainingDays, 0);
    assert.equal(r.primaryLabel, '0 years');
  });

  it('one full calendar year', () => {
    const r = calculateAgeInYears('2024-01-15', '2025-01-15');
    assert.equal(r.completedYears, 1);
    assert.equal(r.remainingMonths, 0);
    assert.equal(r.remainingDays, 0);
    assert.equal(r.primaryLabel, '1 year');
  });

  it('birthday not yet occurred subtracts a year', () => {
    const r = calculateAgeInYears('2000-01-15', '2025-01-14');
    assert.equal(r.completedYears, 24);
    assert.equal(r.remainingMonths, 11);
    assert.equal(r.remainingDays, 30);
  });

  it('Jan 15 2000→Jan 15 2025 = 25 years', () => {
    const r = calculateAgeInYears('2000-01-15', '2025-01-15');
    assert.equal(r.completedYears, 25);
    assert.equal(r.primaryLabel, '25 years');
    assert.equal(r.totalDays, 9132);
  });

  it('April 4 1989→July 5 2022 = 33y 3m 1d', () => {
    const r = calculateAgeInYears('1989-04-04', '2022-07-05');
    assert.equal(r.completedYears, 33);
    assert.equal(r.remainingMonths, 3);
    assert.equal(r.remainingDays, 1);
    assert.equal(r.primaryLabel, '33 years, 3 months, 1 day');
  });

  it('Dec 31→Jan 1 = 0y 0m 1d', () => {
    const r = calculateAgeInYears('2024-12-31', '2025-01-01');
    assert.equal(r.completedYears, 0);
    assert.equal(r.remainingMonths, 0);
    assert.equal(r.remainingDays, 1);
  });

  it('leap spans', () => {
    assert.equal(getElapsedDays('2024-02-28', '2024-02-29'), 1);
    assert.equal(getElapsedDays('2024-02-29', '2024-03-01'), 1);
    assert.equal(getElapsedDays('2025-02-28', '2025-03-01'), 1);
    assert.equal(getElapsedDays('1900-02-28', '1900-03-01'), 1);
    assert.equal(getElapsedDays('2000-02-28', '2000-03-01'), 2);
  });

  it('Feb 29 2000→Feb 28 2001 = 0y 11m 30d', () => {
    const r = calculateAgeInYears('2000-02-29', '2001-02-28');
    assert.equal(r.completedYears, 0);
    assert.equal(r.remainingMonths, 11);
    assert.equal(r.remainingDays, 30);
  });

  it('decimal age uses 365.2425', () => {
    const r = calculateAgeInYears('2000-01-15', '2025-01-15');
    assert.ok(
      Math.abs(r.decimalYears - 9132 / MEAN_GREGORIAN_YEAR_DAYS) < 1e-12
    );
  });

  it('formatAgeInYears compact vs full', () => {
    assert.equal(formatAgeInYears({ years: 25, months: 0, days: 0 }), '25 years');
    assert.equal(
      formatAgeInYears({ years: 24, months: 11, days: 30 }),
      '24 years, 11 months, 30 days'
    );
  });

  it('evaluate empty DOB', () => {
    const { result, errors } = evaluateAgeInYears(createEmptyInput());
    assert.equal(result, null);
    assert.ok(errors.dateOfBirth);
  });

  it('evaluate rejects current before birth', () => {
    const { result, errors } = evaluateAgeInYears({
      dateOfBirth: '2000-01-01',
      currentDate: '1999-12-31',
    });
    assert.equal(result, null);
    assert.ok(errors.currentDate);
  });

  it('evaluate fixture', () => {
    const { result, errors } = evaluateAgeInYears({
      dateOfBirth: '2000-01-15',
      currentDate: '2025-01-15',
    });
    assert.deepEqual(errors, {});
    assert.equal(result!.completedYears, 25);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateAgeInYears(
      WORKED_EXAMPLE.inputs.dateOfBirth,
      WORKED_EXAMPLE.inputs.currentDate
    );
    assert.equal(r.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(r.totalMonths, WORKED_EXAMPLE.outputs.totalMonths);
    assert.equal(r.completedYears, WORKED_EXAMPLE.outputs.completedYears);
    assert.equal(r.remainingMonths, WORKED_EXAMPLE.outputs.remainingMonths);
    assert.equal(r.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
    assert.ok(Math.abs(r.decimalYears - WORKED_EXAMPLE.outputs.decimalYears) < 1e-6);
    assert.equal(r.birthDateLabel, WORKED_EXAMPLE.outputs.birthDateLabel);
    assert.equal(r.currentDateLabel, WORKED_EXAMPLE.outputs.currentDateLabel);
    assert.equal(r.exactAgeLabel, WORKED_EXAMPLE.outputs.exactAgeLabel);
    assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
    assert.equal(r.ageLabel, WORKED_EXAMPLE.outputs.ageLabel);
  });
});
