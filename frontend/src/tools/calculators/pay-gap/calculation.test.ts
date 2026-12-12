import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateGenderPayGapPercent,
  calculateSalaryDifference,
  generatePayGapResult,
  interpretPayGap,
} from './calculation';
import { createEmptyInput } from './types';
import { US_HISTORICAL_PAY_GAP } from './us-history';
import { evaluatePayGap } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pay-gap-calculator', () => {
  it('60k / 51k → 15% gap and $9,000 difference', () => {
    assert.equal(calculateGenderPayGapPercent(60000, 51000), 15);
    assert.equal(calculateSalaryDifference(60000, 51000), 9000);
    const r = generatePayGapResult({
      countryId: 'US',
      frequency: 'annually',
      menEarnings: 60000,
      womenEarnings: 51000,
    });
    assert.equal(r.payGapPercent, 15);
    assert.equal(r.absoluteDifference, 9000);
    assert.match(r.interpretation, /15\.00%/);
  });

  it('equal earnings → 0%; women higher → negative gap', () => {
    assert.equal(calculateGenderPayGapPercent(50000, 50000), 0);
    assert.equal(calculateGenderPayGapPercent(50000, 55000), -10);
    assert.match(interpretPayGap(-10), /higher/);
    assert.match(interpretPayGap(0), /equal/i);
  });

  it('rejects non-positive men’s earnings', () => {
    assert.throws(() => calculateGenderPayGapPercent(0, 100));
  });

  it('evaluate defaults and blanks', () => {
    const ok = evaluatePayGap(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.payGapPercent, 15);

    const blank = evaluatePayGap({
      countryId: 'US',
      frequency: 'annually',
      menEarnings: '',
      womenEarnings: '',
    });
    assert.equal(blank.result, null);
    assert.ok(blank.errors.menEarnings);
  });

  it('US historical points are Census-backed ratios', () => {
    const y2023 = US_HISTORICAL_PAY_GAP.find((p) => p.year === 2023);
    assert.ok(y2023);
    assert.equal(y2023!.femaleToMaleRatio, 82.7);
    assert.equal(y2023!.gapPercent, 17.3);
    const y1960 = US_HISTORICAL_PAY_GAP.find((p) => p.year === 1960);
    assert.equal(y1960!.gapPercent, 39.3);
  });
});

const worked = generatePayGapResult({ ...WORKED_EXAMPLE.inputs });
assert.equal(worked.payGapPercent, WORKED_EXAMPLE.outputs.payGapPercent);
assert.equal(
  worked.absoluteDifference,
  WORKED_EXAMPLE.outputs.absoluteDifference,
);
assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);

console.log('pay-gap/calculation.test.ts: ok');
