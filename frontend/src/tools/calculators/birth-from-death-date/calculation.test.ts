import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBirthDateFromAgeInYearsMonthsDays,
  calculateBirthFromDeath,
  subtractAgeFromDeathDate,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateBirthFromDeath } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('birth-from-death-date', () => {
  it('age in years: 2025-01-10 − 80y → 1945-01-10', () => {
    const r = calculateBirthFromDeath('2025-01-10', 80, 'years');
    assert.equal(r.birthDateIso, '1945-01-10');
    assert.equal(r.isEstimated, true);
  });

  it('age in months: 960 months → same anniversary', () => {
    const r = calculateBirthFromDeath('2025-01-10', 960, 'months');
    assert.equal(r.birthDateIso, '1945-01-10');
  });

  it('age in days exact subtraction', () => {
    assert.equal(subtractAgeFromDeathDate('2025-01-10', 10, 'days'), '2024-12-31');
  });

  it('combined Y/M/D: days then months then years', () => {
    // 2025-01-10 − 12d → 2024-12-29; −4m → 2024-08-29; −80y → 1944-08-29
    assert.equal(
      calculateBirthDateFromAgeInYearsMonthsDays('2025-01-10', 80, 4, 12),
      '1944-08-29'
    );
  });

  it('zero age → birth equals death', () => {
    const r = calculateBirthFromDeath('2025-01-10', 0, 'years');
    assert.equal(r.birthDateIso, '2025-01-10');
    assert.equal(r.ageInDays, 0);
  });

  it('one year / one month / one day', () => {
    assert.equal(subtractAgeFromDeathDate('2025-01-10', 1, 'years'), '2024-01-10');
    assert.equal(subtractAgeFromDeathDate('2025-01-10', 1, 'months'), '2024-12-10');
    assert.equal(subtractAgeFromDeathDate('2025-01-10', 1, 'days'), '2025-01-09');
  });

  it('March 31 minus one month → Feb 28 non-leap', () => {
    assert.equal(subtractAgeFromDeathDate('2025-03-31', 1, 'months'), '2025-02-28');
  });

  it('March 31 minus one month → Feb 29 leap', () => {
    assert.equal(subtractAgeFromDeathDate('2024-03-31', 1, 'months'), '2024-02-29');
  });

  it('year-end / year-start', () => {
    assert.equal(subtractAgeFromDeathDate('2025-01-01', 1, 'days'), '2024-12-31');
  });

  it('Feb 29 death minus 1 year → Feb 28', () => {
    assert.equal(subtractAgeFromDeathDate('2024-02-29', 1, 'years'), '2023-02-28');
  });

  it('evaluate empty age', () => {
    const { result, errors } = evaluateBirthFromDeath(createEmptyInput('2025-01-10'));
    assert.equal(result, null);
    assert.ok(errors.age);
  });

  it('evaluate blank death', () => {
    const { result, errors } = evaluateBirthFromDeath({
      ...createBlankInput(),
      age: '10',
    });
    assert.equal(result, null);
    assert.ok(errors.deathDate);
  });

  it('evaluate negative age', () => {
    const { errors } = evaluateBirthFromDeath({
      deathDate: '2025-01-10',
      age: '-1',
      ageUnit: 'years',
    });
    assert.ok(errors.age);
  });

  it('evaluate valid years', () => {
    const { result, errors } = evaluateBirthFromDeath({
      deathDate: '2025-01-10',
      age: '80',
      ageUnit: 'years',
    });
    assert.deepEqual(errors, {});
    assert.equal(result?.birthDateIso, '1945-01-10');
  });

  it('reject fractional days', () => {
    const { errors } = evaluateBirthFromDeath({
      deathDate: '2025-01-10',
      age: '1.5',
      ageUnit: 'days',
    });
    assert.ok(errors.age);
  });

  it('worked example matches engine', () => {
    const example = calculateBirthFromDeath(
      WORKED_EXAMPLE.inputs.deathIso,
      WORKED_EXAMPLE.inputs.age,
      WORKED_EXAMPLE.inputs.ageUnit,
    );
    assert.equal(example.birthDateIso, WORKED_EXAMPLE.outputs.birthDateIso);
    assert.equal(example.birthDateLabel, WORKED_EXAMPLE.outputs.birthDateLabel);
    assert.equal(example.deathDateIso, WORKED_EXAMPLE.outputs.deathDateIso);
    assert.equal(example.deathDateLabel, WORKED_EXAMPLE.outputs.deathDateLabel);
    assert.equal(example.ageValue, WORKED_EXAMPLE.outputs.ageValue);
    assert.equal(example.ageUnit, WORKED_EXAMPLE.outputs.ageUnit);
    assert.equal(example.ageLabel, WORKED_EXAMPLE.outputs.ageLabel);
    assert.equal(example.isEstimated, WORKED_EXAMPLE.outputs.isEstimated);
    assert.equal(example.calculationLabel, WORKED_EXAMPLE.outputs.calculationLabel);
    assert.equal(example.ageInDays, WORKED_EXAMPLE.outputs.ageInDays);
    assert.ok(
      Math.abs(example.ageInYearsApprox - WORKED_EXAMPLE.outputs.ageInYearsApprox) < 1e-6,
    );
  });
});
