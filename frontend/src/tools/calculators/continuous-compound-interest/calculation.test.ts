import assert from 'node:assert/strict';
import { calculateContinuousCompoundInterest } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

// Reference: 1,000 @ 4% for 20 years, no deposits → 2,225.54 / 1,225.54
{
  const r = calculateContinuousCompoundInterest({
    initialBalance: 1000,
    interestRatePercent: 4,
    termYears: 20,
    termMonths: 0,
    depositFrequency: 'never',
    depositAmount: 0,
    depositTiming: 'end',
    currency: 'PKR',
  });
  assert.ok(r);
  assert.equal(r.finalBalance, 2225.54);
  assert.equal(r.compoundInterest, 1225.54);
}

// Zero rate
{
  const r = calculateContinuousCompoundInterest({
    initialBalance: 1000,
    interestRatePercent: 0,
    termYears: 5,
    termMonths: 0,
    depositFrequency: 'never',
    depositAmount: 0,
    depositTiming: 'end',
    currency: 'PKR',
  });
  assert.ok(r);
  assert.equal(r.finalBalance, 1000);
  assert.equal(r.compoundInterest, 0);
}

// Invalid duration
assert.equal(
  calculateContinuousCompoundInterest({
    initialBalance: 1000,
    interestRatePercent: 4,
    termYears: 0,
    termMonths: 0,
    depositFrequency: 'never',
    depositAmount: 0,
    depositTiming: 'end',
    currency: 'PKR',
  }),
  null,
);

{
  const r = calculateContinuousCompoundInterest({ ...WORKED_EXAMPLE.inputs });
  assert.ok(r);
  assert.equal(r.years, WORKED_EXAMPLE.outputs.years);
  assert.equal(r.depositCount, WORKED_EXAMPLE.outputs.depositCount);
  assert.equal(r.totalDeposits, WORKED_EXAMPLE.outputs.totalDeposits);
  assert.equal(r.finalBalance, WORKED_EXAMPLE.outputs.finalBalance);
  assert.equal(r.compoundInterest, WORKED_EXAMPLE.outputs.compoundInterest);
  assert.equal(r.formattedFinalBalance, WORKED_EXAMPLE.outputs.formattedFinalBalance);
  assert.equal(r.formattedCompoundInterest, WORKED_EXAMPLE.outputs.formattedCompoundInterest);
}

console.log('continuous-compound-interest/calculation.test.ts: ok');
