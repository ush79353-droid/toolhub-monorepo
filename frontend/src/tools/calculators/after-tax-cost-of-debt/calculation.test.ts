/**
 * Run: cd frontend && npx tsx src/tools/calculators/after-tax-cost-of-debt/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  calculateAfterTaxCostOfDebtPercent,
  formatPercentValue,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateAfterTaxCostOfDebtPercent(
  WORKED_EXAMPLE.inputs.costOfDebtPercent,
  WORKED_EXAMPLE.inputs.taxRatePercent,
);
assert.ok(example !== null);
assert.equal(example, WORKED_EXAMPLE.outputs.afterTaxCostOfDebtPercent);
assert.equal(formatPercentValue(example), WORKED_EXAMPLE.outputs.display);

console.log('after-tax-cost-of-debt/calculation.test.ts: ok');
