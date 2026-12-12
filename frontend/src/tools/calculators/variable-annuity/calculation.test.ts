import assert from 'node:assert/strict';
import {
  calculatePretaxAccumulation,
  calculateTaxableAccumulation,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const { inputs, outputs } = WORKED_EXAMPLE;

const pretax = calculatePretaxAccumulation(inputs);
assert.ok(pretax);
assert.ok(Math.abs(pretax!.finalBalance - outputs.finalBalance) < 1e-6);
assert.ok(Math.abs(pretax!.totalReturn - outputs.totalReturn) < 1e-6);
assert.equal(pretax!.numberOfContributions, outputs.numberOfContributions);
assert.equal(pretax!.totalContribution, outputs.totalContribution);

const taxable = calculateTaxableAccumulation(inputs);
assert.ok(taxable !== null);
assert.ok(Math.abs(taxable! - outputs.finalBalanceTaxable) < 1e-6);

console.log('variable-annuity calculation.test.ts: ok');