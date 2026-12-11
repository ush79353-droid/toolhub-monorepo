/**
 * Self-check for Baby Percentile (WHO WFA, LHFA, HCFA LMS 0–24 mo).
 * Run: npx tsx --test src/tools/calculators/baby-percentile/calculation.test.ts
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  WHO_HCFA_LMS_BOYS,
  WHO_HCFA_LMS_GIRLS,
  WHO_LHFA_LMS_BOYS,
  WHO_LHFA_LMS_GIRLS,
  WHO_WFA_LMS_BOYS,
  WHO_WFA_LMS_GIRLS,
} from './datasets';
import {
  calculateBabyPercentile,
  calculateIndicatorPercentile,
  lookupBabyLms,
  whoPercentileRangeText,
} from './calculation';
import {
  createDefaultInput,
  createExampleInput,
} from './types';
import { validateBabyPercentileInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, tol = 1e-6): boolean {
  return Math.abs(a - b) <= tol;
}

describe('baby-percentile datasets', () => {
  it('has 25 LMS rows per table (months 0–24)', () => {
    assert.equal(WHO_WFA_LMS_BOYS.length, 25);
    assert.equal(WHO_WFA_LMS_GIRLS.length, 25);
    assert.equal(WHO_LHFA_LMS_BOYS.length, 25);
    assert.equal(WHO_LHFA_LMS_GIRLS.length, 25);
    assert.equal(WHO_HCFA_LMS_BOYS.length, 25);
    assert.equal(WHO_HCFA_LMS_GIRLS.length, 25);
  });

  it('matches WHO birth boy WFA median', () => {
    assert.ok(nearly(WHO_WFA_LMS_BOYS[0]!.M, 3.3464));
    assert.ok(nearly(WHO_WFA_LMS_GIRLS[0]!.M, 3.2322));
  });

  it('matches WHO birth boy LHFA LMS', () => {
    assert.ok(nearly(WHO_LHFA_LMS_BOYS[0]!.M, 49.8842));
    assert.ok(nearly(WHO_LHFA_LMS_GIRLS[0]!.M, 49.1477));
  });
});

describe('baby-percentile LMS lookups', () => {
  it('returns exact month row', () => {
    const lms = lookupBabyLms(24, 'boy', 'wfa');
    assert.ok(nearly(lms.M, WHO_WFA_LMS_BOYS[24]!.M));
  });

  it('interpolates fractional months', () => {
    const mid = lookupBabyLms(12.5, 'girl', 'lhfa');
    const lo = WHO_LHFA_LMS_GIRLS[12]!.M;
    const hi = WHO_LHFA_LMS_GIRLS[13]!.M;
    assert.ok(nearly(mid.M, (lo + hi) / 2));
  });
});

describe('baby-percentile math', () => {
  it('median weight → ~50th percentile (24-month girl)', () => {
    const row = calculateIndicatorPercentile({
      ageMonths: 24,
      sex: 'girl',
      indicator: 'wfa',
      value: WHO_WFA_LMS_GIRLS[24]!.M,
    });
    assert.ok(nearly(row.percentile, 50, 0.2));
    assert.ok(nearly(row.zScore, 0, 0.01));
    assert.match(row.rangeText, /3rd and 97th/);
  });

  it('median length and head at 12 months (girl)', () => {
    const lh = calculateIndicatorPercentile({
      ageMonths: 12,
      sex: 'girl',
      indicator: 'lhfa',
      value: WHO_LHFA_LMS_GIRLS[12]!.M,
    });
    const hc = calculateIndicatorPercentile({
      ageMonths: 12,
      sex: 'girl',
      indicator: 'hcfa',
      value: WHO_HCFA_LMS_GIRLS[12]!.M,
    });
    assert.ok(nearly(lh.percentile, 50, 0.2));
    assert.ok(nearly(hc.percentile, 50, 0.2));
  });

  it('flags low and high range text', () => {
    assert.match(whoPercentileRangeText(1), /Below the 3rd/);
    assert.match(whoPercentileRangeText(50), /Between the 3rd and 97th/);
    assert.match(whoPercentileRangeText(99), /Above the 97th/);
  });

  it('computes only entered measurements', () => {
    const { indicators } = calculateBabyPercentile({
      ageMonths: 6,
      sex: 'boy',
      weightKg: WHO_WFA_LMS_BOYS[6]!.M,
    });
    assert.equal(indicators.length, 1);
    assert.equal(indicators[0]!.indicator, 'wfa');
  });
});

describe('baby-percentile validation', () => {
  it('empty form is valid with no result', () => {
    const v = validateBabyPercentileInput(createDefaultInput());
    assert.equal(v.isValid, true);
    assert.equal(v.result, null);
  });

  it('example fixture → three indicators ~50th', () => {
    const v = validateBabyPercentileInput(createExampleInput());
    assert.equal(v.isValid, true);
    assert.ok(v.result);
    assert.equal(v.result!.indicators.length, 3);
    for (const row of v.result!.indicators) {
      assert.ok(nearly(row.percentile, 50, 0.3), row.indicator);
    }
  });

  it('rejects age outside 0–24 months', () => {
    const v = validateBabyPercentileInput({
      ...createDefaultInput(),
      ageMonths: '25',
      weightKg: '10',
    });
    assert.equal(v.isValid, false);
    assert.ok(v.errors.ageMonths);
  });

  it('requires age when a measurement is present', () => {
    const v = validateBabyPercentileInput({
      ...createDefaultInput(),
      weightKg: '7',
    });
    assert.equal(v.isValid, false);
    assert.ok(v.errors.ageMonths);
  });

  it('requires at least one measurement when age is present', () => {
    const v = validateBabyPercentileInput({
      ...createDefaultInput(),
      ageMonths: '6',
    });
    assert.equal(v.isValid, false);
    assert.ok(v.errors.form);
  });
});

const example = calculateIndicatorPercentile({
  ageMonths: WORKED_EXAMPLE.inputs.ageMonths,
  sex: WORKED_EXAMPLE.inputs.sex,
  indicator: WORKED_EXAMPLE.inputs.indicator,
  value: WORKED_EXAMPLE.inputs.value,
});
assert.ok(Math.abs(example.zScore - WORKED_EXAMPLE.outputs.zScore) < 1e-6);
assert.ok(Math.abs(example.percentile - WORKED_EXAMPLE.outputs.percentile) < 1e-6);
assert.ok(Math.abs(example.median - WORKED_EXAMPLE.outputs.median) < 1e-6);
assert.equal(example.formattedValue, WORKED_EXAMPLE.outputs.formattedValue);
assert.equal(example.formattedZScore, WORKED_EXAMPLE.outputs.formattedZScore);
assert.equal(example.formattedPercentile, WORKED_EXAMPLE.outputs.formattedPercentile);
assert.equal(example.formattedMedian, WORKED_EXAMPLE.outputs.formattedMedian);
