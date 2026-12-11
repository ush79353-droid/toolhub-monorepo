import assert from 'node:assert/strict';
import { buildEffectiveCorporateTaxRateResult } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const { inputs, outputs } = WORKED_EXAMPLE;
const result = buildEffectiveCorporateTaxRateResult(
  inputs.earningsBeforeTax,
  inputs.incomeTaxPaid,
  inputs.currency
);

assert.ok(result);
assert.equal(result.earningsBeforeTax, outputs.earningsBeforeTax);
assert.equal(result.incomeTaxPaid, outputs.incomeTaxPaid);
assert.equal(result.effectiveRatePercent, outputs.effectiveRatePercent);
assert.equal(result.currency, outputs.currency);
assert.equal(result.formattedRate, outputs.formattedRate);

console.log('effective-corporate-tax-rate calculation.test.ts: ok');
