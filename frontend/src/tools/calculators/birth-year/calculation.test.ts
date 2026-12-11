import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBirthYear,
  calculateBirthYearFromCompletedAge,
  calculateBirthYearFromDays,
  calculateBirthYearFromMonths,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateBirthYear } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('birth-year', () => {
  it('age 52 before birthday → 1973 (ref 2026)', () => {
    assert.equal(
      calculateBirthYearFromCompletedAge(2026, 52, 'before-birthday'),
      1973
    );
    const r = calculateBirthYear(
      '2026-06-15',
      52,
      'years',
      'before-birthday'
    );
    assert.equal(r.birthYear, 1973);
  });

  it('age 52 on or after birthday → 1974', () => {
    assert.equal(
      calculateBirthYearFromCompletedAge(2026, 52, 'on-or-after-birthday'),
      1974
    );
    const r = calculateBirthYear(
      '2026-06-15',
      52,
      'years',
      'on-or-after-birthday'
    );
    assert.equal(r.birthYear, 1974);
  });

  it('age 18 before / after', () => {
    assert.equal(
      calculateBirthYearFromCompletedAge(2026, 18, 'before-birthday'),
      2007
    );
    assert.equal(
      calculateBirthYearFromCompletedAge(2026, 18, 'on-or-after-birthday'),
      2008
    );
  });

  it('age 0 and 1', () => {
    assert.equal(
      calculateBirthYearFromCompletedAge(2026, 0, 'on-or-after-birthday'),
      2026
    );
    assert.equal(
      calculateBirthYearFromCompletedAge(2026, 1, 'before-birthday'),
      2024
    );
  });

  it('months: 624 months = 52 years', () => {
    assert.equal(
      calculateBirthYearFromMonths(2026, 624, 'on-or-after-birthday'),
      1974
    );
    assert.equal(
      calculateBirthYearFromMonths(2026, 624, 'before-birthday'),
      1973
    );
  });

  it('days mode extracts year from subtracted date', () => {
    const { birthYear, estimatedBirthDateIso } = calculateBirthYearFromDays(
      '2025-01-10',
      10
    );
    assert.equal(estimatedBirthDateIso, '2024-12-31');
    assert.equal(birthYear, 2024);
  });

  it('Queen Elizabeth II style: 2022 − 96 on/after → 1926', () => {
    const r = calculateBirthYear(
      '2022-09-08',
      96,
      'years',
      'on-or-after-birthday'
    );
    assert.equal(r.birthYear, 1926);
  });

  it('evaluate empty age', () => {
    const { result, errors } = evaluateBirthYear(
      createEmptyInput('2026-06-15')
    );
    assert.equal(result, null);
    assert.ok(errors.age);
  });

  it('evaluate blank date', () => {
    const { errors } = evaluateBirthYear({
      ...createBlankInput(),
      age: '52',
    });
    assert.ok(errors.referenceDate);
  });

  it('evaluate negative age', () => {
    const { errors } = evaluateBirthYear({
      referenceDate: '2026-06-15',
      age: '-1',
      ageUnit: 'years',
      birthdayRelation: 'on-or-after-birthday',
    });
    assert.ok(errors.age);
  });

  it('evaluate switching relation changes year', () => {
    const a = evaluateBirthYear({
      referenceDate: '2026-06-15',
      age: '52',
      ageUnit: 'years',
      birthdayRelation: 'before-birthday',
    });
    const b = evaluateBirthYear({
      referenceDate: '2026-06-15',
      age: '52',
      ageUnit: 'years',
      birthdayRelation: 'on-or-after-birthday',
    });
    assert.equal(a.result?.birthYear, 1973);
    assert.equal(b.result?.birthYear, 1974);
  });

  it('2023 age 52 both relations', () => {
    assert.equal(
      calculateBirthYearFromCompletedAge(2023, 52, 'on-or-after-birthday'),
      1971
    );
    assert.equal(
      calculateBirthYearFromCompletedAge(2023, 52, 'before-birthday'),
      1970
    );
  });

  it('worked example matches engine', () => {
    const example = calculateBirthYear(
      WORKED_EXAMPLE.inputs.referenceIso,
      WORKED_EXAMPLE.inputs.age,
      WORKED_EXAMPLE.inputs.ageUnit,
      WORKED_EXAMPLE.inputs.birthdayRelation,
    );
    assert.equal(example.birthYear, WORKED_EXAMPLE.outputs.birthYear);
    assert.equal(example.referenceYear, WORKED_EXAMPLE.outputs.referenceYear);
    assert.equal(example.referenceDateIso, WORKED_EXAMPLE.outputs.referenceDateIso);
    assert.equal(example.referenceDateLabel, WORKED_EXAMPLE.outputs.referenceDateLabel);
    assert.equal(example.ageValue, WORKED_EXAMPLE.outputs.ageValue);
    assert.equal(example.ageUnit, WORKED_EXAMPLE.outputs.ageUnit);
    assert.equal(example.ageLabel, WORKED_EXAMPLE.outputs.ageLabel);
    assert.equal(example.birthdayRelation, WORKED_EXAMPLE.outputs.birthdayRelation);
    assert.equal(example.relationLabel, WORKED_EXAMPLE.outputs.relationLabel);
    assert.equal(example.methodLabel, WORKED_EXAMPLE.outputs.methodLabel);
    assert.equal(example.isApproximate, WORKED_EXAMPLE.outputs.isApproximate);
    assert.equal(
      example.estimatedBirthDateIso,
      WORKED_EXAMPLE.outputs.estimatedBirthDateIso,
    );
  });
});
