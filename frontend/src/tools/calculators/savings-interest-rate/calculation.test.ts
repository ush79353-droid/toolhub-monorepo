import assert from 'node:assert/strict';
import { calculateSavingsInterestRate, futureValueAtRate } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

// Screenshot example: goal 100k, P=0, 30y, monthly/monthly, PMT=100, end
const example = calculateSavingsInterestRate({
  savingsGoal: 100_000,
  initialBalance: 0,
  termYears: 30,
  compounding: 'monthly',
  depositAmount: 100,
  depositFrequency: 'monthly',
  depositTiming: 'end',
  currency: 'PKR',
});
assert.ok(example);
assert.ok(Math.abs(example.requiredRatePercent - 5.976) < 0.02);
assert.equal(example.totalDeposited, 36_000);
assert.ok(Math.abs(example.finalBalance - 100_000) < 1);

// Zero-rate reachability
const reachable = calculateSavingsInterestRate({
  savingsGoal: 10_000,
  initialBalance: 5_000,
  termYears: 5,
  compounding: 'monthly',
  depositAmount: 100,
  depositFrequency: 'monthly',
  depositTiming: 'end',
  currency: 'PKR',
});
assert.ok(reachable);
assert.equal(reachable.requiredRatePercent, 0);
assert.equal(reachable.alreadyReachableAtZero, true);

// Beginning vs end differs with positive rate
const endFv = futureValueAtRate({
  principal: 0,
  annualNominal: 0.06,
  years: 10,
  compoundM: 12,
  depositAmount: 100,
  depositF: 12,
  timing: 'end',
});
const beginFv = futureValueAtRate({
  principal: 0,
  annualNominal: 0.06,
  years: 10,
  compoundM: 12,
  depositAmount: 100,
  depositF: 12,
  timing: 'beginning',
});
assert.ok(endFv !== null && beginFv !== null);
assert.ok(beginFv! > endFv!);

// Impossible: no capital, positive goal
assert.equal(
  calculateSavingsInterestRate({
    savingsGoal: 1000,
    initialBalance: 0,
    termYears: 10,
    compounding: 'monthly',
    depositAmount: 0,
    depositFrequency: 'monthly',
    depositTiming: 'end',
    currency: 'PKR',
  }),
  null
);

{
  const actual = calculateSavingsInterestRate(WORKED_EXAMPLE.inputs);
  assert.ok(actual);
  assert.ok(
    Math.abs(actual.requiredRatePercent - WORKED_EXAMPLE.outputs.requiredRatePercent) < 1e-6
  );
  assert.equal(actual.totalDeposited, WORKED_EXAMPLE.outputs.totalDeposited);
  assert.ok(Math.abs(actual.finalBalance - WORKED_EXAMPLE.outputs.finalBalance) < 1e-6);
  assert.equal(actual.years, WORKED_EXAMPLE.outputs.years);
  assert.equal(actual.alreadyReachableAtZero, WORKED_EXAMPLE.outputs.alreadyReachableAtZero);
  assert.equal(actual.explanation, WORKED_EXAMPLE.outputs.explanation);
  assert.equal(actual.formattedRequiredRate, WORKED_EXAMPLE.outputs.formattedRequiredRate);
  assert.equal(actual.formattedTotalDeposited, WORKED_EXAMPLE.outputs.formattedTotalDeposited);
  assert.equal(actual.formattedFinalBalance, WORKED_EXAMPLE.outputs.formattedFinalBalance);
}

console.log('savings-interest-rate/calculation.test.ts: ok');
