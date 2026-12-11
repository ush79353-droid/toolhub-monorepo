import assert from 'node:assert/strict';
import { calculateGrossMargin } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateGrossMargin({
  revenue: WORKED_EXAMPLE.inputs.revenue,
  cogs: WORKED_EXAMPLE.inputs.cogs,
});
assert.ok(example);
assert.equal(example.grossProfit, WORKED_EXAMPLE.outputs.grossProfit);
assert.ok(Math.abs(example.marginPercent - WORKED_EXAMPLE.outputs.marginPercent) < 1e-6);

console.log('gross-margin/calculation.test.ts: ok');
