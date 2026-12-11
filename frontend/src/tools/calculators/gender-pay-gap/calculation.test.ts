import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  COUNTRY_PAY_GAP_DATA,
  getCountryPayGapData,
} from './country-data';
import {
  calculateEquivalentFemaleSalary,
  calculateEquivalentMaleSalary,
  calculateGenderPayGap,
  calculatePayGapPercentage,
  calculateSalaryDifference,
} from './calculation';
import { createEmptyInput } from './types';
import {
  applyCountryChange,
  applyPayGapEdit,
  evaluateGenderPayGap,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('gender-pay-gap-calculator', () => {
  it('male → female equivalent (17% of 60000)', () => {
    assert.equal(calculateEquivalentFemaleSalary(60000, 17), 49800);
    assert.equal(calculateSalaryDifference(60000, 49800), 10200);
  });

  it('female → male inverse (49800 at 17%)', () => {
    assert.equal(calculateEquivalentMaleSalary(49800, 17), 60000);
  });

  it('round-trip preserves salary', () => {
    const m = 75000;
    const g = 17.3;
    const w = calculateEquivalentFemaleSalary(m, g);
    assert.ok(
      Math.abs(calculateEquivalentMaleSalary(w, g) - m) < 1e-6
    );
  });

  it('definition check from medians', () => {
    assert.equal(calculatePayGapPercentage(100, 83), 17);
  });

  it('US default country data present', () => {
    const us = getCountryPayGapData('US');
    assert.ok(us);
    assert.equal(us!.currency, 'USD');
    assert.equal(us!.gapPercent, 17.3);
    assert.equal(us!.year, 2024);
  });

  it('coverage includes brief country list', () => {
    const names = new Set(COUNTRY_PAY_GAP_DATA.map((c) => c.name));
    for (const n of [
      'Australia',
      'South Korea',
      'Luxembourg',
      'United Kingdom',
      'United States',
      'Turkey',
    ]) {
      assert.ok(names.has(n), n);
    }
    assert.equal(COUNTRY_PAY_GAP_DATA.length, 35);
  });

  it('evaluate default women 60k @ US 17.3%', () => {
    const { errors, result } = evaluateGenderPayGap(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.gender, 'women');
    assert.equal(result!.enteredSalary, 60000);
    const expected = 60000 / (1 - 17.3 / 100);
    assert.ok(Math.abs(result!.equivalentSalary - expected) < 1e-6);
  });

  it('men direction uses female equivalent', () => {
    const result = calculateGenderPayGap({
      countryId: 'US',
      payGapPercent: 17,
      payGapManual: false,
      gender: 'men',
      salary: 60000,
    });
    assert.equal(result.equivalentSalary, 49800);
    assert.equal(result.absoluteDifference, 10200);
  });

  it('rejects gap >= 100 and non-positive salary', () => {
    assert.ok(
      evaluateGenderPayGap({
        ...createEmptyInput(),
        payGap: '100',
        salary: '50000',
      }).errors.payGap
    );
    assert.ok(
      evaluateGenderPayGap({
        ...createEmptyInput(),
        salary: '0',
      }).errors.salary
    );
    assert.ok(
      evaluateGenderPayGap({
        ...createEmptyInput(),
        salary: '',
      }).errors.salary
    );
  });

  it('country change loads sourced gap unless manual', () => {
    const next = applyCountryChange(createEmptyInput(), 'KR');
    assert.equal(next.payGap, '29');
    assert.equal(next.payGapManual, false);

    const manual = applyPayGapEdit(createEmptyInput(), '12');
    assert.equal(manual.payGapManual, true);
    const keep = applyCountryChange(manual, 'KR');
    assert.equal(keep.payGap, '12');
    assert.equal(keep.payGapManual, true);
  });

  it('negative Luxembourg gap allowed', () => {
    const { result, errors } = evaluateGenderPayGap({
      ...createEmptyInput(),
      countryId: 'LU',
      payGap: '-8.4',
      payGapManual: false,
      gender: 'men',
      salary: '50000',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.ok(result!.equivalentSalary > 50000);
  });
});

it('worked example matches engine', () => {
  const equivalentFemaleSalary = calculateEquivalentFemaleSalary(
    WORKED_EXAMPLE.inputs.maleSalary,
    WORKED_EXAMPLE.inputs.gapPercent
  );
  assert.equal(
    equivalentFemaleSalary,
    WORKED_EXAMPLE.outputs.equivalentFemaleSalary
  );
});
