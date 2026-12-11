import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAgeFromDateOfBirth,
  estimateDateOfBirth,
  estimateDateOfBirthFromYearsMonthsDays,
  isValidDate,
} from './calculation';
import { evaluateDateOfBirth } from './validation';
import type { DateOfBirthInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function base(partial: Partial<DateOfBirthInput> = {}): DateOfBirthInput {
  return {
    referenceDate: '2026-10-29',
    dateOfBirth: '',
    age: '',
    ageUnit: 'years',
    countHoursAndMinutes: false,
    ...partial,
  };
}

describe('date-of-birth calculation', () => {
  it('exact birthday anniversary → 26y 0m 0d', () => {
    const r = calculateAgeFromDateOfBirth(
      '2000-01-15',
      '2026-01-15',
      false
    );
    assert.equal(r.exactAge.years, 26);
    assert.equal(r.exactAge.months, 0);
    assert.equal(r.exactAge.days, 0);
    assert.equal(r.totalDays, 9497);
  });

  it('one-day age difference', () => {
    const r = calculateAgeFromDateOfBirth(
      '2026-01-01',
      '2026-01-02',
      false
    );
    assert.deepEqual(r.exactAge, { years: 0, months: 0, days: 1 });
    assert.equal(r.totalDays, 1);
  });

  it('one-month and one-year spans', () => {
    const month = calculateAgeFromDateOfBirth(
      '2026-01-15',
      '2026-02-15',
      false
    );
    assert.deepEqual(month.exactAge, { years: 0, months: 1, days: 0 });

    const year = calculateAgeFromDateOfBirth(
      '2025-03-01',
      '2026-03-01',
      false
    );
    assert.deepEqual(year.exactAge, { years: 1, months: 0, days: 0 });
  });

  it('leap-year Feb 29 birthday observed through non-leap', () => {
    const r = calculateAgeFromDateOfBirth(
      '2020-02-29',
      '2025-03-01',
      false
    );
    assert.equal(r.exactAge.years, 5);
    assert.ok(r.exactAge.months >= 0);
  });

  it('FAQ example: 25y 3m 14d before Oct 29 2026 → Jul 15 2001', () => {
    assert.equal(
      estimateDateOfBirthFromYearsMonthsDays('2026-10-29', 25, 3, 14),
      '2001-07-15'
    );
  });

  it('estimate from years / months / weeks / days units', () => {
    assert.equal(estimateDateOfBirth('2026-10-29', 25, 'years'), '2001-10-29');
    assert.equal(estimateDateOfBirth('2026-10-29', 3, 'months'), '2026-07-29');
    assert.equal(estimateDateOfBirth('2026-10-29', 2, 'weeks'), '2026-10-15');
    assert.equal(estimateDateOfBirth('2026-10-29', 14, 'days'), '2026-10-15');
  });

  it('month-end clamp when subtracting months', () => {
    assert.equal(estimateDateOfBirth('2026-03-31', 1, 'months'), '2026-02-28');
  });

  it('hours and minutes from total days when enabled', () => {
    const r = calculateAgeFromDateOfBirth(
      '2026-01-01',
      '2026-01-03',
      true
    );
    assert.equal(r.totalDays, 2);
    assert.equal(r.totalHours, 48);
    assert.equal(r.totalMinutes, 2880);
  });

  it('validation: DOB mode, estimate mode, negatives, future DOB', () => {
    const age = evaluateDateOfBirth(
      base({ dateOfBirth: '2000-01-15', referenceDate: '2026-01-15' })
    );
    assert.equal(age.result?.mode, 'age');
    assert.equal(age.result?.exactAge.years, 26);

    const est = evaluateDateOfBirth(base({ age: '25', ageUnit: 'years' }));
    assert.equal(est.result?.mode, 'birth-date-estimate');
    assert.equal(est.result?.estimatedDateOfBirthIso, '2001-10-29');
    assert.equal(est.result?.isEstimated, true);

    const neg = evaluateDateOfBirth(base({ age: '-1' }));
    assert.ok(neg.errors.age);

    const future = evaluateDateOfBirth(
      base({ dateOfBirth: '2027-01-01', referenceDate: '2026-01-01' })
    );
    assert.ok(future.errors.dateOfBirth);
    assert.equal(future.result, null);

    assert.equal(isValidDate('2024-02-29'), true);
    assert.equal(isValidDate('2025-02-29'), false);
  });

  it('worked example', () => {
    const worked = calculateAgeFromDateOfBirth(
      WORKED_EXAMPLE.inputs.dateOfBirth,
      WORKED_EXAMPLE.inputs.referenceDate,
      WORKED_EXAMPLE.inputs.countHoursAndMinutes,
    );
    assert.equal(worked.exactAge.years, WORKED_EXAMPLE.outputs.years);
    assert.equal(worked.exactAge.months, WORKED_EXAMPLE.outputs.months);
    assert.equal(worked.exactAge.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(worked.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(worked.formattedAge, WORKED_EXAMPLE.outputs.formattedAge);
  });
});
