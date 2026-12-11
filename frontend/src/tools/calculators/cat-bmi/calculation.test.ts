import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCatBmi,
  calculateFbmiFromCm,
  categorizeFbmi,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('cat-bmi', () => {
  it('Omni example: 14 in rib + 2 in leg → FBMI ≈ 44.4 (obese)', () => {
    const r = calculateCatBmi({
      ribCage: 14,
      ribUnit: 'in',
      legLength: 2,
      legUnit: 'in',
    });
    assert.ok(Math.abs(r.fbmi - 44.4) < 0.05);
    assert.equal(r.category, 'obese');
  });

  it('cm path matches inch conversion for same cat', () => {
    const fromIn = calculateCatBmi({
      ribCage: 14,
      ribUnit: 'in',
      legLength: 2,
      legUnit: 'in',
    });
    const fromCm = calculateCatBmi({
      ribCage: 14 * 2.54,
      ribUnit: 'cm',
      legLength: 2 * 2.54,
      legUnit: 'cm',
    });
    assert.equal(fromIn.fbmi, fromCm.fbmi);
  });

  it('category thresholds', () => {
    assert.equal(categorizeFbmi(14.9).category, 'underweight');
    assert.equal(categorizeFbmi(15).category, 'normal');
    assert.equal(categorizeFbmi(29.9).category, 'normal');
    assert.equal(categorizeFbmi(30).category, 'overweight');
    assert.equal(categorizeFbmi(41.9).category, 'overweight');
    assert.equal(categorizeFbmi(42).category, 'obese');
  });

  it('rejects non-positive cm inputs', () => {
    assert.throws(() => calculateFbmiFromCm(0, 10));
  });
});

{
  const r = calculateCatBmi(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(r.fbmi - WORKED_EXAMPLE.outputs.fbmi) < 1e-6);
  assert.equal(r.category, WORKED_EXAMPLE.outputs.category);
  assert.equal(r.categoryLabel, WORKED_EXAMPLE.outputs.categoryLabel);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
