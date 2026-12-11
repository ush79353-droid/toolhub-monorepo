import assert from 'node:assert/strict';
import { calculateExpenseRatio } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

// Zero fees: net FV equals gross FV
{
  const r = calculateExpenseRatio({
    initialInvestment: 1000,
    yearlyInvestment: 100,
    durationYears: 5,
    expectedReturnPercent: 0,
    expenseRatioPercent: 0,
    currency: 'USD',
  });
  assert.ok(r);
  assert.equal(r!.grossFutureValue, 1500);
  assert.equal(r!.netFutureValue, 1500);
  assert.equal(r!.totalEtfCost, 0);
}

// With fees: net < gross and fees > 0
{
  const r = calculateExpenseRatio({
    initialInvestment: 10000,
    yearlyInvestment: 1000,
    durationYears: 10,
    expectedReturnPercent: 8,
    expenseRatioPercent: 0.5,
    currency: 'USD',
  });
  assert.ok(r);
  assert.ok(r!.grossFutureValue > r!.netFutureValue);
  assert.ok(r!.totalEtfCost > 0);
}

// Invalid duration
{
  assert.equal(
    calculateExpenseRatio({
      initialInvestment: 1000,
      yearlyInvestment: 0,
      durationYears: 0,
      expectedReturnPercent: 5,
      expenseRatioPercent: 0.2,
      currency: 'USD',
    }),
    null
  );
}

{
  const example = calculateExpenseRatio({
    initialInvestment: WORKED_EXAMPLE.inputs.initialInvestment,
    yearlyInvestment: WORKED_EXAMPLE.inputs.yearlyInvestment,
    durationYears: WORKED_EXAMPLE.inputs.durationYears,
    expectedReturnPercent: WORKED_EXAMPLE.inputs.expectedReturnPercent,
    expenseRatioPercent: WORKED_EXAMPLE.inputs.expenseRatioPercent,
    currency: WORKED_EXAMPLE.inputs.currency,
  });
  assert.ok(example);
  assert.equal(example.grossFutureValue, WORKED_EXAMPLE.outputs.grossFutureValue);
  assert.equal(example.totalEtfCost, WORKED_EXAMPLE.outputs.totalEtfCost);
  assert.equal(example.netFutureValue, WORKED_EXAMPLE.outputs.netFutureValue);
  assert.equal(
    example.formattedGrossFutureValue,
    WORKED_EXAMPLE.outputs.formattedGrossFutureValue,
  );
  assert.equal(
    example.formattedTotalEtfCost,
    WORKED_EXAMPLE.outputs.formattedTotalEtfCost,
  );
  assert.equal(
    example.formattedNetFutureValue,
    WORKED_EXAMPLE.outputs.formattedNetFutureValue,
  );
}

console.log('expense-ratio calculation.test.ts: ok');
