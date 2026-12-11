import assert from 'node:assert/strict';
import {
  calculateFromInterestRate,
  calculateFromMoneyFactor,
  MONEY_FACTOR_DIVISOR,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(MONEY_FACTOR_DIVISOR, 2400);

{
  const r = calculateFromInterestRate(6);
  assert.ok(r);
  assert.equal(r!.moneyFactor, 0.0025);
  assert.equal(r!.formattedMoneyFactor, '0.0025');
}

{
  const r = calculateFromMoneyFactor(0.003);
  assert.ok(r);
  assert.ok(Math.abs(r!.interestRatePercent - 7.2) < 1e-12);
  assert.equal(r!.formattedInterestRate, '7.2');
}

{
  const r = calculateFromInterestRate(0);
  assert.ok(r);
  assert.equal(r!.moneyFactor, 0);
  assert.equal(r!.formattedMoneyFactor, '0');
}

{
  assert.equal(calculateFromInterestRate(-1), null);
  assert.equal(calculateFromMoneyFactor(-0.001), null);
  assert.equal(calculateFromInterestRate(Number.NaN), null);
  assert.equal(calculateFromMoneyFactor(Number.POSITIVE_INFINITY), null);
}

{
  const example = calculateFromInterestRate(WORKED_EXAMPLE.inputs.interestRatePercent);
  assert.ok(example);
  assert.equal(example.interestRatePercent, WORKED_EXAMPLE.outputs.interestRatePercent);
  assert.ok(Math.abs(example.moneyFactor - WORKED_EXAMPLE.outputs.moneyFactor) < 1e-6);
  assert.equal(example.formattedInterestRate, WORKED_EXAMPLE.outputs.formattedInterestRate);
  assert.equal(example.formattedMoneyFactor, WORKED_EXAMPLE.outputs.formattedMoneyFactor);
}

console.log('money-factor calculation.test.ts: ok');
