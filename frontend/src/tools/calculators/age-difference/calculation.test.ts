import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  calculateAgeDifference,
  calculateCalendarDifference,
  calculateDifferenceFromAges,
  calculateDifferenceFromBirthYears,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAgeDifference } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('age-difference', () => {
  it('from ages: 30y vs 25y → 5y; person1 older', () => {
    const r = calculateDifferenceFromAges(
      { years: 30, months: 0, days: 0 },
      { years: 25, months: 0, days: 0 }
    );
    assert.deepEqual(r.difference, { years: 5, months: 0, days: 0 });
    assert.equal(r.older, 'person1');
    assert.equal(r.younger, 'person2');
  });

  it('from ages: 30y 5m vs 25y 2m → 5y 3m', () => {
    const r = calculateDifferenceFromAges(
      { years: 30, months: 5, days: 0 },
      { years: 25, months: 2, days: 0 }
    );
    assert.deepEqual(r.difference, { years: 5, months: 3, days: 0 });
  });

  it('same ages → zero', () => {
    const r = calculateDifferenceFromAges(
      { years: 20, months: 0, days: 0 },
      { years: 20, months: 0, days: 0 }
    );
    assert.equal(r.older, 'same');
    assert.deepEqual(r.difference, { years: 0, months: 0, days: 0 });
  });

  it('DOB: 1995-06-15 vs 2000-09-20 → 5y 3m 5d', () => {
    const r = calculateCalendarDifference('1995-06-15', '2000-09-20');
    assert.deepEqual(r.difference, { years: 5, months: 3, days: 5 });
    assert.equal(r.older, 'person1');
  });

  it('DOB person2 older; same dates; leap span', () => {
    const swapped = calculateCalendarDifference('2000-09-20', '1995-06-15');
    assert.equal(swapped.older, 'person2');
    const same = calculateCalendarDifference('1995-06-15', '1995-06-15');
    assert.equal(same.older, 'same');
    const leap = calculateCalendarDifference('2016-02-29', '2020-02-29');
    assert.deepEqual(leap.difference, { years: 4, months: 0, days: 0 });
  });

  it('month-end DOB edges', () => {
    assert.deepEqual(
      calculateCalendarDifference('2024-01-31', '2024-03-01').difference,
      { years: 0, months: 0, days: 30 }
    );
  });

  it('birth years: 1995 vs 2000 → 5y approx; person1 older', () => {
    const r = calculateDifferenceFromBirthYears(1995, 2000);
    assert.deepEqual(r.difference, { years: 5, months: 0, days: 0 });
    assert.equal(r.older, 'person1');
  });

  it('calculateAgeDifference DOB includes totals; year method does not', () => {
    const dob = calculateAgeDifference({
      method: 'date-of-birth',
      birthDate1: '1995-06-15',
      birthDate2: '2000-09-20',
    });
    assert.equal(dob.isExact, true);
    assert.ok(dob.totalDays != null && dob.totalDays > 0);
    assert.ok(dob.totalHours != null);

    const yr = calculateAgeDifference({
      method: 'birth-year',
      birthYear1: 1990,
      birthYear2: 1995,
    });
    assert.equal(yr.isExact, false);
    assert.equal(yr.totalDays, null);
    assert.equal(yr.difference.years, 5);
  });

  it('evaluate default age fixture → 5 years', () => {
    const { result, errors } = evaluateAgeDifference(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result.difference.years, 5);
    assert.equal(result.olderPerson, 'person1');
  });

  it('evaluate DOB and year methods; rejects empty/negative', () => {
    const dob = evaluateAgeDifference({
      ...createEmptyInput(),
      method: 'date-of-birth',
    });
    assert.ok(dob.result);
    assert.deepEqual(dob.result!.difference, { years: 5, months: 3, days: 5 });

    const years = evaluateAgeDifference({
      ...createEmptyInput(),
      method: 'birth-year',
    });
    assert.equal(years.result!.difference.years, 5);

    const bad = evaluateAgeDifference({
      ...createEmptyInput(),
      p1Years: '-1',
    });
    assert.equal(bad.result, null);
  });

  it('locks WORKED_EXAMPLE to the engine', () => {
    const example = calculateDifferenceFromAges(
      WORKED_EXAMPLE.inputs.age1,
      WORKED_EXAMPLE.inputs.age2,
    );
    assert.equal(example.difference.years, WORKED_EXAMPLE.outputs.years);
    assert.equal(example.difference.months, WORKED_EXAMPLE.outputs.months);
    assert.equal(example.difference.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(example.older, WORKED_EXAMPLE.outputs.older);
    assert.equal(example.younger, WORKED_EXAMPLE.outputs.younger);
  });
});

