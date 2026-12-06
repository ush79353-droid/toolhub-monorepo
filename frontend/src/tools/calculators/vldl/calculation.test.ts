import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateVldl,
  friedewaldVldlMgDl,
  wilsonVldlMgDl,
} from './calculation';
import { createDefaultInput } from './types';
import { validateVldlInput } from './validation';

describe('VLDL formulas', () => {
  it('Friedewald TG 125 → 25 mg/dL', () => {
    assert.equal(friedewaldVldlMgDl(125), 25);
    const r = calculateVldl({
      triglycerides: '125',
      unit: 'mg/dL',
      showNormalRange: true,
    })!;
    assert.equal(r.friedewaldDisplay, 25);
    assert.equal(r.inNormalRangeFriedewald, true);
  });

  it('Wilson 0.166 × TG', () => {
    assert.equal(wilsonVldlMgDl(125), 125 * 0.166);
  });

  it('flags Friedewald caution above 400 mg/dL', () => {
    const r = calculateVldl({
      triglycerides: '450',
      unit: 'mg/dL',
      showNormalRange: true,
    })!;
    assert.equal(r.friedewaldCaution, true);
    assert.equal(r.wilsonCaution, false);
  });
});

describe('validation', () => {
  it('blank → no result', () => {
    assert.equal(validateVldlInput(createDefaultInput()).result, null);
  });
});
