import assert from 'node:assert/strict';
import { calculateMarginSummary } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateMarginSummary({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.equal(example.totalInitialMargin, WORKED_EXAMPLE.outputs.totalInitialMargin);
assert.equal(example.totalMaintenanceMargin, WORKED_EXAMPLE.outputs.totalMaintenanceMargin);
assert.equal(example.accountEquity, WORKED_EXAMPLE.outputs.accountEquity);
assert.equal(example.marginExcess, WORKED_EXAMPLE.outputs.marginExcess);
assert.equal(example.isMarginCall, WORKED_EXAMPLE.outputs.isMarginCall);

console.log('margin-call/calculation.test.ts: ok');
