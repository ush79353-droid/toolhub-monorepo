import assert from 'node:assert/strict';
import { calculateCompoundInterest } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const result = calculateCompoundInterest({
  initialBalance: 1000,
  interestRatePercent: 8,
  termYears: 20,
  termMonths: 0,
  compounding: 'monthly',
  depositFrequency: 'never',
  depositAmount: 0,
  depositTiming: 'end',
  currency: 'PKR',
});

assert.ok(result);
assert.ok(Math.abs(result.finalBalance - 4926.8) < 0.05);
assert.ok(Math.abs(result.totalCompoundInterest - 3926.8) < 0.05);
assert.equal(result.yearlyRows.length, 20);

assert.equal(
  calculateCompoundInterest({
    initialBalance: 1000,
    interestRatePercent: 8,
    termYears: 0,
    termMonths: 0,
    compounding: 'monthly',
    depositFrequency: 'never',
    depositAmount: 0,
    depositTiming: 'end',
    currency: 'PKR',
  }),
  null
);

{
  const res = calculateCompoundInterest({
    initialBalance: WORKED_EXAMPLE.inputs.initialBalance,
    interestRatePercent: WORKED_EXAMPLE.inputs.interestRatePercent,
    termYears: WORKED_EXAMPLE.inputs.termYears,
    termMonths: WORKED_EXAMPLE.inputs.termMonths,
    compounding: WORKED_EXAMPLE.inputs.compounding,
    depositFrequency: WORKED_EXAMPLE.inputs.depositFrequency,
    depositAmount: WORKED_EXAMPLE.inputs.depositAmount,
    depositTiming: WORKED_EXAMPLE.inputs.depositTiming,
    currency: WORKED_EXAMPLE.inputs.currency,
  });
  assert.ok(res);
  assert.ok(
    Math.abs(res.finalBalance - WORKED_EXAMPLE.outputs.finalBalance) < 1e-6,
  );
  assert.ok(
    Math.abs(
      res.totalCompoundInterest - WORKED_EXAMPLE.outputs.totalCompoundInterest,
    ) < 1e-6,
  );
  assert.equal(
    res.totalPrincipalContributed,
    WORKED_EXAMPLE.outputs.totalPrincipalContributed,
  );
  assert.equal(res.totalDeposits, WORKED_EXAMPLE.outputs.totalDeposits);
  assert.equal(res.years, WORKED_EXAMPLE.outputs.years);
  assert.equal(res.periodsPerYear, WORKED_EXAMPLE.outputs.periodsPerYear);
  assert.equal(
    res.formattedFinalBalance,
    WORKED_EXAMPLE.outputs.formattedFinalBalance,
  );
  assert.equal(res.formattedInterest, WORKED_EXAMPLE.outputs.formattedInterest);
  assert.equal(
    res.formattedPrincipal,
    WORKED_EXAMPLE.outputs.formattedPrincipal,
  );
}

console.log('compound-interest/calculation.test.ts: ok');
